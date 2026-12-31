(function () {
  const menuEl = document.getElementById("main-menu");
  if (!menuEl) return;

  const modeOptions = Array.from(menuEl.querySelectorAll("[data-menu-mode]"));
  const squadOptions = Array.from(menuEl.querySelectorAll("[data-menu-squad]"));
  const mapOptions = Array.from(menuEl.querySelectorAll("[data-menu-map]"));
  const difficultySection = document.getElementById("mm-difficulty-section");
  const difficultySlider = document.getElementById("menu-difficulty-slider");
  const difficultyLabel = document.getElementById("menu-difficulty-label");
  const difficultyHelp = document.getElementById("menu-difficulty-help");
  const startBtn = document.getElementById("menu-start-btn");
  const creditsBtn = document.getElementById("menu-credits-btn");
  const submodal = document.getElementById("menu-submodal");
  const submodalTitle = document.getElementById("menu-submodal-title");
  const submodalBody = document.getElementById("menu-submodal-body");
  const submodalClose = document.getElementById("menu-submodal-close");
  const submodalBack = document.getElementById("menu-submodal-back");
  const openMenuBtn = document.getElementById("open-menu-btn");
  const gameoverMenuBtn = document.getElementById("gameover-menu-btn");
  const topDifficultySlider = document.getElementById("difficulty-slider");

  const DIFFICULTY_HELP = {
    1: "Forgiving bot aim & movement",
    2: "Standard bot aim & movement",
    3: "Sharper bot aim & movement",
    4: "Precise bot aim & movement",
    5: "Near-perfect bot aim & movement"
  };

  let menuOpen = false;
  let activeSubpanel = null;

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

  function syncSquadUI() {
    const squad = typeof squadPreset === "string" ? squadPreset : "3v3";
    squadOptions.forEach((btn) => {
      const active = btn.dataset.menuSquad === squad;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll(".squad-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.squad === squad);
    });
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
    const value = Math.max(1, Math.min(5, Number(aiDifficulty) || 2));
    const info = AI_DIFFICULTIES[value] || AI_DIFFICULTIES[2];
    const enabled = gameMode === "ai";

    difficultySlider.value = String(value);
    difficultySlider.disabled = !enabled;
    difficultySlider.setAttribute("aria-valuetext", info.label);
    difficultyLabel.textContent = info.label.toUpperCase();
    difficultyHelp.textContent = DIFFICULTY_HELP[value] || DIFFICULTY_HELP[2];
    difficultySection.classList.toggle("is-disabled", !enabled);

    if (typeof updateDifficultyUI === "function") {
      updateDifficultyUI();
    }
  }

  function syncAllUI() {
    syncModeUI();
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
          <li>Mode, squad and map selection: Main Menu</li>
          <li>AI difficulty: Main Menu or the in-match top bar</li>
          <li>Pause: P or the Pause button (indefinite in local and vs. AI)</li>
          <li>Inventory: Tab or the Inventory button</li>
        </ul>
        <p>More settings and online play are planned for a future update.</p>
      `;
    } else {
      activeSubpanel = "room";
      submodalTitle.textContent = "Create a Room";
      submodalBody.innerHTML = `
        <p class="mm-submodal-lead">Online multiplayer is not ready yet.</p>
        <p>Room hosting and joining will arrive in a future update. Local 2 Player and Vs. AI are ready to play right now.</p>
      `;
    }
    submodal.classList.add("visible");
    submodal.setAttribute("aria-hidden", "false");
    submodalBack.focus({ preventScroll: true });
  }

  function openMainMenu() {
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
    if (gameMode === "multiplayer") {
      openSubpanel("room");
      return;
    }
    if (gameMode !== "ai" && gameMode !== "local") {
      gameMode = "ai";
    }
    if (typeof SQUAD_PRESETS === "undefined" || !SQUAD_PRESETS[squadPreset]) {
      squadPreset = "3v3";
    }
    aiDifficulty = Math.max(1, Math.min(5, Number(aiDifficulty) || 2));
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
      syncDifficultyUI();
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

  mapOptions.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof setCurrentMap === "function") {
        setCurrentMap(btn.dataset.menuMap);
      }
      syncMapUI();
      playMenuSound("select");
    });
  });

  difficultySlider.addEventListener("input", () => {
    aiDifficulty = Math.max(1, Math.min(5, Number(difficultySlider.value) || 2));
    syncDifficultyUI();
  });

  if (topDifficultySlider) {
    topDifficultySlider.addEventListener("input", () => {
      if (menuOpen) syncDifficultyUI();
    });
  }

  startBtn.addEventListener("click", startMatchFromMenu);
  creditsBtn.addEventListener("click", () => openSubpanel("credits"));
  submodalClose.addEventListener("click", closeSubpanel);
  submodalBack.addEventListener("click", closeSubpanel);
  submodal.addEventListener("click", (e) => {
    if (e.target === submodal) closeSubpanel();
  });

  if (openMenuBtn) {
    openMenuBtn.addEventListener("click", openMainMenu);
  }
  if (gameoverMenuBtn) {
    gameoverMenuBtn.addEventListener("click", openMainMenu);
  }

  window.addEventListener("keydown", (e) => {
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
