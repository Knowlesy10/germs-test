// =============================================================================
// COMPUTER AI OPPONENT (Evaluates all 14 weapons: arcs, hitscan, cones,
// strikes, drills, gel plugs, dust bunnies & drop bombs)
// =============================================================================
function simulateProjectile(shooter, angle, power, weapon, allGerms, wind) {
  const speed = MIN_LAUNCH_SPEED + (MAX_LAUNCH_SPEED - MIN_LAUNCH_SPEED) * power;
  const spawnDist = GERM_RADIUS + 10;

  let px = shooter.x + Math.cos(angle) * spawnDist;
  let py = shooter.y + Math.sin(angle) * spawnDist;
  let vx = Math.cos(angle) * speed;
  let vy = Math.sin(angle) * speed;
  let fuse = weapon.fuseSeconds || 0;
  let fuseStarted = false;
  let skims = 0;

  const gravScale = weapon.gravityFactor || 1.0;
  const maxTicks =
    weapon.type === "grenade" || weapon.type === "skimmer"
      ? Math.ceil((weapon.fuseSeconds || 3.0) / FIXED_STEP) + 8
      : 260;

  for (let tick = 1; tick <= maxTicks; tick++) {
    vy += GRAVITY * gravScale;
    vx += wind * WIND_FORCE * (weapon.windFactor || 0);

    if (weapon.type === "grenade" || weapon.type === "skimmer") {
      fuse -= FIXED_STEP;
      if (fuse <= 0) {
        return { x: px, y: py, hit: true };
      }
    } else if (weapon.type === "mega" && fuseStarted) {
      fuse -= FIXED_STEP;
      if (fuse <= 0) {
        return { x: px, y: py, hit: true };
      }
    }

    const subSteps = 4;
    const dx = vx / subSteps;
    const dy = vy / subSteps;

    for (let s = 0; s < subSteps; s++) {
      const prevX = px;
      const prevY = py;
      px += dx;
      py += dy;

      if (px < -120 || px > WIDTH + 120) {
        return { x: px, y: py, hit: false };
      }

      if (py >= WATER_Y) {
        if (
          weapon.type === "skimmer" &&
          skims < (weapon.maxPoolSkims || 3) &&
          Math.abs(vx) > 4.0 &&
          vy > 0
        ) {
          py = WATER_Y - 2;
          vy = -Math.max(4.8, Math.abs(vy) * 0.72);
          vx *= 0.9;
          skims += 1;
          break;
        }
        return { x: px, y: py, hit: false };
      }

      if (py >= 0 && isSolid(px, py)) {
        if (weapon.type === "gel") {
          return { x: prevX, y: prevY, hit: true };
        }
        if (weapon.type === "grenade" || weapon.type === "skimmer") {
          const normal = getTerrainNormal(prevX, prevY);
          const dot = vx * normal.x + vy * normal.y;
          px = prevX;
          py = prevY;
          if (dot < 0) {
            vx = (vx - 2 * dot * normal.x) * (weapon.bounceFactor || 0.5);
            vy = (vy - 2 * dot * normal.y) * (weapon.bounceFactor || 0.5);
          }
          break;
        }
        if (weapon.type === "mega") {
          if (!fuseStarted) {
            fuseStarted = true;
            fuse = weapon.pauseFuse || 2.0;
            const normal = getTerrainNormal(prevX, prevY);
            const dot = vx * normal.x + vy * normal.y;
            px = prevX;
            py = prevY;
            if (dot < 0) {
              vx = (vx - 2 * dot * normal.x) * 0.34;
              vy = (vy - 2 * dot * normal.y) * 0.34;
            }
            break;
          }
          return { x: px, y: py, hit: true };
        }
        return { x: px, y: py, hit: true };
      }

      for (const germ of allGerms) {
        if (!germ.alive) continue;
        if (germ === shooter && tick < 10) continue;

        const dist = Math.hypot(px - germ.x, py - germ.y);
        if (dist <= GERM_RADIUS + (weapon.radius || 8)) {
          if (weapon.type === "gel") {
            return { x: px, y: py, hit: true };
          }
          if (weapon.type === "grenade" || weapon.type === "skimmer") {
            const nx = dist > 0.01 ? (px - germ.x) / dist : 0;
            const ny = dist > 0.01 ? (py - germ.y) / dist : -1;
            const dot = vx * nx + vy * ny;
            px = prevX;
            py = prevY;
            if (dot < 0) {
              vx = (vx - 2 * dot * nx) * (weapon.bounceFactor || 0.5);
              vy = (vy - 2 * dot * ny) * (weapon.bounceFactor || 0.5);
            }
            break;
          }
          return { x: px, y: py, hit: true, directGerm: germ };
        }
      }
    }
  }

  return { x: px, y: py, hit: false };
}

