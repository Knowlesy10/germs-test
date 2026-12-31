// =============================================================================
// GERMS — Web Audio sound engine (flyby LFO, whistle, echo tail & heavy SFX)
// =============================================================================
(function () {
  "use strict";

  const SFX_VOLUME = 0.95;
  const MUSIC_VOLUME = 0.25;
  const MUSIC_FILE = "";
  const STORAGE_KEY = "germs.audio.muted";
  const SOUND_FILES = {};

  const MUSIC_BPM = 94;
  const MUSIC_STEP_DURATION = 60 / MUSIC_BPM / 2;
  const MUSIC_LOOP_STEPS = 32;
  const MUSIC_BASS_ROOTS = [98.0, 77.78, 116.54, 87.31];
  const MUSIC_MELODY = [
    392.0, 0, 466.16, 0, 587.33, 0, 523.25, 0,
    466.16, 0, 0, 392.0, 440.0, 0, 392.0, 0,
    311.13, 0, 392.0, 0, 466.16, 0, 523.25, 0,
    587.33, 0, 523.25, 466.16, 0, 392.0, 0, 0
  ];

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let masterGain = null;
  let sfxGain = null;
  let sfxTailSend = null;
  let sfxLimiter = null;
  let musicGain = null;
  let noiseBuffer = null;
  let driveCurveLight = null;
  let driveCurveHeavy = null;

  let sfxVolume = SFX_VOLUME;
  let musicVolume = MUSIC_VOLUME;
  let muted = loadMuted();
  let unlocked = false;
  let audioInitFailed = false;
  let musicStarted = false;
  let musicTimer = null;
  let musicElement = null;
  let musicMediaSource = null;
  let nextMusicTime = 0;
  let musicStep = 0;
  let hoverTarget = null;
  let lastHoverTime = 0;
  let lastTickTime = 0;

  const sampleBufferCache = new Map();
  const sampleLoadingCache = new Map();

  function makeDistortionCurve(amount) {
    const samples = 256;
    const curve = new Float32Array(samples);
    const k = Math.max(0.1, amount);
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = ((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x));
    }
    return curve;
  }

  function createAudioGraph() {
    if (audioCtx) return true;
    if (audioInitFailed || !AudioContextClass) return false;

    try {
      const context = new AudioContextClass();
      const master = context.createGain();
      const sfxBus = context.createGain();
      const tailSend = context.createGain();
      const delay = context.createDelay(1.0);
      const feedback = context.createGain();
      const tailFilter = context.createBiquadFilter();
      const limiter = context.createDynamicsCompressor();
      const music = context.createGain();
      const buffer = createNoiseBuffer(context);

      // Short slapback/tail bus so explosions have room decay instead of cutting dry.
      delay.delayTime.value = 0.095;
      feedback.gain.value = 0.34;
      tailFilter.type = "lowpass";
      tailFilter.frequency.value = 1450;
      tailSend.gain.value = 0.42;

      tailSend.connect(delay);
      delay.connect(tailFilter);
      tailFilter.connect(feedback);
      feedback.connect(delay);

      limiter.threshold.value = -11;
      limiter.knee.value = 16;
      limiter.ratio.value = 9;
      limiter.attack.value = 0.003;
      limiter.release.value = 0.2;

      master.gain.value = muted ? 0 : 1;
      sfxBus.gain.value = sfxVolume;
      music.gain.value = musicVolume;

      sfxBus.connect(limiter);
      tailFilter.connect(limiter);
      limiter.connect(master);
      music.connect(master);
      master.connect(context.destination);

      audioCtx = context;
      masterGain = master;
      sfxGain = sfxBus;
      sfxTailSend = tailSend;
      sfxLimiter = limiter;
      musicGain = music;
      noiseBuffer = buffer;
      driveCurveLight = makeDistortionCurve(20);
      driveCurveHeavy = makeDistortionCurve(65);

      preloadConfiguredSamples();
      return true;
    } catch (err) {
      audioInitFailed = true;
      audioCtx = null;
      masterGain = null;
      sfxGain = null;
      sfxTailSend = null;
      sfxLimiter = null;
      musicGain = null;
      noiseBuffer = null;
      driveCurveLight = null;
      driveCurveHeavy = null;
      return false;
    }
  }

  function loadMuted() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch (err) {
      return false;
    }
  }

  function saveMuted(value) {
    try {
      window.localStorage.setItem(STORAGE_KEY, value ? "1" : "0");
    } catch (err) {
      // Ignore storage errors in private browsing.
    }
  }

  function createNoiseBuffer(context) {
    const length = Math.max(1, Math.floor(context.sampleRate * 2));
    const buffer = context.createBuffer(1, length, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function clamp(value, min, max, fallback) {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.max(min, Math.min(max, number));
  }

  function applyEnvelope(gainNode, start, duration, peak, attackOption, releaseOption) {
    const peakGain = Math.max(0.0001, peak);
    const attack = Math.max(0.0015, Math.min(attackOption == null ? 0.004 : attackOption, duration * 0.5));
    const release = Math.max(
      0.015,
      Math.min(releaseOption == null ? Math.max(0.08, duration * 0.55) : releaseOption, duration - attack)
    );

    gainNode.gain.setValueAtTime(0.0001, start);
    gainNode.gain.linearRampToValueAtTime(peakGain, start + attack);
    gainNode.gain.setValueAtTime(peakGain, start + Math.max(attack, duration - release));
    gainNode.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  }

  function attachDrive(node, drive) {
    if (!audioCtx || !drive) return node;
    const shaper = audioCtx.createWaveShaper();
    shaper.curve = drive === "heavy" ? driveCurveHeavy : driveCurveLight;
    shaper.oversample = "2x";
    node.connect(shaper);
    return shaper;
  }

  function sendToTail(node, amount) {
    if (!sfxTailSend || !amount) return;
    const sendGain = audioCtx.createGain();
    sendGain.gain.value = amount;
    node.connect(sendGain);
    sendGain.connect(sfxTailSend);
  }

  function tone(options) {
    if (!audioCtx) return;
    const opts = options || {};
    const now = audioCtx.currentTime;
    const start = opts.time == null ? now : Math.max(now, opts.time);
    const duration = Math.max(0.025, opts.duration == null ? opts.dur || 0.15 : opts.duration);
    const peak = opts.gain == null ? 0.12 : opts.gain;
    const destination = opts.destination || sfxGain || masterGain;

    const osc = audioCtx.createOscillator();
    osc.type = opts.type || "sine";
    osc.frequency.setValueAtTime(Math.max(20, opts.freq || 440), start);
    if (opts.endFreq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.endFreq), start + duration);
    }
    if (opts.detune) {
      osc.detune.setValueAtTime(opts.detune, start);
    }

    const gainNode = audioCtx.createGain();
    applyEnvelope(gainNode, start, duration, peak, opts.attack, opts.release);
    osc.connect(gainNode);

    let output = attachDrive(gainNode, opts.drive);
    if (opts.filterFreq) {
      const filter = audioCtx.createBiquadFilter();
      filter.type = opts.filterType || "lowpass";
      filter.frequency.setValueAtTime(Math.max(28, opts.filterFreq), start);
      if (opts.endFilterFreq) {
        filter.frequency.exponentialRampToValueAtTime(Math.max(28, opts.endFilterFreq), start + duration);
      }
      filter.Q.value = opts.q == null ? 0.9 : opts.q;
      output.connect(filter);
      output = filter;
    }

    if (!destination) return;
    output.connect(destination);
    if (opts.tail) sendToTail(output, opts.tail);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  }

  function noise(options) {
    if (!audioCtx || !noiseBuffer) return;
    const opts = options || {};
    const now = audioCtx.currentTime;
    const start = opts.time == null ? now : Math.max(now, opts.time);
    const duration = Math.max(0.025, opts.duration == null ? opts.dur || 0.15 : opts.duration);
    const peak = opts.gain == null ? 0.14 : opts.gain;
    const destination = opts.destination || sfxGain || masterGain;

    const source = audioCtx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = opts.filter || opts.filterType || "bandpass";
    filter.frequency.setValueAtTime(Math.max(35, opts.freq || 1000), start);
    if (opts.endFreq) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(35, opts.endFreq), start + duration);
    }
    filter.Q.value = opts.q == null ? 1.1 : opts.q;

    const gainNode = audioCtx.createGain();
    applyEnvelope(gainNode, start, duration, peak, opts.attack, opts.release);

    // Optional LFO for propeller/rotor chop or drill vibration.
    if (opts.chopRate) {
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.type = "sine";
      lfo.frequency.setValueAtTime(opts.chopRate, start);
      lfoGain.gain.value = Math.min(0.85, opts.chopDepth == null ? 0.55 : opts.chopDepth);
      lfo.connect(lfoGain);
      lfoGain.connect(gainNode.gain);
      lfo.start(start);
      lfo.stop(start + duration + 0.04);
    }

    source.connect(filter);
    filter.connect(gainNode);

    const output = attachDrive(gainNode, opts.drive);
    if (!destination) return;
    output.connect(destination);
    if (opts.tail) sendToTail(output, opts.tail);
    source.start(start, Math.random() * 1.2);
    source.stop(start + duration + 0.04);
  }

  function playSanitizerFlyby() {
    if (!audioCtx || !sfxGain) return;
    const now = audioCtx.currentTime;
    const dur = 1.35;

    // Propeller/engine rumble sweeping across the frame
    noise({
      time: now,
      dur,
      filter: "lowpass",
      freq: 260,
      endFreq: 520,
      gain: 0.42,
      drive: "heavy",
      chopRate: 19,
      chopDepth: 0.22,
      attack: 0.14,
      release: 0.45,
      tail: 0.25
    });

    // High-altitude turbine/jet whine
    tone({
      time: now + 0.06,
      dur: 1.15,
      freq: 920,
      endFreq: 540,
      type: "triangle",
      gain: 0.08,
      filterFreq: 1800,
      attack: 0.18,
      release: 0.4
    });

    // 5 staggered incoming droplet whistles
    for (let i = 0; i < 5; i++) {
      const t = now + 0.26 + i * 0.15;
      tone({
        time: t,
        dur: 0.34,
        freq: 2350 + i * 110,
        endFreq: 640,
        type: "sine",
        gain: 0.095,
        attack: 0.02,
        release: 0.16
      });
    }
  }

  function playSanitizerSalvoImpact() {
    if (!audioCtx || !sfxGain) return;
    const now = audioCtx.currentTime;
    for (let i = 0; i < 5; i++) {
      const t = now + i * 0.085;
      tone({
        time: t,
        dur: 0.28,
        freq: 155 - i * 12,
        endFreq: 34,
        type: "sine",
        gain: 0.44,
        drive: "heavy",
        tail: 0.45
      });
      noise({
        time: t,
        dur: 0.36,
        filter: "bandpass",
        freq: 2600,
        endFreq: 550,
        q: 1.3,
        gain: 0.38,
        drive: "light",
        tail: 0.5
      });
    }
  }

  function loadSampleBuffer(url) {
    if (!audioCtx || !url) return Promise.resolve(null);
    if (sampleBufferCache.has(url)) return Promise.resolve(sampleBufferCache.get(url));
    if (sampleLoadingCache.has(url)) return sampleLoadingCache.get(url);

    const promise = fetch(url)
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .then((buf) => (buf ? audioCtx.decodeAudioData(buf) : null))
      .then((decoded) => {
        if (decoded) sampleBufferCache.set(url, decoded);
        sampleLoadingCache.delete(url);
        return decoded || null;
      })
      .catch(() => {
        sampleLoadingCache.delete(url);
        return null;
      });

    sampleLoadingCache.set(url, promise);
    return promise;
  }

  function preloadConfiguredSamples() {
    Object.values(SOUND_FILES).forEach((url) => {
      if (url) loadSampleBuffer(url);
    });
  }

  function tryPlaySample(key, gainAmount) {
    const url = SOUND_FILES[key];
    if (!url || !audioCtx || !sfxGain) return false;
    const cached = sampleBufferCache.get(url);
    if (!cached) {
      loadSampleBuffer(url);
      return false;
    }
    const src = audioCtx.createBufferSource();
    const g = audioCtx.createGain();
    src.buffer = cached;
    src.playbackRate.value = 0.94 + Math.random() * 0.12;
    g.gain.value = gainAmount == null ? 0.95 : gainAmount;
    src.connect(g);
    g.connect(sfxGain);
    src.start();
    return true;
  }

  function playRecipe(recipe) {
    if (!audioCtx || !Array.isArray(recipe)) return;
    const baseTime = audioCtx.currentTime + 0.004;
    for (const step of recipe) {
      const time = baseTime + (step.t || 0);
      if (step.noise) {
        noise({
          time,
          dur: step.dur,
          gain: step.gain,
          filter: step.filter,
          freq: step.freq,
          endFreq: step.endFreq,
          q: step.q,
          drive: step.drive,
          chopRate: step.chopRate,
          chopDepth: step.chopDepth,
          attack: step.attack,
          release: step.release,
          tail: step.tail
        });
      } else {
        tone({
          time,
          freq: step.freq,
          endFreq: step.endFreq,
          type: step.type,
          dur: step.dur,
          gain: step.gain,
          drive: step.drive,
          attack: step.attack,
          release: step.release,
          filterFreq: step.filterFreq,
          endFilterFreq: step.endFilterFreq,
          filterType: step.filterType,
          q: step.q,
          tail: step.tail,
          destination: step.destination
        });
      }
    }
  }

  const UI_SOUNDS = {
    click: [
      { freq: 420, endFreq: 160, type: "triangle", dur: 0.055, gain: 0.14, drive: "light" },
      { noise: true, filter: "bandpass", freq: 1800, endFreq: 700, q: 2.2, dur: 0.035, gain: 0.08 }
    ],
    hover: [{ freq: 920, endFreq: 1180, type: "sine", dur: 0.032, gain: 0.045 }],
    select: [
      { freq: 340, endFreq: 680, type: "triangle", dur: 0.08, gain: 0.14, drive: "light" },
      { freq: 880, endFreq: 1320, type: "sine", dur: 0.06, gain: 0.08, t: 0.035 }
    ],
    tick: [{ freq: 520, endFreq: 310, type: "square", dur: 0.04, gain: 0.07, filterFreq: 1600 }]
  };

  function playUISound(kind) {
    if (!audioCtx || !unlocked || muted) return;
    playRecipe(UI_SOUNDS[kind] || UI_SOUNDS.click);
  }

  const WEAPON_SOUNDS = {
    "Acid Glob": {
      fire: [
        { freq: 240, endFreq: 680, type: "sine", dur: 0.09, gain: 0.24 },
        { freq: 620, endFreq: 140, type: "triangle", dur: 0.16, gain: 0.22, t: 0.06 },
        { noise: true, filter: "bandpass", freq: 1500, endFreq: 480, q: 3.0, dur: 0.18, gain: 0.18 }
      ],
      explode: [
        { freq: 135, endFreq: 32, type: "sine", dur: 0.42, gain: 0.5, drive: "heavy", tail: 0.45 },
        { noise: true, filter: "lowpass", freq: 2200, endFreq: 220, dur: 0.48, gain: 0.46, drive: "light", tail: 0.45 }
      ]
    },
    "Disinfectant Grenade": {
      fire: [
        { freq: 180, endFreq: 55, type: "triangle", dur: 0.14, gain: 0.3, drive: "light" },
        { noise: true, filter: "highpass", freq: 1900, dur: 0.09, gain: 0.2 }
      ],
      bounce: [
        { freq: 420, endFreq: 190, type: "square", dur: 0.08, gain: 0.2, filterFreq: 1800 },
        { noise: true, filter: "bandpass", freq: 1600, q: 4.0, dur: 0.06, gain: 0.16 }
      ],
      explode: [
        { freq: 145, endFreq: 26, type: "sine", dur: 0.62, gain: 0.65, drive: "heavy", tail: 0.55 },
        { noise: true, filter: "lowpass", freq: 3600, endFreq: 120, dur: 0.68, gain: 0.6, drive: "heavy", tail: 0.55 },
        { noise: true, filter: "highpass", freq: 2800, endFreq: 1200, dur: 0.35, gain: 0.25, t: 0.06 }
      ]
    },
    "Spore Cluster": {
      fire: [
        { freq: 300, endFreq: 860, type: "triangle", dur: 0.11, gain: 0.22 },
        { noise: true, filter: "bandpass", freq: 2200, q: 2.5, dur: 0.08, gain: 0.14 }
      ],
      explode: [
        { freq: 190, endFreq: 48, type: "sawtooth", dur: 0.24, gain: 0.32, drive: "light", filterFreq: 1400, tail: 0.35 },
        { noise: true, filter: "bandpass", freq: 1800, endFreq: 550, q: 2.0, dur: 0.24, gain: 0.34, tail: 0.35 },
        { freq: 620, endFreq: 1180, type: "sine", dur: 0.06, gain: 0.12, t: 0.05 },
        { freq: 780, endFreq: 1380, type: "sine", dur: 0.06, gain: 0.11, t: 0.11 },
        { freq: 540, endFreq: 980, type: "sine", dur: 0.06, gain: 0.1, t: 0.17 }
      ]
    },
    "Bleach Sniper": {
      fire: [
        { freq: 520, endFreq: 140, type: "sawtooth", dur: 0.14, gain: 0.34, drive: "heavy", filterFreq: 2800, endFilterFreq: 750, q: 2.8 },
        { noise: true, filter: "bandpass", freq: 2400, endFreq: 820, q: 2.4, dur: 0.16, gain: 0.36, drive: "light" }
      ],
      explode: [
        { freq: 175, endFreq: 40, type: "triangle", dur: 0.24, gain: 0.38, drive: "light", tail: 0.35 },
        { noise: true, filter: "lowpass", freq: 2300, endFreq: 240, dur: 0.26, gain: 0.36, tail: 0.3 }
      ]
    },
    "Sneeze Blast": {
      fire: [
        { freq: 260, endFreq: 690, type: "sawtooth", dur: 0.11, gain: 0.18, filterFreq: 1100, attack: 0.02 },
        { noise: true, filter: "bandpass", freq: 850, endFreq: 3600, q: 0.9, dur: 0.32, gain: 0.54, drive: "light", t: 0.1, tail: 0.35 },
        { freq: 150, endFreq: 38, type: "sine", dur: 0.38, gain: 0.48, drive: "heavy", t: 0.11 }
      ]
    },
    "Soap Bar Bomb": {
      fire: [
        { freq: 125, endFreq: 40, type: "sine", dur: 0.24, gain: 0.38 },
        { freq: 880, endFreq: 1340, type: "sine", dur: 0.09, gain: 0.09, t: 0.02 }
      ],
      bounce: [
        { freq: 210, endFreq: 92, type: "sine", dur: 0.15, gain: 0.34 },
        { freq: 740, endFreq: 520, type: "triangle", dur: 0.08, gain: 0.1, t: 0.01 }
      ],
      explode: [
        { freq: 95, endFreq: 20, type: "sine", dur: 0.78, gain: 0.74, drive: "heavy", tail: 0.65 },
        { noise: true, filter: "lowpass", freq: 2900, endFreq: 100, dur: 0.76, gain: 0.66, drive: "heavy", tail: 0.65 }
      ]
    },
    "Sanitizer Strike": {
      fire: [], // Handled directly by playSanitizerFlyby()
      explode: [] // Handled directly by playSanitizerSalvoImpact()
    },
    "Bleach Puddle": {
      fire: [
        { freq: 240, endFreq: 110, type: "triangle", dur: 0.18, gain: 0.24 },
        { noise: true, filter: "bandpass", freq: 1400, endFreq: 520, q: 2.8, dur: 0.18, gain: 0.2 }
      ],
      explode: [
        { freq: 155, endFreq: 36, type: "sawtooth", dur: 0.38, gain: 0.44, drive: "heavy", filterFreq: 1400, tail: 0.45 },
        { noise: true, filter: "bandpass", freq: 1650, endFreq: 340, q: 2.6, dur: 0.42, gain: 0.44, drive: "light", tail: 0.45 }
      ]
    },
    "Teleport": {
      fire: [
        { freq: 380, endFreq: 960, type: "sine", dur: 0.22, gain: 0.22, tail: 0.35 },
        { noise: true, filter: "bandpass", freq: 1200, endFreq: 2800, q: 1.6, dur: 0.28, gain: 0.2, tail: 0.35 }
      ],
      explode: [
        { freq: 740, endFreq: 280, type: "triangle", dur: 0.24, gain: 0.22, tail: 0.4 },
        { noise: true, filter: "bandpass", freq: 2100, endFreq: 700, q: 1.8, dur: 0.22, gain: 0.18, tail: 0.35 }
      ]
    },
    "Mega-Sneeze Finisher": {
      fire: [
        { freq: 180, endFreq: 980, type: "sawtooth", dur: 0.24, gain: 0.22, filterFreq: 1800, attack: 0.04 },
        { noise: true, filter: "bandpass", freq: 650, endFreq: 4200, q: 0.8, dur: 0.46, gain: 0.58, drive: "heavy", t: 0.12, tail: 0.4 }
      ],
      bounce: [
        { freq: 170, endFreq: 75, type: "triangle", dur: 0.18, gain: 0.34, drive: "light" },
        { noise: true, filter: "bandpass", freq: 1200, q: 2.5, dur: 0.14, gain: 0.22 }
      ],
      explode: [
        { freq: 72, endFreq: 18, type: "sine", dur: 0.98, gain: 0.85, drive: "heavy", tail: 0.8 },
        { noise: true, filter: "lowpass", freq: 3900, endFreq: 90, dur: 0.95, gain: 0.76, drive: "heavy", tail: 0.8 }
      ]
    },
    "Solvent Lance": {
      fire: [
        { freq: 140, endFreq: 210, type: "sawtooth", dur: 0.65, gain: 0.32, drive: "heavy", filterFreq: 1850, q: 2.4 },
        { noise: true, filter: "bandpass", freq: 2600, endFreq: 1500, q: 2.0, dur: 0.68, gain: 0.34, drive: "light", chopRate: 28, chopDepth: 0.35 }
      ]
    },
    "Bio-Gel Bridge": {
      fire: [
        { freq: 210, endFreq: 480, type: "triangle", dur: 0.16, gain: 0.24 },
        { noise: true, filter: "bandpass", freq: 1100, endFreq: 420, q: 2.2, dur: 0.14, gain: 0.16 }
      ],
      explode: [
        { freq: 165, endFreq: 52, type: "sine", dur: 0.38, gain: 0.4, drive: "light", tail: 0.35 },
        { noise: true, filter: "bandpass", freq: 1400, endFreq: 280, q: 3.4, dur: 0.36, gain: 0.36 }
      ]
    },
    "Snot Mine": {
      fire: [
        { freq: 200, endFreq: 95, type: "triangle", dur: 0.16, gain: 0.25 },
        { noise: true, filter: "bandpass", freq: 1100, endFreq: 420, q: 3.0, dur: 0.16, gain: 0.22 }
      ],
      explode: [
        { freq: 130, endFreq: 28, type: "sine", dur: 0.56, gain: 0.62, drive: "heavy", tail: 0.55 },
        { noise: true, filter: "lowpass", freq: 2600, endFreq: 160, dur: 0.58, gain: 0.56, drive: "heavy", tail: 0.55 }
      ]
    },
    "Dust Bunny": {
      fire: [
        { freq: 260, endFreq: 740, type: "triangle", dur: 0.16, gain: 0.24 },
        { noise: true, filter: "highpass", freq: 2200, dur: 0.1, gain: 0.09 }
      ],
      bounce: [
        { freq: 340, endFreq: 860, type: "sine", dur: 0.14, gain: 0.24 },
        { freq: 1120, endFreq: 780, type: "sine", dur: 0.08, gain: 0.09, t: 0.04 }
      ],
      explode: [
        { noise: true, filter: "bandpass", freq: 950, endFreq: 320, q: 1.4, dur: 0.16, gain: 0.28 },
        { freq: 115, endFreq: 26, type: "sine", dur: 0.64, gain: 0.62, drive: "heavy", t: 0.08, tail: 0.55 },
        { noise: true, filter: "lowpass", freq: 2600, endFreq: 120, dur: 0.62, gain: 0.56, drive: "heavy", t: 0.08, tail: 0.55 }
      ]
    }
  };

  const recentWeaponSoundAt = new Map();

  function playWeaponSound(weaponName, phase) {
    if (!audioCtx || !unlocked || muted) return;
    const soundPhase = phase || "fire";
    const nowMs = performance.now();
    const key = weaponName + "|" + soundPhase;

    if (weaponName === "Sanitizer Strike") {
      if (soundPhase === "fire") {
        if (nowMs - (recentWeaponSoundAt.get(key) || -2000) < 300) return;
        recentWeaponSoundAt.set(key, nowMs);
        if (!tryPlaySample(key, 1.0)) playSanitizerFlyby();
        return;
      }
      if (soundPhase === "explode") {
        if (nowMs - (recentWeaponSoundAt.get(key) || -2000) < 220) return;
        recentWeaponSoundAt.set(key, nowMs);
        if (!tryPlaySample(key, 1.0)) playSanitizerSalvoImpact();
        return;
      }
    }

    const entry = WEAPON_SOUNDS[weaponName];
    const recipe = entry && entry[soundPhase];
    if (!recipe) return;

    if (nowMs - (recentWeaponSoundAt.get(key) || -1000) < 40) return;
    recentWeaponSoundAt.set(key, nowMs);

    if (tryPlaySample(key, soundPhase === "explode" ? 1.0 : 0.92)) return;
    playRecipe(recipe);
  }

  function playMusicBass(freq, time, strength) {
    tone({
      time,
      freq,
      type: "sawtooth",
      duration: 0.34,
      gain: 0.075 * strength,
      attack: 0.012,
      release: 0.18,
      drive: "light",
      filterFreq: 360,
      endFilterFreq: 140,
      destination: musicGain
    });
    tone({
      time,
      freq: freq * 0.5,
      type: "sine",
      duration: 0.42,
      gain: 0.11 * strength,
      attack: 0.015,
      release: 0.24,
      destination: musicGain
    });
  }

  function playMusicMelody(freq, time) {
    tone({
      time,
      freq,
      type: "triangle",
      duration: 0.26,
      gain: 0.055,
      attack: 0.012,
      release: 0.18,
      filterFreq: 1650,
      destination: musicGain
    });
  }

  function playMusicPulse(bar, time) {
    const pulseNotes = [1174.7, 1046.5, 1396.9, 1046.5];
    tone({
      time,
      freq: pulseNotes[bar % pulseNotes.length],
      type: "sine",
      duration: 0.06,
      gain: 0.018,
      attack: 0.005,
      release: 0.045,
      destination: musicGain
    });
  }

  function scheduleMusicStep(step, time) {
    const bar = Math.floor(step / 8) % MUSIC_BASS_ROOTS.length;
    const beat = step % 8;
    const root = MUSIC_BASS_ROOTS[bar];

    if (beat === 0 || beat === 3 || beat === 4 || beat === 6) {
      playMusicBass(root, time, beat === 0 ? 1.05 : beat === 4 ? 0.85 : 0.72);
    }
    const melody = MUSIC_MELODY[step % MUSIC_MELODY.length];
    if (melody) playMusicMelody(melody, time);
    if (beat === 2 || beat === 6) playMusicPulse(bar, time);
  }

  function scheduleMusic() {
    if (!audioCtx || audioCtx.state !== "running") return;
    const now = audioCtx.currentTime;
    if (nextMusicTime < now - 0.1) nextMusicTime = now + 0.05;
    while (nextMusicTime < now + 0.2) {
      scheduleMusicStep(musicStep, nextMusicTime);
      nextMusicTime += MUSIC_STEP_DURATION;
      musicStep = (musicStep + 1) % MUSIC_LOOP_STEPS;
    }
  }

  function startMusic() {
    if (!audioCtx || musicStarted) return;
    musicStarted = true;

    if (MUSIC_FILE) {
      try {
        if (!musicElement) {
          musicElement = new Audio(MUSIC_FILE);
          musicElement.loop = true;
          musicElement.preload = "auto";
          musicMediaSource = audioCtx.createMediaElementSource(musicElement);
          musicMediaSource.connect(musicGain);
        }
        const playPromise = musicElement.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {});
        }
        return;
      } catch (err) {
        musicElement = null;
        musicMediaSource = null;
      }
    }

    nextMusicTime = audioCtx.currentTime + 0.08;
    musicStep = 0;
    musicTimer = window.setInterval(scheduleMusic, 70);
    scheduleMusic();
  }

  function unlockAudio() {
    if (!createAudioGraph()) return;
    if (audioCtx.state !== "running") {
      const resumePromise = audioCtx.resume();
      if (resumePromise && typeof resumePromise.catch === "function") {
        resumePromise.catch(() => {});
      }
    }
    if (!unlocked) {
      unlocked = true;
      startMusic();
    }
  }

  function syncToggleButtons() {
    const label = muted ? "Unmute" : "Mute";
    document.querySelectorAll("[data-audio-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(muted));
      button.setAttribute("aria-label", muted ? "Unmute sound" : "Mute sound");
      button.classList.toggle("muted", muted);
      const labelEl = button.querySelector("[data-audio-label]");
      if (labelEl) {
        labelEl.textContent = label;
      } else {
        button.textContent = label;
      }
    });
  }

  function setMuted(value) {
    muted = !!value;
    saveMuted(muted);
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setTargetAtTime(muted ? 0 : 1, now, 0.025);
    }
    syncToggleButtons();
  }

  function toggleMute() {
    setMuted(!muted);
    return muted;
  }

  function setSfxVolume(value) {
    sfxVolume = clamp(value, 0, 2, SFX_VOLUME);
    if (audioCtx && sfxGain) {
      sfxGain.gain.setTargetAtTime(sfxVolume, audioCtx.currentTime, 0.02);
    }
  }

  function setMusicVolume(value) {
    musicVolume = clamp(value, 0, 2, MUSIC_VOLUME);
    if (audioCtx && musicGain) {
      musicGain.gain.setTargetAtTime(musicVolume, audioCtx.currentTime, 0.02);
    }
  }

  function interactiveFrom(target) {
    if (!target || typeof target.closest !== "function") return null;
    return target.closest("button, [role='button'], input[type='range']");
  }

  function handlePointerOver(event) {
    if (event.pointerType === "touch") return;
    const target = interactiveFrom(event.target);
    if (!target || target.disabled) return;
    if (event.relatedTarget && target.contains(event.relatedTarget)) return;
    if (target === hoverTarget) return;
    const now = performance.now();
    if (now - lastHoverTime < 35) return;
    hoverTarget = target;
    lastHoverTime = now;
    playUISound("hover");
  }

  function handlePointerOut(event) {
    const target = interactiveFrom(event.target);
    if (!target || target !== hoverTarget) return;
    if (!event.relatedTarget || !target.contains(event.relatedTarget)) {
      hoverTarget = null;
    }
  }

  function handleFocusIn(event) {
    const target = interactiveFrom(event.target);
    if (!target || target.disabled || target === hoverTarget) return;
    hoverTarget = target;
    lastHoverTime = performance.now();
    playUISound("hover");
  }

  function handleRangeInput(event) {
    const target = event.target;
    if (!target || target.type !== "range") return;
    const now = performance.now();
    if (now - lastTickTime < 55) return;
    lastTickTime = now;
    playUISound("tick");
  }

  function handleClick(event) {
    if (!event.target || typeof event.target.closest !== "function") return;
    const button = event.target.closest("button, [role='button']");
    if (!button || button.disabled) return;
    if (button.matches("[data-audio-toggle]")) {
      const wasMuted = muted;
      setMuted(!muted);
      if (wasMuted) playUISound("click");
      return;
    }
    if (button.matches("[data-menu-mode], [data-menu-squad], [data-menu-map]")) return;
    playUISound("click");
  }

  function handleUnlockGesture(event) {
    if (event && event.isTrusted === false) return;
    unlockAudio();
  }

  function bindAudioEvents() {
    ["pointerdown", "touchstart", "mousedown", "keydown", "click"].forEach((eventName) => {
      document.addEventListener(eventName, handleUnlockGesture, { capture: true, passive: true });
    });
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("pointerout", handlePointerOut);
    document.addEventListener("focusin", handleFocusIn);
    document.addEventListener("input", handleRangeInput);
    document.addEventListener("click", handleClick);
    syncToggleButtons();
  }

  function getState() {
    const supported = !!AudioContextClass;
    return {
      supported,
      contextState: audioCtx ? audioCtx.state : supported ? (audioInitFailed ? "unavailable" : "uninitialized") : "unsupported",
      unlocked,
      muted,
      musicStarted,
      musicMode: MUSIC_FILE ? "file" : "procedural",
      sfxVolume,
      musicVolume,
      weaponSoundCount: Object.keys(WEAPON_SOUNDS).length
    };
  }

  window.GameAudio = {
    playUISound,
    playWeaponSound,
    unlock: unlockAudio,
    toggleMute,
    setMuted,
    isMuted: () => muted,
    setSfxVolume,
    setMusicVolume,
    getState
  };
  window.playWeaponSound = playWeaponSound;
  window.playUISound = playUISound;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindAudioEvents);
  } else {
    bindAudioEvents();
  }
})();