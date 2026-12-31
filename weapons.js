// =============================================================================
// WEAPONS — Definitions, UI metadata, firing, projectile physics & rendering
// Overhauled 14-entry roster + tactical abilities (Cell Division, Cellular Shift)
// =============================================================================

const WEAPONS = [
  {
    id: 0,
    type: "glob",
    name: "Acid Glob",
    desc: "Starter arc · drifts in wind",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M18 5C18 5 9 16.5 9 23a9 9 0 0 0 18 0C27 16.5 18 5 18 5Z" fill="#84cc16" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="14.5" cy="21" r="2.2" fill="#ecfccb"/></svg>`,
    targeting: "aim",
    noCharge: false,
    aiReady: true,
    startAmmo: Infinity,
    radius: 8,
    windFactor: 1.0,
    craterRadius: 50,
    damageRadius: 84,
    maxDamage: 38,
    maxKnockback: 9.6,
    projColor: "#bef264",
    trailColor: "163, 230, 53",
    aimColor: "217, 249, 157"
  },
  {
    id: 1,
    type: "grenade",
    name: "Disinfectant Grenade",
    desc: "Bounces · 3s fuse",
    svg: `<svg viewBox="0 0 36 36" fill="none"><rect x="14" y="5" width="8" height="4" rx="1" fill="#94a3b8" stroke="#0f172a" stroke-width="2"/><path d="M11 12h14l2 4v12a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3V16l2-4Z" fill="#38bdf8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/><path d="M18 17v9M14 21.5h8" stroke="#f8fafc" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
    aiReady: true,
    startAmmo: 5,
    radius: 9,
    windFactor: 0.25,
    fuseSeconds: 3.0,
    bounceFactor: 0.52,
    craterRadius: 60,
    damageRadius: 98,
    maxDamage: 44,
    maxKnockback: 11.2,
    projColor: "#38bdf8",
    trailColor: "56, 189, 248",
    aimColor: "186, 230, 253"
  },
  {
    id: 2,
    type: "cluster",
    name: "Spore Cluster",
    desc: "Splits into 4 mini spores",
    svg: `<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="11" r="5.2" fill="#a855f7" stroke="#0f172a" stroke-width="2"/><circle cx="10.5" cy="24.5" r="5.2" fill="#c084fc" stroke="#0f172a" stroke-width="2"/><circle cx="25.5" cy="24.5" r="5.2" fill="#9333ea" stroke="#0f172a" stroke-width="2"/><path d="M18 16.2v4.5M14.8 22l3.2-1.8 3.2 1.8" stroke="#0f172a" stroke-width="1.8" stroke-linecap="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
    aiReady: true,
    startAmmo: 3,
    radius: 9.5,
    windFactor: 0.85,
    craterRadius: 28,
    damageRadius: 56,
    maxDamage: 14,
    maxKnockback: 5.2,
    projColor: "#e879f9",
    trailColor: "232, 121, 249",
    aimColor: "245, 208, 254"
  },
    {
    id: 3,
    type: "lance",
    name: "Bleach Sniper",
    desc: "High-velocity direct shot · no wind",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M6 18h20M20 11l9 7-9 7" stroke="#fef08a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9" cy="18" r="4" fill="#fef9c3" stroke="#0f172a" stroke-width="2"/></svg>`,
    targeting: "aim",
    noCharge: false,
    maxRange: 1850,
    aiReady: false,
    startAmmo: 4,
    radius: 6.5,
    gravityFactor: 0.08,
    windFactor: 0.0,
    craterRadius: 24,
    damageRadius: 56,
    maxDamage: 34,
    maxKnockback: 7.5,
    projColor: "#fef08a",
    trailColor: "254, 240, 138",
    aimColor: "254, 249, 195"
  },
  {
    id: 4,
    type: "sneeze",
    name: "Sneeze Blast",
    desc: "Close gust · huge knockback",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M7 18 28 7v22L7 18Z" fill="#fde047" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="22" cy="15" r="1.8" fill="#0f172a"/><circle cx="24" cy="21" r="1.5" fill="#0f172a"/><circle cx="17" cy="18" r="1.6" fill="#0f172a"/></svg>`,
    targeting: "aim",
    noCharge: true,
    reach: 165,
    coneHalfAngle: 0.62,
    liftVy: -5.6,
    aiReady: false,
    startAmmo: 3,
    radius: 10,
    windFactor: 0.0,
    craterRadius: 0,
    damageRadius: 165,
    maxDamage: 16,
    maxKnockback: 17.0,
    projColor: "#5eead4",
    trailColor: "94, 234, 212",
    aimColor: "153, 246, 228"
  },
  {
    id: 5,
    type: "soap",
    name: "Soap Bar Bomb",
    desc: "Drop & run · SOAP blast",
    svg: `<svg viewBox="0 0 36 36" fill="none"><rect x="5" y="12" width="26" height="16" rx="4" fill="#f472b6" stroke="#0f172a" stroke-width="2.2"/><text x="18" y="23" text-anchor="middle" fill="#fff1f2" font-size="7.2" font-weight="900" font-family="system-ui, sans-serif">SOAP</text><circle cx="27" cy="7.5" r="2.5" fill="#facc15"/></svg>`,
    targeting: "drop",
    noCharge: true,
    aiReady: false,
    startAmmo: 2,
    radius: 12,
    windFactor: 0.05,
    fuseSeconds: 3.0,
    bounceFactor: 0.22,
    groundFriction: 0.74,
    craterRadius: 90,
    damageRadius: 138,
    maxDamage: 56,
    maxKnockback: 14.0,
    projColor: "#fb7185",
    trailColor: "251, 113, 133",
    aimColor: "254, 205, 211"
  },
  {
    id: 6,
    type: "strike",
    name: "Sanitizer Strike",
    desc: "Click map · mist hazard airstrike",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M5 14h15l5-5h4l-2 5h4l2 2.5-2 2.5h-4l2 5h-4l-5-5H5l-2-2.5L5 14Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/><path d="M10 27c2-3 6-3 8 0s6 3 8 0" stroke="#bae6fd" stroke-width="2.6" stroke-linecap="round"/></svg>`,
    targeting: "map",
    noCharge: true,
    dropOffsets: [-88, -44, 0, 44, 88],
    carrierY: 96,
    carrierSpeed: 28,
    mistDuration: 6.0,
    mistRadius: 72,
    mistTickDamage: 7,
    aiReady: false,
    startAmmo: 2,
    radius: 7,
    windFactor: 0.25,
    craterRadius: 24,
    damageRadius: 58,
    maxDamage: 16,
    maxKnockback: 5.5,
    projColor: "#e0f2fe",
    trailColor: "186, 230, 253",
    aimColor: "186, 230, 253"
  },
  {
    id: 7,
    type: "bleach",
    name: "Bleach Puddle",
    desc: "Proximity hazard · burns on contact",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M7 24c0-5 5-9 11-9s11 4 11 9c0 3.2-4.8 5-11 5S7 27.2 7 24Z" fill="#fef9c3" stroke="#0f172a" stroke-width="2.2"/><path d="M18 6l4 7.5a4.6 4.6 0 1 1-8 0L18 6Z" fill="#fde047" stroke="#0f172a" stroke-width="1.8"/></svg>`,
    targeting: "aim",
    noCharge: false,
    puddleRadius: 56,
    puddleDuration: 18.0,
    triggerRadius: 46,
    aiReady: false,
    startAmmo: 3,
    radius: 9,
    windFactor: 0.45,
    craterRadius: 22,
    damageRadius: 78,
    maxDamage: 34,
    maxKnockback: 8.5,
    projColor: "#fef08a",
    trailColor: "254, 240, 138",
    aimColor: "254, 249, 195"
  },
  {
    id: 8,
    type: "lance_erode",
    name: "Solvent Lance",
    desc: "Melts vertical holes · Space stops",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M18 5v22M11 21l7 8 7-8" stroke="#67e8f9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="18" cy="11" r="4" fill="#ecfeff" stroke="#0e7490" stroke-width="2"/></svg>`,
    targeting: "drop",
    noCharge: true,
    drillSeconds: 2.2,
    carveInterval: 0.075,
    carveRadius: 24,
    aiReady: false,
    startAmmo: 3,
    radius: 10,
    windFactor: 0.0,
    craterRadius: 24,
    damageRadius: 48,
    maxDamage: 10,
    maxKnockback: 4.5,
    projColor: "#67e8f9",
    trailColor: "103, 232, 249",
    aimColor: "165, 243, 252"
  },
  {
    id: 9,
    type: "gel",
    name: "Bio-Gel Bridge",
    desc: "Free action · extrudes a thin bridge",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M5 24c6-7 20-7 26 0" stroke="#2dd4bf" stroke-width="6.5" stroke-linecap="round"/><path d="M5 24c6-7 20-7 26 0" stroke="#0f766e" stroke-width="2" stroke-linecap="round"/></svg>`,
    targeting: "map",
    noCharge: true,
    bridgeSpan: 170,
    bridgeThickness: 12,
    aiReady: false,
    startAmmo: 3,
    radius: 10,
    windFactor: 0.35,
    craterRadius: 0,
    damageRadius: 0,
    maxDamage: 0,
    maxKnockback: 0,
    projColor: "#2dd4bf",
    trailColor: "45, 212, 191",
    aimColor: "153, 246, 228"
  },
  {
    id: 10,
    type: "shift",
    name: "Teleport",
    desc: "Click map · wind-drifted float",
    svg: `<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="10" stroke="#38bdf8" stroke-width="2.2" stroke-dasharray="4 3"/><path d="M9 14c5-4 13-4 18 0M11 23c4 3 10 3 14 0" stroke="#a5f3fc" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    targeting: "map",
    noCharge: true,
    driftPerWind: 36,
    aiReady: false,
    startAmmo: 2,
    radius: 10,
    windFactor: 0.0,
    craterRadius: 0,
    damageRadius: 0,
    maxDamage: 0,
    maxKnockback: 0,
    projColor: "#7dd3fc",
    trailColor: "125, 211, 252",
    aimColor: "186, 230, 253"
  },
  {
    id: 11,
    type: "mega",
    name: "Mega-Sneeze Finisher",
    desc: "1/game ult · huge blast + 6 spores",
    svg: `<svg viewBox="0 0 36 36" fill="none"><circle cx="13" cy="18" r="5" fill="#fb923c" stroke="#0f172a" stroke-width="2"/><path d="M19 11c5 2 8 4.5 8 7s-3 5-8 7" stroke="#fed7aa" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7c6.5 3.2 9.5 6.8 9.5 11s-3 7.8-9.5 11" stroke="#f97316" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
    oncePerGame: true,
    aiReady: false,
    startAmmo: 1,
    radius: 11.5,
    windFactor: 0.35,
    pauseFuse: 2.0,
    maxAirSeconds: 4.2,
    bounceFactor: 0.55,
    craterRadius: 86,
    damageRadius: 152,
    maxDamage: 62,
    maxKnockback: 16.0,
    projColor: "#facc15",
    trailColor: "250, 204, 21",
    aimColor: "254, 240, 138"
  },
  {
    id: 12,
    type: "bunny",
    name: "Dust Bunny",
    desc: "Hops along · Space to blast",
    svg: `<svg viewBox="0 0 36 36" fill="none"><ellipse cx="13.5" cy="10" rx="3.2" ry="6.2" transform="rotate(-12 13.5 10)" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/><ellipse cx="22.5" cy="10" rx="3.2" ry="6.2" transform="rotate(12 22.5 10)" fill="#cbd5e1" stroke="#0f172a" stroke-width="2"/><circle cx="18" cy="22.5" r="8.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.2"/><circle cx="15" cy="21" r="1.4" fill="#0f172a"/><circle cx="21" cy="21" r="1.4" fill="#0f172a"/></svg>`,
    targeting: "drop",
    noCharge: true,
    moveSpeed: 3.9,
    hopVy: -5.8,
    fuseSeconds: 6.0,
    aiReady: false,
    startAmmo: 2,
    radius: 13,
    windFactor: 0.0,
    craterRadius: 72,
    damageRadius: 120,
    maxDamage: 50,
    maxKnockback: 13.5,
    projColor: "#e2e8f0",
    trailColor: "203, 213, 225",
    aimColor: "226, 232, 240"
  },
  {
    id: 13,
    type: "mine",
    name: "Snot Mine",
    desc: "Sticky proximity mine · arms on ground",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M8 25c0-6 4.5-11 10-11s10 5 10 11c0 2.8-4.5 4.5-10 4.5S8 27.8 8 25Z" fill="#84cc16" stroke="#0f172a" stroke-width="2.2"/><circle cx="15" cy="21" r="2.2" fill="#d9f99d"/><circle cx="22" cy="23" r="1.8" fill="#bef264"/><circle cx="18" cy="11" r="3" fill="#ef4444" stroke="#0f172a" stroke-width="1.6"/></svg>`,
    targeting: "aim",
    noCharge: false,
    triggerRadius: 44,
    mineDuration: 24.0,
    aiReady: false,
    startAmmo: 3,
    radius: 9.5,
    windFactor: 0.35,
    craterRadius: 56,
    damageRadius: 96,
    maxDamage: 42,
    maxKnockback: 11.5,
    projColor: "#a3e635",
    trailColor: "163, 230, 53",
    aimColor: "217, 249, 157"
  }
];