function simulateCoughShot(shooter, angle, weapon, allGerms) {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const startX = shooter.x + cos * (GERM_RADIUS + 4);
  const startY = shooter.y + sin * (GERM_RADIUS + 4);
  const maxRange = weapon.maxRange || 1650;

  for (let d = 0; d <= maxRange; d += 12) {
    const px = startX + cos * d;
    const py = startY + sin * d;
    if (px < 0 || px > WIDTH || py < -200 || py >= WATER_Y) {
      return { x: px, y: py, hit: false };
    }
    for (const germ of allGerms) {
      if (!germ.alive || germ === shooter) continue;
      if (Math.hypot(px - germ.x, py - germ.y) <= GERM_RADIUS + 5) {
        return { x: px, y: py, hit: true, directGerm: germ };
      }
    }
    if (d >= 12 && py >= 0 && isSolid(px, py)) {
      return { x: px, y: py, hit: true };
    }
  }
  return { x: startX + cos * maxRange, y: startY + sin * maxRange, hit: false };
}

function scoreShot(shooter, target, weapon, impact, allGerms) {
  if (!impact.hit) return -500;

  if (weapon.type === "gel") {
    let gelScore = 0;
    for (const germ of allGerms) {
      if (!germ.alive) continue;
      const d = Math.hypot(impact.x - germ.x, impact.y - germ.y);
      if (germ.team === shooter.team && d < 180) gelScore += 50;
      if (germ.team !== shooter.team && d < 110) gelScore -= 90;
    }
    return gelScore - 35;
  }

  const evalRadius =
    weapon.type === "cluster" || weapon.type === "slime"
      ? 105
      : Math.max(40, weapon.damageRadius || 84);
  let score = 0;

  const distToTarget = Math.hypot(impact.x - target.x, impact.y - target.y);
  score += Math.max(0, 145 - distToTarget * 1.15);

  if (impact.directGerm && impact.directGerm.team !== shooter.team) {
    score += 55;
  }

  for (const germ of allGerms) {
    if (!germ.alive) continue;
    const d = Math.hypot(impact.x - germ.x, impact.y - germ.y);

    if (germ.team !== shooter.team) {
      if (d <= evalRadius) {
        const proximity = 1 - d / evalRadius;
        score += 45 + proximity * 50;
        if (germ.hp <= (weapon.maxDamage || 30)) score += 20;
        if (WATER_Y - germ.y < 140) score += 28;
      }
    } else {
      const safeR = (weapon.damageRadius || 84) + 18;
      if (d <= safeR) {
        score -= germ === shooter ? 320 : 210;
      }
    }
  }

  if (weapon.type === "grenade" && distToTarget < 55) score += 10;
  if (weapon.type === "cluster" || weapon.type === "slime") {
    const enemiesNear = allGerms.filter(
      (g) =>
        g.alive &&
        g.team !== shooter.team &&
        Math.hypot(impact.x - g.x, impact.y - g.y) <= 145
    ).length;
    if (enemiesNear >= 2) score += 35;
  }
  if (weapon.type === "mortar" || weapon.type === "mega") {
    score += 18;
  }

  return score;
}

