// =============================================================================
// DESTRUCTIBLE TERRAIN CANVAS & PIXEL COLLISION HELPERS
// =============================================================================
const terrainCanvas = document.createElement("canvas");
terrainCanvas.width = WIDTH;
terrainCanvas.height = HEIGHT;
const terrainCtx = terrainCanvas.getContext("2d", { willReadFrequently: true });
let terrainImageData = null;

function generateTerrain() {
  getCurrentMap().generateTerrain(terrainCtx, WIDTH, HEIGHT);
  refreshTerrainCache();
}

function refreshTerrainCache() {
  terrainImageData = terrainCtx.getImageData(0, 0, WIDTH, HEIGHT);
}

function isSolid(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  if (ix < 0 || ix >= WIDTH || iy < 0 || iy >= HEIGHT) return false;
  if (typeof isPointOnBioGelBridge === "function" && isPointOnBioGelBridge(x, y)) return true;
  return terrainImageData.data[(iy * WIDTH + ix) * 4 + 3] > 128;
}

function getTerrainNormal(x, y) {
  let nx = 0;
  let ny = 0;
  const r = 6;
  for (let dy = -r; dy <= r; dy += 2) {
    for (let dx = -r; dx <= r; dx += 2) {
      if (dx === 0 && dy === 0) continue;
      if (!isSolid(x + dx, y + dy)) {
        nx += dx;
        ny += dy;
      }
    }
  }
  const len = Math.hypot(nx, ny);
  if (len < 0.001) return { x: 0, y: -1 };
  return { x: nx / len, y: ny / len };
}

function carveCrater(cx, cy, radius) {
  const map = getCurrentMap();
  terrainCtx.save();

  // Subtle dark scorch ring around the crater edge
  terrainCtx.globalCompositeOperation = "source-atop";
  terrainCtx.fillStyle = map.craterScorchColor || "rgba(12, 24, 18, 0.62)";
  terrainCtx.beginPath();
  terrainCtx.arc(cx, cy, radius + 7, 0, Math.PI * 2);
  terrainCtx.fill();

  // Opaque black fill ensures destination-out erases cleanly to full transparency
  terrainCtx.globalCompositeOperation = "destination-out";
  terrainCtx.fillStyle = "#000000";
  terrainCtx.beginPath();
  terrainCtx.arc(cx, cy, radius, 0, Math.PI * 2);
  terrainCtx.fill();

  terrainCtx.restore();
  refreshTerrainCache();
}

function addTerrainEllipse(cx, cy, rx, ry, fillColor = "#14b8a6", strokeColor = "#0f766e") {
  terrainCtx.save();
  terrainCtx.globalCompositeOperation = "source-over";

  terrainCtx.beginPath();
  terrainCtx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  terrainCtx.fillStyle = fillColor;
  terrainCtx.fill();
  terrainCtx.lineWidth = 4;
  terrainCtx.strokeStyle = strokeColor;
  terrainCtx.stroke();

  // Top gloss highlight
  terrainCtx.beginPath();
  terrainCtx.ellipse(cx - rx * 0.14, cy - ry * 0.36, rx * 0.52, ry * 0.25, 0, 0, Math.PI * 2);
  terrainCtx.fillStyle = "#99f6e4";
  terrainCtx.fill();

  // Subtle gel bubbles
  terrainCtx.fillStyle = "#0d9488";
  for (const [fx, fy, br] of [[-0.44, 0.27, 4.5], [0.07, 0.41, 3.6], [0.52, 0.14, 5], [0.26, -0.18, 3]]) {
    terrainCtx.beginPath();
    terrainCtx.arc(cx + fx * rx, cy + fy * ry, br, 0, Math.PI * 2);
    terrainCtx.fill();
  }

  terrainCtx.restore();
  refreshTerrainCache();
}

function findSurfaceY(x) {
  for (let y = 10; y < WATER_Y; y++) {
    if (isSolid(x, y)) return y;
  }
  return 300;
}

function isValidSpawnX(x) {
  if (x < GERM_RADIUS + 10 || x > WIDTH - GERM_RADIUS - 10) return false;
  const surfaceY = findSurfaceY(x);
  if (surfaceY >= WATER_Y - 90) return false;

  // Clear headroom above the spawn surface
  for (let dy = 6; dy <= GERM_RADIUS * 2 + 14; dy += 6) {
    if (isSolid(x, surfaceY - dy)) return false;
  }
  // Ground beneath the germ must be solid
  if (!isSolid(x, surfaceY + 8)) return false;

  // Footing on both sides: assets can be sloped or rounded, so allow a steeper
  // silhouette here — we only need enough solid surface around the germ to stand
  for (const dx of [-10, 10]) {
    const sx = x + dx;
    const sy = findSurfaceY(sx);
    if (Math.abs(sy - surfaceY) > 18) return false;
    if (!isSolid(sx, sy + 6)) return false;
    for (let dy = 6; dy <= GERM_RADIUS * 2 + 8; dy += 8) {
      if (isSolid(sx, sy - dy)) return false;
    }
  }
  return true;
}

