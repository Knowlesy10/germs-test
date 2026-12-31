// =============================================================================
// GERMS — CORE GAME LOOP, SQUADS, TURN FLOW, HUD & INPUT
// Viewport: VIEW_W x VIEW_H (1920x1080) | World: WIDTH x HEIGHT (2880x1620)
// Camera logic lives in camera.js | Weapon logic lives in weapons.js
// =============================================================================
const canvas = document.getElementById("game");
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const ctx = canvas.getContext("2d");

const hudEl = document.getElementById("hud");
const hudSideLeft = document.getElementById("hud-side-left");
const hudSideRight = document.getElementById("hud-side-right");
const hudCenterTeam = document.getElementById("hud-center-team");
const hudWeaponDock = document.getElementById("hud-weapon-dock");
const turnTimerWrap = document.getElementById("turn-timer-wrap");
const turnTimerEl = document.getElementById("turn-timer");
const timerTeamLabel = document.getElementById("timer-team-label");
const timerProgressEl = document.getElementById("timer-progress");
const fullscreenBtn = document.getElementById("fullscreen-btn");
const pauseBtn = document.getElementById("pause-btn");
const pauseOverlay = document.getElementById("pause-overlay");
const resumeBtn = document.getElementById("resume-btn");

const changeWeaponBtn = document.getElementById("change-weapon-btn");
const mcWeaponBtn = document.getElementById("mc-weapon-btn");
const equippedDot = document.getElementById("equipped-dot");
const equippedName = document.getElementById("equipped-name");
const equippedAmmo = document.getElementById("equipped-ammo");

const inventoryOverlay = document.getElementById("inventory-overlay");
const inventoryGrid = document.getElementById("inventory-grid");
const inventoryCloseBtn = document.getElementById("inventory-close-btn");

const gameOverOverlay = document.getElementById("game-over-overlay");
const winnerText = document.getElementById("winner-text");
const restartBtn = document.getElementById("restart-btn");

// =============================================================================
// GAME STATE
// =============================================================================
let gameMode = "ai";
let squadPreset = "3each";
let playerCount = 2; // 2..5 teams/players
let aiDifficulty = 2; // 1 (Easy) .. 4 (Sniper)

// States: "AIMING" | "CHARGING" | "RETREAT" | "AI_THINKING" | "PROJECTILE" | "SETTLING" | "GAME_OVER"
let gameState = "AIMING";
let isPaused = false;
let teams = [];
let germs = [];
let activeTeam = 0;
let activeGerm = null;
let teamCursors = [];

let teamAmmo = [];
let selectedWeapons = [];
let isInventoryOpen = false;
let cellDivisionUsed = [];

function getMatchTeamCount() {
  const n = Math.round(Number(playerCount));
  return Math.max(2, Math.min(5, Number.isFinite(n) ? n : 2));
}

function getSquadOptionsForPlayers() {
  return [
    { id: "1each", title: "1 Germ", desc: "1 germ per player" },
    { id: "2each", title: "2 Germs", desc: "2 germs per player" },
    { id: "3each", title: "3 Germs", desc: "3 germs per player" }
  ];
}

function normalizeSquadPresetForPlayers() {
  const options = getSquadOptionsForPlayers();
  if (!options.some((opt) => opt.id === squadPreset)) {
    squadPreset = "3each";
  }
}

function getMatchSquadCounts() {
  const count = getMatchTeamCount();
  normalizeSquadPresetForPlayers();
  const preset = SQUAD_PRESETS[squadPreset] || SQUAD_PRESETS["3each"];
  return Array.from({ length: count }, (_, i) => preset[i] ?? preset[0] ?? 3);
}

let projectiles = [];
let particles = [];
let floatingTexts = [];
let bgSpores = [];

let turnTimeLeft = TURN_TIME_LIMIT;
let lastShownTimer = TURN_TIME_LIMIT;

// Raw mouse position in viewport canvas pixels + converted world position
let mouseCanvasX = VIEW_W / 2;
let mouseCanvasY = VIEW_H / 2;
let mouseX = WIDTH / 2;
let mouseY = HEIGHT / 2;
let joystickAimAngle = null;
let isCharging = false;
let chargePower = 0;

let lastFocusX = WIDTH / 2;
let lastFocusY = HEIGHT / 2;

// AI state machine
let aiPlan = null;
let aiPhase = "idle"; // "preparing" | "moving" | "aiming" | "charging"
let aiTimer = 0;
let aiThinkDuration = 2.0; // Randomized 1.0..5.0s per AI turn
let aiMove = null; // { dir, targetX, elapsed } while repositioning
let aiSkipGel = false; // True after a free-action gel shot so the bot doesn't chain more
let aiSkipMove = false; // True after a free-action gel shot (movement already spent this turn)

let settleTimer = 0;
let settleElapsed = 0;
let shakeTime = 0;
let shakeDuration = 0;
let shakeStrength = 0;
let elapsedTime = 0;

const keys = { left: false, right: false };

// =============================================================================
// HELPERS & BACKGROUND
// =============================================================================
function initBgSpores() {
  bgSpores = [];
  for (let i = 0; i < 52; i++) {
    bgSpores.push({
      x: Math.random() * WIDTH,
      y: Math.random() * (WATER_Y - 40),
      r: 4 + Math.random() * 14,
      speedY: 6 + Math.random() * 14,
      drift: Math.random() * Math.PI * 2,
      alpha: 0.03 + Math.random() * 0.05
    });
  }
}

function isCurrentTurnAI() {
  return gameMode === "ai" && activeTeam > 0;
}

function getTeamDisplayName(teamId, short = false) {
  const palette = TEAM_COLORS[teamId] || TEAM_COLORS[0];
  const colorName = palette.colorName || "Green";
  if (teamId === 0) {
    return short ? "Player 1" : `Player 1 (${colorName})`;
  }
  if (gameMode === "ai") {
    return short ? `AI ${teamId}` : `AI ${teamId} (${colorName})`;
  }
  const playerNumber = teamId + 1;
  return short ? `Player ${playerNumber}` : `Player ${playerNumber} (${colorName})`;
}

