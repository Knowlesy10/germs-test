// =============================================================================
// CAMERA — Zoom, right-drag pan, parallax anchors & automated turn sweep
// Depends on VIEW_W, VIEW_H, WIDTH, HEIGHT from config.js.
// =============================================================================

const MIN_ZOOM = Math.max(VIEW_W / WIDTH, VIEW_H / HEIGHT); // ~0.67x fits full 2880x1620 ward
const MAX_ZOOM = 2.4;
const DEFAULT_ZOOM = 1.35;
const BG_PARALLAX = 0.35; // 0 = locked still, 1 = glued to foreground
const DEATH_CAM_ZOOM = 1.8; // Zoom target while watching a germ implode

// Automated between-turn camera timings (seconds)
const AUTO_INTRO_HOLD = 0.9;        // Hold full map at match start before zooming in
const AUTO_OVERVIEW_HOLD = 0.65;    // Hold full map between turns once zoomed out
const AUTO_ZOOM_IN_TIME = 0.85;     // Glide time onto the next active germ
const AUTO_OVERVIEW_MAX_WAIT = 1.6; // Safety cap before starting zoom-in

// Camera state (world coordinates)
let camZoom = MIN_ZOOM;
let targetZoom = MIN_ZOOM;
let camX = WIDTH / 2;
let camY = HEIGHT / 2;
let targetCamX = WIDTH / 2;
let targetCamY = HEIGHT / 2;
let camMode = "follow";    // "follow" | "manual" | "auto"
let autoCamPhase = "idle"; // "idle" | "overview" | "zoom_in"
let autoCamHold = 0;
let autoCamElapsed = 0;
let autoCamTimer = 0;
let deathCamTimer = 0;
let deathCamX = 0;
let deathCamY = 0;
let isPanning = false;
let panLastClientX = 0;
let panLastClientY = 0;

function clampCamera(cx, cy, zoom) {
  const halfW = VIEW_W / (2 * zoom);
  const halfH = VIEW_H / (2 * zoom);
  const minX = Math.min(WIDTH / 2, halfW);
  const maxX = Math.max(WIDTH / 2, WIDTH - halfW);
  const minY = Math.min(HEIGHT / 2, halfH);
  const maxY = Math.max(HEIGHT / 2, HEIGHT - halfH);
  return {
    x: Math.max(minX, Math.min(maxX, cx)),
    y: Math.max(minY, Math.min(maxY, cy))
  };
}

function canvasToWorld(cx, cy) {
  return {
    x: camX + (cx - VIEW_W / 2) / camZoom,
    y: camY + (cy - VIEW_H / 2) / camZoom
  };
}

function worldToCanvas(wx, wy) {
  return {
    x: VIEW_W / 2 + (wx - camX) * camZoom,
    y: VIEW_H / 2 + (wy - camY) * camZoom
  };
}

function snapCameraTo(wx, wy, zoom = targetZoom) {
  targetZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
  camZoom = targetZoom;
  const clamped = clampCamera(wx, wy, camZoom);
  camX = targetCamX = clamped.x;
  camY = targetCamY = clamped.y;
}

function startAutoTurnCamera(isIntro = false) {
  camMode = "auto";
  autoCamPhase = "overview";
  autoCamHold = isIntro ? AUTO_INTRO_HOLD : AUTO_OVERVIEW_HOLD;
  autoCamElapsed = 0;
  autoCamTimer = 0;
  isPanning = false;

  if (isIntro) {
    snapCameraTo(WIDTH / 2, HEIGHT / 2, MIN_ZOOM);
  } else {
    targetZoom = MIN_ZOOM;
    targetCamX = WIDTH / 2;
    targetCamY = HEIGHT / 2;
  }
}

function cancelAutoCamera() {
  if (camMode === "auto") {
    camMode = "follow";
    autoCamPhase = "idle";
    autoCamHold = 0;
    autoCamElapsed = 0;
    autoCamTimer = 0;
    targetZoom = camZoom;
    targetCamX = camX;
    targetCamY = camY;
  }
}