const MINI_SPORE_CONFIG = {
  radius: 6,
  windFactor: 0.4,
  craterRadius: 32,
  damageRadius: 60,
  maxDamage: 18,
  maxKnockback: 5.8,
  projColor: "#f0abfc",
  trailColor: "217, 70, 239"
};

const MEGA_SPORE_CONFIG = {
  radius: 6.5,
  windFactor: 0.35,
  craterRadius: 36,
  damageRadius: 68,
  maxDamage: 20,
  maxKnockback: 6.6,
  projColor: "#34d399",
  trailColor: "52, 211, 153"
};

// Transient weapon & hazard state (reset on turn switch / match restart)
let shotsRemaining = 0;
let shotCooldown = 0;
let activeStrikes = [];
let activeDrill = null;
let lancePaused = false;
let lancePausedRemaining = 0;
let activeShift = null;
let activeMistZones = [];
let activeBleachPuddles = [];
let activeSnotMines = [];
let activeRetreatMine = null;
let freeActionPending = false;
let bioGelPads = [];
let megaUsedByTeam = [false, false, false, false, false];

function resetWeaponState() {
  shotsRemaining = 0;
  shotCooldown = 0;
  activeStrikes = [];
  activeDrill = null;
  lancePaused = false;
  lancePausedRemaining = 0;
  activeShift = null;
  activeRetreatMine = null;
  freeActionPending = false;
}


function resetMatchWeaponState() {
  resetWeaponState();
  activeMistZones = [];
  activeBleachPuddles = [];
  activeSnotMines = [];
  activeRetreatMine = null;
  bioGelPads = [];
  megaUsedByTeam = Array.from(
    { length: typeof getMatchTeamCount === "function" ? getMatchTeamCount() : 5 },
    () => false
  );
}

