// =============================================================================
// MAPS — Registry & shared helpers for themed arenas (2880x1620 world)
// Individual arenas live in maps/ (e.g. maps/hospital.js, maps/petri.js).
// =============================================================================

const MAPS = {};
let currentMapId = DEFAULT_MAP_ID;

function mapRoundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y);
  c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.closePath();
}

function getCurrentMap() {
  return MAPS[currentMapId] || MAPS[DEFAULT_MAP_ID] || MAPS.hospital;
}

function setCurrentMap(mapId) {
  if (MAPS[mapId]) {
    currentMapId = mapId;
  }
}
