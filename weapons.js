// =============================================================================
// WEAPONS — Definitions, UI metadata, firing, projectile physics & rendering
// Batch 3 (14 weapons): Acid Glob, Grenade, Spore Cluster, Cough Shot,
// Sneeze Blast, Soap Bar Bomb, Sanitizer Strike, Slippery Soap Skimmer,
// Slime Splatter, Heavy Booger Mortar, Mega-Sneeze Finisher,
// Foam Drill, Bio-Gel Plug, Dust Bunny.
// =============================================================================

const WEAPONS = [
  {
    id: 0,
    type: "glob",
    name: "Acid Glob",
    desc: "Impact blast · drifts in wind",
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
    type: "cough",
    name: "Cough Shot",
    desc: "2 straight shots · zero wind",
    svg: `<svg viewBox="0 0 36 36" fill="none"><circle cx="14" cy="18" r="6.5" fill="#4ade80" stroke="#0f172a" stroke-width="2.2"/><path d="M23 12c2.5 1.8 4 4.2 4 6s-1.5 4.2-4 6" stroke="#bbf7d0" stroke-width="2.4" stroke-linecap="round"/><path d="M28 14.5c1.2 1 1.8 2.2 1.8 3.5s-.6 2.5-1.8 3.5" stroke="#86efac" stroke-width="2" stroke-linecap="round"/></svg>`,
    targeting: "aim",
    noCharge: true,
    maxShots: 2,
    maxRange: 1650,
    aiReady: false,
    startAmmo: 4,
    radius: 6,
    windFactor: 0.0,
    craterRadius: 22,
    damageRadius: 56,
    maxDamage: 28,
    maxKnockback: 7.5,
    projColor: "#fbbf24",
    trailColor: "251, 191, 36",
    aimColor: "254, 240, 138"
  },
  {
    id: 4,
    type: "sneeze",
    name: "Sneeze Blast",
    desc: "Close gust · huge knockback",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M7 18 28 7v22L7 18Z" fill="#fde047" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/><circle cx="22" cy="15" r="1.8" fill="#0f172a"/><circle cx="24" cy="21" r="1.5" fill="#0f172a"/><circle cx="17" cy="18" r="1.6" fill="#0f172a"/></svg>`,
    targeting: "aim",
    noCharge: true,
    reach: 160,
    coneHalfAngle: 0.62,
    liftVy: -5.4,
    aiReady: false,
    startAmmo: 3,
    radius: 10,
    windFactor: 0.0,
    craterRadius: 0,
    damageRadius: 160,
    maxDamage: 16,
    maxKnockback: 16.5,
    projColor: "#5eead4",
    trailColor: "94, 234, 212",
    aimColor: "153, 246, 228"
  },
  {
    id: 5,
    type: "soap",
    name: "Soap Bar Bomb",
    desc: "Drop & run · massive blast",
    svg: `<svg viewBox="0 0 36 36" fill="none"><rect x="7" y="13" width="22" height="15" rx="4" fill="#f472b6" stroke="#0f172a" stroke-width="2.2"/><path d="M18 13V8.5c0-2 3-3.5 5.5-2.5" stroke="#cbd5e1" stroke-width="2.2" stroke-linecap="round"/><circle cx="25.5" cy="6.5" r="2.6" fill="#facc15"/><ellipse cx="14" cy="19" rx="3.2" ry="1.6" fill="#fbcfe8"/></svg>`,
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
    desc: "Click map · 5 sky droplets",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M5 14h15l5-5h4l-2 5h4l2 2.5-2 2.5h-4l2 5h-4l-5-5H5l-2-2.5L5 14Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/><path d="M14 25v6M21 25v6" stroke="#38bdf8" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    targeting: "map",
    noCharge: true,
    dropOffsets: [-88, -44, 0, 44, 88],
    carrierY: 96,
    carrierSpeed: 28,
    aiReady: false,
    startAmmo: 2,
    radius: 7,
    windFactor: 0.25,
    craterRadius: 34,
    damageRadius: 68,
    maxDamage: 22,
    maxKnockback: 7.4,
    projColor: "#38bdf8",
    trailColor: "125, 211, 252",
    aimColor: "125, 211, 252"
  },
  {
    id: 7,
    type: "skimmer",
    name: "Slippery Soap Skimmer",
    desc: "Fast ricochet · skims liquid",
    svg: `<svg viewBox="0 0 36 36" fill="none"><rect x="9" y="18" width="21" height="9" rx="3.5" fill="#67e8f9" stroke="#0f172a" stroke-width="2.2"/><path d="M5 12h14M4 16h9M6 20h2" stroke="#cffafe" stroke-width="2.2" stroke-linecap="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
    aiReady: false,
    startAmmo: 3,
    radius: 9,
    windFactor: 0.15,
    fuseSeconds: 3.5,
    bounceFactor: 0.86,
    maxPoolSkims: 3,
    craterRadius: 48,
    damageRadius: 86,
    maxDamage: 36,
    maxKnockback: 10.6,
    projColor: "#f472b6",
    trailColor: "244, 114, 182",
    aimColor: "251, 207, 232"
  },
  {
    id: 8,
    type: "slime",
    name: "Slime Splatter",
    desc: "Bursts into 7 sticky drops",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M18 6l2.8 6.4L28 10l-2.6 6.8L31 21l-7.2 1.2L25 29l-7-4.2L11 29l1.2-6.8L5 21l5.6-4.2L8 10l7.2 2.4L18 6Z" fill="#22c55e" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
    aiReady: false,
    startAmmo: 3,
    radius: 9.5,
    windFactor: 0.65,
    craterRadius: 24,
    damageRadius: 52,
    maxDamage: 16,
    maxKnockback: 4.8,
    projColor: "#fb923c",
    trailColor: "251, 146, 60",
    aimColor: "254, 215, 170"
  },
  {
    id: 9,
    type: "mortar",
    name: "Heavy Booger Mortar",
    desc: "Heavy arc · low wind · big dig",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M18 5l7 8.5h-4V25h-6V13.5h-4L18 5Z" fill="#a3e635" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/><rect x="10" y="26" width="16" height="5" rx="1.5" fill="#475569" stroke="#0f172a" stroke-width="2"/></svg>`,
    targeting: "aim",
    noCharge: false,
    aiReady: false,
    startAmmo: 2,
    radius: 12,
    gravityFactor: 1.25,
    windFactor: 0.15,
    craterRadius: 76,
    damageRadius: 122,
    maxDamage: 52,
    maxKnockback: 13.5,
    projColor: "#84cc16",
    trailColor: "132, 204, 22",
    aimColor: "190, 242, 100"
  },
  {
    id: 10,
    type: "mega",
    name: "Mega-Sneeze Finisher",
    desc: "1 bounce · pauses · 6 spores",
    svg: `<svg viewBox="0 0 36 36" fill="none"><circle cx="13" cy="18" r="5" fill="#fb923c" stroke="#0f172a" stroke-width="2"/><path d="M19 11c5 2 8 4.5 8 7s-3 5-8 7" stroke="#fed7aa" stroke-width="2.6" stroke-linecap="round"/><path d="M24 7c6.5 3.2 9.5 6.8 9.5 11s-3 7.8-9.5 11" stroke="#f97316" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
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
    id: 11,
    type: "drill",
    name: "Foam Drill",
    desc: "Dig straight down · Space stops",
    svg: `<svg viewBox="0 0 36 36" fill="none"><path d="M11 8h14l-3 7h6l-10 15-3-8H8l3-14Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="2" stroke-linejoin="round"/><path d="M13 13h10M14 18h8" stroke="#0f172a" stroke-width="2" stroke-linecap="round"/></svg>`,
    targeting: "drop",
    noCharge: true,
    drillSeconds: 2.2,
    carveInterval: 0.075,
    carveRadius: 23,
    aiReady: false,
    startAmmo: 3,
    radius: 10,
    windFactor: 0.0,
    craterRadius: 23,
    damageRadius: 48,
    maxDamage: 8,
    maxKnockback: 4.2,
    projColor: "#67e8f9",
    trailColor: "103, 232, 249",
    aimColor: "165, 243, 252"
  },
  {
    id: 12,
    type: "gel",
    name: "Bio-Gel Plug",
    desc: "Free action · hardens into solid gel terrain",
    svg: `<svg viewBox="0 0 36 36" fill="none"><rect x="12" y="7" width="12" height="7" rx="2" fill="#64748b" stroke="#0f172a" stroke-width="2"/><path d="M9 14h18l-2 14a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3L9 14Z" fill="#14b8a6" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
    targeting: "aim",
    noCharge: false,
    gelRadiusX: 96,
    gelRadiusY: 26,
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
    id: 13,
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

const SLIME_DROP_CONFIG = {
  radius: 5.5,
  gravityFactor: 1.08,
  windFactor: 0.2,
  craterRadius: 18,
  damageRadius: 44,
  maxDamage: 14,
  maxKnockback: 3.8,
  projColor: "#fb923c",
  trailColor: "249, 115, 22"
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

// Transient weapon state (reset on turn switch / match restart)
let shotsRemaining = 0;
let shotCooldown = 0;
let activeStrikes = [];
let activeDrill = null;
let freeActionPending = false;
let bioGelPads = []; // { x, y, rx, ry } registry used by the AI to avoid stacking gel

function resetWeaponState() {
  shotsRemaining = 0;
  shotCooldown = 0;
  activeStrikes = [];
  activeDrill = null;
  freeActionPending = false;
}

function getEquippedWeapon() {
  return WEAPONS[selectedWeapons[activeTeam]] || WEAPONS[0];
}

function consumeSelectedAmmo() {
  const weapon = getEquippedWeapon();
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

// Remote trigger for active weapons (stops Foam Drill early or detonates Dust Bunny)
function handleActiveWeaponTrigger() {
  if (activeDrill && activeDrill.age >= 0.2) {
    activeDrill = null;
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
      if (projectiles.length === 0 && activeStrikes.length === 0 && !activeDrill) {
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

function fireWeapon() {
  if (!activeGerm || !activeGerm.alive) return;
  if (shotCooldown > 0) return;

  cancelAutoCamera();
  closeInventory();
  ensureValidWeaponSelected();
  const weapon = getEquippedWeapon();

  if (shotsRemaining === 0 && teamAmmo[activeTeam][weapon.id] <= 0) return;

  if (weapon.type === "cough") {
    fireCoughShot(weapon);
  } else if (weapon.type === "sneeze") {
    fireSneezeBlast(weapon);
  } else if (weapon.type === "soap") {
    dropSoapBar(weapon);
  } else if (weapon.type === "strike") {
    launchSanitizerStrike(weapon);
  } else if (weapon.type === "drill") {
    startFoamDrill(weapon);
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
  if (teamAmmo[activeTeam][weapon.id] <= 0) return;

  consumeSelectedAmmo();
  freeActionPending = weapon.type === "gel";
  if (weapon.type === "gel" && isCurrentTurnAI() && activeGerm) {
    activeGerm.aiGelCooldown = 2;
  }

  const power = Math.max(0.12, chargePower);
  const speed = MIN_LAUNCH_SPEED + (MAX_LAUNCH_SPEED - MIN_LAUNCH_SPEED) * power;
  const spawnDist = GERM_RADIUS + 12;

  const px = activeGerm.x + Math.cos(activeGerm.aimAngle) * spawnDist;
  const py = activeGerm.y + Math.sin(activeGerm.aimAngle) * spawnDist;

  projectiles.push({
    type: weapon.type,
    config: weapon,
    x: px,
    y: py,
    vx: Math.cos(activeGerm.aimAngle) * speed,
    vy: Math.sin(activeGerm.aimAngle) * speed,
    owner: activeGerm,
    age: 0,
    fuse: weapon.fuseSeconds || 0,
    fuseStarted: false,
    bounces: 0,
    skims: 0,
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

function fireCoughShot(weapon) {
  const isFirstShot = shotsRemaining === 0;
  if (isFirstShot) {
    consumeSelectedAmmo();
    shotsRemaining = weapon.maxShots - 1;
  } else {
    shotsRemaining -= 1;
  }

  const currentMap = getCurrentMap();
  const cos = Math.cos(activeGerm.aimAngle);
  const sin = Math.sin(activeGerm.aimAngle);
  const startX = activeGerm.x + cos * (GERM_RADIUS + 4);
  const startY = activeGerm.y + sin * (GERM_RADIUS + 4);
  let endX = startX + cos * weapon.maxRange;
  let endY = startY + sin * weapon.maxRange;

  for (let i = 0; i < 6; i++) {
    const spread = (Math.random() - 0.5) * 0.45;
    const spd = 2.4 + Math.random() * 3.5;
    particles.push({
      type: "blob",
      x: startX,
      y: startY,
      vx: Math.cos(activeGerm.aimAngle + spread) * spd,
      vy: Math.sin(activeGerm.aimAngle + spread) * spd - 0.4,
      r: 2.8 + Math.random() * 2.5,
      life: 0.25,
      maxLife: 0.25,
      color: "#fef08a"
    });
  }

  let directHitGerm = null;
  let hitSomething = false;

  for (let d = 0; d <= weapon.maxRange; d += 3) {
    const px = startX + cos * d;
    const py = startY + sin * d;

    if (px < 0 || px > WIDTH || py < -200 || py > HEIGHT) {
      endX = px;
      endY = py;
      break;
    }

    if (py >= WATER_Y) {
      endX = px;
      endY = WATER_Y;
      spawnAcidBurst(px, WATER_Y, currentMap.liquid.splashColor, 14);
      break;
    }

    for (const germ of germs) {
      if (!germ.alive || germ === activeGerm) continue;
      if (Math.hypot(px - germ.x, py - germ.y) <= GERM_RADIUS + 4) {
        endX = px;
        endY = py;
        directHitGerm = germ;
        hitSomething = true;
        break;
      }
    }
    if (hitSomething) break;

    if (d >= 8 && py >= 0 && isSolid(px, py)) {
      endX = px;
      endY = py;
      hitSomething = true;
      break;
    }
  }

  particles.push({
    type: "tracer",
    x1: startX,
    y1: startY,
    x2: endX,
    y2: endY,
    color: weapon.projColor,
    width: 5.5,
    life: 0.22,
    maxLife: 0.22
  });

  if (hitSomething) {
    explode(endX, endY, weapon, directHitGerm);
  }

  const bothAlive = teams[0].some((g) => g.alive) && teams[1].some((g) => g.alive);
  if (shotsRemaining <= 0 || !bothAlive) {
    shotsRemaining = 0;
    finishInstantAction();
  } else {
    shotCooldown = 0.28;
    gameState = "AIMING";
    updateHUD();
    updateWeaponBar();
    updateCursorLock();
  }
}

function fireSneezeBlast(weapon) {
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

    if (germ.hp <= 0) {
      killGerm(germ);
    }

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

function startFoamDrill(weapon) {
  consumeSelectedAmmo();

  activeDrill = {
    germ: activeGerm,
    config: weapon,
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
    text: "DRILL!",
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

function deployBioGel(x, y, cfg) {
  const rx = cfg.gelRadiusX || 96;
  const ry = cfg.gelRadiusY || 26;
  bioGelPads.push({ x, y, rx, ry });

  if (typeof addTerrainEllipse === "function") {
    addTerrainEllipse(x, y, rx, ry, "#14b8a6", "#0f766e");
  } else if (typeof terrainCanvas !== "undefined") {
    const tCtx = terrainCanvas.getContext("2d");
    tCtx.save();
    tCtx.beginPath();
    tCtx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    tCtx.fillStyle = "#14b8a6";
    tCtx.fill();
    tCtx.lineWidth = 4;
    tCtx.strokeStyle = "#0f766e";
    tCtx.stroke();

    tCtx.beginPath();
    tCtx.ellipse(x - rx * 0.14, y - ry * 0.36, rx * 0.52, ry * 0.25, 0, 0, Math.PI * 2);
    tCtx.fillStyle = "#99f6e4";
    tCtx.fill();

    tCtx.fillStyle = "#0d9488";
    for (const [fx, fy, br] of [[-0.44, 0.27, 4.5], [0.07, 0.41, 3.6], [0.52, 0.14, 5], [0.26, -0.18, 3]]) {
      tCtx.beginPath();
      tCtx.arc(x + fx * rx, y + fy * ry, br, 0, Math.PI * 2);
      tCtx.fill();
    }
    tCtx.restore();
  }

  // Keep any germ inside the new gel pad from getting buried
  for (const germ of germs) {
    if (!germ.alive) continue;
    const dx = (germ.x - x) / (rx + GERM_RADIUS * 0.7);
    const dy = (germ.y - y) / (ry + GERM_RADIUS * 0.7);
    if (dx * dx + dy * dy <= 1.0) {
      const liftY = y - ry - GERM_RADIUS - 2;
      if (liftY > 24 && !isSolid(germ.x, liftY)) {
        germ.y = liftY;
        germ.vy = Math.min(germ.vy, -1.5);
      } else {
        carveCrater(germ.x, germ.y, GERM_RADIUS + 4);
      }
    }
  }

  lastFocusX = x;
  lastFocusY = y;
  addCameraShake(0.16, 0.35);

  for (let i = 0; i < 16; i++) {
    const ang = Math.random() * Math.PI * 2;
    const spd = 1.6 + Math.random() * 4.5;
    particles.push({
      type: "blob",
      x,
      y,
      vx: Math.cos(ang) * spd,
      vy: Math.sin(ang) * spd - 2.0,
      r: 3 + Math.random() * 4.2,
      life: 0.35 + Math.random() * 0.3,
      maxLife: 0.65,
      color: i % 3 === 0 ? "#99f6e4" : "#2dd4bf"
    });
  }

  floatingTexts.push({
    x,
    y: y - ry - 18,
    text: "GELLED!",
    color: "#5eead4",
    life: 0.9,
    maxLife: 0.9
  });
}

function launchDustBunny(weapon) {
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

  floatingTexts.push({
    x: px,
    y: py - 24,
    text: "BOING!",
    color: "#e2e8f0",
    life: 0.8,
    maxLife: 0.8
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

function spawnSlimeDrops(x, y, normal) {
  const nx = normal ? normal.x : 0;
  const ny = normal ? normal.y : -1;
  const baseX = x + nx * 8;
  const baseY = y + ny * 8;
  const spreadX = [-6.6, -4.4, -2.2, 0, 2.2, 4.4, 6.6];
  const spreadY = [-4.2, -5.8, -7.2, -8.0, -7.2, -5.8, -4.2];

  for (let i = 0; i < 7; i++) {
    projectiles.push({
      type: "slime_drop",
      config: SLIME_DROP_CONFIG,
      x: baseX,
      y: baseY,
      vx: spreadX[i] + (Math.random() - 0.5) * 0.9,
      vy: spreadY[i] + (Math.random() - 0.5) * 1.1,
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

  germ.vx *= 0.6;
  if (germ.vy > 3.2) germ.vy = 3.2;

  lastFocusX = germ.x;
  lastFocusY = germ.y;

  if (d.carveTimer <= 0) {
    d.carveTimer = cfg.carveInterval;
    carveCrater(germ.x, germ.y + GERM_RADIUS * 0.6, cfg.carveRadius);
    addCameraShake(0.09, 0.22);

    // Spray foam puffs upward around the drilling germ
    for (let i = 0; i < 4; i++) {
      particles.push({
        type: "blob",
        x: germ.x + (Math.random() - 0.5) * 26,
        y: germ.y + GERM_RADIUS * 0.6,
        vx: (Math.random() - 0.5) * 3.8,
        vy: -2.2 - Math.random() * 2.8,
        r: 3 + Math.random() * 3.8,
        life: 0.28 + Math.random() * 0.16,
        maxLife: 0.44,
        color: i % 2 === 0 ? "#ffffff" : "#67e8f9"
      });
    }
  }

  // Minor bump damage if drilling straight down onto another germ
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
        if (other.hp <= 0) {
          killGerm(other);
        }
        d.hitTimer = 0.35;
        updateHUD();
        break;
      }
    }
  }

  // Cut out automatically if we've punched through an elevated shelf into open air
  const groundAhead =
    isSolid(germ.x, germ.y + GERM_RADIUS + 20) ||
    isSolid(germ.x - 10, germ.y + GERM_RADIUS + 20) ||
    isSolid(germ.x + 10, germ.y + GERM_RADIUS + 20);
  if (!groundAhead && d.age > 0.25) {
    d.airTime += dt;
  } else {
    d.airTime = 0;
  }

  if (d.timeLeft <= 0 || d.airTime >= 0.28) {
    activeDrill = null;
  }
}

function updateActiveStrikes(dt) {
  for (let i = activeStrikes.length - 1; i >= 0; i--) {
    const st = activeStrikes[i];
    st.age += dt;
    st.x += st.dir * st.speed;

    if (Math.random() < 0.65) {
      particles.push({
        type: "blob",
        x: st.x - st.dir * 26,
        y: st.y + (Math.random() - 0.5) * 10,
        vx: -st.dir * (0.8 + Math.random() * 1.4),
        vy: -0.2 + (Math.random() - 0.5) * 0.5,
        r: 4 + Math.random() * 4.5,
        life: 0.35,
        maxLife: 0.35,
        color: "rgba(224, 242, 254, 0.72)"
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
    if (done) {
      activeStrikes.splice(i, 1);
    }
  }
}

function updateProjectiles(dt) {
  const currentMap = getCurrentMap();

  updateActiveStrikes(dt);
  updateActiveDrill(dt);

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
        floatingTexts.push({
          x: p.x,
          y: p.y - 30,
          text: "POOF!",
          color: "#e2e8f0",
          life: 0.95,
          maxLife: 0.95
        });
        explode(p.x, p.y, cfg);
        continue;
      }
    } else if (p.type === "grenade" || p.type === "soap" || p.type === "skimmer") {
      p.fuse -= dt;
      if (p.fuse <= 0) {
        projectiles.splice(i, 1);
        explode(p.x, p.y, cfg);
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
        floatingTexts.push({
          x: p.x,
          y: p.y - 36,
          text: "MEGA BLAST!",
          color: "#fde047",
          life: 1.15,
          maxLife: 1.15
        });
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

      if (p.type === "bunny") {
        if (p.x < 24) {
          p.x = 24;
          p.dir = 1;
          p.vx = cfg.moveSpeed || 3.9;
        } else if (p.x > WIDTH - 24) {
          p.x = WIDTH - 24;
          p.dir = -1;
          p.vx = -(cfg.moveSpeed || 3.9);
        }
      } else if (p.x < -180 || p.x > WIDTH + 180) {
        lastFocusX = Math.max(100, Math.min(WIDTH - 100, p.x));
        lastFocusY = Math.max(100, Math.min(WATER_Y - 120, p.y));
        projectiles.splice(i, 1);
        removed = true;
        break;
      }

      if (p.y >= WATER_Y) {
        if (
          p.type === "skimmer" &&
          (p.skims || 0) < cfg.maxPoolSkims &&
          Math.abs(p.vx) > 4.0 &&
          p.vy > 0
        ) {
          p.y = WATER_Y - 2;
          p.vy = -Math.max(4.8, Math.abs(p.vy) * 0.72);
          p.vx *= 0.90;
          p.skims = (p.skims || 0) + 1;
          spawnAcidBurst(p.x, WATER_Y, currentMap.liquid.splashColor, 8);
          break;
        }

        lastFocusX = Math.max(100, Math.min(WIDTH - 100, p.x));
        lastFocusY = WATER_Y - 80;
        spawnAcidBurst(p.x, WATER_Y, currentMap.liquid.splashColor, 18);
        projectiles.splice(i, 1);
        removed = true;
        break;
      }

      if (p.y >= 0 && isSolid(p.x, p.y)) {
        if ((p.type === "mini_spore" || p.type === "slime_drop") && p.age < 6) {
          continue;
        }

        if (p.type === "gel") {
          projectiles.splice(i, 1);
          deployBioGel(prevX, prevY, cfg);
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
          } else if (Math.abs(normal.x) > 0.65 && p.turnCooldown <= 0) {
            p.dir *= -1;
            p.vx = p.dir * (cfg.moveSpeed || 3.9);
            p.vy = Math.min(p.vy, -4.0);
            p.turnCooldown = 0.14;
          } else {
            p.vy = Math.abs(p.vy) * 0.4;
          }
          break;
        }

        if (
          p.type === "grenade" ||
          p.type === "soap" ||
          p.type === "skimmer" ||
          p.type === "mega"
        ) {
          const normal = getTerrainNormal(prevX, prevY);
          const dot = p.vx * normal.x + p.vy * normal.y;
          p.x = prevX;
          p.y = prevY;

          if (dot < 0) {
            if (p.type === "mega") {
              if (!p.fuseStarted) {
                p.fuseStarted = true;
                p.fuse = cfg.pauseFuse;
                p.vx = (p.vx - 2 * dot * normal.x) * 0.34;
                p.vy = (p.vy - 2 * dot * normal.y) * 0.34;
              } else {
                p.vx = (p.vx - 2 * dot * normal.x) * 0.28;
                p.vy = (p.vy - 2 * dot * normal.y) * 0.28;
                if (normal.y < -0.5) {
                  p.vx *= 0.65;
                  if (Math.hypot(p.vx, p.vy) < 1.1) p.vy = 0;
                }
              }
              p.bounces = (p.bounces || 0) + 1;
            } else {
              p.vx = (p.vx - 2 * dot * normal.x) * cfg.bounceFactor;
              p.vy = (p.vy - 2 * dot * normal.y) * cfg.bounceFactor;
              if (p.type === "soap") {
                p.vx *= cfg.groundFriction || 0.74;
                if (Math.hypot(p.vx, p.vy) < 0.85 && normal.y < -0.5) {
                  p.vx *= 0.7;
                  p.vy = 0;
                }
              } else if (p.type === "skimmer") {
                if (Math.hypot(p.vx, p.vy) < 1.2 && normal.y < -0.5) {
                  p.vx *= 0.9;
                  p.vy = 0;
                }
              } else if (Math.hypot(p.vx, p.vy) < 0.7 && normal.y < -0.5) {
                p.vx *= 0.85;
                p.vy = 0;
              }
            }
          }
          break;
        }

        const hitNormal = p.type === "slime" ? getTerrainNormal(prevX, prevY) : null;
        projectiles.splice(i, 1);
        explode(p.x, p.y, cfg);
        if (p.type === "cluster") {
          spawnClusterChildren(p.x, p.y);
        } else if (p.type === "slime") {
          spawnSlimeDrops(p.x, p.y, hitNormal);
        }
        removed = true;
        break;
      }

      if (p.type === "bunny") {
        // Dust Bunny runs past germs so the player can time Space detonation right beside them
        continue;
      }

      let hitGerm = false;
      for (const germ of germs) {
        if (!germ.alive) continue;
        if (germ === p.owner && p.age < 10) continue;

        const dist = Math.hypot(p.x - germ.x, p.y - germ.y);
        if (dist <= GERM_RADIUS + cfg.radius) {
          if (p.type === "gel") {
            projectiles.splice(i, 1);
            deployBioGel(p.x, p.y + GERM_RADIUS * 0.55, cfg);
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
            }
            hitGerm = true;
            break;
          }

          projectiles.splice(i, 1);
          explode(p.x, p.y, cfg, germ);
          if (p.type === "cluster") {
            spawnClusterChildren(p.x, p.y);
          } else if (p.type === "slime") {
            spawnSlimeDrops(p.x, p.y, { x: 0, y: -1 });
          }
          removed = true;
          hitGerm = true;
          break;
        }
      }
      if (hitGerm) break;
    }

    if (!removed) {
      p.trail.push({ x: p.x, y: p.y });
      const maxTrail =
        p.type === "mortar"
          ? 26
          : p.type === "mega"
            ? 24
            : p.type === "soap" || p.type === "slime_drop" || p.type === "bunny"
              ? 10
              : p.type === "mini_spore"
                ? 14
                : p.type === "skimmer" || p.type === "gel"
                  ? 18
                  : 22;
      if (p.trail.length > maxTrail) {
        p.trail.shift();
      }
    }
  }

  if (projectiles.length === 0 && activeStrikes.length === 0 && !activeDrill) {
    const wasFreeAction = freeActionPending;
    freeActionPending = false;
    if (wasFreeAction && activeGerm && activeGerm.alive) {
      resumeAfterFreeAction();
    } else {
      settleTimer = 0;
      settleElapsed = 0;
      gameState = "SETTLING";
      updateHUD();
      updateTimerHUD();
    }
  }
}

function drawActiveDrill() {
  if (!activeDrill || !activeDrill.germ || !activeDrill.germ.alive) return;
  const g = activeDrill.germ;
  const wobble = Math.sin(elapsedTime * 55) * 2.2;

  ctx.save();
  ctx.translate(g.x + wobble, g.y + GERM_RADIUS - 2);

  // Drill body cone pointing straight down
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

  // Animated auger flutes
  ctx.strokeStyle = "#ecfeff";
  ctx.lineWidth = 2.4;
  const offset = (elapsedTime * 28) % 8;
  for (let y = 3 + offset; y < 22; y += 8) {
    const hw = Math.max(2, 10 * (1 - y / 26));
    ctx.beginPath();
    ctx.moveTo(-hw, y);
    ctx.lineTo(hw, y + 2);
    ctx.stroke();
  }
  ctx.restore();

  // Remaining drill time above germ
  ctx.save();
  ctx.font = "bold 17px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.lineWidth = 3.4;
  ctx.strokeStyle = "#0f172a";
  const label = `${Math.max(0.1, activeDrill.timeLeft).toFixed(1)}s · SPACE STOP`;
  ctx.strokeText(label, g.x, g.y - GERM_RADIUS - 54);
  ctx.fillStyle = "#a5f3fc";
  ctx.fillText(label, g.x, g.y - GERM_RADIUS - 54);
  ctx.restore();
}

function drawActiveStrikes() {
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

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(-20, -4, 40, 9);
    ctx.fillStyle = "#0284c7";
    ctx.fillRect(-7, 12, 14, 9);
    ctx.strokeRect(-7, 12, 14, 9);

    const bladeW = 14 + Math.sin(elapsedTime * 55) * 10;
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(0, -22);
    ctx.moveTo(-bladeW, -22);
    ctx.lineTo(bladeW, -22);
    ctx.stroke();
    ctx.restore();
  }

  drawActiveDrill();
}

function drawWeaponAimGuide(germ, weapon) {
  if (weapon.targeting === "map") {
    const tx = Math.max(90, Math.min(WIDTH - 90, mouseX));
    const ty = Math.max(200, Math.min(WATER_Y - 120, mouseY));

    ctx.save();
    for (const off of weapon.dropOffsets) {
      const lx = tx + off;
      if (lx <= 10 || lx >= WIDTH - 10) continue;

      let landY = WATER_Y;
      for (let y = weapon.carrierY; y < WATER_Y; y += 6) {
        if (isSolid(lx, y)) {
          landY = y;
          break;
        }
      }

      ctx.strokeStyle = "rgba(56, 189, 248, 0.45)";
      ctx.lineWidth = 2.6;
      ctx.setLineDash([8, 9]);
      ctx.beginPath();
      ctx.moveTo(lx, weapon.carrierY);
      ctx.lineTo(lx, landY);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(56, 189, 248, 0.85)";
      ctx.beginPath();
      ctx.arc(lx, landY, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    ctx.strokeStyle = "#e0f2fe";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(tx, ty, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tx - 28, ty);
    ctx.lineTo(tx + 28, ty);
    ctx.moveTo(tx, ty - 28);
    ctx.lineTo(tx, ty + 28);
    ctx.stroke();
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
    ctx.arc(
      germ.x,
      germ.y,
      weapon.reach,
      germ.aimAngle - weapon.coneHalfAngle,
      germ.aimAngle + weapon.coneHalfAngle
    );
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (weapon.type === "soap") {
    const side = Math.cos(germ.aimAngle) >= 0 ? 1 : -1;
    const dx = germ.x + side * 22;
    const dy = germ.y + GERM_RADIUS - 4;
    ctx.save();
    ctx.fillStyle = "rgba(251, 113, 133, 0.6)";
    ctx.strokeStyle = "rgba(255, 241, 242, 0.9)";
    ctx.lineWidth = 2;
    drawRoundRectPath(ctx, dx - 12, dy - 7, 24, 14, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (weapon.type === "drill") {
    ctx.save();
    ctx.strokeStyle = "rgba(103, 232, 249, 0.85)";
    ctx.lineWidth = 3.2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(germ.x, germ.y + GERM_RADIUS + 4);
    ctx.lineTo(germ.x, germ.y + GERM_RADIUS + 54);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "rgba(103, 232, 249, 0.9)";
    ctx.beginPath();
    ctx.moveTo(germ.x - 10, germ.y + GERM_RADIUS + 48);
    ctx.lineTo(germ.x + 10, germ.y + GERM_RADIUS + 48);
    ctx.lineTo(germ.x, germ.y + GERM_RADIUS + 64);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    return;
  }

  if (weapon.type === "bunny") {
    const dir = Math.cos(germ.aimAngle) >= 0 ? 1 : -1;
    const bx = germ.x + dir * (GERM_RADIUS + 20);
    const by = germ.y + 2;
    ctx.save();
    ctx.fillStyle = "rgba(226, 232, 240, 0.5)";
    ctx.strokeStyle = "rgba(248, 250, 252, 0.85)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bx, by, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(226, 232, 240, 0.78)";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx + dir * 16, by);
    ctx.lineTo(bx + dir * 48, by - 14);
    ctx.moveTo(bx + dir * 38, by - 16);
    ctx.lineTo(bx + dir * 48, by - 14);
    ctx.lineTo(bx + dir * 44, by - 4);
    ctx.stroke();
    ctx.restore();
    return;
  }

  const cos = Math.cos(germ.aimAngle);
  const sin = Math.sin(germ.aimAngle);
  const dotCount = weapon.type === "cough" ? 13 : 9;
  const step = weapon.type === "cough" ? 26 : 22;

  for (let i = 1; i <= dotCount; i++) {
    const dist = GERM_RADIUS + 18 + i * step;
    const px = germ.x + cos * dist;
    const py = germ.y + sin * dist;
    const alpha = Math.max(0.18, 0.92 - i * (weapon.type === "cough" ? 0.055 : 0.085));

    ctx.fillStyle = `rgba(${weapon.aimColor}, ${alpha})`;
    ctx.beginPath();
    ctx.arc(px, py, Math.max(2.2, 5.2 - i * 0.25), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `rgba(15, 23, 42, ${alpha * 0.8})`;
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }

  if (isCharging) {
    const barW = 86;
    const barH = 11;
    const bx = germ.x - barW / 2;
    const by = germ.y + GERM_RADIUS + 18;

    ctx.fillStyle = "rgba(15, 23, 42, 0.82)";
    ctx.fillRect(bx - 2, by - 2, barW + 4, barH + 4);

    const hue = 110 - chargePower * 110;
    ctx.fillStyle = `hsl(${hue}, 90%, 55%)`;
    ctx.fillRect(bx, by, barW * chargePower, barH);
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

  if (p.type === "grenade") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.age * 0.14 * (p.vx >= 0 ? 1 : -1));
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath();
    ctx.arc(0, 0, cfg.radius + 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = cfg.projColor;
    ctx.beginPath();
    ctx.rect(-(cfg.radius + 1.5), -3.5, (cfg.radius + 1.5) * 2, 7);
    ctx.fill();
    const blink = Math.floor(elapsedTime * (p.fuse < 1 ? 14 : 6)) % 2 === 0;
    ctx.fillStyle = blink && p.fuse < 1 ? "#ef4444" : "#0284c7";
    ctx.beginPath();
    ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const fuseText = Math.ceil(Math.max(0.01, p.fuse));
    ctx.font = "bold 20px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 3.8;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeText(fuseText, p.x, p.y - 19);
    ctx.fillStyle = p.fuse < 1.0 ? "#f87171" : "#facc15";
    ctx.fillText(fuseText, p.x, p.y - 19);
  } else if (p.type === "soap") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.sin(elapsedTime * (p.fuse < 1 ? 26 : 8)) * 0.1);
    drawRoundRectPath(ctx, -16, -9, 32, 18, 8);
    ctx.fillStyle = Math.floor(elapsedTime * 10) % 2 === 0 && p.fuse < 1 ? "#fef08a" : "#fb7185";
    ctx.fill();
    ctx.strokeStyle = "#881337";
    ctx.lineWidth = 2.4;
    ctx.stroke();
    drawRoundRectPath(ctx, -10, -4.5, 13, 4, 2);
    ctx.fillStyle = "rgba(255, 241, 242, 0.78)";
    ctx.fill();
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath();
    ctx.arc(-8, -10, 3.5, 0, Math.PI * 2);
    ctx.arc(9, -11, 2.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const fuseText = Math.ceil(Math.max(0.01, p.fuse));
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeText(fuseText, p.x, p.y - 24);
    ctx.fillStyle = p.fuse < 1.0 ? "#f87171" : "#facc15";
    ctx.fillText(fuseText, p.x, p.y - 24);
  } else if (p.type === "skimmer") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.age * 0.34 * (p.vx >= 0 ? 1 : -1));
    drawRoundRectPath(ctx, -13, -7, 26, 14, 6);
    ctx.fillStyle = "#f472b6";
    ctx.fill();
    ctx.strokeStyle = "#831843";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    drawRoundRectPath(ctx, -8, -3.5, 11, 3, 1.5);
    ctx.fillStyle = "rgba(253, 242, 248, 0.85)";
    ctx.fill();
    ctx.restore();

    const fuseText = Math.ceil(Math.max(0.01, p.fuse));
    ctx.font = "bold 19px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeText(fuseText, p.x, p.y - 19);
    ctx.fillStyle = p.fuse < 1.0 ? "#f87171" : "#fdf2f8";
    ctx.fillText(fuseText, p.x, p.y - 19);
  } else if (p.type === "strike_drop") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx) - Math.PI / 2);
    ctx.fillStyle = "#38bdf8";
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.quadraticCurveTo(8, 2, 0, 10);
    ctx.quadraticCurveTo(-8, 2, 0, -11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e0f2fe";
    ctx.beginPath();
    ctx.arc(-2, 1, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (p.type === "slime_drop") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx));
    ctx.fillStyle = cfg.projColor;
    ctx.strokeStyle = "#7c2d12";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.5, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffedd5";
    ctx.beginPath();
    ctx.arc(-1.8, -1.2, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (p.type === "mortar") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.age * 0.12 * (p.vx >= 0 ? 1 : -1));
    ctx.fillStyle = "#65a30d";
    ctx.beginPath();
    ctx.arc(0, 0, cfg.radius + 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#1a2e05";
    ctx.lineWidth = 2.6;
    ctx.stroke();
    ctx.fillStyle = "#3f6212";
    ctx.beginPath();
    ctx.arc(4.5, 4, 3.3, 0, Math.PI * 2);
    ctx.arc(-5, 2.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#bef264";
    ctx.beginPath();
    ctx.arc(-3.5, -4, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (p.type === "mega") {
    ctx.save();
    ctx.translate(p.x, p.y);

    if (p.fuseStarted) {
      const pulse = 18 + Math.sin(elapsedTime * 22) * 5;
      ctx.strokeStyle = p.fuse < 1.0 ? "rgba(248, 113, 113, 0.8)" : "rgba(254, 240, 138, 0.75)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, pulse, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.rotate(p.age * 0.16 * (p.vx >= 0 ? 1 : -1));
    }

    ctx.fillStyle = "#facc15";
    ctx.beginPath();
    ctx.arc(0, 0, cfg.radius + 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#713f12";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    ctx.fillStyle = "#34d399";
    ctx.beginPath();
    ctx.arc(0, 0, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fef9c3";
    ctx.beginPath();
    ctx.arc(-3.2, -3.5, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (p.fuseStarted) {
      const fuseText = Math.ceil(Math.max(0.01, p.fuse));
      ctx.font = "bold 24px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.lineWidth = 4.2;
      ctx.strokeStyle = "#0f172a";
      ctx.strokeText(fuseText, p.x, p.y - 26);
      ctx.fillStyle = p.fuse < 1.0 ? "#f87171" : "#fef08a";
      ctx.fillText(fuseText, p.x, p.y - 26);
    }
  } else if (p.type === "gel") {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.atan2(p.vy, p.vx));
    ctx.fillStyle = "#2dd4bf";
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 12, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#99f6e4";
    ctx.beginPath();
    ctx.ellipse(-3, -2.6, 4.5, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (p.type === "bunny") {
    const dir = p.dir || 1;
    const earBob = Math.sin(elapsedTime * 16) * 0.14;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.scale(dir, 1);

    // Little fluffy tail
    ctx.fillStyle = "#cbd5e1";
    ctx.strokeStyle = "#475569";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-13, 3, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Floppy ears
    for (const [ex, ey, rot] of [[-4, -13, -0.35 + earBob], [4, -14, 0.22 - earBob]]) {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(rot);
      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.ellipse(0, -4, 4, 8.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Puffball body
    ctx.fillStyle = Math.floor(elapsedTime * 12) % 2 === 0 && p.fuse < 1.5 ? "#fde68a" : "#e2e8f0";
    ctx.beginPath();
    ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
    ctx.arc(-8, 4, 6.5, 0, Math.PI * 2);
    ctx.arc(7, 4, 6.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 12.5, 0, Math.PI * 2);
    ctx.stroke();

    // Eyes & tiny pink nose facing forward
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.arc(5, -2, 2.2, 0, Math.PI * 2);
    ctx.arc(9.5, -2, 2.0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f472b6";
    ctx.beginPath();
    ctx.arc(10.5, 2, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const fuseText = `${Math.ceil(Math.max(0.01, p.fuse))}s`;
    ctx.font = "bold 18px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 3.6;
    ctx.strokeStyle = "#0f172a";
    ctx.strokeText(`${fuseText} · SPACE`, p.x, p.y - 29);
    ctx.fillStyle = p.fuse < 1.5 ? "#f87171" : "#f8fafc";
    ctx.fillText(`${fuseText} · SPACE`, p.x, p.y - 29);
  } else {
    ctx.fillStyle = cfg.projColor;
    ctx.beginPath();
    ctx.arc(p.x, p.y, cfg.radius + 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(15, 23, 42, 0.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    if (p.type === "cluster") {
      ctx.fillStyle = "#86198f";
      for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + p.age * 0.1;
        ctx.beginPath();
        ctx.arc(p.x + Math.cos(ang) * 4.5, p.y + Math.sin(ang) * 4.5, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.type === "slime") {
      ctx.fillStyle = "#ffedd5";
      ctx.beginPath();
      ctx.arc(p.x - 2.4, p.y - 2.5, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(p.x - 1.8, p.y - 1.8, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