function focusCameraOnDeath(x, y, duration) {
  if (deathCamTimer > 0) {
    deathCamX = (deathCamX + x) * 0.5;
    deathCamY = (deathCamY + y) * 0.5;
    deathCamTimer = Math.max(deathCamTimer, duration);
  } else {
    deathCamX = x;
    deathCamY = y;
    deathCamTimer = duration;
  }
  lastFocusX = deathCamX;
  lastFocusY = deathCamY;
  cancelAutoCamera();
  camMode = "follow";
}

function isDeathCamActive() {
  return deathCamTimer > 0;
}

function syncWorldMouse() {
  const world = canvasToWorld(mouseCanvasX, mouseCanvasY);
  mouseX = world.x;
  mouseY = world.y;
}

function updateCamera(dt) {
  const deathFocusActive = deathCamTimer > 0 && !isPanning;
  if (deathCamTimer > 0) {
    deathCamTimer = Math.max(0, deathCamTimer - dt);
  }

  if (deathFocusActive) {
    targetCamX = deathCamX;
    targetCamY = deathCamY;
    targetZoom = Math.min(MAX_ZOOM, Math.max(targetZoom, DEATH_CAM_ZOOM));
  } else if (camMode === "auto") {
    if (autoCamPhase === "overview") {
      targetZoom = MIN_ZOOM;
      targetCamX = WIDTH / 2;
      targetCamY = HEIGHT / 2;
      autoCamElapsed += dt;

      const settledOut =
        Math.abs(camZoom - MIN_ZOOM) < 0.025 &&
        Math.abs(camX - WIDTH / 2) < 16 &&
        Math.abs(camY - HEIGHT / 2) < 16;

      if (settledOut) {
        autoCamHold -= dt;
      }

      if (autoCamHold <= 0 || autoCamElapsed >= AUTO_OVERVIEW_MAX_WAIT) {
        autoCamPhase = "zoom_in";
        autoCamTimer = AUTO_ZOOM_IN_TIME;
      }
    } else if (autoCamPhase === "zoom_in") {
      targetZoom = DEFAULT_ZOOM;
      if (activeGerm && activeGerm.alive) {
        targetCamX = activeGerm.x;
        targetCamY = activeGerm.y - 48;
      }
      autoCamTimer -= dt;
      if (autoCamTimer <= 0) {
        camMode = "follow";
        autoCamPhase = "idle";
      }
    }
    } else if (camMode === "follow") {
    if (gameState === "PROJECTILE" && projectiles.length > 0) {
      let sx = 0;
      let sy = 0;
      for (const p of projectiles) {
        sx += p.x;
        sy += p.y;
      }
      targetCamX = sx / projectiles.length;
      targetCamY = sy / projectiles.length;
    } else if (gameState === "SETTLING" || gameState === "PROJECTILE") {
      targetCamX = lastFocusX;
      targetCamY = lastFocusY;
    } else if (activeGerm && activeGerm.alive) {
      targetCamX = activeGerm.x;
      targetCamY = activeGerm.y - 48;
    }
  }

  const targetClamped = clampCamera(targetCamX, targetCamY, targetZoom);
  targetCamX = targetClamped.x;
  targetCamY = targetClamped.y;

  const zoomSpeed = deathFocusActive
    ? 5.5
    : camMode === "auto"
      ? autoCamPhase === "overview"
        ? 6.5
        : 5.0
      : 10;
  const panSpeed = deathFocusActive
    ? 5.5
    : camMode === "auto"
      ? autoCamPhase === "overview"
        ? 6.5
        : 5.0
      : 7.5;

  const zoomLerp = 1 - Math.exp(-zoomSpeed * dt);
  const panLerp = 1 - Math.exp(-panSpeed * dt);

  camZoom += (targetZoom - camZoom) * zoomLerp;
  camX += (targetCamX - camX) * panLerp;
  camY += (targetCamY - camY) * panLerp;

  const clamped = clampCamera(camX, camY, camZoom);
  camX = clamped.x;
  camY = clamped.y;
}