function drawRoundRectPath(context, x, y, w, h, r) {
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + w - r, y);
  context.quadraticCurveTo(x + w, y, x + w, y + r);
  context.lineTo(x + w, y + h - r);
  context.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  context.lineTo(x + r, y + h);
  context.quadraticCurveTo(x, y + h, x, y + h - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

// =============================================================================
// GERMS, SQUADS & TURN ROTATION
// =============================================================================
function createGerm(teamId, slotIndex, spawnX) {
  const surfaceY = findSurfaceY(spawnX);
  const palette = TEAM_COLORS[teamId] || TEAM_COLORS[0];
  const onLeftSide = spawnX < WIDTH / 2;
  return {
    team: teamId,
    slot: slotIndex,
    x: spawnX,
    y: surfaceY - GERM_RADIUS - 1,
    vx: 0,
    vy: 0,
    hp: GERM_MAX_HP,
    maxHp: GERM_MAX_HP,
    alive: true,
    facing: onLeftSide ? 1 : -1,
    bodyColor: palette.body,
    darkColor: palette.dark,
    aimAngle: onLeftSide ? -Math.PI / 4 : (-3 * Math.PI) / 4,
    wobbleOffset: Math.random() * Math.PI * 2
  };
}

function getNextAliveTeam(fromTeam) {
  const count = teams.length;
  for (let step = 1; step <= count; step++) {
    const id = (fromTeam + step) % count;
    if (teams[id] && teams[id].some((g) => g.alive)) return id;
  }
  return fromTeam;
}

function pickNextAliveGerm(teamId) {
  const squad = teams[teamId];
  const len = squad.length;
  const start = teamCursors[teamId] % len;

  for (let step = 0; step < len; step++) {
    const idx = (start + step) % len;
    if (squad[idx].alive) {
      teamCursors[teamId] = (idx + 1) % len;
      return squad[idx];
    }
  }
  return null;
}

let wind = 0;
let windTrendDir = 1;         // +1 climbing toward peak, -1 easing back down
let windTrendStepsLeft = 0;   // Turns remaining in the current ramp
let windPeakStep = 8;         // Target magnitude (6..10) for the current swell

function rollWind(isIntro = false) {
  if (isIntro) {
    const startStep = Math.floor(Math.random() * 7) - 3; // -3..+3 calm opener
    wind = startStep / 10;
    windTrendDir = startStep >= 0 ? 1 : -1;
    windTrendStepsLeft = 3;
    windPeakStep = 7 + Math.floor(Math.random() * 4); // 7..10
    return;
  }

  let currentStep = Math.round(wind * 10);

  // Start a new ~3-turn swell whenever we finish a ramp or hit calm/opposite sign
  if (windTrendStepsLeft <= 0) {
    windPeakStep = 6 + Math.floor(Math.random() * 5); // 6..10
    windTrendStepsLeft = 3;

    if (currentStep === 0) {
      windTrendDir = Math.random() < 0.5 ? -1 : 1;
    } else if (Math.abs(currentStep) >= windPeakStep - 1) {
      // At or near the peak: ease back toward 0 over ~3 turns
      windTrendDir = currentStep > 0 ? -1 : 1;
    } else {
      // Mid-range: climb to peak first, or reverse if already falling
      windTrendDir = currentStep > 0 ? 1 : -1;
    }
  }

  const targetStep =
    windTrendDir > 0
      ? Math.min(10, Math.max(currentStep + 1, windPeakStep))
      : 0;

  const remaining = Math.max(1, windTrendStepsLeft);
  const delta = targetStep - currentStep;
  // Spread the remaining climb/decay evenly across the remaining turns
  const stepChange =
    Math.abs(delta) <= 1
      ? delta
      : Math.sign(delta) * Math.max(1, Math.round(delta / remaining));

  currentStep = Math.max(-10, Math.min(10, currentStep + stepChange));
  wind = currentStep / 10;
  windTrendStepsLeft -= 1;

  // Once back at 0 (or hitting the ±10 ceiling), queue the next swell cleanly
  if (currentStep === 0) {
    windTrendStepsLeft = 0;
  } else if (Math.abs(currentStep) >= 10 && windTrendDir === Math.sign(currentStep)) {
    windTrendDir = -Math.sign(currentStep);
    windTrendStepsLeft = 3;
  }
}

function findCellDivisionSpawnX(germ) {
  const offsets = [48, -48, 84, -84, 120, -120];
  for (const off of offsets) {
    const candidateX = Math.max(GERM_RADIUS + 16, Math.min(WIDTH - GERM_RADIUS - 16, germ.x + off));
    const surfaceY = findSurfaceY(candidateX);
    const candidateY = surfaceY - GERM_RADIUS - 1;
    if (candidateY < WATER_Y - 24 && !isSolid(candidateX, candidateY)) {
      const crowded = germs.some(
        (g) => g.alive && Math.hypot(g.x - candidateX, g.y - candidateY) < GERM_RADIUS * 2.2
      );
      if (!crowded) return candidateX;
    }
  }
  return null;
}

function tryTriggerCellDivision(teamId, germ) {
  if (!germ || !germ.alive) return false;
  if (cellDivisionUsed[teamId]) return false;
  if (germ.hp >= germ.maxHp * 0.2) return false;

  const spawnX = findCellDivisionSpawnX(germ);
  if (spawnX == null) return false;

  const squad = teams[teamId];
  const clone = createGerm(teamId, squad.length, spawnX);
  clone.hp = clone.maxHp;
  clone.facing = germ.facing;
  clone.aimAngle = germ.aimAngle;

  squad.push(clone);
  germs.push(clone);
  cellDivisionUsed[teamId] = true;

  spawnAcidBurst(clone.x, clone.y, germ.bodyColor, 14);
  floatingTexts.push({
    x: clone.x,
    y: clone.y - GERM_RADIUS - 28,
    text: "CELL DIVISION!",
    color: "#86efac",
    life: 1.4,
    maxLife: 1.4
  });

  return true;
}

function beginTurn(teamId, isIntro = false) {
  const next = pickNextAliveGerm(teamId);
  if (!next) return;

  closeInventory();
  resetWeaponState();
  activeTeam = teamId;
  activeGerm = next;
  tryTriggerCellDivision(teamId, activeGerm);
  lastFocusX = activeGerm.x;
  lastFocusY = activeGerm.y - 48;
  startAutoTurnCamera(isIntro);
  ensureValidWeaponSelected();
  rollWind(isIntro);

  turnTimeLeft = TURN_TIME_LIMIT;
  lastShownTimer = TURN_TIME_LIMIT;
  isCharging = false;
  chargePower = 0;
  keys.left = false;
  keys.right = false;

  for (const g of teams[teamId]) {
    g.aiGelCooldown = Math.max(0, (g.aiGelCooldown || 0) - 1);
  }

  aiMove = null;
  aiSkipGel = false;
  aiSkipMove = false;
  aiPlan = null;
  aiPhase = "idle";

  if (isCurrentTurnAI()) {
    gameState = "AI_THINKING";
    aiPhase = "preparing";
    aiTimer = 0;
    aiThinkDuration = 1.0 + Math.random() * 4.0; // 1–5 seconds
  } else {
    gameState = "AIMING";
  }

  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function restartGame() {
  isPaused = false;
  closeInventory();
  if (typeof resetMatchWeaponState === "function") {
    resetMatchWeaponState();
  } else {
    resetWeaponState();
    if (typeof bioGelPads !== "undefined") {
      bioGelPads.length = 0;
    }
  }
  generateTerrain();

  const teamCount = getMatchTeamCount();
  updateMatchBarUI();
  const squadCounts = getMatchSquadCounts();
  playerCount = teamCount;
  cellDivisionUsed = Array.from({ length: teamCount }, () => false);

  teams = [];
  for (let teamId = 0; teamId < teamCount; teamId++) {
    const squadCount = squadCounts[teamId] || 1;
    const spawnXs = getTeamSpawnXs(teamId, teamCount, squadCount);
    teams.push(spawnXs.map((x, idx) => createGerm(teamId, idx, x)));
  }
  germs = teams.flat();

  teamCursors = Array.from({ length: teamCount }, () => 0);
  teamAmmo = Array.from({ length: teamCount }, () => WEAPONS.map((w) => w.startAmmo));
  selectedWeapons = Array.from({ length: teamCount }, () => 0);

  projectiles = [];
  particles = [];
  floatingTexts = [];
  settleTimer = 0;
  settleElapsed = 0;
  shakeTime = 0;
  shakeDuration = 0;
  shakeStrength = 0;
  deathCamTimer = 0;
  aiMove = null;

  gameOverOverlay.classList.remove("visible");
  beginTurn(0, true);
  updatePauseUI();
}

function updatePauseUI() {
  pauseBtn.disabled = gameState === "GAME_OVER";
  pauseBtn.classList.toggle("paused", isPaused);
  pauseBtn.setAttribute("aria-pressed", String(isPaused));
  pauseBtn.setAttribute("aria-label", isPaused ? "Resume game" : "Pause game");
  pauseOverlay.classList.toggle("visible", isPaused);
  pauseOverlay.setAttribute("aria-hidden", String(!isPaused));
  document.body.classList.toggle("is-paused", isPaused);
}

function setPaused(paused) {
  paused = !!paused;
  if (paused && gameState === "GAME_OVER") return;
  if (isPaused === paused) return;

  isPaused = paused;

  if (isPaused) {
    closeInventory();
    keys.left = false;
    keys.right = false;
    isPanning = false;
    if (gameState === "CHARGING" && !isCurrentTurnAI()) {
      isCharging = false;
      chargePower = 0;
      gameState = "AIMING";
    }
  } else {
    lastTime = performance.now();
    accumulator = 0;
  }

  updatePauseUI();
  updateWeaponBar();
  updateCursorLock();
}

function togglePause() {
  setPaused(!isPaused);
}

function isGermGrounded(germ) {
  const footY = germ.y + GERM_RADIUS + 1;
  return (
    isSolid(germ.x, footY) ||
    isSolid(germ.x - 6, footY) ||
    isSolid(germ.x + 6, footY)
  );
}

// Shared one-tick ground crawl used by both the human and the AI.
// allowLedgeFall: humans may step off ledges (physics drops them); AI refuses.
function crawlGermStep(germ, dir, allowLedgeFall = false) {
  const nextX = Math.max(
    GERM_RADIUS,
    Math.min(WIDTH - GERM_RADIUS, germ.x + dir * MOVE_SPEED)
  );
  if (nextX === germ.x) return false;

  const footY = germ.y + GERM_RADIUS;

  if (!isSolid(nextX, footY)) {
    let drop = -1;
    for (let d = 1; d <= 10; d++) {
      if (isSolid(nextX, germ.y + GERM_RADIUS + d)) {
        drop = d;
        break;
      }
    }
    if (drop >= 0) {
      germ.x = nextX;
      germ.y += drop - 1;
      return true;
    }
    if (!allowLedgeFall) return false;
    germ.x = nextX;
    return true;
  }

  for (let s = 1; s <= MAX_STEP_HEIGHT; s++) {
    if (!isSolid(nextX, footY - s) && !isSolid(nextX, footY - s - GERM_RADIUS)) {
      germ.x = nextX;
      germ.y -= s;
      return true;
    }
  }
  return false;
}

function jumpActiveGerm() {
  if (isPaused || (gameState !== "AIMING" && gameState !== "RETREAT") || isCurrentTurnAI() || isInventoryOpen) return;
  if (!activeGerm || !activeGerm.alive || !isGermGrounded(activeGerm)) return;

  cancelAutoCamera();
  camMode = "follow";
  let dir = 0;
  if (keys.left) dir -= 1;
  if (keys.right) dir += 1;

  if (dir !== 0) {
    activeGerm.vx = dir * JUMP_HORIZ_SPEED;
    activeGerm.facing = dir;
  } else {
    const aimDir = Math.cos(activeGerm.aimAngle) >= 0 ? 1 : -1;
    activeGerm.vx = aimDir * 1.4;
    activeGerm.facing = aimDir;
  }

  activeGerm.y -= 2;
  activeGerm.vy = JUMP_SPEED;
}

// =============================================================================
// HUD, INVENTORY POPOVER & EQUIPPED WEAPON BUTTON
// =============================================================================
function updateCursorLock() {
  const locked =
    isPaused ||
    isInventoryOpen ||
    (gameState !== "AIMING" && gameState !== "CHARGING" && gameState !== "RETREAT");
  canvas.classList.toggle("locked", locked);
  canvas.style.cursor = isPanning ? "grabbing" : "";
}

function renderTeamPips(container, squad) {
  container.innerHTML = "";
  for (const germ of squad) {
    const dot = document.createElement("span");
    dot.className = "unit-pip";
    if (!germ.alive) dot.classList.add("dead");
    if (
      germ === activeGerm &&
      germ.alive &&
      (gameState === "AIMING" ||
        gameState === "CHARGING" ||
        gameState === "RETREAT" ||
        gameState === "AI_THINKING")
    ) {
      dot.classList.add("active");
    }
    container.appendChild(dot);
  }
}

const HUD_TEAM_PALETTES = [
  { label: "#4ade80", light: "#bef264", mid: "#84cc16", dark: "#4d7c0f" },
  { label: "#c084fc", light: "#e9d5ff", mid: "#c084fc", dark: "#6b21a8" },
  { label: "#38bdf8", light: "#bae6fd", mid: "#38bdf8", dark: "#0369a1" },
  { label: "#fb923c", light: "#fed7aa", mid: "#fb923c", dark: "#c2410c" },
  { label: "#f87171", light: "#fecaca", mid: "#f87171", dark: "#b91c1c" }
];

function getHudTeamPalette(teamId) {
  return HUD_TEAM_PALETTES[teamId % HUD_TEAM_PALETTES.length];
}

function getHudTeamName(teamId) {
  return getTeamDisplayName(teamId, false);
}

function getHudTeamShortName(teamId) {
  if (gameMode === "ai" && teamId > 0) {
    return teamId === 1 ? "AI" : `AI${teamId}`;
  }
  return `P${teamId + 1}`;
}

function createHudTeamCard(teamId) {
  const squad = teams[teamId] || [];
  const palette = getHudTeamPalette(teamId);
  const hp = squad.reduce((sum, g) => sum + Math.max(0, Math.round(g.hp)), 0);
  const maxHp = squad.reduce((sum, g) => sum + g.maxHp, 0) || 1;

  const card = document.createElement("div");
  card.className = "team-card";
  card.dataset.team = String(teamId);
  if (teamId === activeTeam) card.classList.add("is-active");
  card.style.setProperty("--team-color", palette.label);
  card.style.setProperty("--team-light", palette.light);
  card.style.setProperty("--team-mid", palette.mid);
  card.style.setProperty("--team-dark", palette.dark);

  const head = document.createElement("div");
  head.className = "team-card-head";

  const label = document.createElement("span");
  label.className = "team-label";
  label.textContent = getHudTeamName(teamId);

  const hpText = document.createElement("span");
  hpText.className = "hp-text";
  hpText.textContent = `${hp} HP`;

  head.append(label, hpText);

  const track = document.createElement("div");
  track.className = "hp-track";

  const fill = document.createElement("div");
  fill.className = "hp-fill";
  fill.style.width = `${(hp / maxHp) * 100}%`;
  track.appendChild(fill);

  if (teamId === activeTeam) {
    const tag = document.createElement("span");
    tag.className = "active-turn-tag";
    tag.textContent = "Your Turn";
    track.appendChild(tag);
  }

  const pips = document.createElement("div");
  pips.className = "unit-pips";
  renderTeamPips(pips, squad);

  card.append(head, track, pips);
  return card;
}

function positionHudWeaponDock() {
  if (!hudWeaponDock) return;
  const card = hudWeaponDock.parentElement;
  const actions = document.getElementById("hud-right-actions");
  if (!card || !actions || !hudEl || !hudEl.contains(card)) return;
  const offset = actions.getBoundingClientRect().top - card.getBoundingClientRect().top;
  if (Number.isFinite(offset)) {
    hudWeaponDock.style.top = `${Math.max(0, Math.round(offset))}px`;
  }
}

function updateHUD() {
  if (!hudEl || !hudSideLeft || !hudSideRight || !hudCenterTeam) return;

  const teamCount = teams.length;
  const isOdd = teamCount % 2 === 1;
  hudEl.dataset.teamCount = String(teamCount);
  hudEl.dataset.teamParity = isOdd ? "odd" : "even";

  hudSideLeft.innerHTML = "";
  hudSideRight.innerHTML = "";
  hudCenterTeam.innerHTML = "";

  const mid = Math.floor(teamCount / 2);
  const leftIds = [];
  const rightIds = [];
  let centerId = null;

  if (isOdd) {
    centerId = mid;
    for (let i = 0; i < mid; i++) leftIds.push(i);
    for (let i = mid + 1; i < teamCount; i++) rightIds.push(i);
  } else {
    for (let i = 0; i < mid; i++) leftIds.push(i);
    for (let i = mid; i < teamCount; i++) rightIds.push(i);
  }

  for (const id of leftIds) {
    hudSideLeft.appendChild(createHudTeamCard(id));
  }
  if (centerId !== null) {
    hudCenterTeam.appendChild(createHudTeamCard(centerId));
  }
  for (const id of rightIds) {
    hudSideRight.appendChild(createHudTeamCard(id));
  }

  const leftmostCard = hudSideLeft.firstElementChild;
  if (hudWeaponDock) {
    if (leftmostCard) {
      leftmostCard.appendChild(hudWeaponDock);
    } else {
      hudEl.appendChild(hudWeaponDock);
    }
    positionHudWeaponDock();
  }
}

function setTimerRingProgress(fraction) {
  if (!timerProgressEl) return;
  const clamped = Math.max(0, Math.min(1, Number.isFinite(fraction) ? fraction : 0));
  timerProgressEl.style.strokeDasharray = "100";
  timerProgressEl.style.strokeDashoffset = String(100 - clamped * 100);
}

function updateTimerHUD() {
  turnTimerWrap.classList.remove("warning", "urgent");

  const palette = getHudTeamPalette(activeTeam);
  turnTimerWrap.style.setProperty("--team-color", palette.label);
  if (timerTeamLabel) timerTeamLabel.textContent = getHudTeamShortName(activeTeam);

  if (gameState === "RETREAT") {
    const soap = projectiles.find((p) => p.type === "soap");
    const fuseLeft = soap ? Math.ceil(Math.max(0, soap.fuse)) : 0;
    const maxFuse = soap && soap.config && soap.config.fuseSeconds ? soap.config.fuseSeconds : 3;
    turnTimerEl.textContent = `${fuseLeft}s`;
    setTimerRingProgress(soap ? Math.max(0, soap.fuse) / maxFuse : 0);
    turnTimerWrap.classList.add("urgent");
    return;
  }

  if (gameState === "PROJECTILE") {
    const bunny = projectiles.find((p) => p.type === "bunny");
    if (bunny) {
      const left = Math.ceil(Math.max(0, bunny.fuse));
      const maxFuse = bunny.config && bunny.config.fuseSeconds ? bunny.config.fuseSeconds : 6;
      turnTimerEl.textContent = `${left}s`;
      setTimerRingProgress(Math.max(0, bunny.fuse) / maxFuse);
      if (left <= 2) turnTimerWrap.classList.add("urgent");
      return;
    }
    if (activeDrill) {
      const left = Math.ceil(Math.max(0, activeDrill.timeLeft));
      const maxTime = activeDrill.config && activeDrill.config.drillSeconds ? activeDrill.config.drillSeconds : 2.2;
      turnTimerEl.textContent = `${left}s`;
      setTimerRingProgress(Math.max(0, activeDrill.timeLeft) / maxTime);
      return;
    }
  }

  if (gameState !== "AIMING" && gameState !== "CHARGING" && gameState !== "AI_THINKING") {
    turnTimerEl.textContent = "--";
    setTimerRingProgress(0);
    return;
  }

  const displaySec = Math.ceil(Math.max(0, turnTimeLeft));
  turnTimerEl.textContent = `${displaySec}s`;
  setTimerRingProgress(turnTimeLeft / TURN_TIME_LIMIT);

  if (displaySec <= 5) {
    turnTimerWrap.classList.add("urgent");
  } else if (displaySec <= 10) {
    turnTimerWrap.classList.add("warning");
  }
}

function openInventory() {
  if (isPaused || gameState !== "AIMING" || isCurrentTurnAI() || shotsRemaining > 0) return;
  keys.left = false;
  keys.right = false;
  isInventoryOpen = true;
  renderInventoryGrid();
  inventoryOverlay.classList.add("visible");
  inventoryOverlay.setAttribute("aria-hidden", "false");
  changeWeaponBtn.classList.add("open");
  if (mcWeaponBtn) mcWeaponBtn.classList.add("open");
  updateCursorLock();
}

function closeInventory() {
  if (!isInventoryOpen && !inventoryOverlay.classList.contains("visible")) return;
  isInventoryOpen = false;
  inventoryOverlay.classList.remove("visible");
  inventoryOverlay.setAttribute("aria-hidden", "true");
  changeWeaponBtn.classList.remove("open");
  if (mcWeaponBtn) mcWeaponBtn.classList.remove("open");
  updateCursorLock();
}

function toggleInventory() {
  if (isInventoryOpen) {
    closeInventory();
  } else {
    openInventory();
  }
}

function isWeaponSelectable(weapon, teamId, ammoCount) {
  if (!weapon || ammoCount <= 0) return false;
  if (typeof isWeaponBlockedForTeam === "function" && isWeaponBlockedForTeam(weapon, teamId)) {
    return false;
  }
  return true;
}

function renderInventoryGrid() {
  const ammoPool = teamAmmo[activeTeam];
  const chosen = selectedWeapons[activeTeam];
  inventoryGrid.innerHTML = "";

  for (const weapon of WEAPONS) {
    const count = ammoPool[weapon.id];
    const blocked =
      typeof isWeaponBlockedForTeam === "function" && isWeaponBlockedForTeam(weapon, activeTeam);
    const desc = weapon.desc || `Max ${weapon.maxDamage} DMG`;
    const svg =
      weapon.svg ||
      `<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="10" fill="${weapon.projColor}"/></svg>`;

    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "inv-tile";
    tile.style.setProperty("--tile-accent", weapon.projColor);
    tile.disabled = !isWeaponSelectable(weapon, activeTeam, count);
    if (weapon.id === chosen && !tile.disabled) {
      tile.classList.add("active");
    }

    const ammoText = blocked ? "USED" : count === Infinity ? "&infin;" : String(count);
    tile.setAttribute("aria-label", `${weapon.name} — ${desc}`);
    tile.innerHTML = `
      <div class="inv-icon">${svg}</div>
      <div class="inv-name">${weapon.name}</div>
      <span class="inv-ammo">${ammoText}</span>
      <div class="inv-tip" role="tooltip">${desc}</div>
    `;

    tile.addEventListener("click", () => {
      selectWeapon(weapon.id);
    });

    inventoryGrid.appendChild(tile);
  }
}

function selectWeapon(index) {
  if (isPaused || gameState !== "AIMING" || isCurrentTurnAI() || shotsRemaining > 0) return;
  const weapon = WEAPONS[index];
  if (!isWeaponSelectable(weapon, activeTeam, teamAmmo[activeTeam][index])) return;

  selectedWeapons[activeTeam] = index;
  updateWeaponBar();
  closeInventory();
}

function ensureValidWeaponSelected() {
  if (shotsRemaining > 0) return;
  const chosen = selectedWeapons[activeTeam];
  if (!isWeaponSelectable(WEAPONS[chosen], activeTeam, teamAmmo[activeTeam][chosen])) {
    selectedWeapons[activeTeam] = 0;
  }
}

function updateWeaponBar() {
  const ammoPool = teamAmmo[activeTeam];
  const chosen = selectedWeapons[activeTeam];
  const activeWeapon = WEAPONS[chosen] || WEAPONS[0];
  const count = ammoPool[activeWeapon.id];
  const locked = isPaused || gameState !== "AIMING" || isCurrentTurnAI() || shotsRemaining > 0;

  changeWeaponBtn.disabled = locked;
  if (mcWeaponBtn) mcWeaponBtn.disabled = locked;
  equippedDot.style.background = activeWeapon.projColor;
  equippedName.textContent = activeWeapon.name;
  equippedAmmo.textContent =
    shotsRemaining > 0
      ? `${shotsRemaining} left`
      : count === Infinity
        ? "\u221E"
        : String(count);

  if (isInventoryOpen) {
    renderInventoryGrid();
  }
}

// =============================================================================
// EXPLOSIONS & PARTICLES
// =============================================================================
function addCameraShake(duration, strength = 1) {
  if (duration * strength >= shakeTime * shakeStrength) {
    shakeTime = duration;
    shakeDuration = duration;
    shakeStrength = strength;
  }
}

function getExplosionSoundName(config) {
  if (!config) return null;
  if (config.name) return config.name;
  if (typeof MINI_SPORE_CONFIG !== "undefined" && config === MINI_SPORE_CONFIG) return "Spore Cluster";
  if (typeof MEGA_SPORE_CONFIG !== "undefined" && config === MEGA_SPORE_CONFIG) return "Mega-Sneeze Finisher";
  if (typeof SLIME_DROP_CONFIG !== "undefined" && config === SLIME_DROP_CONFIG) return "Slime Splatter";
  return null;
}

function explode(x, y, config, directHitGerm = null) {
  const explosionSound = getExplosionSoundName(config);
  if (explosionSound && typeof window.playWeaponSound === "function") {
    window.playWeaponSound(explosionSound, "explode");
  }

  lastFocusX = x;
  lastFocusY = y;
  if (config.craterRadius > 0) {
    carveCrater(x, y, config.craterRadius);
  }
  if (config.craterRadius >= 75) {
    addCameraShake(0.38, 1.15);
  } else if (config.craterRadius >= 45) {
    addCameraShake(0.3, 0.85);
  } else {
    addCameraShake(0.2, 0.5);
  }

  particles.push({
    type: "ring",
    x,
    y,
    r: 10,
    maxR: config.damageRadius,
    life: 0.28,
    maxLife: 0.28,
    color: config.projColor
  });

  const blobCount = config.craterRadius >= 75 ? 42 : config.craterRadius >= 45 ? 32 : 18;
  for (let i = 0; i < blobCount; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2.0 + Math.random() * (config.craterRadius >= 75 ? 10.5 : 8.2);
    particles.push({
      type: "blob",
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.4,
      r: 3.5 + Math.random() * 5.8,
      life: 0.4 + Math.random() * 0.45,
      maxLife: 0.85,
      color: Math.random() > 0.35 ? config.projColor : "#ffffff"
    });
  }

  for (const germ of germs) {
    if (!germ.alive) continue;

    const dx = germ.x - x;
    const dy = germ.y - y;
    const dist = Math.hypot(dx, dy);

    if (dist <= config.damageRadius || germ === directHitGerm) {
      let factor = Math.max(0, 1 - dist / config.damageRadius);
      if (germ === directHitGerm) {
        factor = Math.max(factor, 0.92);
      }
      const damage = Math.max(3, Math.round(config.maxDamage * factor));
      germ.hp = Math.max(0, germ.hp - damage);

      const nx = dist > 0.01 ? dx / dist : 0;
      const ny = dist > 0.01 ? dy / dist : -1;
      const push = config.maxKnockback * (0.35 + factor * 0.65);
      germ.vx += nx * push;
      germ.vy += ny * push - 2.6;

      floatingTexts.push({
        x: germ.x + (Math.random() - 0.5) * 24,
        y: germ.y - GERM_RADIUS - 22,
        text: `-${damage}`,
        color: "#facc15",
        life: 1.15,
        maxLife: 1.15
      });

      if (germ.hp <= 0) {
        killGerm(germ);
      }
    }
  }

  updateHUD();
}

function spawnAcidBurst(x, y, color, count) {
  for (let i = 0; i < count; i++) {
    const angle = -Math.PI + Math.random() * Math.PI;
    const speed = 1.6 + Math.random() * 6.0;
    particles.push({
      type: "blob",
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.2,
      r: 4 + Math.random() * 5.8,
      life: 0.4 + Math.random() * 0.4,
      maxLife: 0.8,
      color
    });
  }
}

const DEATH_NOTICE_TIME = 1.5;
const DEATH_LOOK_DELAY = 0.85;
const DEATH_SHRINK_TIME = 0.85;
const DEATH_POP_JITTER = 0.1;
const DEATH_OUT_LIFE = 1.4;
const DEATH_HOLD_BUFFER = 0.4;

function killGerm(germ, opts = {}) {
  if (!germ.alive || germ.dying) return;
  germ.hp = 0;
  germ.alive = false;
  germ.dying = true;
  germ.deathTimer = 0;
  germ.deathPuffed = false;
  germ.deathX = opts.x ?? germ.x;
  germ.deathY = opts.y ?? germ.y;
  germ.deathSplash = opts.splash ?? null;
  const hold =
    DEATH_NOTICE_TIME + DEATH_SHRINK_TIME + DEATH_POP_JITTER + DEATH_OUT_LIFE + DEATH_HOLD_BUFFER;
  focusCameraOnDeath(germ.deathX, germ.deathY, hold);
}

function spawnImplosionPuff(x, y, bodyColor, smokeColor = "#e8eef5") {
  particles.push({
    type: "implode",
    x,
    y,
    r: GERM_RADIUS * 2.8,
    startR: GERM_RADIUS * 2.8,
    life: DEATH_SHRINK_TIME,
    maxLife: DEATH_SHRINK_TIME,
    color: bodyColor
  });

  const inCount = 10;
  for (let i = 0; i < inCount; i++) {
    const ang = (i / inCount) * Math.PI * 2 + Math.random() * 0.5;
    const dist = GERM_RADIUS * (0.9 + Math.random() * 0.25);
    const speed = 0.95 + Math.random() * 0.35;
    particles.push({
      type: "puff",
      x: x + Math.cos(ang) * dist,
      y: y + Math.sin(ang) * dist,
      vx: -Math.cos(ang) * speed,
      vy: -Math.sin(ang) * speed,
      r: 4 + Math.random() * 3,
      grow: 10,
      drag: 0.94,
      life: 0.8 + Math.random() * 0.2,
      maxLife: 1.0,
      alpha: 0.8,
      color: Math.random() < 0.28 ? bodyColor : smokeColor
    });
  }

  const outCount = 12;
  for (let i = 0; i < outCount; i++) {
    const ang = (i / outCount) * Math.PI * 2 + Math.random() * 0.7;
    const speed = 1.0 + Math.random() * 1.8;
    particles.push({
      type: "puff",
      x,
      y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed - 0.5,
      r: 6 + Math.random() * 4,
      grow: 16,
      drag: 0.9,
      life: 1.0 + Math.random() * 0.4,
      maxLife: DEATH_OUT_LIFE,
      delay: DEATH_SHRINK_TIME + Math.random() * DEATH_POP_JITTER,
      alpha: 0.72,
      color: Math.random() < 0.22 ? bodyColor : smokeColor
    });
  }

  const bitCount = 7;
  for (let i = 0; i < bitCount; i++) {
    const ang = Math.random() * Math.PI * 2;
    const speed = 2.0 + Math.random() * 2.6;
    const life = 0.8 + Math.random() * 0.4;
    particles.push({
      type: "blob",
      x,
      y,
      vx: Math.cos(ang) * speed,
      vy: Math.sin(ang) * speed - 1.6,
      r: 2.5 + Math.random() * 2.8,
      life,
      maxLife: life,
      delay: DEATH_SHRINK_TIME - 0.02 + Math.random() * 0.06,
      color: bodyColor
    });
  }

  return DEATH_SHRINK_TIME + DEATH_POP_JITTER + DEATH_OUT_LIFE;
}

// =============================================================================
// SIMULATION UPDATE (Fixed 60Hz tick)
// =============================================================================
function startAIShotPlan() {
  aiPlan = computeAIShot(activeGerm, germs, teamAmmo[activeTeam], wind, aiDifficulty, {
    allowGel: !aiSkipGel
  });
  if (!aiPlan) {
    aiMove = null;
    gameState = "SETTLING";
    updateHUD();
    return false;
  }
  selectedWeapons[activeTeam] = aiPlan.weaponId;
  updateWeaponBar();
  aiPhase = "aiming";
  aiTimer = 0;
  return true;
}

function updateAITurn(dt) {
  if (!activeGerm || !activeGerm.alive) {
    aiMove = null;
    settleTimer = 0.5;
    settleElapsed = 0;
    gameState = "SETTLING";
    updateHUD();
    return;
  }

  aiTimer += dt;

  if (aiPhase === "preparing") {
    const ready = isGermGrounded(activeGerm) || aiTimer > 1.2;
    if (ready && aiTimer >= aiThinkDuration) {
      if (!aiSkipMove) {
        const movePlan = planAIMovement(activeGerm, germs, aiDifficulty);
        if (movePlan) {
          aiMove = {
            dir: movePlan.dir,
            targetX: movePlan.targetX,
            elapsed: 0,
            jumped: false
          };
          aiPhase = "moving";
          aiTimer = 0;
          return;
        }
      }
      startAIShotPlan();
    }
  } else if (aiPhase === "moving") {
    if (!aiMove) {
      aiPhase = "preparing";
      aiTimer = 0;
      return;
    }

    aiMove.elapsed += dt;
    let finished = aiMove.elapsed > 4.6;

    const grounded =
      isGermGrounded(activeGerm) &&
      Math.abs(activeGerm.vx) < 0.1 &&
      Math.abs(activeGerm.vy) < 0.1;

    if (!finished && grounded) {
      const dir = aiMove.dir;
      activeGerm.facing = dir;
      const arrived =
        dir > 0 ? activeGerm.x >= aiMove.targetX : activeGerm.x <= aiMove.targetX;

      if (arrived) {
        finished = true;
      } else {
        const stepped = crawlGermStep(activeGerm, dir, false);
        if (!stepped) {
          if (!aiMove.jumped) {
            const jump = simulateAIJump(activeGerm.x, activeGerm.y, dir);
            if (jump && (jump.x - activeGerm.x) * dir >= 18) {
              activeGerm.facing = dir;
              activeGerm.vx = dir * JUMP_HORIZ_SPEED;
              activeGerm.vy = JUMP_SPEED;
              aiMove.jumped = true;
              return;
            }
          }
          finished = true;
        } else if (
          dir > 0 ? activeGerm.x >= aiMove.targetX : activeGerm.x <= aiMove.targetX
        ) {
          finished = true;
        }
      }
    }

    if (finished) {
      activeGerm.aiLastMoveDir = aiMove.dir;
      aiMove = null;
      startAIShotPlan();
    }
  } else if (aiPhase === "aiming") {
    if (!aiPlan) {
      aiPhase = "preparing";
      aiTimer = 0;
      return;
    }

    let diff = aiPlan.angle - activeGerm.aimAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    activeGerm.aimAngle += diff * Math.min(1, dt * 8);

    if (aiTimer >= 0.7) {
      activeGerm.aimAngle = aiPlan.angle;
      const chosenWeapon = WEAPONS[aiPlan.weaponId] || WEAPONS[0];
      isCharging = !chosenWeapon.noCharge;
      chargePower = chosenWeapon.noCharge ? 0 : 0.08;
      aiPhase = "charging";
      aiTimer = 0;
    }
  } else if (aiPhase === "charging") {
    if (!aiPlan) {
      aiPhase = "preparing";
      aiTimer = 0;
      return;
    }

    const chosenWeapon = WEAPONS[aiPlan.weaponId] || WEAPONS[0];
    if (chosenWeapon.noCharge) {
      if (aiPlan.strikeTargetX != null) {
        mouseX = aiPlan.strikeTargetX;
      }
      fireWeapon();
      return;
    }

    chargePower = Math.min(aiPlan.power, chargePower + POWER_CHARGE_SPEED * dt);
    if (chargePower >= aiPlan.power) {
      fireWeapon();
    }
  }
}

function updateTick(dt) {
  const currentMap = getCurrentMap();
  elapsedTime += dt;
  if (shakeTime > 0) shakeTime = Math.max(0, shakeTime - dt);
  if (shotCooldown > 0) shotCooldown = Math.max(0, shotCooldown - dt);

  for (const s of bgSpores) {
    s.y -= s.speedY * dt;
    s.x += (wind * 48 + Math.sin(elapsedTime * 0.5 + s.drift) * 9) * dt;
    if (s.y < -s.r) {
      s.y = WATER_Y + s.r;
      s.x = Math.random() * WIDTH;
    }
    if (s.x < -s.r) s.x = WIDTH + s.r;
    if (s.x > WIDTH + s.r) s.x = -s.r;
  }

  const waitingForAutoCam = camMode === "auto";

  // Turn countdown pauses during auto-cam and Soap Bar retreat window
  if (
    !waitingForAutoCam &&
    (gameState === "AIMING" || gameState === "CHARGING" || gameState === "AI_THINKING")
  ) {
    turnTimeLeft -= dt;
    setTimerRingProgress(turnTimeLeft / TURN_TIME_LIMIT);
    const secNow = Math.ceil(Math.max(0, turnTimeLeft));
    if (secNow !== lastShownTimer) {
      lastShownTimer = secNow;
      updateTimerHUD();
    }

    if (turnTimeLeft <= 0) {
      closeInventory();
      resetWeaponState();
      isCharging = false;
      chargePower = 0;
      aiPlan = null;
      aiMove = null;
      aiPhase = "idle";
      keys.left = false;
      keys.right = false;
      if (activeGerm && activeGerm.alive) {
        lastFocusX = activeGerm.x;
        lastFocusY = activeGerm.y;
        floatingTexts.push({
          x: activeGerm.x,
          y: activeGerm.y - GERM_RADIUS - 32,
          text: "TIME UP!",
          color: "#f87171",
          life: 1.2,
          maxLife: 1.2
        });
      }
      settleTimer = 0.5;
      settleElapsed = 0;
      gameState = "SETTLING";
      updateHUD();
      updateWeaponBar();
      updateTimerHUD();
      updateCursorLock();
    }
  }

  if (gameState === "RETREAT" || gameState === "PROJECTILE") {
    updateTimerHUD();
  }

  if (gameState === "AI_THINKING" && !waitingForAutoCam) {
    updateAITurn(dt);
  }

  if (gameState === "CHARGING" && !isCurrentTurnAI()) {
    chargePower = Math.min(1, chargePower + POWER_CHARGE_SPEED * dt);
  }

  // Active human player horizontal crawling (also active during Soap Bar RETREAT)
  if ((gameState === "AIMING" || gameState === "RETREAT") && !isCurrentTurnAI() && !isInventoryOpen) {
    if (
      activeGerm &&
      activeGerm.alive &&
      isGermGrounded(activeGerm) &&
      Math.abs(activeGerm.vx) < 0.1 &&
      Math.abs(activeGerm.vy) < 0.1
    ) {
      let dir = 0;
      if (keys.left) dir -= 1;
      if (keys.right) dir += 1;

      if (dir !== 0) {
        activeGerm.facing = dir;
        cancelAutoCamera();
        camMode = "follow";
        crawlGermStep(activeGerm, dir, true);
      }
    }
  }

  // Update every germ's gravity, hopping, knockback & hazard pool dissolve
  for (const germ of germs) {
    if (!germ.alive) continue;

    const grounded = isGermGrounded(germ);
    const moving = Math.abs(germ.vx) > 0.05 || Math.abs(germ.vy) > 0.05;

    if (!grounded || moving) {
      germ.vy += GRAVITY;

      const steps = Math.max(1, Math.ceil(Math.max(Math.abs(germ.vx), Math.abs(germ.vy))));
      const sx = germ.vx / steps;
      const sy = germ.vy / steps;

      for (let i = 0; i < steps; i++) {
        const nextX = germ.x + sx;
        if (nextX >= GERM_RADIUS && nextX <= WIDTH - GERM_RADIUS && !isSolid(nextX, germ.y)) {
          germ.x = nextX;
        } else {
          germ.vx *= -0.35;
        }

        const nextY = germ.y + sy;
        if (sy > 0 && isSolid(germ.x, nextY + GERM_RADIUS)) {
          germ.vy = 0;
          germ.vx *= 0.45;
          if (Math.abs(germ.vx) < 0.2) germ.vx = 0;
          break;
        } else if (sy < 0 && isSolid(germ.x, nextY - GERM_RADIUS)) {
          germ.vy *= -0.25;
          break;
        } else {
          germ.y = nextY;
        }
      }
    }

    if (Math.abs(germ.vx) > 0.6) {
      germ.facing = germ.vx < 0 ? -1 : 1;
    }

    if (germ.y > WATER_Y + 8) {
      lastFocusX = germ.x;
      lastFocusY = WATER_Y - 60;
      addCameraShake(0.24, 0.45);
      killGerm(germ, { y: WATER_Y, splash: currentMap.liquid.splashColor });
      floatingTexts.push({
        x: Math.max(115, Math.min(WIDTH - 115, germ.x)),
        y: WATER_Y - 40,
        text: currentMap.dissolveText,
        color: "#f87171",
        life: 1.4,
        maxLife: 1.4
      });

      const wasActiveGerm = germ === activeGerm;
      if (wasActiveGerm && gameState !== "GAME_OVER") {
        closeInventory();
        isCharging = false;
        chargePower = 0;
        aiPlan = null;
        aiMove = null;
        aiPhase = "idle";
        keys.left = false;
        keys.right = false;

        const hasLiveAction =
          projectiles.length > 0 ||
          activeStrikes.length > 0 ||
          activeDrill != null ||
          (typeof lancePaused !== "undefined" && lancePaused) ||
          (typeof activeRetreatMine !== "undefined" && activeRetreatMine != null) ||
          (typeof activeShift !== "undefined" && activeShift != null);

        if (!hasLiveAction) {
          shotsRemaining = 0;
          shotCooldown = 0;
          settleTimer = 0;
          settleElapsed = 0;
          gameState = "SETTLING";
        }

        updateWeaponBar();
        updateTimerHUD();
        updateCursorLock();
      }

      updateHUD();
    }
  }

  // Dying germs: hold, stare at the camera, then collapse inward
  for (const germ of germs) {
    if (!germ.dying) continue;
    germ.deathTimer += dt;
    if (!germ.deathPuffed && germ.deathTimer >= DEATH_NOTICE_TIME) {
      germ.deathPuffed = true;
      spawnImplosionPuff(germ.deathX, germ.deathY, germ.bodyColor);
      if (germ.deathSplash) {
        spawnAcidBurst(germ.deathX, germ.deathY, germ.deathSplash, 20);
      }
    }
    if (germ.deathPuffed && germ.deathTimer >= DEATH_NOTICE_TIME + DEATH_SHRINK_TIME) {
      germ.dying = false;
    }
  }

  // Projectiles & airstrikes update (delegated to weapons.js)
  if (
    gameState === "PROJECTILE" ||
    gameState === "RETREAT" ||
    (typeof lancePaused !== "undefined" && lancePaused) ||
    (typeof activeRetreatMine !== "undefined" && activeRetreatMine != null)
  ) {
    updateProjectiles(dt);
  }

  // Persistent hazards (Bleach Puddles & Sanitizer Mist) tick every frame
  if (typeof updateHazards === "function") {
    updateHazards(dt);
  }

  // Wait for physics to settle, then check win condition or advance turn
  if (gameState === "SETTLING") {
    settleElapsed += dt;
    const allSettled = germs.every(
      (g) =>
        !g.alive ||
        (isGermGrounded(g) && Math.abs(g.vx) < 0.15 && Math.abs(g.vy) < 0.15)
    );

    if (allSettled || settleElapsed >= MAX_SETTLE_TIMEOUT) {
      settleTimer += dt;
    }

    if (settleTimer >= TURN_SWITCH_DELAY && !isDeathCamActive()) {
      const aliveTeams = [];
      for (let i = 0; i < teams.length; i++) {
        if (teams[i] && teams[i].some((g) => g.alive)) aliveTeams.push(i);
      }

      if (aliveTeams.length <= 1) {
        closeInventory();
        resetWeaponState();
        cancelAutoCamera();
        targetZoom = MIN_ZOOM;
        gameState = "GAME_OVER";
        if (aliveTeams.length === 0) {
          winnerText.textContent = "It's a Draw!";
          winnerText.style.color = "#facc15";
        } else {
          const winnerId = aliveTeams[0];
          winnerText.textContent = `${getTeamDisplayName(winnerId, false)} Wins!`;
          winnerText.style.color = getHudTeamPalette(winnerId).label;
        }
        gameOverOverlay.classList.add("visible");
        updateHUD();
        updateWeaponBar();
        updateTimerHUD();
        updatePauseUI();
        updateCursorLock();
      } else {
        beginTurn(getNextAliveTeam(activeTeam));
      }
    }
  }

  // Particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    if (p.delay > 0) {
      p.delay -= dt;
      continue;
    }
    p.life -= dt;
    if (p.life <= 0) {
      particles.splice(i, 1);
      continue;
    }
    if (p.type === "blob") {
      p.vy += GRAVITY * 0.75;
      p.x += p.vx;
      p.y += p.vy;
    } else if (p.type === "shard") {
      p.vy += GRAVITY * 0.85;
      p.x += p.vx;
      p.y += p.vy;
      p.rot = (p.rot || 0) + (p.vRot || 0.2);
    } else if (p.type === "puff") {
      const dragF = Math.pow(p.drag, dt * 60);
      p.vx *= dragF;
      p.vy *= dragF;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.grow * dt;
    } else if (p.type === "implode") {
      const progress = 1 - p.life / p.maxLife;
      p.r = p.startR * (1 - progress);
    } else if (p.type === "ring") {
      const progress = 1 - p.life / p.maxLife;
      p.r = 10 + (p.maxR - 10) * progress;
    } else if (p.type === "gust") {
      const progress = 1 - p.life / p.maxLife;
      p.r = 18 + (p.maxR - 18) * progress;
    }
  }

  // Floating texts
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const ft = floatingTexts[i];
    ft.life -= dt;
    ft.y -= 48 * dt;
    if (ft.life <= 0) floatingTexts.splice(i, 1);
  }

  updateCamera(dt);
  syncWorldMouse();
  if (
    !isCurrentTurnAI() &&
    !isInventoryOpen &&
    !isPanning &&
    (gameState === "AIMING" || gameState === "CHARGING")
  ) {
    updateAimFromMouse();
  }
}