function evaluateSneezeBlast(shooter, weapon, allGerms) {
  let bestScore = -Infinity;
  let bestAngle = shooter.aimAngle;

  for (let i = -8; i <= 8; i++) {
    const angle = (i * 12 * Math.PI) / 180;
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    let score = -60;

    for (const germ of allGerms) {
      if (!germ.alive || germ === shooter) continue;
      const dx = germ.x - shooter.x;
      const dy = germ.y - shooter.y;
      const dist = Math.hypot(dx, dy);
      if (dist > weapon.reach) continue;

      let diff = Math.atan2(dy, dx) - angle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      if (Math.abs(diff) > weapon.coneHalfAngle) continue;

      const nearPool = WATER_Y - germ.y < 160;
      const pushesTowardPool =
        (germ.x < WIDTH / 2 && cos < -0.2) || (germ.x >= WIDTH / 2 && cos > 0.2);

      if (germ.team !== shooter.team) {
        score += 130 + (nearPool ? 110 : 0) + (pushesTowardPool ? 60 : 0);
      } else {
        score -= 220;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestAngle = angle;
    }
  }

  return { score: bestScore, angle: bestAngle };
}

function evaluateSoapBarBomb(shooter, weapon, allGerms) {
  const dropR = weapon.damageRadius || 138;
  let enemyHits = 0;
  let allyHits = 0;

  for (const germ of allGerms) {
    if (!germ.alive || germ === shooter) continue;
    const d = Math.hypot(germ.x - shooter.x, germ.y - shooter.y);
    if (d <= dropR) {
      if (germ.team !== shooter.team) enemyHits += 1;
      else allyHits += 1;
    }
  }

  if (enemyHits === 0) return -400;
  // Heavy self-damage penalty so AI only uses Soap Bar as a desperate last resort
  return enemyHits * 110 - allyHits * 240 - 380;
}

function evaluateFoamDrill(shooter, weapon, allGerms) {
  const hasCeilingAbove =
    isSolid(shooter.x, shooter.y - 45) || isSolid(shooter.x, shooter.y - 90);
  const enemyBelow = allGerms.some(
    (g) =>
      g.alive &&
      g.team !== shooter.team &&
      Math.abs(g.x - shooter.x) < 120 &&
      g.y > shooter.y + 40
  );
  if (!hasCeilingAbove && !enemyBelow) return -320;
  return enemyBelow ? 40 : -180;
}

function evaluateDustBunny(shooter, weapon, allGerms) {
  const dir = shooter.x < WIDTH / 2 ? 1 : -1;
  let score = -220;

  for (const germ of allGerms) {
    if (!germ.alive || germ === shooter) continue;
    const ahead = (germ.x - shooter.x) * dir > 40 && Math.abs(germ.x - shooter.x) < 620;
    const sameBand = Math.abs(germ.y - shooter.y) < 180;
    if (ahead && sameBand) {
      score += germ.team !== shooter.team ? 115 : -180;
    }
  }
  return score;
}

function evaluateSanitizerStrike(shooter, weapon, allGerms) {
  const enemies = allGerms.filter((g) => g.alive && g.team !== shooter.team);
  if (enemies.length === 0) return { score: -Infinity, targetX: WIDTH / 2 };

  let bestScore = -Infinity;
  let bestX = enemies[0].x;

  for (const enemy of enemies) {
    for (const shift of [-60, 0, 60]) {
      const tx = Math.max(120, Math.min(WIDTH - 120, enemy.x + shift));
      let score = 15;

      for (const germ of allGerms) {
        if (!germ.alive) continue;
        const hitsDrop = (weapon.dropOffsets || [0]).some(
          (off) => Math.abs(tx + off - germ.x) <= (weapon.damageRadius || 68) * 0.72
        );
        if (!hitsDrop) continue;

        if (germ.team !== shooter.team) {
          score += 95;
        } else {
          score -= 240;
        }
      }

      if (score > bestScore) {
        bestScore = score;
        bestX = tx;
      }
    }
  }

  return { score: bestScore, targetX: bestX };
}

// -----------------------------------------------------------------------------
// AI REPOSITIONING — limited, walk-simulated movement toward better ground
// -----------------------------------------------------------------------------
const AI_MOVE_PROFILES = {
  1: { maxDistance: 110, moveChance: 0.3,  noise: 46, threshold: 16 },
  2: { maxDistance: 175, moveChance: 0.55, noise: 26, threshold: 9 },
  3: { maxDistance: 225, moveChance: 0.72, noise: 14, threshold: 6 },
  4: { maxDistance: 265, moveChance: 0.85, noise: 6,  threshold: 4 },
  5: { maxDistance: 310, moveChance: 0.95, noise: 0,  threshold: 2 }
};

function scoreAIPosition(x, y, shooter, allGerms) {
  let score = 0;

  // Higher ground is preferable
  score += Math.max(0, Math.min(420, 1400 - y)) * 0.04;

  // Stay away from the hazard pool surface
  const poolMargin = WATER_Y - y;
  if (poolMargin < 140) score -= (140 - poolMargin) * 0.5;

  // Avoid hugging the map edges
  const edgeDist = Math.min(x, WIDTH - x);
  if (edgeDist < 240) score -= (240 - edgeDist) * 0.22;

  let nearestEnemy = Infinity;
  for (const g of allGerms) {
    if (!g.alive || g === shooter) continue;
    const d = Math.hypot(g.x - x, g.y - y);
    if (g.team !== shooter.team) {
      if (d < nearestEnemy) nearestEnemy = d;
    } else if (d < 130) {
      // Don't bunch up with allies (splash damage)
      score -= (130 - d) * 0.3;
    }
  }

  if (nearestEnemy !== Infinity) {
    const ideal = shooter.hp <= 40 ? 1000 : 840;
    score += Math.max(0, 420 - Math.abs(nearestEnemy - ideal)) * 0.03;
    if (nearestEnemy < 360) score -= (360 - nearestEnemy) * 0.5;
    if (shooter.hp <= 45 && nearestEnemy < 650) {
      score -= (650 - nearestEnemy) * 0.2;
    }
  }

  return score;
}

// Predict the landing spot of a running jump using the same physics as a germ
function simulateAIJump(x, y, dir) {
  let px = x;
  let py = y;
  let vx = dir * JUMP_HORIZ_SPEED;
  let vy = JUMP_SPEED;

  for (let tick = 0; tick < 150; tick++) {
    vy += GRAVITY;
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(vx), Math.abs(vy))));
    const sx = vx / steps;
    const sy = vy / steps;
    let landed = false;

    for (let i = 0; i < steps; i++) {
      const nextX = px + sx;
      if (
        nextX >= GERM_RADIUS &&
        nextX <= WIDTH - GERM_RADIUS &&
        !isSolid(nextX, py)
      ) {
        px = nextX;
      } else {
        vx *= -0.35;
      }

      const nextY = py + sy;
      if (sy > 0 && isSolid(px, nextY + GERM_RADIUS)) {
        landed = true;
        break;
      } else if (sy < 0 && isSolid(px, nextY - GERM_RADIUS)) {
        vy *= -0.25;
        break;
      } else {
        py = nextY;
      }
    }

    if (landed) {
      if (py > WATER_Y - 70) return null;
      if (px < GERM_RADIUS + 4 || px > WIDTH - GERM_RADIUS - 4) return null;
      if (!isSolid(px, py + GERM_RADIUS + 1)) return null;
      return { x: px, y: py, ticks: tick + 1 };
    }
  }
  return null;
}

