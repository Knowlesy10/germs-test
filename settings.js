(function () {
  const overlay = document.getElementById("match-settings-overlay");
  if (!overlay) return;

  const openBtn = document.getElementById("match-settings-btn");
  const closeBtn = document.getElementById("match-settings-close");
  const cancelBtn = document.getElementById("ms-cancel-btn");
  const restartBtn = document.getElementById("ms-restart-btn");
  const restartLabel = document.getElementById("ms-restart-label");
  const pendingNote = document.getElementById("ms-pending-note");

  const modeOptions = Array.from(overlay.querySelectorAll("[data-settings-mode]"));
  const playerOptions = Array.from(overlay.querySelectorAll("[data-settings-players]"));
  const squadOptions = Array.from(overlay.querySelectorAll("[data-settings-squad]"));

  const contextHeading = document.getElementById("ms-context-heading");
  const contextSub = document.getElementById("ms-context-sub");
  const difficultyPanel = document.getElementById("ms-difficulty-panel");
  const difficultyNote = document.getElementById("ms-difficulty-note");
  const difficultyRange = document.getElementById("ms-difficulty-range");
  const difficultyReadout = document.getElementById("ms-difficulty-readout");

  const DIFFICULTY_LABELS = ["Easy", "Normal", "Hard", "Sniper"];

  const SQUAD_LABELS = {
    "1each": "1 Germ per team",
    "2each": "2 Germs per team",
    "3each": "3 Germs per team"
  };

  let isOpen = false;
  let wasPaused = false;
  let pending = null;
  let baseline = null;

  function captureLiveConfig() {
    return {
      mode: gameMode === "local" ? "local" : "ai",
      players: typeof getMatchTeamCount === "function" ? getMatchTeamCount() : 2,
      squad: typeof squadPreset === "string" ? squadPreset : "3each",
      difficulty: Math.max(1, Math.min(4, Number(aiDifficulty) || 2))
    };
  }

  function render() {
    if (!isOpen || !pending || !baseline) return;

    const isAI = pending.mode === "ai";

    modeOptions.forEach((btn) => {
      const active = btn.dataset.settingsMode === pending.mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (contextHeading) {
      contextHeading.textContent = isAI ? "Opponents" : "Players";
    }
    if (contextSub) {
      contextSub.textContent = isAI
        ? "Choose number of AI opponents"
        : "Choose number of local players";
    }

    playerOptions.forEach((btn) => {
      const n = Number(btn.dataset.settingsPlayers);
      const active = n === pending.players;
      btn.textContent = isAI ? `1 vs ${n - 1} AI` : `${n} Players`;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    squadOptions.forEach((btn) => {
      const active = btn.dataset.settingsSquad === pending.squad;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const difficultyLabel =
      DIFFICULTY_LABELS[pending.difficulty - 1] || DIFFICULTY_LABELS[1];
    if (difficultyRange) {
      difficultyRange.value = String(pending.difficulty);
      difficultyRange.disabled = !isAI;
      difficultyRange.setAttribute("aria-valuetext", difficultyLabel);
    }
    if (difficultyReadout) {
      difficultyReadout.textContent = difficultyLabel;
    }

    if (difficultyPanel) {
      difficultyPanel.classList.toggle("is-disabled", !isAI);
    }
    if (difficultyNote) {
      difficultyNote.textContent = isAI
        ? "Applies immediately to AI shots"
        : "Not applicable for VS Friends";
      difficultyNote.classList.toggle("is-locked", !isAI);
    }

    const changes = [];
    if (pending.mode !== baseline.mode) {
      changes.push(pending.mode === "ai" ? "VS AI" : "VS Friends");
    }
    if (pending.players !== baseline.players) {
      changes.push(
        pending.mode === "ai"
          ? `1 vs ${pending.players - 1} AI`
          : `${pending.players} Players`
      );
    }
    if (pending.squad !== baseline.squad) {
      changes.push(SQUAD_LABELS[pending.squad] || pending.squad);
    }

    const hasChanges = changes.length > 0;
    if (restartLabel) {
      restartLabel.textContent = hasChanges ? "Apply & Restart Match" : "Restart Match";
    }
    if (pendingNote) {
      pendingNote.classList.toggle("has-changes", hasChanges);
      pendingNote.textContent = hasChanges
        ? `Restart required. Mode, player count, and squad size changes apply only when the new match starts (${changes.join(", ")}). Mid-match state is never changed live.`
        : "No pending setup changes. Restarting resets the current arena and turn order.";
    }
  }

  function openMatchSettings() {
    if (isOpen) return;
    pending = captureLiveConfig();
    baseline = { ...pending };
    wasPaused = typeof isPaused !== "undefined" ? !!isPaused : false;
    isOpen = true;

    document.body.classList.add("settings-open");
    overlay.classList.add("visible");
    overlay.setAttribute("aria-hidden", "false");

    if (typeof setPaused === "function") {
      setPaused(true);
    }
    render();

    const focusTarget = closeBtn || cancelBtn || restartBtn;
    if (focusTarget) {
      focusTarget.focus({ preventScroll: true });
    }
  }

  function closeMatchSettings(options = {}) {
    if (!isOpen) return;
    const restorePause = options.restorePause !== false;
    isOpen = false;
    pending = null;
    baseline = null;

    document.body.classList.remove("settings-open");
    overlay.classList.remove("visible");
    overlay.setAttribute("aria-hidden", "true");

    if (restorePause && !wasPaused && typeof setPaused === "function") {
      setPaused(false);
    }

    if (openBtn) {
      openBtn.focus({ preventScroll: true });
    }
  }

  function applyAndRestart() {
    if (!pending) return;
    const draft = { ...pending };
    closeMatchSettings({ restorePause: false });

    gameMode = draft.mode === "local" ? "local" : "ai";
    playerCount = Math.max(2, Math.min(5, Number(draft.players) || 2));
    squadPreset = draft.squad || "3each";
    if (typeof normalizeSquadPresetForPlayers === "function") {
      normalizeSquadPresetForPlayers();
    }
    aiDifficulty = Math.max(1, Math.min(4, Number(draft.difficulty) || 2));

    if (typeof restartGame === "function") {
      restartGame();
    }
  }

  modeOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!pending) return;
      pending.mode = btn.dataset.settingsMode === "local" ? "local" : "ai";
      render();
    });
  });

  playerOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!pending) return;
      pending.players = Number(btn.dataset.settingsPlayers) || 2;
      render();
    });
  });

  squadOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!pending) return;
      pending.squad = btn.dataset.settingsSquad;
      render();
    });
  });

  if (difficultyRange) {
    difficultyRange.addEventListener("input", () => {
      if (!pending || pending.mode !== "ai") return;
      pending.difficulty = Math.max(
        1,
        Math.min(4, Number(difficultyRange.value) || 2)
      );
      aiDifficulty = pending.difficulty;
      if (window.playUISound) {
        window.playUISound("tick");
      }
      render();
    });
  }

  if (openBtn) {
    openBtn.addEventListener("click", openMatchSettings);
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", () => closeMatchSettings());
  }
  if (cancelBtn) {
    cancelBtn.addEventListener("click", () => closeMatchSettings());
  }
  if (restartBtn) {
    restartBtn.addEventListener("click", applyAndRestart);
  }

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeMatchSettings();
    }
  });

  window.addEventListener(
    "keydown",
    (e) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeMatchSettings();
      }
    },
    true
  );

  window.openMatchSettings = openMatchSettings;
  window.closeMatchSettings = closeMatchSettings;
  window.refreshMatchSettingsUI = function () {
    if (isOpen) render();
  };
})();