// =============================================================================
// RENDERING (Parallax Background + Haze Veil + Zoomed Foreground + Screen HUD)
// =============================================================================
function render() {
  const currentMap = getCurrentMap();
  let shakeX = 0;
  let shakeY = 0;
  let shakeRot = 0;
  if (shakeTime > 0 && shakeDuration > 0) {
    const fade = Math.min(1, shakeTime / shakeDuration);
    const amp = 7.5 * shakeStrength * fade * fade;
    const t = elapsedTime;
    shakeX = (Math.sin(t * 71) * 0.72 + Math.sin(t * 43.3 + 1.4) * 0.28) * amp;
    shakeY = (Math.cos(t * 57 + 0.7) * 0.66 + Math.sin(t * 37.9 + 2.1) * 0.34) * amp;
    shakeRot = Math.sin(t * 49 + 0.4) * 0.0032 * shakeStrength * fade;
  }

  ctx.fillStyle = currentMap.backdropColor || "#5b6773";
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // 1. DISTANT BACKGROUND LAYER
  const bgZoom = MIN_ZOOM + (camZoom - MIN_ZOOM) * BG_PARALLAX;
  const bgCamX = WIDTH / 2 + (camX - WIDTH / 2) * BG_PARALLAX;
  const bgCamY = HEIGHT / 2 + (camY - HEIGHT / 2) * BG_PARALLAX;

  ctx.save();
  ctx.translate(VIEW_W / 2 + shakeX * BG_PARALLAX, VIEW_H / 2 + shakeY * BG_PARALLAX);
  ctx.scale(bgZoom, bgZoom);
  ctx.translate(-bgCamX, -bgCamY);

  currentMap.drawBackground(ctx, WIDTH, HEIGHT, WATER_Y, elapsedTime, wind);

  for (const s of bgSpores) {
    ctx.fillStyle = `rgba(${currentMap.sporeColor}, ${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 2. ATMOSPHERIC HAZE VEIL
  if (currentMap.hazeTop && currentMap.hazeBottom) {
    const haze = ctx.createLinearGradient(0, 0, 0, VIEW_H);
    haze.addColorStop(0, currentMap.hazeTop);
    haze.addColorStop(1, currentMap.hazeBottom);
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  }

  // 3. FOREGROUND WORLD LAYER
  ctx.save();
  ctx.translate(VIEW_W / 2 + shakeX, VIEW_H / 2 + shakeY);
  if (shakeRot) ctx.rotate(shakeRot);
  ctx.scale(camZoom, camZoom);
  ctx.translate(-camX, -camY);

  ctx.drawImage(terrainCanvas, 0, 0);

  for (const germ of germs) {
    if (!germ.alive && !germ.dying) continue;
    drawGerm(germ);
  }

  if (
    activeGerm &&
    activeGerm.alive &&
    (gameState === "AIMING" ||
      gameState === "CHARGING" ||
      (gameState === "AI_THINKING" && (aiPhase === "aiming" || aiPhase === "charging")))
  ) {
    drawWeaponAimGuide(activeGerm, getEquippedWeapon());
  }

  for (const p of projectiles) {
    drawProjectile(p);
  }
  drawActiveStrikes();

  for (const p of particles) {
    if (p.delay > 0) continue;
    const alpha = Math.max(0, p.life / p.maxLife);
    if (p.type === "blob") {
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (p.type === "shard") {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot || 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.r);
      ctx.lineTo(p.r * 0.85, p.r * 0.65);
      ctx.lineTo(-p.r * 0.75, p.r * 0.45);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (p.type === "puff") {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = alpha * p.alpha * 0.55;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = alpha * p.alpha * 0.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 0.58, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (p.type === "implode") {
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 4 * alpha + 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0, p.r), 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (p.type === "ring") {
      ctx.globalAlpha = alpha * 0.8;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (p.type === "tracer") {
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = p.width * alpha + 1;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(p.x1, p.y1);
      ctx.lineTo(p.x2, p.y2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (p.type === "gust") {
      ctx.globalAlpha = alpha * 0.85;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 6 * alpha + 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, p.angle - p.halfAngle, p.angle + p.halfAngle);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
  }

  drawLiquidPool(currentMap);

  ctx.textAlign = "center";
  ctx.font = "bold 26px system-ui, sans-serif";
  for (const ft of floatingTexts) {
    ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.globalAlpha = 1;
  }

  ctx.restore();

  // 4. SCREEN-SPACE HUD
  drawOffscreenProjectileIndicators();
  drawWindsock();
  drawZoomBadge();
}

function drawOffscreenProjectileIndicators() {
  for (const p of projectiles) {
    const sp = worldToCanvas(p.x, p.y);
    if (sp.y < 0) {
      const px = Math.max(36, Math.min(VIEW_W - 36, sp.x));
      ctx.save();
      ctx.fillStyle = p.config.projColor;
      ctx.beginPath();
      ctx.moveTo(px, 14);
      ctx.lineTo(px - 12, 36);
      ctx.lineTo(px + 12, 36);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    }
  }
}

function drawZoomBadge() {
  const zoomStr = `${camZoom.toFixed(1)}×`;
  let hint;

  if (camMode === "auto") {
    const tag =
      activeGerm && teams[activeTeam] && teams[activeTeam].length > 1
        ? `${getHudTeamShortName(activeTeam)} #${activeGerm.slot + 1}`
        : getTeamDisplayName(activeTeam, true);
    hint = autoCamPhase === "overview" ? "Overview" : `Focusing ${tag}`;
  } else if (camMode === "manual") {
    hint = "Right-drag · C center";
  } else if (camZoom > MIN_ZOOM + 0.05) {
    hint = "Scroll · Right-drag · 0 full";
  } else {
    hint = "Scroll to zoom in";
  }

  const label = `${zoomStr}  |  ${hint}`;

  ctx.save();
  ctx.font = "700 16px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  const textW = ctx.measureText(label).width;
  const boxW = textW + 28;
  const boxH = 36;
  const x = 18;
  const y = VIEW_H - boxH - 16;

  drawRoundRectPath(ctx, x, y, boxW, boxH, 4);
  ctx.fillStyle = "rgba(26, 33, 40, 0.9)";
  ctx.fill();
  ctx.strokeStyle = "#52606d";
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = "#e6edf3";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText(label, x + 14, y + boxH / 2 + 0.5);
  ctx.restore();
}

