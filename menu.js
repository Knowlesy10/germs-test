(function () {
  const menuEl = document.getElementById("main-menu");
  if (!menuEl) return;

  const modeOptions = Array.from(menuEl.querySelectorAll("[data-menu-mode]"));
  const playerOptions = Array.from(menuEl.querySelectorAll("[data-menu-players]"));
  const squadOptions = Array.from(menuEl.querySelectorAll("[data-menu-squad]"));
  const mapOptions = Array.from(menuEl.querySelectorAll("[data-menu-map]"));
  const difficultyOptions = Array.from(menuEl.querySelectorAll("[data-menu-difficulty]"));
  const difficultyPanel = document.getElementById("mm-difficulty-panel");
  const contextHeading = document.getElementById("mm-context-heading");
  const contextSub = document.getElementById("mm-context-sub");
  const startBtn = document.getElementById("menu-start-btn");
  const creditsBtn = document.getElementById("menu-credits-btn");
  const submodal = document.getElementById("menu-submodal");
  const submodalTitle = document.getElementById("menu-submodal-title");
  const submodalBody = document.getElementById("menu-submodal-body");
  const submodalClose = document.getElementById("menu-submodal-close");
  const submodalBack = document.getElementById("menu-submodal-back");
  const openMenuBtn = document.getElementById("open-menu-btn");
  const gameoverMenuBtn = document.getElementById("gameover-menu-btn");
  const leaveConfirmOverlay = document.getElementById("leave-confirm-overlay");
  const leaveConfirmResumeBtn = document.getElementById("leave-confirm-resume-btn");
  const leaveConfirmLeaveBtn = document.getElementById("leave-confirm-leave-btn");

  let menuOpen = false;
  let activeSubpanel = null;
  let leaveConfirmOpen = false;

  function playMenuSound(kind) {
    if (window.GameAudio && typeof window.GameAudio.playUISound === "function") {
      window.GameAudio.playUISound(kind);
    }
  }

  function syncModeUI() {
    const mode = typeof gameMode === "string" ? gameMode : "ai";
    modeOptions.forEach((btn) => {
      const active = btn.dataset.menuMode === mode;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });
  }

  function syncPlayersUI() {
    const count = typeof getMatchTeamCount === "function" ? getMatchTeamCount() : 2;
    const isAI = gameMode === "ai";
    if (contextHeading) {
      contextHeading.textContent = isAI ? "Opponents" : "Players";
    }
    if (contextSub) {
      contextSub.textContent = isAI
        ? "Choose number of AI opponents"
        : "Choose number of local players";
    }
    playerOptions.forEach((btn) => {
      const n = Number(btn.dataset.menuPlayers);
      const active = n === count;
      btn.textContent = isAI ? `1 vs ${n - 1} AI` : `${n} Players`;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".player-btn").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.players) === count);
    });
  }

  function syncSquadUI() {
    if (typeof normalizeSquadPresetForPlayers === "function") {
      normalizeSquadPresetForPlayers();
    }
    squadOptions.forEach((btn) => {
      const active = btn.dataset.menuSquad === squadPreset;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (typeof updateMatchBarUI === "function") {
      updateMatchBarUI();
    } else {
      document.querySelectorAll(".squad-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.squad === squadPreset);
      });
    }
  }

  function syncMapUI() {
    const mapId =
      typeof getCurrentMap === "function" && getCurrentMap()
        ? getCurrentMap().id
        : "hospital";
    mapOptions.forEach((btn) => {
      const active = btn.dataset.menuMap === mapId;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function syncDifficultyUI() {
    const value = Math.max(1, Math.min(4, Number(aiDifficulty) || 2));
    const enabled = gameMode === "ai";
    aiDifficulty = value;

    difficultyOptions.forEach((btn) => {
      const active = Number(btn.dataset.menuDifficulty) === value;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
      btn.disabled = !enabled;
    });
    if (difficultyPanel) {
      difficultyPanel.classList.toggle("is-disabled", !enabled);
    }

    if (typeof updateDifficultyUI === "function") {
      updateDifficultyUI();
    }
  }

  function syncAllUI() {
    syncModeUI();
    syncPlayersUI();
    syncSquadUI();
    syncMapUI();
    syncDifficultyUI();
  }

  function closeSubpanel() {
    if (!activeSubpanel) return;
    activeSubpanel = null;
    submodal.classList.remove("visible");
    submodal.setAttribute("aria-hidden", "true");
    if (menuOpen) {
      startBtn.focus({ preventScroll: true });
    }
  }

  function openSubpanel(kind) {
    if (kind === "credits") {
      activeSubpanel = "credits";
      submodalTitle.textContent = "Credits & Settings";
      submodalBody.innerHTML = `
        <p class="mm-submodal-lead">GERMS &mdash; Turn-Based Bio-Artillery <span>v1.2.0</span></p>
        <p>An in-browser artillery duel built with HTML5 Canvas. Pick a mode, squad, map and bot difficulty from the main menu, then trade shots across a destructible arena.</p>
        <ul>
          <li>Mode, opponents, squad and map: Main Menu or in-match Match Settings</li>
          <li>AI difficulty: Main Menu or in-match Match Settings</li>
          <li>Pause: P or the Pause button (indefinite in local and vs. AI)</li>
          <li>Inventory: Tab or the Inventory button</li>
        </ul>
        <p>More settings and online play are planned for a future update.</p>
      `;
    } else {
      activeSubpanel = "room";
      submodalTitle.textContent = "Online Play";
      submodalBody.innerHTML = `
        <p class="mm-submodal-lead">Online multiplayer is not ready yet.</p>
        <p>Matchmaking will arrive in a future update. Local 2&ndash;5 Player and Vs. AI are ready to play right now.</p>
      `;
    }
    submodal.classList.add("visible");
    submodal.setAttribute("aria-hidden", "false");
    submodalBack.focus({ preventScroll: true });
  }

  function isMatchInProgress() {
    return typeof gameState !== "undefined" && gameState !== "GAME_OVER";
  }

  function openLeaveConfirm() {
    if (leaveConfirmOpen || !leaveConfirmOverlay) return;
    leaveConfirmOpen = true;
    document.body.classList.add("leave-confirm-open");
    leaveConfirmOverlay.classList.add("visible");
    leaveConfirmOverlay.setAttribute("aria-hidden", "false");
    if (typeof setPaused === "function") {
      setPaused(true);
    }
    playMenuSound("click");
    if (leaveConfirmResumeBtn) {
      leaveConfirmResumeBtn.focus({ preventScroll: true });
    }
  }

  function closeLeaveConfirm(options = {}) {
    if (!leaveConfirmOpen) return;
    const resume = options.resume !== false;
    leaveConfirmOpen = false;
    document.body.classList.remove("leave-confirm-open");
    if (leaveConfirmOverlay) {
      leaveConfirmOverlay.classList.remove("visible");
      leaveConfirmOverlay.setAttribute("aria-hidden", "true");
    }
    if (resume && typeof setPaused === "function") {
      setPaused(false);
    }
    if (openMenuBtn) {
      openMenuBtn.focus({ preventScroll: true });
    }
  }

  function leaveMatch() {
    closeLeaveConfirm({ resume: false });
    openMainMenu();
  }

  function openMainMenu() {
    if (typeof window.closeMatchSettings === "function") {
      window.closeMatchSettings({ restorePause: false });
    }
    menuOpen = true;
    activeSubpanel = null;
    submodal.classList.remove("visible");
    submodal.setAttribute("aria-hidden", "true");
    document.body.classList.add("menu-open");
    menuEl.classList.add("visible");
    menuEl.setAttribute("aria-hidden", "false");
    if (typeof setPaused === "function") {
      setPaused(true);
    }
    syncAllUI();
    startBtn.focus({ preventScroll: true });
  }

  function closeMainMenu() {
    menuOpen = false;
    activeSubpanel = null;
    submodal.classList.remove("visible");
    submodal.setAttribute("aria-hidden", "true");
    menuEl.classList.remove("visible");
    menuEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  }

  function startMatchFromMenu() {
    if (gameMode !== "ai" && gameMode !== "local") {
      gameMode = "ai";
    }
    if (typeof getMatchTeamCount === "function") {
      playerCount = getMatchTeamCount();
    }
    if (typeof normalizeSquadPresetForPlayers === "function") {
      normalizeSquadPresetForPlayers();
    }
    if (typeof SQUAD_PRESETS === "undefined" || !SQUAD_PRESETS[squadPreset]) {
      squadPreset = "3each";
    }
    aiDifficulty = Math.max(1, Math.min(4, Number(aiDifficulty) || 2));
    syncAllUI();
    if (typeof restartGame === "function") {
      restartGame();
    }
    closeMainMenu();
  }

  modeOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      gameMode = btn.dataset.menuMode;
      syncModeUI();
      syncPlayersUI();
      syncDifficultyUI();
      playMenuSound("select");
    });
  });

  playerOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      playerCount = Number(btn.dataset.menuPlayers) || 2;
      if (typeof normalizeSquadPresetForPlayers === "function") {
        normalizeSquadPresetForPlayers();
      }
      syncPlayersUI();
      syncSquadUI();
      playMenuSound("select");
    });
  });

  squadOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      squadPreset = btn.dataset.menuSquad;
      syncSquadUI();
      playMenuSound("select");
    });
  });

  difficultyOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.disabled) return;
      aiDifficulty = Math.max(1, Math.min(4, Number(btn.dataset.menuDifficulty) || 2));
      syncDifficultyUI();
      playMenuSound("select");
    });
  });

  mapOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof setCurrentMap === "function") {
        setCurrentMap(btn.dataset.menuMap);
      }
      syncMapUI();
      playMenuSound("select");
    });
  });

  startBtn.addEventListener("click", startMatchFromMenu);
  creditsBtn.addEventListener("click", () => openSubpanel("credits"));
  submodalClose.addEventListener("click", closeSubpanel);
  submodalBack.addEventListener("click", closeSubpanel);
  submodal.addEventListener("click", (e) => {
    if (e.target === submodal) closeSubpanel();
  });

  if (openMenuBtn) {
    openMenuBtn.addEventListener("click", () => {
      if (isMatchInProgress()) {
        openLeaveConfirm();
      } else {
        openMainMenu();
      }
    });
  }
  if (gameoverMenuBtn) {
    gameoverMenuBtn.addEventListener("click", openMainMenu);
  }
  if (leaveConfirmResumeBtn) {
    leaveConfirmResumeBtn.addEventListener("click", () => {
      playMenuSound("click");
      closeLeaveConfirm();
    });
  }
  if (leaveConfirmLeaveBtn) {
    leaveConfirmLeaveBtn.addEventListener("click", () => {
      playMenuSound("click");
      leaveMatch();
    });
  }
  if (leaveConfirmOverlay) {
    leaveConfirmOverlay.addEventListener("click", (e) => {
      if (e.target === leaveConfirmOverlay) {
        closeLeaveConfirm();
      }
    });
  }

  window.addEventListener("keydown", (e) => {
    if (leaveConfirmOpen) {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeLeaveConfirm();
      }
      return;
    }
    if (!menuOpen) return;

    if (e.key === "Escape") {
      if (activeSubpanel) {
        e.preventDefault();
        closeSubpanel();
      }
      return;
    }

    if (e.key === "Enter" && !activeSubpanel) {
      const target = document.activeElement;
      const tag = target ? target.tagName : "";
      if (["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(tag)) return;
      e.preventDefault();
      startMatchFromMenu();
    }
  });

  openMainMenu();
})();
