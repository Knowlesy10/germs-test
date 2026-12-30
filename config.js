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

// [Team 0 count (Green), Team 1 count (Purple / AI)]
const SQUAD_PRESETS = {
  "3v3": [3, 3],
  "1v3": [1, 3],
  "1v1": [1, 1]
};

const TEAM_COLORS = [
  { body: "#84cc16", dark: "#4d7c0f", label: "Player 1" },
  { body: "#c084fc", dark: "#6b21a8", label: "Player 2" }
];


// AI difficulty tiers (1 = Easy .. 5 = Sniper)
const AI_DIFFICULTIES = {
  1: { label: "Easy",   angleSpread: 0.26,  powerSpread: 0.34,  scoreNoise: 95, specialChance: 0.20 },
  2: { label: "Normal", angleSpread: 0.16,  powerSpread: 0.20,  scoreNoise: 45, specialChance: 0.55 },
  3: { label: "Hard",   angleSpread: 0.10,  powerSpread: 0.13,  scoreNoise: 18, specialChance: 0.85 },
  4: { label: "Expert", angleSpread: 0.055, powerSpread: 0.08,  scoreNoise: 5,  specialChance: 1.0  },
  5: { label: "Sniper", angleSpread: 0.015, powerSpread: 0.025, scoreNoise: 0,  specialChance: 1.0  }
};