function drawWindsock() {
  const cx = VIEW_W / 2;

  ctx.save();

  const mastTopY = 66;
  const mastBottomY = 116;

  // Scale the windsock another 20% larger while keeping it inside the canvas.
  ctx.translate(cx, mastBottomY);
  ctx.scale(2.016, 2.016);
  ctx.translate(-cx, -mastBottomY);

  ctx.strokeStyle = "#64748b";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(cx - 11, mastBottomY);
  ctx.lineTo(cx + 11, mastBottomY);
  ctx.stroke();

  ctx.strokeStyle = "#cbd5e1";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(cx, mastBottomY);
  ctx.lineTo(cx, mastTopY);
  ctx.stroke();

  ctx.fillStyle = "#e2e8f0";
  ctx.beginPath();
  ctx.arc(cx, mastTopY, 4.2, 0, Math.PI * 2);
  ctx.fill();

  const strength = Math.abs(wind);
  const strengthInt = Math.round(strength * 10);
  const dir = wind < 0 ? -1 : 1;

  const liftAngle = strength === 0 ? 0.1 : 0.25 + strength * 1.28;
  const baseDirX = dir * Math.sin(liftAngle);
  const baseDirY = Math.cos(liftAngle);
  const perpX = -baseDirY;
  const perpY = baseDirX;

  const mouthDist = 9 + strength * 3;
  const mouthX = cx + baseDirX * mouthDist;
  const mouthY = mastTopY + baseDirY * mouthDist;
  const sockLen = 36 + strength * 30;
  const mouthR = 10.5;
  const tailR = 4.6;

  const segments = 5;
  const rings = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const r = mouthR + (tailR - mouthR) * t;
    const dist = t * sockLen;
    const waveAmp = (0.8 + strength * 2.8) * t;
    const wave = Math.sin(elapsedTime * (2.5 + strength * 9.5) - i * 1.15) * waveAmp;

    const px = mouthX + baseDirX * dist + perpX * wave;
    const py = mouthY + baseDirY * dist + perpY * wave;

    rings.push({
      topX: px - perpX * r,
      topY: py - perpY * r,
      botX: px + perpX * r,
      botY: py + perpY * r
    });
  }

  ctx.strokeStyle = "#94a3b8";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(cx, mastTopY);
  ctx.lineTo(rings[0].topX, rings[0].topY);
  ctx.moveTo(cx, mastTopY);
  ctx.lineTo(rings[0].botX, rings[0].botY);
  ctx.stroke();

  for (let i = 0; i < segments; i++) {
    const a = rings[i];
    const b = rings[i + 1];
    ctx.beginPath();
    ctx.moveTo(a.topX, a.topY);
    ctx.lineTo(b.topX, b.topY);
    ctx.lineTo(b.botX, b.botY);
    ctx.lineTo(a.botX, a.botY);
    ctx.closePath();

    ctx.fillStyle = i % 2 === 0 ? "#f97316" : "#f8fafc";
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.35)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  ctx.strokeStyle = "#7c2d12";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(rings[0].topX, rings[0].topY);
  ctx.lineTo(rings[0].botX, rings[0].botY);
  ctx.stroke();

  ctx.restore();
  ctx.save();

  const labelY = 158;
  ctx.font = "800 28px -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(0, 0, 0, 0.75)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 2;
  if (strengthInt === 0) {
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText("CALM", cx, labelY);
  } else if (wind < 0) {
    ctx.fillStyle = "#7dd3fc";
    ctx.fillText(`\u2190  WIND ${strengthInt}`, cx, labelY);
  } else {
    ctx.fillStyle = "#5eead4";
    ctx.fillText(`WIND ${strengthInt}  \u2192`, cx, labelY);
  }

  ctx.restore();
}