function simulateAIWalk(shooter, dir, maxDistance) {
  const stepSize = MOVE_SPEED;
  let x = shooter.x;
  let y = shooter.y;
  let walked = 0;
  let jumpsUsed = 0;
  const positions = [];

  while (walked + stepSize <= maxDistance) {
    const nextX = Math.max(
      GERM_RADIUS + 4,
      Math.min(WIDTH - GERM_RADIUS - 4, x + dir * stepSize)
    );
    if (nextX === x) break;

    const footY = y + GERM_RADIUS;
    let nextY = y;
    let blocked = false;

    if (!isSolid(nextX, footY)) {
      // Only cross small dips; never walk off a ledge into a gap
      let drop = -1;
      for (let d = 1; d <= 10; d++) {
        if (isSolid(nextX, y + GERM_RADIUS + d)) {
          drop = d;
          break;
        }
      }
      if (drop < 0) blocked = true;
      else nextY = y + (drop - 1);
    } else {
      let stepped = false;
      for (let s = 1; s <= MAX_STEP_HEIGHT; s++) {
        if (!isSolid(nextX, footY - s) && !isSolid(nextX, footY - s - GERM_RADIUS)) {
          nextY = y - s;
          stepped = true;
          break;
        }
      }
      if (!stepped) blocked = true; // wall too tall
    }

    if (!blocked) {
      x = nextX;
      y = nextY;
      walked += stepSize;
      positions.push({ x, y, distance: walked });
      continue;
    }

    // Obstacle or gap ahead: attempt a single hop over it
    if (jumpsUsed >= 1) break;
    const jump = simulateAIJump(x, y, dir);
    if (!jump) break;
    if ((jump.x - x) * dir < 18) break;
    jumpsUsed += 1;
    walked += Math.abs(jump.x - x);
    x = jump.x;
    y = jump.y;
    positions.push({ x, y, distance: walked, jumped: true });
  }

  return positions;
}