function getEquippedWeapon() {
  return WEAPONS[selectedWeapons[activeTeam]] || WEAPONS[0];
}

function isWeaponBlockedForTeam(weapon, teamId) {
  if (!weapon) return true;
  if (weapon.oncePerGame && megaUsedByTeam[teamId]) return true;
  return false;
}

function consumeSelectedAmmo() {
  const weapon = getEquippedWeapon();
  if (weapon.oncePerGame) {
    megaUsedByTeam[activeTeam] = true;
    teamAmmo[activeTeam][weapon.id] = 0;
    return;
  }
  if (teamAmmo[activeTeam][weapon.id] !== Infinity) {
    teamAmmo[activeTeam][weapon.id] = Math.max(0, teamAmmo[activeTeam][weapon.id] - 1);
  }
}

function finishInstantAction() {
  isCharging = false;
  chargePower = 0;
  aiPlan = null;
  aiPhase = "idle";
  keys.left = false;
  keys.right = false;
  settleTimer = 0;
  settleElapsed = 0;
  gameState = "SETTLING";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function resumeAfterFreeAction() {
  isCharging = false;
  chargePower = 0;
  keys.left = false;
  keys.right = false;
  shotCooldown = 0;
  ensureValidWeaponSelected();
  if (isCurrentTurnAI()) {
    aiPlan = null;
    aiMove = null;
    aiSkipGel = true;
    aiSkipMove = true;
    aiPhase = "preparing";
    aiTimer = 0;
    aiThinkDuration = 0.6 + Math.random() * 0.8;
    gameState = "AI_THINKING";
  } else {
    aiPlan = null;
    aiPhase = "idle";
    gameState = "AIMING";
  }
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function handleActiveWeaponTrigger() {
  if (activeDrill && activeDrill.age >= 0.15) {
    return pauseSolventLance();
  }
  if (lancePaused && lancePausedRemaining > 0 && activeGerm && activeGerm.alive) {
    lancePaused = false;
    activeDrill = {
      germ: activeGerm,
      config: WEAPONS[8],
      angle: activeGerm.aimAngle,
      age: 0,
      timeLeft: lancePausedRemaining,
      carveTimer: 0,
      hitTimer: 0,
      airTime: 0,
      startY: activeGerm.y
    };
    gameState = "PROJECTILE";
    updateHUD();
    updateWeaponBar();
    updateTimerHUD();
    updateCursorLock();
    return true;
  }

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    if (p.type === "bunny" && p.age >= 12) {
      projectiles.splice(i, 1);
      floatingTexts.push({
        x: p.x,
        y: p.y - 30,
        text: "POOF!",
        color: "#e2e8f0",
        life: 0.95,
        maxLife: 0.95
      });
      explode(p.x, p.y, p.config);
      if (
        projectiles.length === 0 &&
        activeStrikes.length === 0 &&
        !activeDrill &&
        !lancePaused &&
        !activeShift
      ) {
        settleTimer = 0;
        settleElapsed = 0;
        gameState = "SETTLING";
        updateHUD();
        updateTimerHUD();
      }
      return true;
    }
  }

  return false;
}

function playWeaponSfx(weaponOrConfig, phase) {
  if (!weaponOrConfig || typeof window.playWeaponSound !== "function") return;
  window.playWeaponSound(weaponOrConfig.name, phase);
}

function fireWeapon() {
  if (!activeGerm || !activeGerm.alive) return;
  if (shotCooldown > 0) return;

  cancelAutoCamera();
  closeInventory();
  ensureValidWeaponSelected();
  const weapon = getEquippedWeapon();

  if (isWeaponBlockedForTeam(weapon, activeTeam)) return;
  if (shotsRemaining === 0 && teamAmmo[activeTeam][weapon.id] <= 0) return;

  if (weapon.type === "sneeze") {
    fireSneezeBlast(weapon);
  } else if (weapon.type === "soap") {
    dropSoapBar(weapon);
  } else if (weapon.type === "strike") {
    launchSanitizerStrike(weapon);
  } else if (weapon.type === "lance_erode") {
    startSolventLance(weapon);
  } else if (weapon.type === "gel") {
    placeBioGelBridgeAtMap(weapon);
  } else if (weapon.type === "shift") {
    startCellularShift(weapon);
  } else if (weapon.type === "bunny") {
    launchDustBunny(weapon);
  } else {
    fireProjectile();
  }
}


function fireProjectile() {
  if (!activeGerm || !activeGerm.alive) return;

  cancelAutoCamera();
  closeInventory();
  ensureValidWeaponSelected();
  const weapon = getEquippedWeapon();
  if (isWeaponBlockedForTeam(weapon, activeTeam)) return;
  if (teamAmmo[activeTeam][weapon.id] <= 0) return;

  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();
  freeActionPending = weapon.type === "gel";

  const power = Math.max(0.12, chargePower);
  const speedBase = weapon.type === "lance" ? MIN_LAUNCH_SPEED * 1.45 : MIN_LAUNCH_SPEED;
  const speed = speedBase + (MAX_LAUNCH_SPEED - speedBase) * power;
  const spawnDist = GERM_RADIUS + 12;

  const px = activeGerm.x + Math.cos(activeGerm.aimAngle) * spawnDist;
  const py = activeGerm.y + Math.sin(activeGerm.aimAngle) * spawnDist;

  projectiles.push({
    type: weapon.type,
    config: weapon,
    x: px,
    y: py,
    startX: px,
    startY: py,
    vx: Math.cos(activeGerm.aimAngle) * speed,
    vy: Math.sin(activeGerm.aimAngle) * speed,
    owner: activeGerm,
    age: 0,
    fuse: weapon.fuseSeconds || 0,
    fuseStarted: false,
    bounces: 0,
    trail: []
  });

  lastFocusX = px;
  lastFocusY = py;
  camMode = "follow";
  isCharging = false;
  chargePower = 0;
  aiPlan = null;
  aiPhase = "idle";
  keys.left = false;
  keys.right = false;
  gameState = "PROJECTILE";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function fireSneezeBlast(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();

  const cos = Math.cos(activeGerm.aimAngle);
  const sin = Math.sin(activeGerm.aimAngle);
  const originX = activeGerm.x + cos * (GERM_RADIUS * 0.7);
  const originY = activeGerm.y + sin * (GERM_RADIUS * 0.7);

  for (let i = 0; i < 3; i++) {
    particles.push({
      type: "gust",
      x: originX,
      y: originY,
      angle: activeGerm.aimAngle,
      r: 18 + i * 20,
      maxR: weapon.reach + 16,
      halfAngle: weapon.coneHalfAngle * 0.9,
      color: i === 0 ? "#ccfbf1" : weapon.projColor,
      life: 0.30 + i * 0.05,
      maxLife: 0.30 + i * 0.05
    });
  }

  for (let i = 0; i < 18; i++) {
    const spread = (Math.random() - 0.5) * weapon.coneHalfAngle * 1.9;
    const spd = 6.5 + Math.random() * 8.5;
    particles.push({
      type: "blob",
      x: originX,
      y: originY,
      vx: Math.cos(activeGerm.aimAngle + spread) * spd,
      vy: Math.sin(activeGerm.aimAngle + spread) * spd - 0.8,
      r: 2.8 + Math.random() * 4.0,
      life: 0.34 + Math.random() * 0.22,
      maxLife: 0.56,
      color: i % 3 === 0 ? "#ffffff" : weapon.projColor
    });
  }

  floatingTexts.push({
    x: activeGerm.x,
    y: activeGerm.y - GERM_RADIUS - 34,
    text: "ACHOO!",
    color: "#99f6e4",
    life: 0.85,
    maxLife: 0.85
  });

  addCameraShake(0.26, 0.55);
  let furthestHit = null;
  let furthestDist = -1;

  for (const germ of germs) {
    if (!germ.alive || germ === activeGerm) continue;
    const dx = germ.x - activeGerm.x;
    const dy = germ.y - activeGerm.y;
    const dist = Math.hypot(dx, dy);
    if (dist > weapon.reach) continue;

    const ang = Math.atan2(dy, dx);
    let diff = ang - activeGerm.aimAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    if (Math.abs(diff) > weapon.coneHalfAngle) continue;

    const factor = Math.max(0.45, 1 - dist / (weapon.reach * 1.25));
    const damage = Math.round(weapon.maxDamage * factor);
    germ.hp = Math.max(0, germ.hp - damage);

    const push = weapon.maxKnockback * (0.65 + factor * 0.35);
    germ.vx += cos * push;
    germ.vy += sin * push * 0.55 + weapon.liftVy;

    floatingTexts.push({
      x: germ.x,
      y: germ.y - GERM_RADIUS - 22,
      text: `-${damage}`,
      color: "#facc15",
      life: 1.1,
      maxLife: 1.1
    });

    if (germ.hp <= 0) killGerm(germ);
    if (dist > furthestDist) {
      furthestDist = dist;
      furthestHit = germ;
    }
  }

  lastFocusX = furthestHit ? furthestHit.x + cos * 110 : activeGerm.x + cos * 140;
  lastFocusY = furthestHit ? furthestHit.y : activeGerm.y;
  finishInstantAction();
}

function dropSoapBar(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();

  const side = Math.cos(activeGerm.aimAngle) >= 0 ? 1 : -1;
  let px = activeGerm.x + side * 16;
  let py = activeGerm.y - 6;
  if (isSolid(px, py)) {
    px = activeGerm.x;
    py = activeGerm.y - 8;
  }

  projectiles.push({
    type: "soap",
    config: weapon,
    x: px,
    y: py,
    vx: side * 1.35,
    vy: -1.8,
    owner: activeGerm,
    age: 0,
    fuse: weapon.fuseSeconds,
    trail: []
  });

  floatingTexts.push({
    x: activeGerm.x,
    y: activeGerm.y - GERM_RADIUS - 34,
    text: "RUN!",
    color: "#fda4af",
    life: 0.9,
    maxLife: 0.9
  });

  lastFocusX = px;
  lastFocusY = py;
  camMode = "follow";
  isCharging = false;
  chargePower = 0;
  aiPlan = null;
  aiPhase = "idle";
  gameState = "RETREAT";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function launchSanitizerStrike(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();

  const targetX = Math.max(90, Math.min(WIDTH - 90, mouseX));
  const targetY = Math.max(200, Math.min(WATER_Y - 120, mouseY));
  const dir = targetX < WIDTH / 2 ? 1 : -1;
  const startX = dir === 1 ? targetX - 380 : targetX + 380;

  activeStrikes.push({
    config: weapon,
    targetX,
    targetY,
    x: startX,
    y: weapon.carrierY,
    dir,
    speed: weapon.carrierSpeed,
    dropXs: weapon.dropOffsets
      .map((off) => targetX + off)
      .sort((a, b) => (dir === 1 ? a - b : b - a)),
    dropped: 0,
    owner: activeGerm,
    age: 0
  });

  lastFocusX = targetX;
  lastFocusY = Math.min(WATER_Y - 180, Math.max(460, targetY));
  camMode = "follow";
  isCharging = false;
  chargePower = 0;
  aiPlan = null;
  aiPhase = "idle";
  keys.left = false;
  keys.right = false;
  gameState = "PROJECTILE";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function pauseSolventLance() {
  if (activeDrill) {
    lancePausedRemaining = Math.max(0, activeDrill.timeLeft);
    lancePaused = true;
    activeDrill = null;
    if (activeGerm && activeGerm.alive && !isCurrentTurnAI()) {
      gameState = "AIMING";
      updateHUD();
      updateWeaponBar();
      updateTimerHUD();
      updateCursorLock();
    }
    return true;
  }
  return false;
}

function startSolventLance(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();
  lancePaused = false;
  lancePausedRemaining = 0;

  activeDrill = {
    germ: activeGerm,
    config: weapon,
    angle: activeGerm.aimAngle,
    age: 0,
    timeLeft: weapon.drillSeconds,
    carveTimer: 0,
    hitTimer: 0,
    airTime: 0,
    startY: activeGerm.y
  };

  floatingTexts.push({
    x: activeGerm.x,
    y: activeGerm.y - GERM_RADIUS - 34,
    text: "SOLVENT!",
    color: "#67e8f9",
    life: 0.75,
    maxLife: 0.75
  });

  lastFocusX = activeGerm.x;
  lastFocusY = activeGerm.y;
  camMode = "follow";
  isCharging = false;
  chargePower = 0;
  aiPlan = null;
  aiPhase = "idle";
  keys.left = false;
  keys.right = false;
  gameState = "PROJECTILE";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function startCellularShift(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();

  const driftX = wind * (weapon.driftPerWind || 36);
  const destX = Math.max(GERM_RADIUS + 20, Math.min(WIDTH - GERM_RADIUS - 20, mouseX + driftX));
  const destY = Math.max(120, Math.min(WATER_Y - GERM_RADIUS - 24, mouseY));

  activeShift = {
    germ: activeGerm,
    config: weapon,
    startX: activeGerm.x,
    startY: activeGerm.y,
    targetX: destX,
    targetY: destY,
    elapsed: 0,
    duration: 0.95
  };

  floatingTexts.push({
    x: activeGerm.x,
    y: activeGerm.y - GERM_RADIUS - 34,
    text: "DRIFT!",
    color: "#bae6fd",
    life: 0.85,
    maxLife: 0.85
  });

  camMode = "follow";
  isCharging = false;
  chargePower = 0;
  gameState = "PROJECTILE";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function placeBioGelBridgeAtMap(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();
  freeActionPending = true;
  const bx = Math.max(120, Math.min(WIDTH - 120, mouseX));
  const by = Math.max(140, Math.min(WATER_Y - 24, mouseY));
  deployBioGelBridge(bx, by, weapon);
  resumeAfterFreeAction();
}

function isPointOnBioGelBridge(x, y) {
  for (const pad of bioGelPads) {
    const dx = x - pad.x;
    if (Math.abs(dx) > pad.rx) continue;
    const t = dx / pad.rx;
    const curveY = pad.y + 6 - (1 - t * t) * 16;
    if (Math.abs(y - curveY) <= pad.ry + 3) return true;
  }
  return false;
}

function deployBioGelBridge(x, y, cfg) {
  playWeaponSfx(cfg, "explode");
  const span = cfg.bridgeSpan || 190;
  const thick = cfg.bridgeThickness || 14;
  bioGelPads.push({ x, y, rx: span * 0.5, ry: thick * 0.5 });

  if (typeof terrainCanvas !== "undefined") {
    const tCtx = terrainCanvas.getContext("2d");
    tCtx.save();
    tCtx.lineCap = "round";
    tCtx.beginPath();
    tCtx.moveTo(x - span * 0.5, y + 6);
    tCtx.quadraticCurveTo(x, y - 14, x + span * 0.5, y + 6);
    tCtx.strokeStyle = "#0f766e";
    tCtx.lineWidth = thick + 5;
    tCtx.stroke();

    tCtx.strokeStyle = "#2dd4bf";
    tCtx.lineWidth = thick;
    tCtx.stroke();

    tCtx.beginPath();
    tCtx.moveTo(x - span * 0.35, y - 2);
    tCtx.quadraticCurveTo(x, y - 16, x + span * 0.35, y - 2);
    tCtx.strokeStyle = "#99f6e4";
    tCtx.lineWidth = 3;
    tCtx.stroke();
    tCtx.restore();
  }

  // If your terrain collision uses a pixel/alpha mask canvas, stamp solid pixels there too
  if (typeof terrainMaskCtx !== "undefined" && terrainMaskCtx) {
    terrainMaskCtx.save();
    terrainMaskCtx.lineCap = "round";
    terrainMaskCtx.strokeStyle = "#ffffff";
    terrainMaskCtx.lineWidth = thick;
    terrainMaskCtx.beginPath();
    terrainMaskCtx.moveTo(x - span * 0.5, y + 6);
    terrainMaskCtx.quadraticCurveTo(x, y - 14, x + span * 0.5, y + 6);
    terrainMaskCtx.stroke();
    terrainMaskCtx.restore();
  }

  lastFocusX = x;
  lastFocusY = y;
  addCameraShake(0.14, 0.3);
  floatingTexts.push({
    x,
    y: y - 24,
    text: "BRIDGE!",
    color: "#5eead4",
    life: 0.9,
    maxLife: 0.9
  });
}


function deployBleachPuddle(x, y, cfg) {
  playWeaponSfx(cfg, "explode");
  const surfaceY = findSurfaceY(x);
  const puddleY = Math.min(WATER_Y - 6, isSolid(x, y + 12) ? y : surfaceY);

  activeBleachPuddles.push({
    x,
    y: puddleY,
    radius: cfg.puddleRadius || 56,
    triggerRadius: cfg.triggerRadius || 46,
    life: cfg.puddleDuration || 18.0,
    maxLife: cfg.puddleDuration || 18.0,
    config: cfg,
    armedAt: elapsedTime + 0.35
  });

  if (typeof terrainCanvas !== "undefined") {
    const tCtx = terrainCanvas.getContext("2d");
    tCtx.save();
    tCtx.fillStyle = "rgba(254, 249, 195, 0.72)";
    tCtx.beginPath();
    tCtx.ellipse(x, puddleY + 1, (cfg.puddleRadius || 56) * 0.78, 7, 0, 0, Math.PI * 2);
    tCtx.fill();
    tCtx.restore();
  }

  floatingTexts.push({
    x,
    y: puddleY - 22,
    text: "BLEACH!",
    color: "#fef08a",
    life: 0.95,
    maxLife: 0.95
  });
}

function deploySnotMine(x, y, cfg, owner = null) {
  playWeaponSfx(cfg, "explode");
  const surfaceY = findSurfaceY(x);
  const mineY = Math.min(WATER_Y - 6, isSolid(x, y + 12) ? y : surfaceY);
  const nearGerm = germs.some(
    (g) => g.alive && Math.hypot(g.x - x, g.y - mineY) <= (cfg.triggerRadius || 44) + GERM_RADIUS
  );

  const mineObj = {
    x,
    y: mineY,
    owner,
    triggerRadius: cfg.triggerRadius || 44,
    life: cfg.mineDuration || 24.0,
    maxLife: cfg.mineDuration || 24.0,
    config: cfg,
    placedAt: elapsedTime,
    armedAt: nearGerm ? elapsedTime + (cfg.armFuseSeconds || 2.0) : elapsedTime + 0.4,
    fuseCountdown: nearGerm ? (cfg.armFuseSeconds || 2.0) : null
  };

  activeSnotMines.push(mineObj);

  floatingTexts.push({
    x,
    y: mineY - 24,
    text: nearGerm ? "RUN! 2s" : "PLANTED",
    color: "#bef264",
    life: 0.95,
    maxLife: 0.95
  });

  if (nearGerm && owner && owner.alive && owner === activeGerm) {
    activeRetreatMine = mineObj;
    gameState = "RETREAT";
    updateHUD();
    updateTimerHUD();
    updateCursorLock();
  }
}

function spawnSanitizerMist(x, y, cfg, strikeId = 0) {
  activeMistZones.push({
    strikeId,
    x,
    y,
    radius: cfg.mistRadius || 72,
    life: cfg.mistDuration || 6.0,
    maxLife: cfg.mistDuration || 6.0,
    tickTimer: 0.65,
    tickDamage: cfg.mistTickDamage || 7,
    maxPerStrike: cfg.mistMaxPerStrike || 12,
    damagedByStrike: {}
  });

  for (let i = 0; i < 14; i++) {
    particles.push({
      type: "puff",
      x: x + (Math.random() - 0.5) * 70,
      y: y - Math.random() * 24,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -0.5 - Math.random() * 1.1,
      r: 14 + Math.random() * 16,
      grow: 10,
      drag: 0.95,
      life: 1.3 + Math.random() * 0.9,
      maxLife: 2.2,
      alpha: 0.65,
      color: "#f0f9ff"
    });
  }
}

function launchDustBunny(weapon) {
  playWeaponSfx(weapon, "fire");
  consumeSelectedAmmo();

  const dir = Math.cos(activeGerm.aimAngle) >= 0 ? 1 : -1;
  let px = activeGerm.x + dir * (GERM_RADIUS + 18);
  let py = activeGerm.y - 6;
  if (isSolid(px, py)) {
    px = activeGerm.x;
    py = activeGerm.y - 14;
  }

  projectiles.push({
    type: "bunny",
    config: weapon,
    x: px,
    y: py,
    vx: dir * weapon.moveSpeed,
    vy: -4.2,
    dir,
    owner: activeGerm,
    age: 0,
    fuse: weapon.fuseSeconds,
    bounces: 0,
    turnCooldown: 0,
    trail: []
  });

  lastFocusX = px;
  lastFocusY = py;
  camMode = "follow";
  isCharging = false;
  chargePower = 0;
  aiPlan = null;
  aiPhase = "idle";
  keys.left = false;
  keys.right = false;
  gameState = "PROJECTILE";
  updateHUD();
  updateWeaponBar();
  updateTimerHUD();
  updateCursorLock();
}

function spawnClusterChildren(x, y) {
  const normal = getTerrainNormal(x, y);
  const baseX = x + normal.x * 6;
  const baseY = y + normal.y * 6;
  const spreadX = [-5.0, -1.7, 1.7, 5.0];
  const spreadY = [-8.6, -10.8, -10.8, -8.6];

  for (let i = 0; i < 4; i++) {
    projectiles.push({
      type: "mini_spore",
      config: MINI_SPORE_CONFIG,
      x: baseX,
      y: baseY,
      vx: spreadX[i],
      vy: spreadY[i],
      owner: null,
      age: 0,
      fuse: 0,
      trail: []
    });
  }
}

function spawnMegaChildren(x, y) {
  const baseX = x;
  const baseY = y - 6;

  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    const angle = (-145 + t * 110 + (Math.random() - 0.5) * 12) * (Math.PI / 180);
    const speed = 7.8 + Math.random() * 4.4;
    projectiles.push({
      type: "mini_spore",
      config: MEGA_SPORE_CONFIG,
      x: baseX,
      y: baseY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      owner: null,
      age: 0,
      fuse: 0,
      trail: []
    });
  }
}

function updateActiveDrill(dt) {
  if (!activeDrill) return;
  const d = activeDrill;
  const germ = d.germ;
  const cfg = d.config;

  if (!germ || !germ.alive) {
    activeDrill = null;
    return;
  }

  d.age += dt;
  d.timeLeft -= dt;
  d.carveTimer -= dt;
  d.hitTimer = Math.max(0, d.hitTimer - dt);
  d.angle = germ.aimAngle;

  const dirX = Math.cos(d.angle);
  const dirY = Math.sin(d.angle);
  germ.vx = dirX * 2.4;
  germ.vy = dirY * 2.4;

  lastFocusX = germ.x;
  lastFocusY = germ.y;

  if (d.carveTimer <= 0) {
    d.carveTimer = cfg.carveInterval;
    const tipX = germ.x + dirX * (GERM_RADIUS + 14);
    const tipY = germ.y + dirY * (GERM_RADIUS + 14);
    carveCrater(tipX, tipY, cfg.carveRadius);
    addCameraShake(0.09, 0.22);

    for (let i = 0; i < 4; i++) {
      particles.push({
        type: "shard",
        x: tipX + (Math.random() - 0.5) * 18,
        y: tipY + (Math.random() - 0.5) * 18,
        vx: dirX * 3.5 + (Math.random() - 0.5) * 3.5,
        vy: dirY * 3.5 - 1.8 - Math.random() * 2.2,
        r: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.35,
        life: 0.3 + Math.random() * 0.16,
        maxLife: 0.46,
        color: i % 2 === 0 ? "#ecfeff" : "#67e8f9"
      });
    }
  }

  if (d.hitTimer <= 0) {
    for (const other of germs) {
      if (!other.alive || other === germ) continue;
      if (Math.hypot(other.x - germ.x, other.y - (germ.y + GERM_RADIUS)) <= cfg.damageRadius) {
        other.hp = Math.max(0, other.hp - cfg.maxDamage);
        other.vx += (other.x >= germ.x ? 1 : -1) * 3.2;
        other.vy += 2.2;
        floatingTexts.push({
          x: other.x,
          y: other.y - GERM_RADIUS - 22,
          text: `-${cfg.maxDamage}`,
          color: "#67e8f9",
          life: 0.85,
          maxLife: 0.85
        });
        if (other.hp <= 0) killGerm(other);
        d.hitTimer = 0.35;
        updateHUD();
        break;
      }
    }
  }

  if (d.timeLeft <= 0) {
    lancePaused = false;
    lancePausedRemaining = 0;
    activeDrill = null;
  }
}

function updateActiveShift(dt) {
  if (!activeShift) return;
  const s = activeShift;
  const germ = s.germ;
  if (!germ || !germ.alive) {
    activeShift = null;
    return;
  }

  s.elapsed += dt;
  const t = Math.min(1, s.elapsed / s.duration);
  const ease = 1 - Math.pow(1 - t, 2);
  const arcLift = Math.sin(t * Math.PI) * 95;

  germ.x = s.startX + (s.targetX - s.startX) * ease + wind * 14 * Math.sin(t * Math.PI);
  germ.y = s.startY + (s.targetY - s.startY) * ease - arcLift;
  germ.vx = 0;
  germ.vy = 0;
  lastFocusX = germ.x;
  lastFocusY = germ.y;

  if (Math.random() < 0.8) {
    particles.push({
      type: "gust",
      x: germ.x,
      y: germ.y + 8,
      angle: wind >= 0 ? 0 : Math.PI,
      r: 22,
      maxR: 62,
      halfAngle: 0.7,
      color: "#bae6fd",
      life: 0.25,
      maxLife: 0.25
    });
  }

  if (t >= 1) {
    activeShift = null;
    germ.vy = 0.6;
  }
}

function updateActiveStrikes(dt) {
  for (let i = activeStrikes.length - 1; i >= 0; i--) {
    const st = activeStrikes[i];
    st.age += dt;
    st.x += st.dir * st.speed;

    if (Math.random() < 0.65) {
      particles.push({
        type: "puff",
        x: st.x - st.dir * 26,
        y: st.y + (Math.random() - 0.5) * 10,
        vx: -st.dir * (1.2 + Math.random() * 1.4),
        vy: -0.2 + (Math.random() - 0.5) * 0.5,
        r: 8,
        grow: 18,
        drag: 0.94,
        life: 0.45,
        maxLife: 0.45,
        alpha: 0.7,
        color: "#e0f2fe"
      });
    }

    while (st.dropped < st.dropXs.length) {
      const dx = st.dropXs[st.dropped];
      const passed = st.dir === 1 ? st.x >= dx : st.x <= dx;
      if (!passed) break;

      if (dx > 0 && dx < WIDTH) {
        projectiles.push({
          type: "strike_drop",
          config: st.config,
          x: dx,
          y: st.y + 18,
          vx: st.dir * 1.1,
          vy: 2.2,
          owner: st.owner,
          age: 0,
          fuse: 0,
          trail: []
        });
      }
      st.dropped += 1;
    }

    const done =
      st.dropped >= st.dropXs.length &&
      (st.x < -160 || st.x > WIDTH + 160 || st.age > 2.2);
    if (done) activeStrikes.splice(i, 1);
  }
}

function updateHazards(dt) {
  for (let i = activeMistZones.length - 1; i >= 0; i--) {
    const m = activeMistZones[i];
    m.life -= dt;
    m.tickTimer -= dt;
    m.x += wind * 16 * dt;

    if (m.tickTimer <= 0) {
      m.tickTimer = 0.75;
      for (const germ of germs) {
        if (!germ.alive) continue;
        if (Math.hypot(germ.x - m.x, germ.y - m.y) <= m.radius) {
          const key = `${m.strikeId}:${germ.team}:${germ.slot}`;
          const already = m.damagedByStrike[key] || 0;
          const cap = m.maxPerStrike || 12;
          if (already >= cap) continue;
          const dmg = Math.min(m.tickDamage, cap - already);
          m.damagedByStrike[key] = already + dmg;
          germ.hp = Math.max(0, germ.hp - dmg);
          floatingTexts.push({
            x: germ.x,
            y: germ.y - GERM_RADIUS - 20,
            text: `-${dmg}`,
            color: "#bae6fd",
            life: 0.75,
            maxLife: 0.75
          });
          if (germ.hp <= 0) killGerm(germ);
          updateHUD();
        }
      }
    }

    if (m.life <= 0) activeMistZones.splice(i, 1);
  }

  for (let i = activeBleachPuddles.length - 1; i >= 0; i--) {
    const b = activeBleachPuddles[i];
    b.life -= dt;
    if (b.life <= 0) {
      activeBleachPuddles.splice(i, 1);
      continue;
    }
    if (elapsedTime < b.armedAt) continue;

    for (const germ of germs) {
      if (!germ.alive) continue;
      if (Math.hypot(germ.x - b.x, germ.y - b.y) <= b.triggerRadius + GERM_RADIUS * 0.5) {
        activeBleachPuddles.splice(i, 1);
        explode(b.x, b.y, b.config, germ);
        break;
      }
    }
  }

  for (let i = activeSnotMines.length - 1; i >= 0; i--) {
    const m = activeSnotMines[i];
    const resolveMine = () => {
      if (activeRetreatMine === m) {
        activeRetreatMine = null;
        if (gameState === "RETREAT") gameState = "PROJECTILE";
      }
    };
    m.life -= dt;
    if (m.life <= 0) {
      activeSnotMines.splice(i, 1);
      resolveMine();
      continue;
    }
    if (m.fuseCountdown != null) {
      m.fuseCountdown -= dt;
      if (m.fuseCountdown <= 0) {
        activeSnotMines.splice(i, 1);
        explode(m.x, m.y, m.config);
        resolveMine();
        continue;
      }
    }
    if (elapsedTime < m.armedAt) continue;

    for (const germ of germs) {
      if (!germ.alive) continue;
      if (germ === m.owner && elapsedTime - m.placedAt < 1.2) continue;
      if (Math.hypot(germ.x - m.x, germ.y - m.y) <= m.triggerRadius + GERM_RADIUS * 0.5) {
        activeSnotMines.splice(i, 1);
        explode(m.x, m.y, m.config, germ);
        resolveMine();
        break;
      }
    }
  }
}

function updateProjectiles(dt) {
  const currentMap = getCurrentMap();

  updateActiveStrikes(dt);
  updateActiveDrill(dt);
  updateActiveShift(dt);
  updateHazards(dt);

  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    const cfg = p.config;
    p.age += 1;

    p.vy += GRAVITY * (cfg.gravityFactor || 1.0);
    p.vx += wind * WIND_FORCE * cfg.windFactor;

    if (p.type === "bunny") {
      p.turnCooldown = Math.max(0, (p.turnCooldown || 0) - dt);
      const targetVx = p.dir * (cfg.moveSpeed || 3.9);
      p.vx += (targetVx - p.vx) * 0.25;
      p.fuse -= dt;
      if (p.fuse <= 0) {
        projectiles.splice(i, 1);
        explode(p.x, p.y, cfg);
        continue;
      }
    } else if (p.type === "grenade" || p.type === "soap") {
      p.fuse -= dt;
      if (p.fuse <= 0) {
        projectiles.splice(i, 1);
        explode(p.x, p.y, cfg);
        if (gameState === "RETREAT" && !activeRetreatMine) {
          gameState = "PROJECTILE";
        }
        continue;
      }
    } else if (p.type === "mega") {
      if (p.fuseStarted) {
        p.fuse -= dt;
      } else if (p.age >= Math.round((cfg.maxAirSeconds || 4.2) / dt)) {
        p.fuseStarted = true;
        p.fuse = cfg.pauseFuse;
      }
      if (p.fuseStarted && p.fuse <= 0) {
        projectiles.splice(i, 1);
        explode(p.x, p.y, cfg);
        spawnMegaChildren(p.x, p.y);
        continue;
      }
    }

    const subSteps = 5;
    const dx = p.vx / subSteps;
    const dy = p.vy / subSteps;
    let removed = false;

    for (let s = 0; s < subSteps; s++) {
      const prevX = p.x;
      const prevY = p.y;
      p.x += dx;
      p.y += dy;

      if (p.type === "lance" && cfg.maxRange) {
        const traveled = Math.hypot(p.x - (p.startX ?? p.x), p.y - (p.startY ?? p.y));
        if (traveled >= cfg.maxRange) {
          projectiles.splice(i, 1);
          explode(p.x, p.y, cfg);
          removed = true;
          break;
        }
      }

      if (p.type === "bunny") {
        if (p.x < 24) {
          p.x = 24;
          p.dir = 1;
          p.vx = cfg.moveSpeed || 3.9;
          playWeaponSfx(cfg, "bounce");
        } else if (p.x > WIDTH - 24) {
          p.x = WIDTH - 24;
          p.dir = -1;
          p.vx = -(cfg.moveSpeed || 3.9);
          playWeaponSfx(cfg, "bounce");
        }
      } else if (p.x < -180 || p.x > WIDTH + 180) {
        projectiles.splice(i, 1);
        removed = true;
        break;
      }

      if (p.y >= WATER_Y) {
        spawnAcidBurst(p.x, WATER_Y, currentMap.liquid.splashColor, 18);
        projectiles.splice(i, 1);
        removed = true;
        break;
      }

      if (p.y >= 0 && isSolid(p.x, p.y)) {
        if (p.type === "mini_spore" && p.age < 6) continue;

        if (p.type === "gel") {
          projectiles.splice(i, 1);
          deployBioGelBridge(prevX, prevY, cfg);
          removed = true;
          break;
        }

        if (p.type === "bleach") {
          projectiles.splice(i, 1);
          deployBleachPuddle(prevX, prevY, cfg);
          removed = true;
          break;
        }

        if (p.type === "mine") {
          projectiles.splice(i, 1);
          deploySnotMine(prevX, prevY, cfg);
          removed = true;
          break;
        }

        if (p.type === "bunny") {
          const normal = getTerrainNormal(prevX, prevY);
          p.x = prevX;
          p.y = prevY;
          if (normal.y < -0.42) {
            p.vy = (cfg.hopVy || -5.8) - (p.bounces % 2) * 0.9;
            p.vx = p.dir * (cfg.moveSpeed || 3.9);
            p.bounces = (p.bounces || 0) + 1;
            playWeaponSfx(cfg, "bounce");
          } else if (Math.abs(normal.x) > 0.65 && p.turnCooldown <= 0) {
            p.dir *= -1;
            p.vx = p.dir * (cfg.moveSpeed || 3.9);
            p.vy = Math.min(p.vy, -4.0);
            p.turnCooldown = 0.14;
            playWeaponSfx(cfg, "bounce");
          } else {
            p.vy = Math.abs(p.vy) * 0.4;
          }
          break;
        }

        if (p.type === "grenade" || p.type === "soap" || p.type === "mega") {
          const normal = getTerrainNormal(prevX, prevY);
          const dot = p.vx * normal.x + p.vy * normal.y;
          p.x = prevX;
          p.y = prevY;
          if (dot < 0) {
            if (p.type === "mega" && !p.fuseStarted) {
              p.fuseStarted = true;
              p.fuse = cfg.pauseFuse;
            }
            const bf = p.type === "mega" ? 0.34 : cfg.bounceFactor;
            p.vx = (p.vx - 2 * dot * normal.x) * bf;
            p.vy = (p.vy - 2 * dot * normal.y) * bf;
            if (p.type === "soap") p.vx *= cfg.groundFriction || 0.74;
            playWeaponSfx(cfg, "bounce");
          }
          break;
        }

        projectiles.splice(i, 1);
        explode(p.x, p.y, cfg);
        if (p.type === "cluster") spawnClusterChildren(p.x, p.y);
        if (p.type === "strike_drop") spawnSanitizerMist(p.x, p.y, cfg);
        removed = true;
        break;
      }

      if (p.type === "bunny") continue;

      let hitGerm = false;
      for (const germ of germs) {
        if (!germ.alive) continue;
        if (germ === p.owner && p.age < 10) continue;

        const dist = Math.hypot(p.x - germ.x, p.y - germ.y);
        if (dist <= GERM_RADIUS + cfg.radius) {
          if (p.type === "gel") {
            projectiles.splice(i, 1);
            deployBioGelBridge(p.x, p.y + GERM_RADIUS * 0.55, cfg);
            removed = true;
            hitGerm = true;
            break;
          }

          if (p.type === "bleach") {
            projectiles.splice(i, 1);
            deployBleachPuddle(p.x, p.y, cfg);
            removed = true;
            hitGerm = true;
            break;
          }

          if (p.type === "mine") {
            projectiles.splice(i, 1);
            explode(p.x, p.y, cfg, germ);
            removed = true;
            hitGerm = true;
            break;
          }

          if (p.type === "grenade" || p.type === "soap" || p.type === "mega") {
            const nx = dist > 0.01 ? (p.x - germ.x) / dist : 0;
            const ny = dist > 0.01 ? (p.y - germ.y) / dist : -1;
            const dot = p.vx * nx + p.vy * ny;
            p.x = prevX;
            p.y = prevY;
            if (dot < 0) {
              if (p.type === "mega" && !p.fuseStarted) {
                p.fuseStarted = true;
                p.fuse = cfg.pauseFuse;
              }
              const bf = p.type === "mega" ? 0.34 : cfg.bounceFactor;
              p.vx = (p.vx - 2 * dot * nx) * bf;
              p.vy = (p.vy - 2 * dot * ny) * bf;
              playWeaponSfx(cfg, "bounce");
            }
            hitGerm = true;
            break;
          }

          projectiles.splice(i, 1);
          explode(p.x, p.y, cfg, germ);
          if (p.type === "cluster") spawnClusterChildren(p.x, p.y);
          if (p.type === "strike_drop") spawnSanitizerMist(p.x, p.y, cfg);
          removed = true;
          hitGerm = true;
          break;
        }
      }
      if (hitGerm) break;
    }

    if (!removed) {
      p.trail.push({ x: p.x, y: p.y });
      if (p.trail.length > 16) p.trail.shift();
    }
  }

  if (
    projectiles.length === 0 &&
    activeStrikes.length === 0 &&
    !activeDrill &&
    !lancePaused &&
    !activeRetreatMine &&
    !activeShift
  ) {
    const wasFreeAction = freeActionPending;
    freeActionPending = false;
    if (wasFreeAction && activeGerm && activeGerm.alive) {
      resumeAfterFreeAction();
    } else if (gameState === "PROJECTILE") {
      settleTimer = 0;
      settleElapsed = 0;
      gameState = "SETTLING";
      updateHUD();
      updateTimerHUD();
    }
  }
}

function drawActiveStrikes() {
  for (const m of activeMistZones) {
    const alpha = Math.min(0.55, (m.life / m.maxLife) * 0.7);
    ctx.save();
    ctx.fillStyle = `rgba(240, 249, 255, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y - 10, m.radius, m.radius * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

    for (const b of activeBleachPuddles) {
    const pulse = 1 + Math.sin(elapsedTime * 7) * 0.04;
    const rx = b.radius * 0.85 * pulse;
    ctx.save();
    ctx.translate(b.x, b.y + 2);
    ctx.fillStyle = "rgba(250, 204, 21, 0.78)";
    ctx.strokeStyle = "#a16207";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-rx, 1);
    ctx.quadraticCurveTo(-rx * 0.55, -10, -rx * 0.15, -6);
    ctx.quadraticCurveTo(rx * 0.2, -13, rx * 0.55, -5);
    ctx.quadraticCurveTo(rx, -2, rx, 3);
    ctx.quadraticCurveTo(rx * 0.45, 9, 0, 8);
    ctx.quadraticCurveTo(-rx * 0.55, 10, -rx, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "rgba(254, 249, 195, 0.8)";
    ctx.beginPath();
    ctx.ellipse(-rx * 0.25, -1, rx * 0.28, 2.6, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const m of activeSnotMines) {
    const armed = elapsedTime >= m.armedAt;
    const blink = armed && Math.floor(elapsedTime * 6) % 2 === 0;
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.fillStyle = "#84cc16";
    ctx.strokeStyle = "#365314";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, -2, 11, Math.PI, 0);
    ctx.lineTo(13, 4);
    ctx.lineTo(-13, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = blink ? "#ef4444" : "#7f1d1d";
    ctx.beginPath();
    ctx.arc(0, -13, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const st of activeStrikes) {
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.scale(st.dir, 1);
    ctx.fillStyle = "#e0f2fe";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.6;
    drawRoundRectPath(ctx, -30, -14, 60, 26, 12);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  if (activeDrill && activeDrill.germ && activeDrill.germ.alive) {
    const g = activeDrill.germ;
    ctx.save();
    ctx.translate(g.x + Math.sin(elapsedTime * 55) * 2.2, g.y + GERM_RADIUS - 2);
    ctx.fillStyle = "#67e8f9";
    ctx.strokeStyle = "#0e7490";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-11, 0);
    ctx.lineTo(11, 0);
    ctx.lineTo(0, 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

function drawWeaponAimGuide(germ, weapon) {
    if (weapon.targeting === "map") {
    const tx = Math.max(120, Math.min(WIDTH - 120, mouseX));
    const ty = Math.max(120, Math.min(WATER_Y - 24, mouseY));
    ctx.save();
    if (weapon.type === "gel") {
      const span = weapon.bridgeSpan || 190;
      ctx.strokeStyle = "#2dd4bf";
      ctx.lineWidth = weapon.bridgeThickness || 14;
      ctx.lineCap = "round";
      ctx.setLineDash([12, 8]);
      ctx.beginPath();
      ctx.moveTo(tx - span * 0.5, ty + 6);
      ctx.quadraticCurveTo(tx, ty - 14, tx + span * 0.5, ty + 6);
      ctx.stroke();
      ctx.setLineDash([]);
    } else {
      ctx.strokeStyle = weapon.type === "shift" ? "#7dd3fc" : "#e0f2fe";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(tx, ty, 20, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (weapon.type === "sneeze") {
    ctx.save();
    ctx.fillStyle = "rgba(94, 234, 212, 0.16)";
    ctx.strokeStyle = "rgba(153, 246, 228, 0.7)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(germ.x, germ.y);
    ctx.arc(germ.x, germ.y, weapon.reach, germ.aimAngle - weapon.coneHalfAngle, germ.aimAngle + weapon.coneHalfAngle);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  const cos = Math.cos(germ.aimAngle);
  const sin = Math.sin(germ.aimAngle);
  for (let i = 1; i <= 9; i++) {
    const dist = GERM_RADIUS + 18 + i * 22;
    ctx.fillStyle = `rgba(${weapon.aimColor}, ${Math.max(0.2, 0.9 - i * 0.08)})`;
    ctx.beginPath();
    ctx.arc(germ.x + cos * dist, germ.y + sin * dist, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  if (isCharging) {
    const barW = 86;
    const bx = germ.x - barW / 2;
    const by = germ.y + GERM_RADIUS + 18;
    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fillRect(bx - 2, by - 2, barW + 4, 15);
    ctx.fillStyle = `hsl(${110 - chargePower * 110}, 90%, 55%)`;
    ctx.fillRect(bx, by, barW * chargePower, 11);
  }
}

function drawProjectile(p) {
  const cfg = p.config;
  for (let i = 0; i < p.trail.length; i++) {
    const t = p.trail[i];
    const ratio = (i + 1) / p.trail.length;
    ctx.fillStyle = `rgba(${cfg.trailColor}, ${ratio * 0.5})`;
    ctx.beginPath();
    ctx.arc(t.x, t.y, cfg.radius * ratio * 0.85, 0, Math.PI * 2);
    ctx.fill();
  }

  if (p.type === "soap") {
    ctx.save();
    ctx.translate(p.x, p.y);
    drawRoundRectPath(ctx, -18, -10, 36, 20, 6);
    ctx.fillStyle = "#fb7185";
    ctx.fill();
    ctx.strokeStyle = "#881337";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.fillStyle = "#fff1f2";
    ctx.font = "900 9.5px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("SOAP", 0, 0.5);
    ctx.restore();
  } else if (p.type === "lance") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx));
    ctx.fillStyle = cfg.projColor;
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(-10, -5);
    ctx.lineTo(-10, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = cfg.projColor;
    ctx.beginPath();
    ctx.arc(p.x, p.y, cfg.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (p.fuse > 0 && (p.type === "soap" || p.type === "grenade" || p.type === "bunny" || (p.type === "mega" && p.fuseStarted))) {
    const label = `${Math.max(0, p.fuse).toFixed(1)}s`;
    ctx.save();
    ctx.font = "800 14px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "bottom";
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeText(label, p.x, p.y - cfg.radius - 8);
    ctx.fillStyle = "#fde047";
    ctx.fillText(label, p.x, p.y - cfg.radius - 8);
    ctx.restore();
  }
}