function findNearestEnemy(germ) {
  let best = null;
  let bestDist = Infinity;
  for (const other of germs) {
    if (!other.alive || other.team === germ.team) continue;
    const d = Math.hypot(other.x - germ.x, other.y - germ.y);
    if (d < bestDist) {
      bestDist = d;
      best = other;
    }
  }
  return best;
}

function drawGerm(germ) {
  const isActive =
    germ === activeGerm &&
    (gameState === "AIMING" ||
      gameState === "CHARGING" ||
      gameState === "RETREAT" ||
      gameState === "AI_THINKING");

  const hpRatio = Math.max(0, germ.hp / germ.maxHp);
  const lowHp = hpRatio <= 0.45;
  const deathLook = germ.dying && germ.deathTimer >= DEATH_LOOK_DELAY;
  const deathContracting = germ.dying && germ.deathTimer >= DEATH_NOTICE_TIME;
  const contractProgress = deathContracting
    ? Math.min(1, (germ.deathTimer - DEATH_NOTICE_TIME) / DEATH_SHRINK_TIME)
    : 0;
  const panic = deathLook
    ? Math.min(1, (germ.deathTimer - DEATH_LOOK_DELAY) / 0.35)
    : 0;
  const jitterX = lowHp
    ? Math.sin(elapsedTime * 28 + germ.wobbleOffset) * (1.4 + panic * 1.6)
    : 0;
  const jitterY = lowHp
    ? Math.cos(elapsedTime * 33 + germ.wobbleOffset) * (1.1 + panic * 1.3)
    : 0;

  const facing = germ.facing === -1 ? -1 : 1;

  ctx.save();
  ctx.translate(germ.x + jitterX, germ.y + jitterY);
  ctx.scale(facing, 1);
  if (deathContracting) {
    ctx.rotate(contractProgress * contractProgress * 0.55);
    ctx.scale(1 - contractProgress, 1 - contractProgress);
  } else if (deathLook) {
    const swell = 1 + panic * 0.05 + Math.sin(elapsedTime * 42 + germ.wobbleOffset) * 0.02;
    ctx.scale(swell, swell);
  }

  // 1. Cilia / gross spikes & club stalks around the perimeter
  const spikeCount = 14;
  for (let i = 0; i < spikeCount; i++) {
    const seed = germ.wobbleOffset * 3.7 + i * 2.13;
    const baseAng = (i / spikeCount) * Math.PI * 2 + Math.sin(elapsedTime * 1.4 + seed) * 0.08;
    const isClub = i % 3 === 0;
    const len = (isClub ? 9.5 : 7.5) + Math.sin(elapsedTime * 4.5 + seed) * 2.1;

    const rInner = GERM_RADIUS - 3;
    const rOuter = rInner + len;
    const x1 = Math.cos(baseAng) * rInner;
    const y1 = Math.sin(baseAng) * rInner;
    const x2 = Math.cos(baseAng) * rOuter;
    const y2 = Math.sin(baseAng) * rOuter;

    ctx.strokeStyle = germ.darkColor;
    ctx.lineWidth = isClub ? 3.2 : 2.1;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (isClub) {
      ctx.fillStyle = germ.bodyColor;
      ctx.strokeStyle = "rgba(15, 23, 42, 0.72)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(x2, y2, 3.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // 2. Lumpy ameboid body silhouette (deterministic per germ + gentle breathing)
  const lobes = 9;
  const bodyPts = [];
  for (let i = 0; i < lobes; i++) {
    const ang = (i / lobes) * Math.PI * 2;
    const lobeWave =
      Math.sin(ang * 2 + germ.wobbleOffset) * 2.6 +
      Math.cos(ang * 3 - germ.wobbleOffset * 1.7) * 1.9 +
      Math.sin(elapsedTime * 4.2 + i * 1.7 + germ.wobbleOffset) * 1.35;
    const r = GERM_RADIUS + lobeWave;
    bodyPts.push({ x: Math.cos(ang) * r, y: Math.sin(ang) * r });
  }

  const traceLumpyBody = () => {
    ctx.beginPath();
    for (let i = 0; i < lobes; i++) {
      const curr = bodyPts[i];
      const next = bodyPts[(i + 1) % lobes];
      const midX = (curr.x + next.x) * 0.5;
      const midY = (curr.y + next.y) * 0.5;
      if (i === 0) {
        const prev = bodyPts[lobes - 1];
        ctx.moveTo((prev.x + curr.x) * 0.5, (prev.y + curr.y) * 0.5);
      }
      ctx.quadraticCurveTo(curr.x, curr.y, midX, midY);
    }
    ctx.closePath();
  };

  traceLumpyBody();
  ctx.fillStyle = germ.bodyColor;
  ctx.fill();

  // 3. Mottled interior vacuoles & slime pockets (clipped to body)
  ctx.save();
  traceLumpyBody();
  ctx.clip();

  // Darker underside/inner shadow
  const grad = ctx.createRadialGradient(-4, -6, 2, 0, 2, GERM_RADIUS + 8);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.24)");
  grad.addColorStop(0.65, "rgba(0, 0, 0, 0.04)");
  grad.addColorStop(1, "rgba(0, 0, 0, 0.34)");
  ctx.fillStyle = grad;
  ctx.fillRect(-GERM_RADIUS - 12, -GERM_RADIUS - 12, (GERM_RADIUS + 12) * 2, (GERM_RADIUS + 12) * 2);

  // Gross dark vacuoles / spots
  const spots = [
    { x: -9, y: 6, r: 4.4, a: 0.34 },
    { x: 8, y: 8, r: 3.5, a: 0.28 },
    { x: 10, y: -7, r: 3.0, a: 0.25 },
    { x: -2, y: 11, r: 2.7, a: 0.30 }
  ];
  for (const sp of spots) {
    ctx.fillStyle = germ.darkColor;
    ctx.globalAlpha = sp.a;
    ctx.beginPath();
    ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Slimy specular streak
  ctx.fillStyle = "rgba(255, 255, 255, 0.34)";
  ctx.beginPath();
  ctx.ellipse(-6, -8, 6.5, 2.8, -0.55, 0, Math.PI * 2);
  ctx.fill();

  // Low-HP stress cracks
  if (lowHp) {
    ctx.strokeStyle = "rgba(15, 23, 42, 0.65)";
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(-14, -10);
    ctx.lineTo(-7, -5);
    ctx.lineTo(-10, 0);
    ctx.moveTo(13, 3);
    ctx.lineTo(6, 7);
    ctx.stroke();
  }
  ctx.restore();

  // Crisp dark outline
  traceLumpyBody();
  ctx.strokeStyle = "rgba(15, 23, 42, 0.78)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // 4. Uneven, unhinged eyes + brow + drool
  const nearestEnemy = findNearestEnemy(germ);
  const lookAngle = deathLook
    ? 0
    : isActive
      ? germ.aimAngle
      : nearestEnemy
        ? Math.atan2(nearestEnemy.y - germ.y, nearestEnemy.x - germ.x)
        : germ.aimAngle;
  const shiftScreenX = deathLook ? 0 : Math.cos(lookAngle) * 3.4;
  const shiftY = deathLook ? 0 : Math.sin(lookAngle) * 2.2;
  const shiftX = shiftScreenX * facing;

  const eyeSpecs = [
    { x: -6.4, y: -3.2, r: 5.6 },
    { x: 6.2, y: -1.8, r: 4.3 } // slightly mismatched size
  ];

  for (let i = 0; i < eyeSpecs.length; i++) {
    const e = eyeSpecs[i];
    const ex = e.x + shiftX * 0.45;
    const ey = e.y + shiftY * 0.35 - (deathLook ? 1.4 : 0);
    const eyeR = e.r + (deathLook ? 1.9 : 0);

    ctx.fillStyle = lowHp ? "#fef2f2" : "#ffffff";
    ctx.beginPath();
    ctx.arc(ex, ey, eyeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.75)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Subtle bloodshot vein when hurt
    if (lowHp) {
      ctx.strokeStyle = "rgba(239, 68, 68, 0.7)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ex - eyeR * 0.7, ey);
      ctx.lineTo(ex - eyeR * 0.2, ey - 1.5);
      ctx.stroke();
    }

    const pupilR = deathLook
      ? 1.45
      : gameState === "RETREAT" && isActive
        ? 1.4
        : 2.35;
    ctx.fillStyle = "#090d16";
    ctx.beginPath();
    ctx.arc(e.x + shiftX, e.y + shiftY * 0.75 - (deathLook ? 1.4 : 0), pupilR, 0, Math.PI * 2);
    ctx.fill();
  }

  // Angry/mischievous brows when active; worried brows while staring at the camera
  if (deathLook) {
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -12.5);
    ctx.lineTo(-3.2, -9.6);
    ctx.moveTo(10.6, -11);
    ctx.lineTo(3.0, -9.2);
    ctx.stroke();
  } else if (isActive) {
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-11.5, -9.5);
    ctx.lineTo(-2.5, -6.2);
    ctx.moveTo(10.8, -7.8);
    ctx.lineTo(3.2, -5.2);
    ctx.stroke();
  }

  // Crooked grimace / sneer mouth, or a gaping shock mouth while staring at the camera
  const mouthX = shiftX * 0.4;
  const mouthY = 6.2;
  if (deathLook) {
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.ellipse(mouthX, mouthY + 1.8, 3.6, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(248, 113, 113, 0.9)";
    ctx.beginPath();
    ctx.ellipse(mouthX, mouthY + 3.2, 2.2, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.0;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(mouthX - 6.5, mouthY + 1.2);
    ctx.quadraticCurveTo(mouthX - 1.5, mouthY - 2.2, mouthX + 2.5, mouthY + 1.5);
    ctx.quadraticCurveTo(mouthX + 5.5, mouthY + 3.5, mouthX + 7.5, mouthY - 0.5);
    ctx.stroke();

    // Drool drip (extra pronounced when active or low HP)
    const droolLen = (isActive ? 7.5 : 4.2) + Math.sin(elapsedTime * 7 + germ.wobbleOffset) * 2.2;
    const droolX = mouthX + 3.5;
    ctx.fillStyle = "rgba(217, 249, 157, 0.85)";
    ctx.strokeStyle = "rgba(15, 23, 42, 0.55)";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(droolX - 1.8, mouthY + 1.5);
    ctx.lineTo(droolX + 1.8, mouthY + 1.5);
    ctx.quadraticCurveTo(droolX + 2.2, mouthY + droolLen, droolX, mouthY + droolLen + 2.5);
    ctx.quadraticCurveTo(droolX - 2.2, mouthY + droolLen, droolX - 1.8, mouthY + 1.5);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();

  // HP bar (anchor)
  const barW = 50;
  const barH = 7;
  const barX = germ.x - barW / 2;
  const barY = germ.y - GERM_RADIUS - 24;
  const showBar = !germ.dying || germ.deathTimer < DEATH_NOTICE_TIME;

  if (showBar) {
    ctx.fillStyle = "rgba(15, 23, 42, 0.84)";
    ctx.fillRect(barX - 1, barY - 1, barW + 2, barH + 2);
    ctx.fillStyle = germ.bodyColor;
    ctx.fillRect(barX, barY, barW * (germ.hp / germ.maxHp), barH);
  }

  // Squad slot badge tucked cleanly at the left edge of the HP bar
  if (showBar && teams[germ.team].length > 1) {
    const tag = `#${germ.slot + 1}`;
    ctx.save();
    ctx.font = "700 12px system-ui, sans-serif";
    const tagW = ctx.measureText(tag).width + 10;
    const tagH = 17;
    const tagX = barX - 2;
    const tagY = barY - tagH - 3;

    drawRoundRectPath(ctx, tagX, tagY, tagW, tagH, 6);
    ctx.fillStyle = "rgba(15, 23, 42, 0.9)";
    ctx.fill();
    ctx.strokeStyle = germ.bodyColor;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = "#f8fafc";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(tag, tagX + tagW / 2, tagY + tagH / 2 + 0.5);
    ctx.restore();
  }

  const isThinking =
    isActive && isCurrentTurnAI() && gameState === "AI_THINKING" && aiPhase === "preparing";

  // Active turn pointer (centered above HP bar; yields to thinking cloud while bot pauses)
  if (isActive && !isThinking) {
    const bob = Math.sin(elapsedTime * 6) * 4;
    const tipY = barY - 10 + bob;
    ctx.fillStyle = germ.bodyColor;
    ctx.beginPath();
    ctx.moveTo(germ.x, tipY + 11);
    ctx.lineTo(germ.x - 9, tipY);
    ctx.lineTo(germ.x + 9, tipY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // White cloud thinking bubble with rising thought puffs
  if (isThinking) {
    const flipLeft = germ.x > WIDTH - 140;
    const dir = flipLeft ? -1 : 1;
    const bob = Math.sin(elapsedTime * 3.6) * 2.5;
    const cx = Math.max(68, Math.min(WIDTH - 68, germ.x + dir * 44));
    const cy = barY - 34 + bob;

    ctx.save();

    // Stepping thought puffs leading from germ toward the cloud
    const puffs = [
      { x: germ.x + dir * 19, y: barY - 8 + bob * 0.3, r: 3.1 },
      { x: germ.x + dir * 28, y: barY - 18 + bob * 0.6, r: 4.6 }
    ];
    for (const pf of puffs) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(pf.x, pf.y, pf.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Scalloped white cloud body
    const cloudCircles = [
      { x: cx - 15, y: cy + 2, r: 10 },
      { x: cx - 5,  y: cy - 5, r: 12.5 },
      { x: cx + 8,  y: cy - 4, r: 11.5 },
      { x: cx + 17, y: cy + 3, r: 9.2 },
      { x: cx + 2,  y: cy + 6, r: 10.5 }
    ];

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    for (const c of cloudCircles) {
      ctx.moveTo(c.x + c.r, c.y);
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    }
    ctx.fill();

    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    for (const c of cloudCircles) {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Re-fill interior so internal puff seams disappear cleanly
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    for (const c of cloudCircles) {
      ctx.moveTo(c.x + c.r - 1.5, c.y);
      ctx.arc(c.x, c.y, Math.max(1, c.r - 1.5), 0, Math.PI * 2);
    }
    ctx.fill();

    // Three dark pulsing dots inside the cloud
    for (let i = 0; i < 3; i++) {
      const wave = Math.sin(elapsedTime * 7.2 - i * 1.15);
      const dotY = cy + 1 + wave * 2.2;
      const dotR = 2.2 + Math.max(0, wave) * 0.7;
      ctx.fillStyle = "#334155";
      ctx.beginPath();
      ctx.arc(cx - 8 + i * 8.5, dotY, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }
}

function drawLiquidPool(currentMap) {
  const liq = currentMap.liquid;
  ctx.save();

  ctx.beginPath();
  ctx.moveTo(-40, HEIGHT + 40);
  for (let x = -40; x <= WIDTH + 40; x += 28) {
    const wave = Math.sin(x * 0.018 + elapsedTime * 3.2) * 4.5;
    ctx.lineTo(x, WATER_Y + wave);
  }
  ctx.lineTo(WIDTH + 40, HEIGHT + 40);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, WATER_Y, 0, HEIGHT);
  grad.addColorStop(0, liq.topColor);
  grad.addColorStop(1, liq.bottomColor);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  for (let x = -40; x <= WIDTH + 40; x += 28) {
    const wave = Math.sin(x * 0.018 + elapsedTime * 3.2) * 4.5;
    if (x === -40) ctx.moveTo(x, WATER_Y + wave);
    else ctx.lineTo(x, WATER_Y + wave);
  }
  ctx.strokeStyle = liq.crestColor;
  ctx.lineWidth = 4.5;
  ctx.stroke();

  ctx.restore();

  if (typeof currentMap.drawLiquidOverlay === "function") {
    currentMap.drawLiquidOverlay(ctx, WIDTH, HEIGHT, WATER_Y, elapsedTime);
  }
}

// =============================================================================
// INPUT HANDLERS (Aim, Fire, Mouse-Wheel Zoom & Right-Drag Pan)
// =============================================================================
function updateAimFromMouse() {
  if (isPaused || !activeGerm || !activeGerm.alive || isCurrentTurnAI() || isInventoryOpen) return;
  if (typeof joystickAimAngle === "number") {
    activeGerm.aimAngle = joystickAimAngle;
    return;
  }
  activeGerm.aimAngle = Math.atan2(mouseY - activeGerm.y, mouseX - activeGerm.x);
}

canvas.addEventListener("contextmenu", (e) => e.preventDefault());

canvas.addEventListener(
  "wheel",
  (e) => {
    if (isPaused || isInventoryOpen) return;
    e.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const nx = (e.clientX - rect.left) * (VIEW_W / rect.width);
    const ny = (e.clientY - rect.top) * (VIEW_H / rect.height);
    mouseCanvasX = nx;
    mouseCanvasY = ny;

    if (gameState === "AIMING" && !isCurrentTurnAI() && camMode === "auto") {
      cancelAutoCamera();
    }

    const wx = targetCamX + (nx - VIEW_W / 2) / targetZoom;
    const wy = targetCamY + (ny - VIEW_H / 2) / targetZoom;
    const factor = e.deltaY < 0 ? 1.16 : 1 / 1.16;
    const nextZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, targetZoom * factor));

    if (Math.abs(nextZoom - targetZoom) > 0.001) {
      targetZoom = nextZoom;
      if (gameState === "AIMING" && !isCurrentTurnAI()) {
        const clamped = clampCamera(
          wx - (nx - VIEW_W / 2) / targetZoom,
          wy - (ny - VIEW_H / 2) / targetZoom,
          targetZoom
        );
        targetCamX = clamped.x;
        targetCamY = clamped.y;
        camMode = targetZoom > MIN_ZOOM + 0.02 ? "manual" : "follow";
      }
    }
  },
  { passive: false }
);

canvas.addEventListener("mousedown", (e) => {
  if (isPaused) return;
  joystickAimAngle = null;
  const rect = canvas.getBoundingClientRect();
  mouseCanvasX = (e.clientX - rect.left) * (VIEW_W / rect.width);
  mouseCanvasY = (e.clientY - rect.top) * (VIEW_H / rect.height);
  syncWorldMouse();

  if ((e.button === 2 || e.button === 1) && !isInventoryOpen) {
    if (e.button === 1) e.preventDefault();
    cancelAutoCamera();
    isPanning = true;
    panLastClientX = e.clientX;
    panLastClientY = e.clientY;
    camMode = "manual";
    updateCursorLock();
    return;
  }

  if (e.button !== 0 || isCurrentTurnAI() || isInventoryOpen) return;
  if (gameState === "PROJECTILE") {
    handleActiveWeaponTrigger();
    return;
  }
  if (gameState !== "AIMING") return;

  cancelAutoCamera();
  updateAimFromMouse();

  const weapon = getEquippedWeapon();
  if (weapon.noCharge) {
    fireWeapon();
    return;
  }

  isCharging = true;
  chargePower = 0.08;
  gameState = "CHARGING";
  updateCursorLock();
});

window.addEventListener("mousemove", (e) => {
  if (e.movementX || e.movementY) joystickAimAngle = null;
  const rect = canvas.getBoundingClientRect();
  mouseCanvasX = (e.clientX - rect.left) * (VIEW_W / rect.width);
  mouseCanvasY = (e.clientY - rect.top) * (VIEW_H / rect.height);

  if (isPanning) {
    const dxCanvas = (e.clientX - panLastClientX) * (VIEW_W / rect.width);
    const dyCanvas = (e.clientY - panLastClientY) * (VIEW_H / rect.height);
    panLastClientX = e.clientX;
    panLastClientY = e.clientY;

    const clamped = clampCamera(
      targetCamX - dxCanvas / camZoom,
      targetCamY - dyCanvas / camZoom,
      targetZoom
    );
    targetCamX = clamped.x;
    targetCamY = clamped.y;
    return;
  }

  syncWorldMouse();
  if (!isCurrentTurnAI() && !isInventoryOpen && (gameState === "AIMING" || gameState === "CHARGING")) {
    updateAimFromMouse();
  }
});

window.addEventListener("mouseup", (e) => {
  if (isPaused) return;
  if (e.button === 2 || e.button === 1) {
    if (isPanning) {
      isPanning = false;
      updateCursorLock();
    }
    return;
  }
  if (e.button !== 0 || !isCharging || gameState !== "CHARGING" || isCurrentTurnAI()) return;
  fireProjectile();
});

window.addEventListener("keydown", (e) => {
  if (document.body.classList.contains("menu-open")) return;
  if (document.body.classList.contains("leave-confirm-open")) return;
  if (document.body.classList.contains("controls-open")) return;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "Space"].includes(e.code)) {
    e.preventDefault();
  }

  if (e.code === "KeyP" && !e.repeat) {
    e.preventDefault();
    togglePause();
    return;
  }

  if (isPaused) return;

  if (e.code === "Tab" && !e.repeat && !isCurrentTurnAI() && (gameState === "AIMING" || isInventoryOpen)) {
    e.preventDefault();
    toggleInventory();
    return;
  }

  if (e.code === "Escape" && isInventoryOpen) {
    e.preventDefault();
    closeInventory();
    return;
  }

  if (e.code === "KeyC" && !e.repeat) {
    cancelAutoCamera();
    camMode = "follow";
    return;
  }
  if (e.code === "Digit0" && !e.repeat) {
    cancelAutoCamera();
    targetZoom = MIN_ZOOM;
    camMode = "follow";
    return;
  }

  if (isCurrentTurnAI()) return;

  const digitMatch = /^Digit([1-9])$/.exec(e.code);
  if (digitMatch) {
    selectWeapon(Number(digitMatch[1]) - 1);
  }

  if (isInventoryOpen) return;

  if (e.code === "KeyA" || e.code === "ArrowLeft") keys.left = true;
  if (e.code === "KeyD" || e.code === "ArrowRight") keys.right = true;

  if ((e.code === "KeyW" || e.code === "ArrowUp") && !e.repeat) {
    jumpActiveGerm();
  }

  if (e.code === "Space" && !e.repeat && gameState === "PROJECTILE") {
    handleActiveWeaponTrigger();
    return;
  }

  if (e.code === "Space" && !e.repeat && gameState === "AIMING") {
    cancelAutoCamera();
    const weapon = getEquippedWeapon();
    if (weapon.noCharge) {
      fireWeapon();
      return;
    }
    isCharging = true;
    chargePower = 0.08;
    gameState = "CHARGING";
    updateCursorLock();
  }
});

window.addEventListener("keyup", (e) => {
  if (isPaused) {
    keys.left = false;
    keys.right = false;
    return;
  }
  if (e.code === "KeyA" || e.code === "ArrowLeft") keys.left = false;
  if (e.code === "KeyD" || e.code === "ArrowRight") keys.right = false;

  if (e.code === "Space" && isCharging && gameState === "CHARGING" && !isCurrentTurnAI()) {
    fireProjectile();
  }
  if (e.code === "Space" && typeof pauseSolventLance === "function" && gameState === "PROJECTILE") {
    pauseSolventLance();
  }
});


window.addEventListener("blur", () => {
  keys.left = false;
  keys.right = false;
  isPanning = false;
  if (gameState === "CHARGING" && !isCurrentTurnAI()) {
    isCharging = false;
    chargePower = 0;
    gameState = "AIMING";
  }
  updateCursorLock();
});

changeWeaponBtn.addEventListener("click", toggleInventory);
if (mcWeaponBtn) mcWeaponBtn.addEventListener("click", toggleInventory);
inventoryCloseBtn.addEventListener("click", closeInventory);
inventoryOverlay.addEventListener("click", (e) => {
  if (e.target === inventoryOverlay) {
    closeInventory();
  }
});

function updateDifficultyUI() {
  aiDifficulty = Math.max(1, Math.min(4, Number(aiDifficulty) || 2));
  if (typeof window.refreshMatchSettingsUI === "function") {
    window.refreshMatchSettingsUI();
  }
}

function updateMatchBarUI() {
  normalizeSquadPresetForPlayers();
  if (typeof window.refreshMatchSettingsUI === "function") {
    window.refreshMatchSettingsUI();
  }
}

restartBtn.addEventListener("click", restartGame);

const menuFullscreenBtn = document.getElementById("menu-fullscreen-btn");
const menuFullscreenLabel = document.getElementById("menu-fullscreen-label");

function isTouchCapable() {
  return (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    (window.matchMedia && window.matchMedia("(pointer: coarse)").matches)
  );
}

let pseudoFullscreen = false;

function isNativeFullscreen() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement);
}

function isFullscreenActive() {
  return isNativeFullscreen() || pseudoFullscreen;
}

function fitGameCanvas() {
  if (!document.body.classList.contains("is-fullscreen")) {
    canvas.style.width = "";
    canvas.style.height = "";
    positionHudWeaponDock();
    return;
  }
  const stage = canvas.parentElement;
  if (!stage) return;
  const rect = stage.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  const ratio = VIEW_W / VIEW_H;
  let w = rect.width;
  let h = w / ratio;
  if (h > rect.height) {
    h = rect.height;
    w = h * ratio;
  }
  canvas.style.width = `${Math.floor(w)}px`;
  canvas.style.height = `${Math.floor(h)}px`;
  positionHudWeaponDock();
}

async function lockLandscape() {
  if (!isTouchCapable()) return;
  try {
    if (screen.orientation && typeof screen.orientation.lock === "function") {
      await screen.orientation.lock("landscape");
    }
  } catch (_) {}
}

function unlockLandscape() {
  try {
    if (screen.orientation && typeof screen.orientation.unlock === "function") {
      screen.orientation.unlock();
    }
  } catch (_) {}
}

async function enterFullscreenLandscape() {
  pseudoFullscreen = true;
  syncFullscreenUI();

  const el = document.documentElement;
  try {
    if (!isNativeFullscreen()) {
      if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        el.webkitRequestFullscreen();
      } else if (el.mozRequestFullScreen) {
        el.mozRequestFullScreen();
      } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
      }
    }
  } catch (_) {}

  await lockLandscape();

  if (isNativeFullscreen()) {
    pseudoFullscreen = false;
  }
  syncFullscreenUI();
}