function planAIMovement(shooter, allGerms, difficultyLevel = 2) {
  const profile = AI_MOVE_PROFILES[difficultyLevel] || AI_MOVE_PROFILES[2];
  if (!shooter || !shooter.alive) return null;
  if (typeof isGermGrounded === "function" && !isGermGrounded(shooter)) return null;
  if (Math.random() > profile.moveChance) return null;

  const baseScore =
    scoreAIPosition(shooter.x, shooter.y, shooter, allGerms) +
    (Math.random() - 0.5) * 2 * profile.noise;

  let best = null;
  for (const dir of [-1, 1]) {
    const positions = simulateAIWalk(shooter, dir, profile.maxDistance);
    for (let i = 0; i < positions.length; i += 3) {
      const pos = positions[i];
      const noise = (Math.random() - 0.5) * 2 * profile.noise;
      const score = scoreAIPosition(pos.x, pos.y, shooter, allGerms) + noise;
      if (!best || score > best.score) {
        best = { score, dir, targetX: pos.x, distance: pos.distance };
      }
    }
  }

  if (!best || best.distance < 22) return null;
  if (best.score - baseScore < profile.threshold) return null;
  return best;
}

// -----------------------------------------------------------------------------
// AI BIO-GEL SUPPORT — free-action defensive gel when the bot is in trouble
// -----------------------------------------------------------------------------
function isStandingOnGel(germ, pads) {
  if (!pads) return false;
  const feetY = germ.y + GERM_RADIUS;
  for (const pad of pads) {
    if (
      Math.abs(germ.x - pad.x) <= pad.rx * 0.8 &&
      Math.abs(feetY - (pad.y - pad.ry)) <= 16
    ) {
      return true;
    }
  }
  return false;
}

function findGelFiringSolution(shooter, weapon, targetX, targetY, allGerms, wind) {
  const dir = targetX >= shooter.x ? 1 : -1;
  const elevDegs = [-8, 2, 12, 22, 32, 42, 52, 62, 70, 78, 84, 88];
  const powers = [0.12, 0.16, 0.2, 0.25, 0.3, 0.36, 0.44, 0.54, 0.66, 0.8, 0.94];
  let best = null;

  for (const deg of elevDegs) {
    const rad = (deg * Math.PI) / 180;
    const angle = dir > 0 ? -rad : -Math.PI + rad;
    for (const power of powers) {
      const impact = simulateProjectile(shooter, angle, power, weapon, allGerms, wind);
      if (!impact.hit) continue;
      const dist = Math.hypot(impact.x - targetX, (impact.y - targetY) * 1.4);
      if (dist > 64) continue;
      if (!best || dist < best.dist - 2) {
        best = { dist, angle, power };
      }
    }
  }

  if (!best) return null;
  return {
    angle: best.angle,
    power: Math.max(0.16, Math.min(0.98, best.power)),
    quality: 1 - best.dist / 64
  };
}

