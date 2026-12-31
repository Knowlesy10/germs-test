(function () {
  const overlay = document.getElementById("controls-overlay");
  if (!overlay) return;

  const closeBtn = document.getElementById("controls-close-btn");
  const openButtons = Array.from(document.querySelectorAll("[data-controls-open]"));

  let lastTrigger = null;
  let autoPaused = false;

  function playSound(kind) {
    if (window.GameAudio && typeof window.GameAudio.playUISound === "function") {
      window.GameAudio.playUISound(kind);
    }
  }

  function isOpen() {
    return overlay.classList.contains("visible");
  }

  function openControls(trigger) {
    if (isOpen()) return;
    lastTrigger = trigger || null;

    // Opened straight from the live HUD: freeze the match while the player reads.
    autoPaused = false;
    if (
      typeof window.setPaused === "function" &&
      !document.body.classList.contains("menu-open") &&
      !document.body.classList.contains("is-paused")
    ) {
      window.setPaused(true);
      autoPaused = document.body.classList.contains("is-paused");
    }

    overlay.classList.add("visible");
    overlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("controls-open");
    playSound("click");
    if (closeBtn) {
      closeBtn.focus({ preventScroll: true });
    }
  }

  function closeControls() {
    if (!isOpen()) return;
    overlay.classList.remove("visible");
    overlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("controls-open");
    playSound("click");
    if (autoPaused && typeof window.setPaused === "function") {
      window.setPaused(false);
    }
    autoPaused = false;
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
    lastTrigger = null;
  }

  openButtons.forEach((btn) => {
    btn.addEventListener("click", () => openControls(btn));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeControls);
  }

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeControls();
  });

  window.addEventListener(
    "keydown",
    (e) => {
      if (!isOpen()) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        closeControls();
      }
    },
    true
  );
})();