async function toggleFullscreen() {
  if (isFullscreenActive()) {
    unlockLandscape();
    if (isNativeFullscreen()) {
      try {
        if (document.exitFullscreen) {
          await document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        } else if (document.mozCancelFullScreen) {
          document.mozCancelFullScreen();
        } else if (document.msExitFullscreen) {
          document.msExitFullscreen();
        }
      } catch (_) {}
    }
    pseudoFullscreen = false;
    syncFullscreenUI();
  } else {
    await enterFullscreenLandscape();
  }
}

function syncFullscreenUI() {
  const active = isFullscreenActive();
  document.body.classList.toggle("is-fullscreen", active);
  if (menuFullscreenLabel) {
    menuFullscreenLabel.textContent = active ? "Exit Fullscreen" : "Fullscreen";
  }
  fitGameCanvas();
  requestAnimationFrame(fitGameCanvas);
}

function handleNativeFullscreenChange() {
  if (isNativeFullscreen()) {
    pseudoFullscreen = false;
  }
  syncFullscreenUI();
}

fullscreenBtn.addEventListener("click", toggleFullscreen);
if (menuFullscreenBtn) {
  menuFullscreenBtn.addEventListener("click", toggleFullscreen);
}
document.addEventListener("fullscreenchange", handleNativeFullscreenChange);
document.addEventListener("webkitfullscreenchange", handleNativeFullscreenChange);
window.addEventListener("resize", fitGameCanvas);
window.addEventListener("orientationchange", () => {
  setTimeout(() => {
    fitGameCanvas();
    syncRotateOverlay();
  }, 120);
});

