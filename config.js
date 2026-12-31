// =============================================================================
// CONFIGURATION — Tweak physics, viewport, world scale, squads & AI tiers here
// Weapon definitions live in weapons.js.
// =============================================================================
// Display canvas resolution (keeps UI & zoom crisp)
const VIEW_W = 1920;
const VIEW_H = 1080;

// Playable world resolution (exact 16:9, 2.25x area of 1920x1080 — Worms scale!)
const WIDTH = 2880;
const HEIGHT = 1620;
const WATER_Y = 1525;
const FIXED_STEP = 1 / 60;

const DEFAULT_MAP_ID = "hospital"; // "hospital" | "petri"

const GRAVITY = 0.27;
const WIND_FORCE = 0.065; // Max horizontal wind acceleration per tick

const GERM_RADIUS = 17;
const GERM_MAX_HP = 100;
const MOVE_SPEED = 1.9;
const MAX_STEP_HEIGHT = 16;
const JUMP_SPEED = -7.8;
const JUMP_HORIZ_SPEED = 3.4;

const MIN_LAUNCH_SPEED = 5.0;
const MAX_LAUNCH_SPEED = 28.5; // Reaches cleanly across the full 2880px ward
const POWER_CHARGE_SPEED = 0.72;

const TURN_TIME_LIMIT = 25;
const TURN_SWITCH_DELAY = 1.5;
const MAX_SETTLE_TIMEOUT = 5.0;

// One squad size per team, in team order (supports 2-5 players)
const SQUAD_PRESETS = {
  "1each": [1, 1, 1, 1, 1],
  "2each": [2, 2, 2, 2, 2],
  "3each": [3, 3, 3, 3, 3]
};

const TEAM_COLORS = [
  { body: "#84cc16", dark: "#4d7c0f", label: "Player 1", colorName: "Green" },
  { body: "#c084fc", dark: "#6b21a8", label: "Player 2", colorName: "Purple" },
  { body: "#38bdf8", dark: "#0369a1", label: "Player 3", colorName: "Blue" },
  { body: "#fb923c", dark: "#c2410c", label: "Player 4", colorName: "Orange" },
  { body: "#f87171", dark: "#b91c1c", label: "Player 5", colorName: "Red" }
];


// AI difficulty tiers (1 = Easy .. 4 = Sniper)
const AI_DIFFICULTIES = {
  1: { label: "Easy",   angleSpread: 0.26,  powerSpread: 0.34,  scoreNoise: 95, specialChance: 0.20 },
  2: { label: "Normal", angleSpread: 0.16,  powerSpread: 0.20,  scoreNoise: 45, specialChance: 0.55 },
  3: { label: "Hard",   angleSpread: 0.10,  powerSpread: 0.13,  scoreNoise: 18, specialChance: 0.85 },
  4: { label: "Sniper", angleSpread: 0.015, powerSpread: 0.025, scoreNoise: 0,  specialChance: 1.0  }
};