function getFallbackSpawnXs(side, count) {
  const map = getCurrentMap();
  const [minX, maxX] =
    side === 0
      ? map.spawnLeft || [185, 405]
      : map.spawnRight || [WIDTH - 405, WIDTH - 185];

  if (count === 1) {
    return [Math.round(side === 0 ? minX + 40 : maxX - 40)];
  }
  const step = (maxX - minX) / (count - 1);
  const xs = [];
  for (let i = 0; i < count; i++) {
    xs.push(Math.round(minX + i * step));
  }
  return xs;
}

// Each team may spawn on any valid asset top on its own half of the map
function getSpawnSearchRange(side) {
  const edgeMargin = 70;
  const centerBuffer = 110;
  if (side === 0) {
    return [edgeMargin, Math.round(WIDTH / 2 - centerBuffer)];
  }
  return [Math.round(WIDTH / 2 + centerBuffer), WIDTH - edgeMargin];
}

function getSpawnXs(side, count) {
  const [minX, maxX] = getSpawnSearchRange(side);

  const valid = [];
  for (let x = Math.ceil(minX); x <= maxX; x += 8) {
    if (isValidSpawnX(x)) valid.push(x);
  }

  const minGap = count <= 1 ? 0 : Math.min(140, (maxX - minX) / (count + 0.5));

  if (valid.length >= count) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const pool = valid.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      const picked = [];
      for (const x of pool) {
        if (picked.every((p) => Math.abs(p - x) >= minGap)) {
          picked.push(x);
          if (picked.length === count) break;
        }
      }
      if (picked.length === count) {
        picked.sort((a, b) => a - b);
        return picked;
      }
    }
  }

  return getFallbackSpawnXs(side, count);
}

// Spread 3-5 teams around the arena in turn order, preserving the classic
// left-half vs right-half layout for 2-team matches.
function getTeamSpawnXs(teamId, teamCount, count) {
  if (teamCount <= 2) return getSpawnXs(teamId, count);

  const edge = 90;
  const span = WIDTH - edge * 2;
  const zoneWidth = span / teamCount;
  const zoneMin = Math.ceil(edge + zoneWidth * teamId + 14);
  const zoneMax = Math.floor(edge + zoneWidth * (teamId + 1) - 14);

  const valid = [];
  for (let x = zoneMin; x <= zoneMax; x += 8) {
    if (isValidSpawnX(x)) valid.push(x);
  }

  const minGap = count <= 1 ? 0 : Math.min(105, (zoneMax - zoneMin) / (count + 0.5));

  if (valid.length >= count) {
    for (let attempt = 0; attempt < 60; attempt++) {
      const pool = valid.slice();
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i];
        pool[i] = pool[j];
        pool[j] = tmp;
      }
      const picked = [];
      for (const x of pool) {
        if (picked.every((p) => Math.abs(p - x) >= minGap)) {
          picked.push(x);
          if (picked.length === count) break;
        }
      }
      if (picked.length === count) {
        picked.sort((a, b) => a - b);
        return picked;
      }
    }
  }

  // Sparse terrain fallback: pick the best valid positions nearest the zone targets.
  const center = (zoneMin + zoneMax) / 2;
  const fallbackSpan = Math.max(120, Math.min(zoneWidth * 0.38, 130));
  const fallbackMin = Math.max(edge, center - fallbackSpan);
  const fallbackMax = Math.min(WIDTH - edge, center + fallbackSpan);
  const targets = [];
  for (let i = 0; i < count; i++) {
    targets.push(count === 1 ? center : fallbackMin + (i * (fallbackMax - fallbackMin)) / (count - 1));
  }

  const chosen = [];
  for (const target of targets) {
    let best = null;
    let bestDist = Infinity;
    for (let x = Math.ceil(edge); x <= WIDTH - edge; x += 4) {
      if (chosen.some((c) => Math.abs(c - x) < 28)) continue;
      if (isValidSpawnX(x)) {
        const d = Math.abs(x - target);
        if (d < bestDist) {
          bestDist = d;
          best = x;
        }
      }
    }
    if (best === null) {
      best = Math.round(Math.max(GERM_RADIUS + 16, Math.min(WIDTH - GERM_RADIUS - 16, target)));
    }
    chosen.push(best);
  }
  chosen.sort((a, b) => a - b);
  return chosen;
}