// =============================================================================
// MOBILE TOUCH CONTROLS (Aim, Fire, Zoom, One/Two-Finger Camera Pan)
// =============================================================================
const touchDevice = isTouchCapable();
if (touchDevice) {
  document.body.classList.add("touch-device");
}

const mcHint = document.getElementById("mc-hint");
const mcLeftBtn = document.getElementById("mc-left-btn");
const mcRightBtn = document.getElementById("mc-right-btn");
const mcJumpBtn = document.getElementById("mc-jump-btn");
const mcShootBtn = document.getElementById("mc-shoot-btn");
const mcZoomOutBtn = document.getElementById("mc-zoom-out-btn");
const mcZoomInBtn = document.getElementById("mc-zoom-in-btn");
const mcZoomFitBtn = document.getElementById("mc-zoom-fit-btn");
const mcAimPad = document.getElementById("mc-aim-pad");
const mcAimStick = document.getElementById("mc-aim-stick");

let touchPanLast = null;
let touchSingle = null;
let touchGesture = null;
let aimPointer = null;
const activeTouches = new Map();

function syncRotateOverlay() {
  const portrait = window.matchMedia("(orientation: portrait)").matches;
  document.body.classList.toggle("rotate-needed", touchDevice && portrait);
}

function clientToCanvasPoint(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (clientX - rect.left) * (VIEW_W / rect.width),
    y: (clientY - rect.top) * (VIEW_H / rect.height)
  };
}

function setMouseFromClient(clientX, clientY) {
  const p = clientToCanvasPoint(clientX, clientY);
  mouseCanvasX = p.x;
  mouseCanvasY = p.y;
  syncWorldMouse();
}

function panCameraByCanvasDelta(dxCanvas, dyCanvas) {
  const clamped = clampCamera(
    targetCamX - dxCanvas / camZoom,
    targetCamY - dyCanvas / camZoom,
    targetZoom
  );
  targetCamX = clamped.x;
  targetCamY = clamped.y;
}