function evaluateBioGelSupport(shooter, weapon, allGerms, wind) {
  const pads = typeof bioGelPads !== "undefined" ? bioGelPads : null;
  const enemies = allGerms.filter((g) => g.alive && g.team !== shooter.team);
  if (enemies.length === 0) return null;

  const candidates = [];

  const consider = (germ, weight) => {
    if (!germ || !germ.alive || isStandingOnGel(germ, pads)) return;

    let nearestEnemy = Infinity;
    for (const e of enemies) {
      nearestEnemy = Math.min(nearestEnemy, Math.hypot(e.x - germ.x, e.y - germ.y));
    }
    if (nearestEnemy === Infinity) return;

    if (germ !== shooter) {
      const distToShooter = Math.hypot(germ.x - shooter.x, germ.y - shooter.y);
      if (distToShooter > 1150 || nearestEnemy > 1300) return;
    }

    const hpDeficit = Math.max(0, 65 - germ.hp) / 65;
    const pressure = nearestEnemy < 650 ? (650 - nearestEnemy) / 650 : 0;
    const poolDanger =
      WATER_Y - germ.y < 130 ? (130 - (WATER_Y - germ.y)) / 130 : 0;
    const danger = hpDeficit * 0.65 + pressure * 0.45 + poolDanger * 0.35;
    if (danger < 0.32) return;

    candidates.push({ germ, score: danger * weight });
  };

  consider(shooter, 1);
  for (const g of allGerms) {
    if (g.alive && g.team === shooter.team && g !== shooter) consider(g, 0.8);
  }
  if (candidates.length === 0) return null;

  candidates.sort((a, b) => b.score - a.score);

  for (const c of candidates.slice(0, 2)) {
    const solution = findGelFiringSolution(
      shooter,
      weapon,
      c.germ.x,
      c.germ.y + GERM_RADIUS,
      allGerms,
      wind
    );
    if (!solution) continue;
    return {
      score: 100 + c.score * 60 * solution.quality,
      angle: solution.angle,
      power: solution.power
    };
  }

  return null;
}