function zoomCameraAtCanvasPoint(cx, cy, nextZoom) {
  const clampedZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, nextZoom));
  if (Math.abs(clampedZoom - targetZoom) <= 0.0005) return;
  const wx = targetCamX + (cx - VIEW_W / 2) / targetZoom;
  const wy = targetCamY + (cy - VIEW_H / 2) / targetZoom;
  targetZoom = clampedZoom;
  const clamped = clampCamera(
    wx - (cx - VIEW_W / 2) / targetZoom,
    wy - (cy - VIEW_H / 2) / targetZoom,
    targetZoom
  );
  targetCamX = clamped.x;
  targetCamY = clamped.y;
  camMode = targetZoom > MIN_ZOOM + 0.02 ? "manual" : "follow";
}

function adjustZoom(factor) {
  if (isPaused || isInventoryOpen) return;
  if (gameState === "AIMING" && !isCurrentTurnAI() && camMode === "auto") {
    cancelAutoCamera();
  }
  zoomCameraAtCanvasPoint(VIEW_W / 2, VIEW_H / 2, targetZoom * factor);
}

function fitCameraToMap() {
  if (isPaused || isInventoryOpen) return;
  cancelAutoCamera();
  targetZoom = MIN_ZOOM;
  const clamped = clampCamera(WIDTH / 2, HEIGHT / 2, targetZoom);
  targetCamX = clamped.x;
  targetCamY = clamped.y;
  camMode = "follow";
}

function readTouchGesture(list) {
  const a = list[0];
  const b = list[1];
  const pa = clientToCanvasPoint(a.clientX, a.clientY);
  const pb = clientToCanvasPoint(b.clientX, b.clientY);
  return {
    dist: Math.max(1, Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY)),
    midX: (pa.x + pb.x) / 2,
    midY: (pa.y + pb.y) / 2
  };
}

function canTouchAimNow() {
  return (
    !isCurrentTurnAI() &&
    (gameState === "AIMING" || gameState === "CHARGING")
  );
}

function hideTouchHint() {
  if (mcHint) mcHint.classList.add("hidden");
}

function handleCanvasTap(clientX, clientY) {
  if (isPaused || isInventoryOpen || isCurrentTurnAI()) return;
  if (
    gameState !== "AIMING" &&
    gameState !== "CHARGING" &&
    gameState !== "RETREAT"
  ) {
    return;
  }
  cancelAutoCamera();
  setMouseFromClient(clientX, clientY);
  joystickAimAngle = null;
  if (canTouchAimNow()) {
    updateAimFromMouse();
  }
  updateCursorLock();
}

canvas.addEventListener(
  "touchstart",
  (e) => {
    if (isPaused || isInventoryOpen) return;
    e.preventDefault();
    hideTouchHint();

    for (const t of e.changedTouches) {
      activeTouches.set(t.identifier, {
        id: t.identifier,
        clientX: t.clientX,
        clientY: t.clientY,
        startClientX: t.clientX,
        startClientY: t.clientY
      });
    }
    const list = Array.from(activeTouches.values());

    if (list.length === 1) {
      const t = list[0];
      const p = clientToCanvasPoint(t.clientX, t.clientY);
      touchSingle = {
        id: t.id,
        startClientX: t.clientX,
        startClientY: t.clientY,
        startTime: performance.now(),
        moved: false
      };
      touchPanLast = p;
      touchGesture = null;
    } else if (list.length >= 2) {
      touchSingle = null;
      touchPanLast = null;
      cancelAutoCamera();
      camMode = "manual";
      isPanning = true;
      touchGesture = readTouchGesture(list);
      updateCursorLock();
    }
  },
  { passive: false }
);

canvas.addEventListener(
  "touchmove",
  (e) => {
    if (isPaused || isInventoryOpen) return;
    e.preventDefault();

    for (const t of e.changedTouches) {
      const existing = activeTouches.get(t.identifier);
      if (existing) {
        existing.clientX = t.clientX;
        existing.clientY = t.clientY;
      }
    }
    const list = Array.from(activeTouches.values());

    if (list.length >= 2) {
      touchSingle = null;
      const next = readTouchGesture(list);
      if (!touchGesture) {
        touchGesture = next;
        return;
      }
      panCameraByCanvasDelta(next.midX - touchGesture.midX, next.midY - touchGesture.midY);
      const ratio = next.dist / touchGesture.dist;
      if (Math.abs(ratio - 1) > 0.005) {
        zoomCameraAtCanvasPoint(next.midX, next.midY, targetZoom * ratio);
      }
      camMode = "manual";
      isPanning = true;
      touchGesture = next;
      return;
    }

    if (list.length === 1) {
      const t = list[0];
      const p = clientToCanvasPoint(t.clientX, t.clientY);

      if (!touchSingle || touchSingle.id !== t.id) {
        touchSingle = {
          id: t.id,
          startClientX: t.clientX,
          startClientY: t.clientY,
          startTime: performance.now(),
          moved: true
        };
        touchPanLast = p;
      }

      if (!touchSingle.moved) {
        const travel = Math.hypot(
          t.clientX - touchSingle.startClientX,
          t.clientY - touchSingle.startClientY
        );
        if (travel < 7) return;
        touchSingle.moved = true;
        cancelAutoCamera();
        camMode = "manual";
        isPanning = true;
        updateCursorLock();
      }

      if (touchPanLast) {
        panCameraByCanvasDelta(p.x - touchPanLast.x, p.y - touchPanLast.y);
      }
      touchPanLast = p;
    }
  },
  { passive: false }
);

function endCanvasTouches(e, allowTap) {
  const ended = Array.from(e.changedTouches);
  let tapCandidate = null;

  if (
    allowTap &&
    activeTouches.size === 1 &&
    ended.length === 1 &&
    touchSingle &&
    !touchSingle.moved &&
    performance.now() - touchSingle.startTime < 400 &&
    touchSingle.id === ended[0].identifier
  ) {
    tapCandidate = ended[0];
  }

  for (const t of ended) {
    activeTouches.delete(t.identifier);
  }
  const list = Array.from(activeTouches.values());

  if (list.length < 2) {
    touchGesture = null;
  }
  if (list.length === 0) {
    touchPanLast = null;
    touchSingle = null;
    touchGesture = null;
    isPanning = false;
    updateCursorLock();
    if (tapCandidate) {
      handleCanvasTap(tapCandidate.clientX, tapCandidate.clientY);
    }
    return;
  }
  if (list.length === 1) {
    const t = list[0];
    const p = clientToCanvasPoint(t.clientX, t.clientY);
    touchSingle = {
      id: t.id,
      startClientX: t.clientX,
      startClientY: t.clientY,
      startTime: performance.now(),
      moved: true
    };
    touchPanLast = p;
  }
}

canvas.addEventListener("touchend", (e) => {
  e.preventDefault();
  endCanvasTouches(e, true);
}, { passive: false });

canvas.addEventListener("touchcancel", (e) => {
  endCanvasTouches(e, false);
  touchPanLast = null;
  touchSingle = null;
  touchGesture = null;
  isPanning = false;
  updateCursorLock();
});

function bindHoldControl(btn, onDown, onUp) {
  if (!btn) return;
  let activePointer = null;

  btn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (isPaused || document.body.classList.contains("menu-open")) return;
    activePointer = e.pointerId;
    try {
      btn.setPointerCapture(e.pointerId);
    } catch (_) {}
    btn.classList.add("pressed");
    onDown();
  });

  const release = (e) => {
    if (activePointer === null) return;
    if (e && e.pointerId !== undefined && e.pointerId !== activePointer) return;
    activePointer = null;
    btn.classList.remove("pressed");
    if (onUp) onUp();
  };

  btn.addEventListener("pointerup", release);
  btn.addEventListener("pointercancel", release);
  btn.addEventListener("lostpointercapture", release);
}

bindHoldControl(
  mcLeftBtn,
  () => {
    if (isCurrentTurnAI() || isInventoryOpen) return;
    keys.left = true;
  },
  () => {
    keys.left = false;
  }
);

bindHoldControl(
  mcRightBtn,
  () => {
    if (isCurrentTurnAI() || isInventoryOpen) return;
    keys.right = true;
  },
  () => {
    keys.right = false;
  }
);

bindHoldControl(
  mcJumpBtn,
  () => {
    if (!isCurrentTurnAI() && !isInventoryOpen) jumpActiveGerm();
  }
);

let shootPointer = null;

function startTouchShoot() {
  if (isPaused || isInventoryOpen || isCurrentTurnAI()) return;
  if (gameState === "PROJECTILE") {
    handleActiveWeaponTrigger();
    return;
  }
  if (gameState !== "AIMING") return;
  cancelAutoCamera();
  updateAimFromMouse();
  const weapon = getEquippedWeapon();
  if (weapon.noCharge) {
    fireWeapon();
    return;
  }
  isCharging = true;
  chargePower = 0.08;
  gameState = "CHARGING";
  if (mcShootBtn) mcShootBtn.classList.add("charging");
  updateCursorLock();
}

function endTouchShoot(e) {
  if (shootPointer === null) return;
  if (e && e.pointerId !== undefined && e.pointerId !== shootPointer) return;
  shootPointer = null;
  if (mcShootBtn) {
    mcShootBtn.classList.remove("pressed", "charging");
  }
  if (isPaused) return;
  if (isCharging && gameState === "CHARGING" && !isCurrentTurnAI()) {
    fireProjectile();
  }
}

if (mcShootBtn) {
  mcShootBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    shootPointer = e.pointerId;
    try {
      mcShootBtn.setPointerCapture(e.pointerId);
    } catch (_) {}
    mcShootBtn.classList.add("pressed");
    startTouchShoot();
  });
  mcShootBtn.addEventListener("pointerup", endTouchShoot);
  mcShootBtn.addEventListener("pointercancel", endTouchShoot);
  mcShootBtn.addEventListener("lostpointercapture", endTouchShoot);
}

if (mcZoomOutBtn) {
  mcZoomOutBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    adjustZoom(1 / 1.2);
  });
}
if (mcZoomInBtn) {
  mcZoomInBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    adjustZoom(1.2);
  });
}
if (mcZoomFitBtn) {
  mcZoomFitBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    fitCameraToMap();
  });
}
function updateAimFromPad(clientX, clientY) {
  if (!mcAimPad) return;
  const rect = mcAimPad.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const dx = clientX - cx;
  const dy = clientY - cy;
  const dist = Math.hypot(dx, dy);
  if (dist < 3) return;

  const angle = Math.atan2(dy, dx);
  joystickAimAngle = angle;
  if (activeGerm && activeGerm.alive) {
    activeGerm.aimAngle = angle;
  }

  const maxR = rect.width * 0.34;
  const scale = dist > maxR ? maxR / dist : 1;
  if (mcAimStick) {
    mcAimStick.style.transform = `translate(-50%, -50%) translate(${dx * scale}px, ${dy * scale}px)`;
  }
}

function resetAimPadVisual() {
  if (mcAimStick) {
    mcAimStick.style.transform = "translate(-50%, -50%)";
  }
  if (mcAimPad) mcAimPad.classList.remove("active");
}

if (mcAimPad) {
  mcAimPad.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    if (isPaused || isInventoryOpen || isCurrentTurnAI()) return;
    aimPointer = e.pointerId;
    try {
      mcAimPad.setPointerCapture(e.pointerId);
    } catch (_) {}
    mcAimPad.classList.add("active");
    updateAimFromPad(e.clientX, e.clientY);
  });

  mcAimPad.addEventListener("pointermove", (e) => {
    if (aimPointer !== e.pointerId) return;
    e.preventDefault();
    updateAimFromPad(e.clientX, e.clientY);
  });

  const releaseAimPad = (e) => {
    if (aimPointer !== e.pointerId) return;
    aimPointer = null;
    resetAimPadVisual();
  };
  mcAimPad.addEventListener("pointerup", releaseAimPad);
  mcAimPad.addEventListener("pointercancel", releaseAimPad);
  mcAimPad.addEventListener("lostpointercapture", releaseAimPad);
}

document.addEventListener("gesturestart", (e) => e.preventDefault());
if (window.matchMedia) {
  const portraitQuery = window.matchMedia("(orientation: portrait)");
  if (portraitQuery.addEventListener) {
    portraitQuery.addEventListener("change", syncRotateOverlay);
  } else if (portraitQuery.addListener) {
    portraitQuery.addListener(syncRotateOverlay);
  }
}
syncRotateOverlay();

pauseBtn.addEventListener("click", togglePause);
resumeBtn.addEventListener("click", () => setPaused(false));

// =============================================================================
// MAIN LOOP (Fixed timestep for identical physics across monitor Hz)
// =============================================================================
let lastTime = performance.now();
let accumulator = 0;

function loop(now) {
  const frameDt = Math.min((now - lastTime) / 1000, 0.05);
  lastTime = now;

  if (!isPaused) {
    accumulator += frameDt;
    while (accumulator >= FIXED_STEP) {
      updateTick(FIXED_STEP);
      accumulator -= FIXED_STEP;
    }
  } else {
    accumulator = 0;
  }

  render();
  requestAnimationFrame(loop);
}

initBgSpores();
updateDifficultyUI();
restartGame();
requestAnimationFrame(loop);