function computeAIShot(shooter, allGerms, activeTeamAmmo, wind, difficultyLevel = 2, options = {}) {
  const settings = AI_DIFFICULTIES[difficultyLevel] || AI_DIFFICULTIES[2];
  const enemies = allGerms.filter((g) => g.alive && g.team !== shooter.team);
  if (enemies.length === 0) return null;

  // 0. Bio-Gel Plug support (id 12) — free action, only fired when it helps
  if (
    WEAPONS[12] &&
    activeTeamAmmo[12] > 0 &&
    options.allowGel !== false &&
    !(shooter.aiGelCooldown > 0) &&
    Math.random() < Math.max(0.4, settings.specialChance)
  ) {
    const gelEval = evaluateBioGelSupport(shooter, WEAPONS[12], allGerms, wind);
    if (gelEval) {
      return {
        score: gelEval.score,
        weaponId: 12,
        angle: gelEval.angle,
        power: gelEval.power,
        strikeTargetX: null
      };
    }
  }

  enemies.sort((a, b) => {
    const scoreA = Math.hypot(a.x - shooter.x, a.y - shooter.y) * 0.4 + a.hp * 2.1;
    const scoreB = Math.hypot(b.x - shooter.x, b.y - shooter.y) * 0.4 + b.hp * 2.1;
    return scoreA - scoreB;
  });

  const target = enemies[0];
  const dir = target.x >= shooter.x ? 1 : -1;

  let best = {
    score: -Infinity,
    weaponId: 0,
    angle: dir > 0 ? -1.1 : -Math.PI + 1.1,
    power: 0.62,
    strikeTargetX: null
  };

  // 1. Close-range Sneeze Blast (id 4)
  if (WEAPONS[4] && activeTeamAmmo[4] > 0) {
    const sneezeEval = evaluateSneezeBlast(shooter, WEAPONS[4], allGerms);
    if (sneezeEval.score > best.score) {
      best = {
        score: sneezeEval.score,
        weaponId: 4,
        angle: sneezeEval.angle,
        power: 0.5,
        strikeTargetX: null
      };
    }
  }

  // 2. Soap Bar Bomb (id 5)
  if (WEAPONS[5] && activeTeamAmmo[5] > 0) {
    const soapScore = evaluateSoapBarBomb(shooter, WEAPONS[5], allGerms);
    if (soapScore > best.score) {
      best = {
        score: soapScore,
        weaponId: 5,
        angle: dir > 0 ? 0 : Math.PI,
        power: 0.5,
        strikeTargetX: null
      };
    }
  }

  // 3. Sanitizer Strike (id 6)
  if (WEAPONS[6] && activeTeamAmmo[6] > 0 && Math.random() < settings.specialChance) {
    const strikeEval = evaluateSanitizerStrike(shooter, WEAPONS[6], allGerms);
    if (strikeEval.score > best.score) {
      best = {
        score: strikeEval.score,
        weaponId: 6,
        angle: -Math.PI / 2,
        power: 0.5,
        strikeTargetX: strikeEval.targetX
      };
    }
  }

  // 4. Foam Drill (id 11)
  if (WEAPONS[11] && activeTeamAmmo[11] > 0 && Math.random() < settings.specialChance * 0.5) {
    const drillScore = evaluateFoamDrill(shooter, WEAPONS[11], allGerms);
    if (drillScore > best.score) {
      best = {
        score: drillScore,
        weaponId: 11,
        angle: Math.PI / 2,
        power: 0.5,
        strikeTargetX: null
      };
    }
  }

  // 5. Dust Bunny (id 13)
  if (WEAPONS[13] && activeTeamAmmo[13] > 0 && Math.random() < settings.specialChance * 0.7) {
    const bunnyScore = evaluateDustBunny(shooter, WEAPONS[13], allGerms);
    if (bunnyScore > best.score) {
      best = {
        score: bunnyScore,
        weaponId: 13,
        angle: dir > 0 ? 0 : Math.PI,
        power: 0.5,
        strikeTargetX: null
      };
    }
  }

  // 6. Zero-wind Cough Shot (id 3)
  if (WEAPONS[3] && activeTeamAmmo[3] > 0) {
    const aimAngle = Math.atan2(target.y - shooter.y, target.x - shooter.x);
    for (const offset of [-0.04, 0, 0.04]) {
      const ang = aimAngle + offset;
      const impact = simulateCoughShot(shooter, ang, WEAPONS[3], allGerms);
      const s =
        scoreShot(shooter, target, WEAPONS[3], impact, allGerms) +
        (Math.random() - 0.5) * settings.scoreNoise;
      if (s > best.score) {
        best = { score: s, weaponId: 3, angle: ang, power: 0.5, strikeTargetX: null };
      }
    }
  }

  // 7. Ballistic candidates (includes Acid Glob, Grenade, Cluster, Skimmer, Slime, Mortar, Mega)
  const candidates = [
    {
      weapon: WEAPONS[0],
      elevDegs: [78, 70, 62, 54, 46, 38, 30, 22, 14, 6, -4],
      powers: [0.22, 0.31, 0.4, 0.49, 0.58, 0.67, 0.76, 0.85, 0.95]
    }
  ];

  const specialSpecs = [
    { id: 1, elevs: [66, 52, 38, 24, 12], powers: [0.28, 0.42, 0.56, 0.7, 0.86] },
    { id: 2, elevs: [74, 62, 50, 38, 26, 14], powers: [0.3, 0.44, 0.58, 0.72, 0.88] },
    { id: 7, elevs: [42, 28, 16, 6], powers: [0.35, 0.55, 0.75, 0.92] },
    { id: 8, elevs: [70, 56, 42, 28, 16], powers: [0.3, 0.48, 0.66, 0.84] },
    { id: 9, elevs: [72, 60, 48, 36, 24], powers: [0.32, 0.5, 0.68, 0.86] },
    { id: 10, elevs: [64, 50, 36, 22], powers: [0.35, 0.55, 0.75, 0.92] }
  ];

  for (const spec of specialSpecs) {
    const w = WEAPONS[spec.id];
    if (w && activeTeamAmmo[spec.id] > 0 && Math.random() < settings.specialChance) {
      candidates.push({ weapon: w, elevDegs: spec.elevs, powers: spec.powers });
    }
  }

  for (const c of candidates) {
    for (const deg of c.elevDegs) {
      const rad = (deg * Math.PI) / 180;
      const angle = dir > 0 ? -rad : -Math.PI + rad;

      for (const power of c.powers) {
        const impact = simulateProjectile(shooter, angle, power, c.weapon, allGerms, wind);
        const s =
          scoreShot(shooter, target, c.weapon, impact, allGerms) +
          (Math.random() - 0.5) * settings.scoreNoise;
        if (s > best.score) {
          best = { score: s, weaponId: c.weapon.id, angle, power, strikeTargetX: null };
        }
      }
    }
  }

  const angleJitter = (Math.random() - 0.5) * settings.angleSpread;
  const powerJitter = (Math.random() - 0.5) * settings.powerSpread;

  return {
    weaponId: best.weaponId,
    angle: best.angle + angleJitter,
    power: Math.max(0.16, Math.min(0.98, best.power + powerJitter)),
    strikeTargetX: best.strikeTargetX
  };
}
