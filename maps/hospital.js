// =============================================================================
// MAP: HOSPITAL WARD (2880x1620 Worms-scale 3-tier arena)
// Scale reference for foreground: ~3.3 px/cm | Submerged under WATER_Y=1525
// Family-friendly props only (no meds, needles, or sharps).
// =============================================================================

function drawTerrainClipboard(c, x, y, w, h, showHooks = false) {
  c.save();
  if (showHooks) {
    c.fillStyle = "#cbd5e1";
    c.strokeStyle = "#1e293b";
    c.lineWidth = 1.8;
    for (const hx of [x + 10, x + w - 16]) {
      c.fillRect(hx, y - 10, 6, 14);
      c.strokeRect(hx, y - 10, 6, 14);
    }
  }

  mapRoundRect(c, x, y, w, h, 5);
  c.fillStyle = "#9c6b43";
  c.fill();
  c.strokeStyle = "#4a2f1d";
  c.lineWidth = 2.2;
  c.stroke();

  c.fillStyle = "#f4f4ee";
  c.fillRect(x + 7, y + 10, w - 14, h - 17);
  c.strokeStyle = "#94a3b8";
  c.lineWidth = 1.3;
  c.strokeRect(x + 7, y + 10, w - 14, h - 17);

  const cx = x + w - 18;
  const cy = y + 21;
  c.fillStyle = "#dc2626";
  c.fillRect(cx - 2, cy - 6, 4, 12);
  c.fillRect(cx - 6, cy - 2, 12, 4);

  c.fillStyle = "#64748b";
  c.fillRect(x + 13, y + 19, Math.max(8, w - 40), 3.5);
  for (let ly = y + 32; ly < y + h - 12; ly += 10) {
    c.fillStyle = "#94a3b8";
    c.fillRect(x + 22, ly, w - 34, 3);
    c.strokeStyle = "#475569";
    c.lineWidth = 1.3;
    c.strokeRect(x + 13, ly - 1.2, 5, 5);
  }

  mapRoundRect(c, x + w * 0.28, y - 4, w * 0.44, 12, 3);
  c.fillStyle = "#cbd5e1";
  c.fill();
  c.strokeStyle = "#334155";
  c.lineWidth = 1.8;
  c.stroke();
  c.fillStyle = "#f8fafc";
  c.fillRect(x + w * 0.34, y - 1.5, w * 0.32, 3);
  c.restore();
}

function drawTerrainDrinkCup(c, x, y, liquidColor = "#fde047") {
  c.save();
  c.strokeStyle = "#dc2626";
  c.lineWidth = 4;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.beginPath();
  c.moveTo(x + 15, y + 3);
  c.lineTo(x + 19, y - 13);
  c.lineTo(x + 31, y - 16);
  c.stroke();
  c.strokeStyle = "#ffffff";
  c.lineWidth = 1.6;
  c.setLineDash([4, 5]);
  c.beginPath();
  c.moveTo(x + 15, y + 3);
  c.lineTo(x + 19, y - 13);
  c.lineTo(x + 31, y - 16);
  c.stroke();
  c.setLineDash([]);

  c.beginPath();
  c.moveTo(x + 1, y + 6);
  c.lineTo(x + 27, y + 6);
  c.lineTo(x + 24, y + 48);
  c.lineTo(x + 4, y + 48);
  c.closePath();
  c.fillStyle = "#eef2f4";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();

  c.beginPath();
  c.moveTo(x + 3, y + 20);
  c.lineTo(x + 25, y + 20);
  c.lineTo(x + 22.5, y + 46);
  c.lineTo(x + 5.5, y + 46);
  c.closePath();
  c.fillStyle = liquidColor;
  c.globalAlpha = 0.86;
  c.fill();
  c.globalAlpha = 1;

  mapRoundRect(c, x - 2, y, 32, 7, 3);
  c.fillStyle = "#cbd5e1";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 1.9;
  c.stroke();
  c.restore();
}

function drawTerrainWipesTub(c, x, bottomY) {
  const w = 34;
  const h = 64;
  const y = bottomY - h;
  c.save();

  c.beginPath();
  c.moveTo(x + 11, y);
  c.quadraticCurveTo(x + 5, y - 13, x + 17, y - 18);
  c.quadraticCurveTo(x + 26, y - 9, x + 22, y);
  c.closePath();
  c.fillStyle = "#ffffff";
  c.fill();
  c.strokeStyle = "#334155";
  c.lineWidth = 1.5;
  c.stroke();

  mapRoundRect(c, x, y + 8, w, h - 8, 5);
  c.fillStyle = "#f1f5f9";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();

  c.fillStyle = "#0d9488";
  c.fillRect(x + 2, y + 25, w - 4, 24);
  c.fillStyle = "#ccfbf1";
  c.fillRect(x + 6, y + 31, w - 12, 3.5);
  c.fillRect(x + 8, y + 39, w - 16, 3);

  mapRoundRect(c, x - 2, y + 1, w + 4, 9, 4);
  c.fillStyle = "#14b8a6";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 1.9;
  c.stroke();
  c.restore();
}

function drawTerrainSanitizerBottle(c, x, bottomY) {
  const w = 32;
  const h = 50;
  const bodyY = bottomY - h;
  c.save();

  mapRoundRect(c, x, bodyY, w, h, 6.5);
  c.fillStyle = "#38bdf8";
  c.fill();
  c.fillStyle = "rgba(255, 255, 255, 0.38)";
  c.fillRect(x + 4.5, bodyY + 8, 5, h - 16);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();

  c.fillStyle = "#f8fafc";
  c.fillRect(x + 4.5, bodyY + 16, w - 9, 19);
  c.fillStyle = "#0284c7";
  c.beginPath();
  c.arc(x + w / 2, bodyY + 25.5, 4.6, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = "#e2e8f0";
  c.fillRect(x + 10.5, bodyY - 11, 11, 11);
  c.strokeRect(x + 10.5, bodyY - 11, 11, 11);
  c.fillStyle = "#f8fafc";
  c.fillRect(x + 3.5, bodyY - 16, 25, 6);
  c.strokeRect(x + 3.5, bodyY - 16, 25, 6);
  c.restore();
}

function drawTerrainTissueBox(c, x, bottomY) {
  const w = 64;
  const h = 36;
  const y = bottomY - h;
  c.save();

  c.beginPath();
  c.moveTo(x + 19, y);
  c.quadraticCurveTo(x + 13, y - 16, x + 32, y - 20);
  c.quadraticCurveTo(x + 51, y - 16, x + 45, y);
  c.closePath();
  c.fillStyle = "#ffffff";
  c.fill();
  c.strokeStyle = "#475569";
  c.lineWidth = 1.6;
  c.stroke();

  mapRoundRect(c, x, y, w, h, 5);
  c.fillStyle = "#bae6fd";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();

  c.fillStyle = "#e0f2fe";
  c.fillRect(x + 5, y + 12, w - 10, 7.5);
  c.restore();
}

function drawTerrainBandageRolls(c, x, bottomY) {
  c.save();
  c.fillStyle = "#f4f5f0";
  mapRoundRect(c, x, bottomY - 22, 46, 22, 10);
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();
  c.beginPath();
  c.ellipse(x + 10, bottomY - 11, 8, 10, 0, 0, Math.PI * 2);
  c.fillStyle = "#e2e8f0";
  c.fill();
  c.stroke();
  c.beginPath();
  c.ellipse(x + 10, bottomY - 11, 3, 4.4, 0, 0, Math.PI * 2);
  c.fillStyle = "#94a3b8";
  c.fill();

  c.fillStyle = "#f8fafc";
  mapRoundRect(c, x + 5, bottomY - 42, 40, 21, 9.5);
  c.fill();
  c.stroke();
  c.beginPath();
  c.ellipse(x + 14.5, bottomY - 31.5, 7.5, 9.5, 0, 0, Math.PI * 2);
  c.fillStyle = "#e2e8f0";
  c.fill();
  c.stroke();
  c.beginPath();
  c.ellipse(x + 14.5, bottomY - 31.5, 2.8, 4, 0, 0, Math.PI * 2);
  c.fillStyle = "#94a3b8";
  c.fill();

  c.fillStyle = "#cbd5e1";
  c.fillRect(x + 30, bottomY - 22, 5.5, 22);
  c.restore();
}

function drawTerrainFirstAidKit(c, x, y, w, h) {
  c.save();
  mapRoundRect(c, x + w * 0.34, y + 7, w * 0.32, 12, 3.5);
  c.fillStyle = "#14532d";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 1.9;
  c.stroke();

  mapRoundRect(c, x, y, w, h, 9);
  c.fillStyle = "#16a34a";
  c.fill();
  c.fillStyle = "#15803d";
  c.fillRect(x + 3, y + h - 18, w - 6, 15);
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.8;
  c.stroke();

  c.strokeStyle = "#052e16";
  c.lineWidth = 2.1;
  c.beginPath();
  c.moveTo(x + 3, y + 23);
  c.lineTo(x + w - 3, y + 23);
  c.stroke();
  for (const cx of [x + 16, x + w - 28]) {
    c.fillStyle = "#e2e8f0";
    c.fillRect(cx, y + 18, 12, 11);
    c.strokeStyle = "#0f172a";
    c.lineWidth = 1.6;
    c.strokeRect(cx, y + 18, 12, 11);
  }

  const mx = x + w / 2;
  const my = y + h * 0.62;
  c.fillStyle = "#ffffff";
  c.fillRect(mx - 7.5, my - 21, 15, 42);
  c.fillRect(mx - 21, my - 7.5, 42, 15);
  c.strokeStyle = "#14532d";
  c.lineWidth = 1.5;
  c.strokeRect(mx - 7.5, my - 21, 15, 42);
  c.strokeRect(mx - 21, my - 7.5, 42, 15);
  c.restore();
}

function drawTerrainFruitBowl(c, cx, baseY) {
  c.save();
  c.strokeStyle = "#facc15";
  c.lineWidth = 11.5;
  c.lineCap = "round";
  c.beginPath();
  c.arc(cx + 10, baseY - 23, 28, Math.PI * 1.15, Math.PI * 1.88);
  c.stroke();
  c.strokeStyle = "#854d0e";
  c.lineWidth = 1.9;
  c.beginPath();
  c.arc(cx + 10, baseY - 23, 33.8, Math.PI * 1.15, Math.PI * 1.88);
  c.stroke();

  c.fillStyle = "#9333ea";
  c.strokeStyle = "#3b0764";
  c.lineWidth = 1.5;
  const grapes = [
    [-30, -31], [-21, -37], [-15, -28], [-25, -23], [-35, -24]
  ];
  for (const [gx, gy] of grapes) {
    c.beginPath();
    c.arc(cx + gx, baseY + gy, 6.8, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  c.fillStyle = "#ef4444";
  c.strokeStyle = "#7f1d1d";
  c.lineWidth = 1.8;
  c.beginPath();
  c.arc(cx + 20, baseY - 33, 14, 0, Math.PI * 2);
  c.fill();
  c.stroke();
  c.fillStyle = "#16a34a";
  c.beginPath();
  c.ellipse(cx + 23, baseY - 49, 6.5, 3.2, -0.5, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = "#f97316";
  c.strokeStyle = "#7c2d12";
  c.lineWidth = 1.8;
  c.beginPath();
  c.arc(cx - 2, baseY - 31, 15, 0, Math.PI * 2);
  c.fill();
  c.stroke();
  c.fillStyle = "rgba(255, 255, 255, 0.35)";
  c.beginPath();
  c.arc(cx - 7, baseY - 36, 3.8, 0, Math.PI * 2);
  c.fill();

  c.beginPath();
  c.moveTo(cx - 49, baseY - 23);
  c.lineTo(cx + 49, baseY - 23);
  c.quadraticCurveTo(cx + 40, baseY, cx + 21, baseY);
  c.lineTo(cx - 21, baseY);
  c.quadraticCurveTo(cx - 40, baseY, cx - 49, baseY - 23);
  c.closePath();
  c.fillStyle = "#e2e8f0";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.stroke();

  c.fillStyle = "#0ea5e9";
  c.fillRect(cx - 42, baseY - 19, 84, 5.5);
  c.restore();
}

function drawTerrainFlowerVase(c, cx, baseY) {
  c.save();
  c.strokeStyle = "#15803d";
  c.lineWidth = 3.2;
  c.beginPath();
  c.moveTo(cx - 3, baseY - 40);
  c.lineTo(cx - 13, baseY - 80);
  c.moveTo(cx, baseY - 40);
  c.lineTo(cx, baseY - 92);
  c.moveTo(cx + 3, baseY - 40);
  c.lineTo(cx + 13, baseY - 78);
  c.stroke();

  const flowers = [
    { x: cx - 13, y: baseY - 80, petal: "#f472b6", center: "#fde047" },
    { x: cx,      y: baseY - 92, petal: "#fb923c", center: "#fef08a" },
    { x: cx + 13, y: baseY - 78, petal: "#facc15", center: "#b45309" }
  ];
  for (const f of flowers) {
    c.fillStyle = f.petal;
    c.strokeStyle = "#1e293b";
    c.lineWidth = 1.5;
    for (let a = 0; a < 5; a++) {
      const ang = (a / 5) * Math.PI * 2;
      c.beginPath();
      c.arc(f.x + Math.cos(ang) * 6.8, f.y + Math.sin(ang) * 6.8, 5.2, 0, Math.PI * 2);
      c.fill();
      c.stroke();
    }
    c.fillStyle = f.center;
    c.beginPath();
    c.arc(f.x, f.y, 4.2, 0, Math.PI * 2);
    c.fill();
  }

  c.beginPath();
  c.moveTo(cx - 12, baseY - 44);
  c.lineTo(cx + 12, baseY - 44);
  c.lineTo(cx + 19, baseY);
  c.lineTo(cx - 19, baseY);
  c.closePath();
  c.fillStyle = "#bae6fd";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.1;
  c.stroke();
  c.fillStyle = "rgba(255, 255, 255, 0.45)";
  c.fillRect(cx - 8, baseY - 38, 4.5, 31);
  c.restore();
}

function drawTerrainSlippers(c, x, bottomY) {
  c.save();
  // Chunkier plush slippers wading visibly inside the disinfectant pool
  c.fillStyle = "#475569";
  mapRoundRect(c, x + 20, bottomY - 40, 96, 40, 16);
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.3;
  c.stroke();

  c.fillStyle = "#3b82f6";
  mapRoundRect(c, x, bottomY - 38, 102, 38, 15);
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.5;
  c.stroke();

  c.fillStyle = "#f1f5f9";
  mapRoundRect(c, x + 3, bottomY - 43, 44, 16, 7);
  c.fill();
  c.stroke();
  c.fillStyle = "#1e293b";
  c.fillRect(x + 4, bottomY - 9, 94, 9);
  c.restore();
}

function drawTerrainHospitalBag(c, x, y, w, h) {
  c.save();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 6.5;
  c.beginPath();
  c.moveTo(x + w * 0.25, y + 4);
  c.lineTo(x + w * 0.34, y - 18);
  c.lineTo(x + w * 0.66, y - 18);
  c.lineTo(x + w * 0.75, y + 4);
  c.stroke();
  c.strokeStyle = "#d97706";
  c.lineWidth = 3;
  c.stroke();

  mapRoundRect(c, x, y, w, h, 17);
  c.fillStyle = "#1e3a5f";
  c.fill();
  c.fillStyle = "#172d4a";
  c.fillRect(x + 4, y + h - 30, w - 8, 26);
  c.strokeStyle = "#0f172a";
  c.lineWidth = 3;
  c.stroke();

  c.fillStyle = "#b45309";
  c.fillRect(x + w * 0.22, y + 2, 15, h - 4);
  c.fillRect(x + w * 0.70, y + 2, 15, h - 4);
  c.strokeStyle = "#451a03";
  c.lineWidth = 1.6;
  c.strokeRect(x + w * 0.22, y + 2, 15, h - 4);
  c.strokeRect(x + w * 0.70, y + 2, 15, h - 4);

  c.strokeStyle = "#94a3b8";
  c.lineWidth = 2.8;
  c.setLineDash([5, 4]);
  c.beginPath();
  c.moveTo(x + 16, y + 18);
  c.lineTo(x + w - 16, y + 18);
  c.stroke();
  c.setLineDash([]);

  mapRoundRect(c, x + w * 0.34, y + 42, w * 0.32, h - 72, 6);
  c.fillStyle = "#274c77";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2;
  c.stroke();

  c.fillStyle = "#f8fafc";
  c.fillRect(x + w * 0.43, y + 54, 26, 26);
  c.fillStyle = "#dc2626";
  c.fillRect(x + w * 0.43 + 10.5, y + 59, 5, 16);
  c.fillRect(x + w * 0.43 + 5, y + 64.5, 16, 5);
  c.restore();
}

function drawTerrainCrutches(c, footX, footY, topX, topY) {
  c.save();
  const dx = topX - footX;
  const dy = topY - footY;
  const len = Math.hypot(dx, dy);
  const angle = Math.atan2(dy, dx);

  c.translate(footX, footY);
  c.rotate(angle);

  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;

  mapRoundRect(c, -6, -8, 18, 16, 4);
  c.fillStyle = "#334155";
  c.fill();
  c.stroke();

  c.fillStyle = "#cbd5e1";
  c.fillRect(10, -7, len - 22, 6);
  c.strokeRect(10, -7, len - 22, 6);
  c.fillRect(10, 1, len - 22, 6);
  c.strokeRect(10, 1, len - 22, 6);

  c.fillStyle = "#475569";
  mapRoundRect(c, len * 0.48, -12, 16, 24, 4);
  c.fill();
  c.stroke();

  mapRoundRect(c, len - 18, -22, 22, 44, 8);
  c.fillStyle = "#475569";
  c.fill();
  c.stroke();
  c.restore();
}

function drawTerrainHangingTV(c, tvX, tvY, tvW, tvH, wallX, mode) {
  c.save();
  const armY = tvY + tvH * 0.46;

  const armLeft = Math.min(wallX, tvX + tvW * 0.5);
  const armW = Math.abs(wallX - (tvX + tvW * 0.5));
  c.fillStyle = "#334155";
  c.fillRect(armLeft, armY - 13, armW, 26);
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.6;
  c.strokeRect(armLeft, armY - 13, armW, 26);

  const plateX = wallX === 0 ? 0 : wallX - 20;
  c.fillStyle = "#64748b";
  c.fillRect(plateX, armY - 46, 20, 92);
  c.strokeRect(plateX, armY - 46, 20, 92);

  mapRoundRect(c, tvX, tvY, tvW, tvH, 10);
  c.fillStyle = "#1e293b";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 3.2;
  c.stroke();

  mapRoundRect(c, tvX + 13, tvY + 13, tvW - 26, tvH - 32, 5);
  if (mode === "bars") {
    c.save();
    c.clip();
    const colors = ["#e2e8f0", "#facc15", "#22d3ee", "#4ade80", "#e879f9", "#ef4444", "#3b82f6"];
    const stripeW = (tvW - 26) / colors.length;
    colors.forEach((col, i) => {
      c.fillStyle = col;
      c.fillRect(tvX + 13 + i * stripeW, tvY + 13, stripeW + 1, tvH - 32);
    });
    c.fillStyle = "rgba(15, 23, 42, 0.25)";
    c.fillRect(tvX + 13, tvY + 13, tvW - 26, tvH - 32);
    c.restore();
  } else {
    c.fillStyle = "#0284c7";
    c.fill();
    c.fillStyle = "#16a34a";
    c.fillRect(tvX + 13, tvY + tvH * 0.56, tvW - 26, tvH * 0.30);
    c.strokeStyle = "#ffffff";
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(tvX + tvW / 2, tvY + tvH * 0.68, 22, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = "#fef08a";
    c.beginPath();
    c.arc(tvX + tvW * 0.72, tvY + tvH * 0.32, 13, 0, Math.PI * 2);
    c.fill();
  }
  mapRoundRect(c, tvX + 13, tvY + 13, tvW - 26, tvH - 32, 5);
  c.strokeStyle = "#475569";
  c.lineWidth = 1.6;
  c.stroke();

  c.fillStyle = "#22c55e";
  c.beginPath();
  c.arc(tvX + tvW - 24, tvY + tvH - 10, 3.8, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function drawTerrainBalloons(c, cx, cy, anchorX, anchorY) {
  const balloons = [
    { x: cx - 54, y: cy + 20, rx: 36, ry: 44, col: "#ec4899", rim: "#831843", label: "" },
    { x: cx + 52, y: cy + 26, rx: 35, ry: 42, col: "#38bdf8", rim: "#0c4a6e", label: "" },
    { x: cx,      y: cy - 10, rx: 44, ry: 52, col: "#facc15", rim: "#854d0e", label: "GET WELL" }
  ];

  // Semi-transparent strings (alpha < 0.5 so isSolid ignores them)
  c.save();
  c.globalAlpha = 0.42;
  c.strokeStyle = "#f8fafc";
  c.lineWidth = 2.4;
  for (const b of balloons) {
    c.beginPath();
    c.moveTo(b.x, b.y + b.ry);
    c.quadraticCurveTo((b.x + anchorX) * 0.5 + (b.x - cx) * 0.15, (b.y + anchorY) * 0.5, anchorX, anchorY);
    c.stroke();
  }
  c.restore();

  c.save();
  for (const b of balloons) {
    c.fillStyle = b.col;
    c.beginPath();
    c.ellipse(b.x, b.y, b.rx, b.ry, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = b.rim;
    c.lineWidth = 2.8;
    c.stroke();

    c.fillStyle = b.rim;
    c.beginPath();
    c.moveTo(b.x - 6, b.y + b.ry);
    c.lineTo(b.x + 6, b.y + b.ry);
    c.lineTo(b.x, b.y + b.ry + 8);
    c.closePath();
    c.fill();

    c.fillStyle = "rgba(255, 255, 255, 0.45)";
    c.beginPath();
    c.ellipse(b.x - b.rx * 0.35, b.y - b.ry * 0.32, 9, 16, 0.4, 0, Math.PI * 2);
    c.fill();

    if (b.label) {
      c.fillStyle = "#713f12";
      c.font = "900 13px system-ui, sans-serif";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText("GET", b.x, b.y - 8);
      c.fillText("WELL!", b.x, b.y + 9);
    }
  }
  c.restore();
}

function drawTerrainOverbedTray(c, x, w, topY, legX, footDir = -1) {
  c.save();
  // Chrome rolling column running down into the submerged C-foot base
  c.fillStyle = "#94a3b8";
  c.fillRect(legX, topY + 22, 20, 1558 - (topY + 22));
  c.fillStyle = "#e2e8f0";
  c.fillRect(legX + 4, topY + 22, 5, 1558 - (topY + 22));
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(legX, topY + 22, 20, 1558 - (topY + 22));

  // Low wheeled C-foot base bar fully submerged below WATER_Y = 1525
  const footW = 108;
  const footLeft = footDir < 0 ? legX - footW + 18 : legX - 2;
  c.fillStyle = "#64748b";
  c.fillRect(footLeft, 1554, footW, 14);
  c.strokeRect(footLeft, 1554, footW, 14);
  for (const wx of [footLeft + 16, footLeft + footW - 16]) {
    c.fillStyle = "#1e293b";
    c.beginPath();
    c.arc(wx, 1582, 18, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#cbd5e1";
    c.beginPath();
    c.arc(wx, 1582, 7, 0, Math.PI * 2);
    c.fill();
  }

  // Cream laminated overbed tabletop
  mapRoundRect(c, x, topY, w, 26, 6.5);
  c.fillStyle = "#f1eee6";
  c.fill();
  c.fillStyle = "#cbd5e1";
  c.fillRect(x + 4, topY + 16, w - 8, 8);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();
  c.restore();
}

function drawTerrainFoodTrayItems(c, x, surfaceY) {
  c.save();
  c.fillStyle = "#fb923c";
  c.beginPath();
  c.moveTo(x + 4, surfaceY - 24);
  c.lineTo(x + 54, surfaceY - 24);
  c.quadraticCurveTo(x + 48, surfaceY, x + 29, surfaceY);
  c.quadraticCurveTo(x + 10, surfaceY, x + 4, surfaceY - 24);
  c.closePath();
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();
  c.fillStyle = "#f8fafc";
  c.fillRect(x + 2, surfaceY - 28, 54, 6);
  c.strokeRect(x + 2, surfaceY - 28, 54, 6);
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = 3.5;
  c.beginPath();
  c.moveTo(x + 38, surfaceY - 26);
  c.lineTo(x + 49, surfaceY - 43);
  c.stroke();

  c.fillStyle = "#ffffff";
  mapRoundRect(c, x + 64, surfaceY - 7, 50, 7, 3);
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 1.7;
  c.stroke();
  c.fillStyle = "#eab308";
  c.fillRect(x + 71, surfaceY - 14, 36, 7);
  c.fillStyle = "#4ade80";
  c.fillRect(x + 69, surfaceY - 18, 40, 4);
  c.fillStyle = "#ef4444";
  c.fillRect(x + 71, surfaceY - 22, 36, 4);
  c.fillStyle = "#facc15";
  c.fillRect(x + 71, surfaceY - 29, 36, 7);
  c.strokeRect(x + 71, surfaceY - 29, 36, 22);
  c.restore();
}

// Lockable hospital bed caster wheel + brake tab (submerged cleanly: top 1528, bottom 1600)
function drawBedCaster(c, wx, wy, r = 36) {
  c.save();
  c.fillStyle = "#475569";
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(wx - 14, wy - r - 12);
  c.lineTo(wx + 14, wy - r - 12);
  c.lineTo(wx + 8, wy);
  c.lineTo(wx - 8, wy);
  c.closePath();
  c.fill();
  c.stroke();

  c.fillStyle = "#dc2626";
  c.fillRect(wx + 12, wy - r + 2, 18, 8);
  c.strokeRect(wx + 12, wy - r + 2, 18, 8);

  c.fillStyle = "#1e293b";
  c.beginPath();
  c.arc(wx, wy, r, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#cbd5e1";
  c.beginPath();
  c.arc(wx, wy, r * 0.44, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.2;
  c.beginPath();
  c.arc(wx, wy, r * 0.44, 0, Math.PI * 2);
  c.stroke();
  c.restore();
}

function drawBedSideRail(c, x, w, topY, botY, barCount = 5) {
  c.save();
  const hingeXs = [x + w * 0.16, x + w * 0.84];
  c.fillStyle = "#334155";
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2;
  for (const hx of hingeXs) {
    c.fillRect(hx - 6, botY - 2, 12, 16);
    c.strokeRect(hx - 6, botY - 2, 12, 16);
    c.fillStyle = "#cbd5e1";
    c.beginPath();
    c.arc(hx, botY + 8, 2.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#334155";
  }

  const innerSpan = w - 28;
  for (let i = 0; i < barCount; i++) {
    const bx = x + 14 + (barCount === 1 ? innerSpan / 2 : (i / (barCount - 1)) * innerSpan);
    c.fillStyle = "#cbd5e1";
    c.fillRect(bx - 3.5, topY + 7, 7, botY - topY - 7);
    c.strokeStyle = "#1e293b";
    c.lineWidth = 1.8;
    c.strokeRect(bx - 3.5, topY + 7, 7, botY - topY - 7);
  }

  mapRoundRect(c, x, botY - 8, w, 8, 4);
  c.fillStyle = "#cbd5e1";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2;
  c.stroke();

  mapRoundRect(c, x, topY, w, 9, 4.5);
  c.fillStyle = "#e2e8f0";
  c.fill();
  c.fillStyle = "#f8fafc";
  c.fillRect(x + 6, topY + 1.5, w - 12, 2.5);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;
  c.stroke();
  c.restore();
}

function drawBedPanel(c, x, y, w, h) {
  c.save();
  mapRoundRect(c, x, y, w, h, 8);
  c.fillStyle = "#dce3e9";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  c.fillStyle = "#64748b";
  c.fillRect(x + 5, y + 32, w - 10, Math.min(96, h - 54));

  mapRoundRect(c, x + 7, y + 12, w - 14, 12, 4);
  c.fillStyle = "#334155";
  c.fill();
  c.restore();
}

function drawTerrainSittingBed(c) {
  // Full-size human Fowler hospital bed (x = 264..938) — OPEN underneath, chassis lapped by pool, casters submerged!
  const headInnerX = 294;
  const bendX = 542;
  const footRightX = 910;
  const headTopY = 1040;
  const flatTopY = 1240;
  const dx = bendX - headInnerX;         // 248
  const dy = flatTopY - headTopY;        // 200
  const slopeAngle = Math.atan2(dy, dx); // ~38.9 deg
  const slopeLen = Math.hypot(dx, dy);   // ~318.6 px
  const deckTopY = flatTopY + 62;        // 1302
  const deckBotY = deckTopY + 28;        // 1330

  c.save();

  // 1. OPEN UNDERCARRIAGE — chassis beam partially underwater (1516..1538), casters submerged (1528..1600)
  c.strokeStyle = "#334155";
  c.lineWidth = 11;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(430, 1518);
  c.lineTo(366, 1178);
  c.stroke();
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(418, 1474);
  c.lineTo(366, 1178);
  c.stroke();

  for (const col of [
    { x: 408, topY: 1230, outerH: 148 },
    { x: 768, topY: 1324, outerH: 110 }
  ]) {
    c.fillStyle = "#cbd5e1";
    c.fillRect(col.x + 6, col.topY + col.outerH - 4, 18, 1520 - (col.topY + col.outerH - 4));
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2.2;
    c.strokeRect(col.x + 6, col.topY + col.outerH - 4, 18, 1520 - (col.topY + col.outerH - 4));

    c.fillStyle = "#64748b";
    c.fillRect(col.x, col.topY, 30, col.outerH);
    c.fillStyle = "#94a3b8";
    c.fillRect(col.x + 3.5, col.topY, 5.5, col.outerH);
    c.strokeRect(col.x, col.topY, 30, col.outerH);
  }

  // Rolling steel chassis beam straddling WATER_Y = 1525
  c.fillStyle = "#64748b";
  c.fillRect(340, 1516, 538, 22);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(340, 1516, 538, 22);

  mapRoundRect(c, 505, 1496, 106, 20, 4);
  c.fillStyle = "#334155";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2;
  c.stroke();

  drawBedCaster(c, 360, 1564, 36);
  drawBedCaster(c, 858, 1564, 36);

  // 2. STEEL MATTRESS DECK FRAME
  c.fillStyle = "#64748b";
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(headInnerX, 1102);
  c.lineTo(524, deckTopY);
  c.lineTo(footRightX, deckTopY);
  c.lineTo(footRightX, deckBotY);
  c.lineTo(515, deckBotY);
  c.lineTo(headInnerX, 1130);
  c.closePath();
  c.fill();
  c.stroke();

  c.fillStyle = "#cbd5e1";
  c.beginPath();
  c.arc(526, 1316, 6, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 1.8;
  c.stroke();

  // 3. MATTRESS (single straight sloped backrest -> curved hip bend -> flat legs)
  c.beginPath();
  c.moveTo(headInnerX, headTopY);
  c.lineTo(506, 1211);
  c.quadraticCurveTo(bendX, flatTopY, 580, flatTopY);
  c.lineTo(footRightX, flatTopY);
  c.lineTo(footRightX, deckTopY);
  c.lineTo(524, deckTopY);
  c.lineTo(headInnerX, 1102);
  c.closePath();
  c.fillStyle = "#f4f6f3";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  c.fillStyle = "#2f6685";
  c.fillRect(618, flatTopY + 1, 292, 60);
  c.fillStyle = "#1f4961";
  c.fillRect(618, flatTopY + 42, 292, 19);
  c.fillStyle = "#f4f5f0";
  c.fillRect(618, flatTopY + 1, 24, 60);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;
  c.strokeRect(618, flatTopY + 1, 292, 60);

  // 4. TILTED PILLOW flush along backrest slope
  c.save();
  c.translate(298, 1043);
  c.rotate(slopeAngle);
  mapRoundRect(c, 0, -30, 140, 30, 12);
  c.fillStyle = "#f8f9f5";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;
  c.stroke();
  c.strokeStyle = "rgba(100, 116, 139, 0.35)";
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(16, -15);
  c.lineTo(124, -15);
  c.stroke();
  c.restore();

  // 5. SPLIT TUBULAR SAFETY SIDE RAILS
  c.save();
  c.translate(headInnerX, headTopY);
  c.rotate(slopeAngle);
  drawBedSideRail(c, 34, Math.min(218, slopeLen - 80), 6, 63, 4);
  c.restore();

  drawBedSideRail(c, 576, 294, flatTopY + 6, deckTopY + 12, 5);

  // 6. HEADBOARD & FOOTBOARD
  drawBedPanel(c, 264, 956, 30, 180);
  drawBedPanel(c, footRightX, 1152, 28, 182);

  // 7. Medical clipboard hooked onto open steel deck rail
  drawTerrainClipboard(c, 612, 1322, 70, 96, true);

  drawTerrainWipesTub(c, 804, flatTopY);
  drawTerrainBandageRolls(c, 848, flatTopY);
  c.restore();
}

function drawTerrainElevatedBed(c, opts = {}) {
  // Flat hospital bed deck (inner mattress x = 2254..2838, top y = 1170).
  // opts.pillow / opts.panels / opts.clutter let the arena skip protrusions
  // so the mattress top is a clean, flat, spawnable deck.
  const showPillow = opts.pillow !== false;
  const showPanels = opts.panels !== false;
  const showClutter = opts.clutter !== false;
  const innerX = 2254;
  const innerW = 584;
  const mattressY = 1170;
  const deckTopY = mattressY + 58; // 1228
  const deckBotY = deckTopY + 30;  // 1258

  c.save();

  // 1. OPEN UNDERCARRIAGE — chassis straddles WATER_Y = 1525, casters submerged (1528..1600)
  c.strokeStyle = "#475569";
  c.lineWidth = 9;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(2398, 1518);
  c.lineTo(2468, deckBotY - 4);
  c.moveTo(2672, 1518);
  c.lineTo(2602, deckBotY - 4);
  c.stroke();

  for (const colX of [2374, 2684]) {
    c.fillStyle = "#cbd5e1";
    c.fillRect(colX + 6, 1406, 18, 114);
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2.2;
    c.strokeRect(colX + 6, 1406, 18, 114);

    c.fillStyle = "#64748b";
    c.fillRect(colX, deckBotY - 4, 30, 156);
    c.fillStyle = "#94a3b8";
    c.fillRect(colX + 3.5, deckBotY - 4, 5.5, 156);
    c.strokeRect(colX, deckBotY - 4, 30, 156);
  }

  c.fillStyle = "#64748b";
  c.fillRect(2292, 1516, 500, 22);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(2292, 1516, 500, 22);

  mapRoundRect(c, 2486, 1496, 112, 20, 4);
  c.fillStyle = "#334155";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2;
  c.stroke();

  drawBedCaster(c, 2310, 1564, 36);
  drawBedCaster(c, 2772, 1564, 36);

  // 2. STEEL MATTRESS DECK FRAME
  c.fillStyle = "#64748b";
  c.fillRect(innerX - 4, deckTopY, innerW + 8, deckBotY - deckTopY);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.strokeRect(innerX - 4, deckTopY, innerW + 8, deckBotY - deckTopY);

  for (let bx = 2504; bx <= 2546; bx += 14) {
    c.fillStyle = "#e2e8f0";
    c.fillRect(bx, deckTopY + 11, 8, 7);
  }

  // 3. FLAT IVORY MATTRESS
  c.fillStyle = "#f4f6f3";
  c.fillRect(innerX, mattressY, innerW, 58);
  c.fillStyle = "#d5dce2";
  c.fillRect(innerX, mattressY + 40, innerW, 18);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.strokeRect(innerX, mattressY, innerW, 58);

  c.fillStyle = "#2e7573";
  c.fillRect(innerX, mattressY + 1, 402, 56);
  c.fillStyle = "#1e5250";
  c.fillRect(innerX, mattressY + 39, 402, 18);
  c.fillStyle = "#f4f5f0";
  c.fillRect(innerX + 378, mattressY + 1, 24, 56);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(innerX, mattressY + 1, 402, 56);

  if (showPillow) {
    mapRoundRect(c, 2704, mattressY - 22, 126, 32, 11);
    c.fillStyle = "#f8f9f5";
    c.fill();
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2.2;
    c.stroke();
  }

  // 4. SPLIT TUBULAR SIDE RAILS
  drawBedSideRail(c, 2292, 232, mattressY + 6, deckTopY + 14, 4);
  drawBedSideRail(c, 2562, 232, mattressY + 6, deckTopY + 14, 4);

  // 5. FOOTBOARD & HEADBOARD
  if (showPanels) {
    drawBedPanel(c, 2228, 1084, 26, 176);
    drawBedPanel(c, 2838, 1018, 30, 242);
  }

  // 6. Clipboard clipped onto open steel deck rail
  drawTerrainClipboard(c, 2504, 1250, 68, 90, true);

  if (showClutter) {
    drawTerrainSanitizerBottle(c, 2546, mattressY);
    drawTerrainWipesTub(c, 2594, mattressY);
    drawTerrainDrinkCup(c, 2654, mattressY - 48, "#7dd3fc");
  }
  c.restore();
}

function drawTerrainWheelchair(c, h) {
  // Larger adult wheelchair whose rear wheel drops 83px below WATER_Y=1525 (~1/3 submerged!)
  c.save();
  c.fillStyle = "#475569";
  c.beginPath();
  c.moveTo(1552, 1528);
  c.lineTo(1586, 1344);
  c.lineTo(1748, 1344);
  c.lineTo(1784, h);
  c.lineTo(1542, h);
  c.closePath();
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  mapRoundRect(c, 1748, 1178, 54, 180, 11);
  c.fillStyle = "#1e3a5f";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.8;
  c.stroke();

  c.fillStyle = "#334155";
  mapRoundRect(c, 1792, 1188, 42, 13, 5);
  c.fill();
  c.stroke();

  // Seat cushion (P2 #1 spawns cleanly at x = 1656, y = 1344)
  mapRoundRect(c, 1586, 1344, 162, 30, 6.5);
  c.fillStyle = "#2563eb";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.6;
  c.stroke();

  // Short rear armrest stub keeps P2 #1 clear at x = 1656
  c.fillStyle = "#cbd5e1";
  c.fillRect(1700, 1308, 48, 10);
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.1;
  c.strokeRect(1700, 1308, 48, 10);

  // Slanted footrest right above the pool waves
  c.fillStyle = "#94a3b8";
  c.beginPath();
  c.moveTo(1504, 1482);
  c.lineTo(1584, 1462);
  c.lineTo(1589, 1484);
  c.lineTo(1509, 1504);
  c.closePath();
  c.fill();
  c.stroke();

  // Front caster wheel submerged right beneath WATER_Y = 1525
  c.fillStyle = "#1e293b";
  c.beginPath();
  c.arc(1554, 1564, 38, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#cbd5e1";
  c.beginPath();
  c.arc(1554, 1564, 15, 0, Math.PI * 2);
  c.fill();

  // Giant spoked rear wheel (center 1492, r=116 -> bottom 1608, clearly submerged 83px underwater!)
  const wx = 1726;
  const wy = 1492;
  c.fillStyle = "#1e293b";
  c.beginPath();
  c.arc(wx, wy, 116, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#64748b";
  c.beginPath();
  c.arc(wx, wy, 90, 0, Math.PI * 2);
  c.fill();

  c.strokeStyle = "#e2e8f0";
  c.lineWidth = 4;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    c.beginPath();
    c.moveTo(wx, wy);
    c.lineTo(wx + Math.cos(ang) * 88, wy + Math.sin(ang) * 88);
    c.stroke();
  }
  c.strokeStyle = "#cbd5e1";
  c.lineWidth = 4.6;
  c.beginPath();
  c.arc(wx, wy, 72, 0, Math.PI * 2);
  c.stroke();
  c.fillStyle = "#1e293b";
  c.beginPath();
  c.arc(wx, wy, 16, 0, Math.PI * 2);
  c.fill();
  c.restore();
}

function drawTerrainVisitorChair(c, h) {
  // Taller/chunkier visitor armchair wading visibly into the pool down to h
  c.save();
  c.fillStyle = "#5c6b66";
  c.fillRect(1852, 1436, 248, h - 1436);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.strokeRect(1852, 1436, 248, h - 1436);

  c.fillStyle = "#3f4a46";
  c.fillRect(1868, 1454, 24, h - 1454);
  c.fillRect(2060, 1454, 24, h - 1454);

  mapRoundRect(c, 2054, 1166, 58, 278, 16);
  c.fillStyle = "#4f7768";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.8;
  c.stroke();

  mapRoundRect(c, 1856, 1368, 200, 76, 13);
  c.fillStyle = "#5e8c7b";
  c.fill();
  c.fillStyle = "#446a5c";
  c.fillRect(1860, 1412, 192, 26);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  mapRoundRect(c, 1838, 1286, 54, 158, 13);
  c.fillStyle = "#4f7768";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  drawTerrainTissueBox(c, 1834, 1286);

  // Stack of folded clothes (flat top at y = 1262 for P2 #2 at x = 1974)
  mapRoundRect(c, 1902, 1332, 146, 36, 10);
  c.fillStyle = "#64748b";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.stroke();

  mapRoundRect(c, 1906, 1297, 140, 35, 10);
  c.fillStyle = "#3b82f6";
  c.fill();
  c.stroke();

  mapRoundRect(c, 1910, 1262, 134, 35, 10);
  c.fillStyle = "#e7e5d8";
  c.fill();
  c.stroke();
  c.restore();
}

function drawTerrainPrivacyScreen(c, h) {
  // Tall 3-panel folding room divider standing 81px deep inside the pool
  c.save();
  const panels = [
    { x: 2122, w: 34, y: 900, col: "#d0dcd5" },
    { x: 2154, w: 34, y: 890, col: "#dce6e0" },
    { x: 2186, w: 32, y: 900, col: "#c4d1ca" }
  ];

  c.fillStyle = "#64748b";
  c.fillRect(2122, 1554, 96, h - 1554);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(2122, 1554, 96, h - 1554);

  for (const p of panels) {
    c.fillStyle = "#94a3b8";
    c.fillRect(p.x, p.y, p.w, 1606 - p.y);
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2.2;
    c.strokeRect(p.x, p.y, p.w, 1606 - p.y);

    c.fillStyle = p.col;
    c.fillRect(p.x + 4, p.y + 16, p.w - 8, 1564 - p.y);
    c.strokeStyle = "rgba(51, 65, 85, 0.25)";
    c.lineWidth = 1.4;
    for (let sx = p.x + 9; sx < p.x + p.w - 4; sx += 7) {
      c.beginPath();
      c.moveTo(sx, p.y + 16);
      c.lineTo(sx, 1580);
      c.stroke();
    }
    c.fillStyle = "#94a3b8";
    c.fillRect(p.x, 1145, p.w, 9);
    c.fillRect(p.x, 1395, p.w, 9);
  }
  c.restore();
}

function drawTerrainWetFloorSign(c, x, bottomY, h) {
  // Bigger Caution "Wet Floor" A-frame sign standing 73px deep IN the disinfectant (y = 1230..1598)
  c.save();
  c.fillStyle = "#334155";
  c.fillRect(x, bottomY - 14, 122, h - (bottomY - 14));
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.4;
  c.strokeRect(x, bottomY - 14, 122, h - (bottomY - 14));

  c.fillStyle = "#ca8a04";
  c.beginPath();
  c.moveTo(x + 60, 1230);
  c.lineTo(x + 122, bottomY);
  c.lineTo(x + 98, bottomY);
  c.lineTo(x + 52, 1264);
  c.closePath();
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.stroke();

  c.fillStyle = "#facc15";
  c.beginPath();
  c.moveTo(x + 42, 1230);
  c.lineTo(x + 74, 1230);
  c.lineTo(x + 104, bottomY);
  c.lineTo(x + 2, bottomY);
  c.closePath();
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.8;
  c.stroke();

  // Red triangle & bold WET FLOOR text stay clear above WATER_Y = 1525
  c.fillStyle = "#dc2626";
  c.beginPath();
  c.moveTo(x + 57, 1286);
  c.lineTo(x + 84, 1340);
  c.lineTo(x + 30, 1340);
  c.closePath();
  c.fill();
  c.fillStyle = "#fef08a";
  c.fillRect(x + 54.8, 1304, 4.4, 17);
  c.fillRect(x + 54.8, 1326, 4.4, 4.4);

  c.fillStyle = "#0f172a";
  c.font = "900 22px system-ui, sans-serif";
  c.textAlign = "center";
  c.fillText("WET", x + 56, 1384);
  c.fillText("FLOOR", x + 56, 1416);
  c.restore();
}

function drawTerrainMopBucket(c, x, bottomY, h) {
  // Larger rolling yellow mop bucket standing 61px deep IN the disinfectant (rim y=1298 -> bottom y=1586)
  c.save();
  c.save();
  c.translate(x + 38, 1318);
  c.rotate(-0.08);
  c.fillStyle = "#b08968";
  c.fillRect(-6, -510, 12, 510);
  c.strokeStyle = "#3e2723";
  c.lineWidth = 2.2;
  c.strokeRect(-6, -510, 12, 510);
  c.fillStyle = "#0284c7";
  mapRoundRect(c, -9, -530, 18, 26, 4.5);
  c.fill();
  c.stroke();
  c.restore();

  c.fillStyle = "#475569";
  c.fillRect(x + 6, bottomY - 24, 124, h - (bottomY - 24));
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(x + 6, bottomY - 24, 124, h - (bottomY - 24));

  c.beginPath();
  c.moveTo(x, 1298);
  c.lineTo(x + 136, 1298);
  c.lineTo(x + 124, bottomY);
  c.lineTo(x + 12, bottomY);
  c.closePath();
  c.fillStyle = "#eab308";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.8;
  c.stroke();

  c.fillStyle = "#facc15";
  c.fillRect(x + 12, 1252, 68, 50);
  c.strokeRect(x + 12, 1252, 68, 50);
  c.fillStyle = "#94a3b8";
  c.fillRect(x - 8, 1262, 22, 10);
  c.strokeRect(x - 8, 1262, 22, 10);

  c.fillStyle = "#fef9c3";
  c.fillRect(x + 82, 1292, 46, 8);

  // Casters submerged deep inside yellow pool (1562..1610)
  for (const wx of [x + 28, x + 108]) {
    c.fillStyle = "#1e293b";
    c.beginPath();
    c.arc(wx, bottomY, 24, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#cbd5e1";
    c.beginPath();
    c.arc(wx, bottomY, 8.5, 0, Math.PI * 2);
    c.fill();
  }
  c.restore();
}

// =============================================================================
// DISTANT HOSPITAL WARD BACKDROP (Pre-blurred ONCE on load — zero FPS hit)
// Exact rotation-matrix coupling ties the pouring stream inside the jug spout
// =============================================================================
function getHospitalPourGeometry() {
  const bottleX = 1440;
  const bottleBaseY = 554;
  const mouthY = 520; // Horizontal split centered 34px up from the bottom

  return {
    shelfLeft: 1090,
    shelfRight: 1790,
    topShelfY: 275,
    midShelfY: 550,
    lowShelfY: 790,
    bottomShelfY: 1035,
    bottleX,
    bottleBaseY,
    bottleHalfW: 77, // 154px wide x 242px tall upright bottle
    // Jagged upper edge of the horizontal crack (relative to mouthX, mouthY)
    splitUpper: [
      [-48, -6], [-30, -9], [-12, -7], [8, -10], [28, -8], [48, -5]
    ],
    mouthX: bottleX,
    mouthY,
    mouthRx: 18.5,
    mouthRy: 7,
    impactX: bottleX
  };
}

let hospitalBgCache = null;
let hospitalJugCapCache = null;

function buildHospitalCaches(w, h, waterY) {
  const pour = getHospitalPourGeometry();
  const bx = pour.bottleX;
  const bHalfW = pour.bottleHalfW;
  const baseY = pour.bottleBaseY;

  const raw = document.createElement("canvas");
  raw.width = w;
  raw.height = h;
  const rc = raw.getContext("2d");

  const wallGrad = rc.createLinearGradient(0, 0, 0, 720);
  wallGrad.addColorStop(0, "#6f7c88");
  wallGrad.addColorStop(1, "#5b6773");
  rc.fillStyle = wallGrad;
  rc.fillRect(0, 0, w, h);

  rc.fillStyle = "#7b8793";
  rc.fillRect(0, 0, w, 34);
  for (const lx of [280, 1280, 2240]) {
    rc.fillStyle = "rgba(215, 226, 236, 0.42)";
    rc.fillRect(lx, 7, 300, 13);
    const cone = rc.createRadialGradient(lx + 150, 26, 18, lx + 150, 260, 520);
    cone.addColorStop(0, "rgba(225, 236, 245, 0.14)");
    cone.addColorStop(1, "rgba(225, 236, 245, 0)");
    rc.fillStyle = cone;
    rc.fillRect(lx - 260, 0, 820, 620);
  }

  const dadoY = 710;
  rc.fillStyle = "#4c5763";
  rc.fillRect(0, dadoY, w, waterY - dadoY);

  rc.strokeStyle = "rgba(210, 222, 232, 0.085)";
  rc.lineWidth = 1.6;
  for (let x = 0; x <= w; x += 104) {
    rc.beginPath();
    rc.moveTo(x, dadoY + 14);
    rc.lineTo(x, waterY);
    rc.stroke();
  }
  for (let y = dadoY + 14; y <= waterY; y += 78) {
    rc.beginPath();
    rc.moveTo(0, y);
    rc.lineTo(w, y);
    rc.stroke();
  }

  rc.fillStyle = "#7b8792";
  rc.fillRect(0, dadoY - 8, w, 14);
  rc.fillStyle = "rgba(15, 23, 42, 0.18)";
  rc.fillRect(0, dadoY + 6, w, 14);

  const floorGrad = rc.createLinearGradient(0, 1180, 0, h);
  floorGrad.addColorStop(0, "rgba(38, 48, 58, 0)");
  floorGrad.addColorStop(0.55, "rgba(30, 38, 48, 0.36)");
  floorGrad.addColorStop(1, "rgba(20, 26, 34, 0.62)");
  rc.fillStyle = floorGrad;
  rc.fillRect(0, 1180, w, h - 1180);

  const poolBounce = rc.createLinearGradient(0, waterY - 295, 0, waterY);
  poolBounce.addColorStop(0, "rgba(234, 179, 8, 0)");
  poolBounce.addColorStop(1, "rgba(234, 179, 8, 0.18)");
  rc.fillStyle = poolBounce;
  rc.fillRect(0, waterY - 295, w, 295);

  const winGrad = rc.createLinearGradient(160, 140, 160, 500);
  winGrad.addColorStop(0, "#7f92a3");
  winGrad.addColorStop(1, "#667887");
  rc.fillStyle = winGrad;
  rc.fillRect(160, 140, 280, 360);
  rc.fillStyle = "rgba(220, 232, 240, 0.18)";
  for (let bxWin = 178; bxWin < 430; bxWin += 26) {
    rc.fillRect(bxWin, 148, 11, 344);
  }
  rc.fillStyle = "#54626e";
  rc.fillRect(150, 134, 300, 10);
  rc.fillRect(150, 496, 300, 12);

  rc.fillStyle = "#8d99a4";
  rc.fillRect(560, 260, 330, 224);
  rc.fillStyle = "#74808c";
  rc.fillRect(560, 260, 330, 34);
  rc.fillStyle = "rgba(51, 65, 85, 0.42)";
  rc.font = "bold 17px system-ui, sans-serif";
  rc.textAlign = "left";
  rc.fillText("WARD 4 — CARE BOARD", 582, 283);
  rc.fillStyle = "rgba(226, 232, 240, 0.25)";
  for (let by = 320; by <= 448; by += 32) {
    rc.fillRect(584, by, 276, 2.5);
  }
  rc.fillStyle = "rgba(180, 92, 90, 0.35)";
  rc.fillRect(588, 330, 76, 6);
  rc.fillStyle = "rgba(71, 85, 105, 0.28)";
  rc.fillRect(588, 362, 136, 6);
  rc.fillRect(588, 394, 104, 6);

  mapRoundRect(rc, 955, 470, 52, 88, 8);
  rc.fillStyle = "#7f8b96";
  rc.fill();
  rc.fillStyle = "#687480";
  rc.fillRect(968, 492, 26, 38);

  rc.fillStyle = "#7d8994";
  rc.fillRect(1910, 390, 320, 62);
  for (const ox of [1970, 2070, 2170]) {
    rc.fillStyle =
      ox === 1970
        ? "rgba(203, 213, 225, 0.5)"
        : ox === 2070
          ? "rgba(200, 120, 120, 0.48)"
          : "rgba(210, 190, 90, 0.48)";
    rc.beginPath();
    rc.arc(ox, 421, 14, 0, Math.PI * 2);
    rc.fill();
  }

  rc.fillStyle = "#8a96a2";
  rc.beginPath();
  rc.arc(2320, 260, 48, 0, Math.PI * 2);
  rc.fill();
  rc.fillStyle = "#a3aeb8";
  rc.beginPath();
  rc.arc(2320, 260, 39, 0, Math.PI * 2);
  rc.fill();
  rc.strokeStyle = "rgba(30, 41, 59, 0.45)";
  rc.lineWidth = 4;
  rc.beginPath();
  rc.moveTo(2320, 260);
  rc.lineTo(2320, 232);
  rc.moveTo(2320, 260);
  rc.lineTo(2340, 272);
  rc.stroke();

  const curtX = 2470;
  rc.fillStyle = "#566370";
  rc.fillRect(curtX, 34, w - curtX, 680);
  for (let fx = curtX; fx < w; fx += 48) {
    const fg = rc.createLinearGradient(fx, 0, fx + 48, 0);
    fg.addColorStop(0, "rgba(25, 34, 44, 0.16)");
    fg.addColorStop(0.5, "rgba(180, 194, 208, 0.11)");
    fg.addColorStop(1, "rgba(25, 34, 44, 0.16)");
    rc.fillStyle = fg;
    rc.fillRect(fx, 34, 48, 680);
  }
  rc.fillStyle = "#46525e";
  rc.fillRect(curtX - 10, 28, w - curtX + 12, 12);

  const sx = pour.shelfLeft;
  const sr = pour.shelfRight;
  const sw = sr - sx;

  rc.fillStyle = "rgba(15, 23, 42, 0.18)";
  rc.fillRect(sx - 18, 224, sw + 36, h - 224);
  rc.fillStyle = "#3f4b56";
  rc.fillRect(sx + 12, 230, sw - 24, h - 230);

  for (const ux of [sx, sr - 26]) {
    rc.fillStyle = "#56636f";
    rc.fillRect(ux, 220, 26, h - 220);
    rc.fillStyle = "rgba(220, 230, 240, 0.12)";
    rc.fillRect(ux + 3, 220, 6, h - 220);
    rc.fillStyle = "rgba(15, 23, 42, 0.25)";
    for (let py = 256; py < waterY - 30; py += 52) {
      rc.fillRect(ux + 10, py, 6, 12);
    }
  }

  const drawDistantShelf = (deckY) => {
    rc.fillStyle = "rgba(15, 23, 42, 0.22)";
    rc.fillRect(sx + 14, deckY + 24, sw - 28, 18);

    rc.beginPath();
    rc.moveTo(sx + 16, deckY - 18);
    rc.lineTo(sr - 16, deckY - 18);
    rc.lineTo(sr + 3, deckY + 10);
    rc.lineTo(sx - 3, deckY + 10);
    rc.closePath();
    rc.fillStyle = "#7f8b96";
    rc.fill();

    rc.fillStyle = "#525f6b";
    rc.fillRect(sx - 3, deckY + 10, sw + 6, 14);
    rc.fillStyle = "rgba(15, 23, 42, 0.28)";
    rc.fillRect(sx - 3, deckY + 21, sw + 6, 3);
  };

  // Top shelf (y = 275 — loose red cap removed since bottle lid is now on)
  drawDistantShelf(pour.topShelfY);
  rc.fillStyle = "#9aa5af";
  for (let ty = 0; ty < 3; ty++) {
    mapRoundRect(rc, 1138, 229 + ty * 15, 110, 14, 4);
    rc.fill();
  }
  rc.fillStyle = "#a3aeb8";
  rc.fillRect(1272, 215, 92, 60);
  rc.fillStyle = "#a84c4a";
  rc.fillRect(1314, 227, 8, 32);
  rc.fillRect(1302, 239, 32, 8);
  rc.fillStyle = "#7f9aad";
  rc.fillRect(1490, 225, 116, 50);
  rc.fillStyle = "rgba(226, 232, 240, 0.45)";
  rc.beginPath();
  rc.ellipse(1548, 250, 26, 9, 0, 0, Math.PI * 2);
  rc.fill();
  rc.fillStyle = "#6c9ab8";
  rc.fillRect(1636, 215, 42, 60);
  rc.fillStyle = "#a3aeb8";
  rc.fillRect(1648, 199, 18, 16);
  rc.fillStyle = "#9aa5af";
  rc.fillRect(1698, 213, 48, 62);
  rc.fillStyle = "#6c938d";
  rc.fillRect(1695, 205, 54, 12);

  // Middle shelf (y = 550)
  drawDistantShelf(pour.midShelfY);
  rc.fillStyle = "#9aa5af";
  rc.fillRect(1134, 453, 74, 97);
  rc.fillStyle = "#c0a143";
  rc.fillRect(1144, 485, 54, 36);
  rc.fillStyle = "#8f9aa5";
  rc.fillRect(1226, 479, 42, 71);
  rc.fillStyle = "#9f4644";
  rc.fillRect(1234, 461, 26, 18);

  rc.fillStyle = "#9aa5af";
  rc.fillRect(1640, 459, 106, 91);
  rc.fillStyle = "#838f9a";
  rc.beginPath();
  rc.ellipse(1693, 459, 53, 13, 0, 0, Math.PI * 2);
  rc.fill();
  rc.fillStyle = "#4d5864";
  rc.beginPath();
  rc.ellipse(1693, 459, 17, 5, 0, 0, Math.PI * 2);
  rc.fill();

  // Lower shelves
  drawDistantShelf(pour.lowShelfY);
  rc.fillStyle = "#828e99";
  rc.fillRect(1146, 711, 132, 79);
  rc.fillStyle = "#76828d";
  rc.fillRect(1602, 717, 128, 73);

  drawDistantShelf(pour.bottomShelfY);
  rc.fillStyle = "#76828d";
  rc.fillRect(1146, 956, 132, 79);
  rc.fillStyle = "#6c7884";
  rc.fillRect(1602, 962, 128, 73);

  // Small puddle around the bottle base on the shelf deck
  rc.fillStyle = "rgba(218, 178, 42, 0.56)";
  rc.beginPath();
  rc.ellipse(bx, baseY + 1, 96, 8, 0, 0, Math.PI * 2);
  rc.fill();

  // Soft contact shadow directly beneath the bottle
  rc.fillStyle = "rgba(15, 23, 42, 0.28)";
  rc.beginPath();
  rc.ellipse(bx, baseY + 2, bHalfW + 4, 7, 0, 0, Math.PI * 2);
  rc.fill();

  // --- Large upright white disinfectant bottle with red middle label & lower split ---
  const shoulderBotY = 406;
  const shoulderTopY = 356;
  const neckHalfW = 29;
  const labelTopY = 420;
  const labelH = 64;

  const traceBottleBody = (c) => {
    c.beginPath();
    c.moveTo(bx - neckHalfW, shoulderTopY);
    c.bezierCurveTo(bx - neckHalfW, 376, bx - bHalfW, 372, bx - bHalfW, shoulderBotY);
    c.lineTo(bx - bHalfW, baseY - 14);
    c.quadraticCurveTo(bx - bHalfW, baseY, bx - bHalfW + 14, baseY);
    c.lineTo(bx + bHalfW - 14, baseY);
    c.quadraticCurveTo(bx + bHalfW, baseY, bx + bHalfW, baseY - 14);
    c.lineTo(bx + bHalfW, shoulderBotY);
    c.bezierCurveTo(bx + bHalfW, 372, bx + neckHalfW, 376, bx + neckHalfW, shoulderTopY);
    c.closePath();
  };

  // White cylindrical bottle shading (muted slightly so foreground props still pop)
  const bGrad = rc.createLinearGradient(bx - bHalfW, 0, bx + bHalfW, 0);
  bGrad.addColorStop(0, "#aab6c2");
  bGrad.addColorStop(0.24, "#dde4ea");
  bGrad.addColorStop(0.45, "#d6dfe6");
  bGrad.addColorStop(0.78, "#bcc6d0");
  bGrad.addColorStop(1, "#95a2ae");
  traceBottleBody(rc);
  rc.fillStyle = bGrad;
  rc.fill();

  // Clipped red band label + specular sheen wrapped cleanly around the bottle
  rc.save();
  traceBottleBody(rc);
  rc.clip();

  const labelGrad = rc.createLinearGradient(bx - bHalfW, 0, bx + bHalfW, 0);
  labelGrad.addColorStop(0, "#8f2c28");
  labelGrad.addColorStop(0.26, "#c24440");
  labelGrad.addColorStop(0.55, "#b33834");
  labelGrad.addColorStop(0.85, "#942d29");
  labelGrad.addColorStop(1, "#782420");
  rc.fillStyle = labelGrad;
  rc.fillRect(bx - bHalfW, labelTopY, bHalfW * 2, labelH);

  // Subtle cream trim borders top & bottom of red label
  rc.fillStyle = "rgba(244, 240, 236, 0.72)";
  rc.fillRect(bx - bHalfW, labelTopY + 3, bHalfW * 2, 2.5);
  rc.fillRect(bx - bHalfW, labelTopY + labelH - 5.5, bHalfW * 2, 2.5);

  // Soft vertical plastic reflection highlight down left side of bottle
  rc.fillStyle = "rgba(255, 255, 255, 0.22)";
  rc.fillRect(bx - bHalfW + 24, shoulderTopY, 16, baseY - shoulderTopY);
  rc.restore();

  // Threaded white bottle neck
  rc.fillStyle = "#c8d2dc";
  rc.fillRect(bx - 28, 338, 56, 20);
  rc.fillStyle = "#9aa7b4";
  rc.fillRect(bx + 8, 338, 20, 20);

  // Ribbed red screw-on cap
  const capGrad = rc.createLinearGradient(bx - 33, 0, bx + 33, 0);
  capGrad.addColorStop(0, "#8f2c28");
  capGrad.addColorStop(0.32, "#c24440");
  capGrad.addColorStop(0.75, "#a23330");
  capGrad.addColorStop(1, "#782420");
  mapRoundRect(rc, bx - 33, 312, 66, 28, 6);
  rc.fillStyle = capGrad;
  rc.fill();
  rc.fillStyle = "rgba(90, 20, 18, 0.22)";
  for (let rx = bx - 25; rx <= bx + 25; rx += 10) {
    rc.fillRect(rx, 315, 3, 22);
  }

  // Horizontal split / crack near the bottom of the bottle
  rc.strokeStyle = "#4d390e";
  rc.lineWidth = 2.4;
  rc.lineCap = "round";
  rc.beginPath();
  rc.moveTo(bx - 68, pour.mouthY);
  rc.lineTo(bx + pour.splitUpper[0][0], pour.mouthY + pour.splitUpper[0][1]);
  rc.moveTo(bx + pour.splitUpper[pour.splitUpper.length - 1][0], pour.mouthY + pour.splitUpper[pour.splitUpper.length - 1][1]);
  rc.lineTo(bx + 68, pour.mouthY - 1);
  rc.stroke();

  // Dark hollow opening inside the horizontal split
  rc.beginPath();
  pour.splitUpper.forEach(([px, py], i) => {
    if (i === 0) rc.moveTo(bx + px, pour.mouthY + py);
    else rc.lineTo(bx + px, pour.mouthY + py);
  });
  rc.lineTo(bx + 46, pour.mouthY + 3);
  rc.lineTo(bx + 26, pour.mouthY + 6);
  rc.lineTo(bx + 4, pour.mouthY + 4);
  rc.lineTo(bx - 18, pour.mouthY + 6);
  rc.lineTo(bx - 40, pour.mouthY + 3);
  rc.closePath();
  rc.fillStyle = "#4d390e";
  rc.fill();

  // Peek of yellow liquid resting along the lower edge of the split
  rc.fillStyle = "#d4b23c";
  rc.beginPath();
  rc.moveTo(bx - 42, pour.mouthY + 1);
  rc.lineTo(bx + 42, pour.mouthY + 1);
  rc.lineTo(bx + 26, pour.mouthY + 6);
  rc.lineTo(bx + 4, pour.mouthY + 4);
  rc.lineTo(bx - 18, pour.mouthY + 6);
  rc.lineTo(bx - 40, pour.mouthY + 3);
  rc.closePath();
  rc.fill();

  // Bake 2.6px optical depth blur into distant room cache
  const blurred = document.createElement("canvas");
  blurred.width = w;
  blurred.height = h;
  const bc = blurred.getContext("2d");
  bc.fillStyle = "#5b6773";
  bc.fillRect(0, 0, w, h);
  try {
    bc.filter = "blur(2.6px)";
  } catch (_) {}
  bc.drawImage(raw, 0, 0);
  bc.filter = "none";

  // Lightly softened "DISINFECTANT" label text so it stays crisp and clearly readable
  bc.save();
  try {
    bc.filter = "blur(0.75px)";
  } catch (_) {}
  bc.fillStyle = "rgba(255, 250, 245, 0.92)";
  bc.font = "900 19px system-ui, sans-serif";
  bc.textAlign = "center";
  bc.textBaseline = "middle";
  bc.fillText("DISINFECTANT", bx, labelTopY + labelH / 2 + 1, bHalfW * 2 - 16);
  bc.filter = "none";
  bc.restore();

  hospitalBgCache = blurred;

  // --- Pre-blurred upper jagged bottle-lip overlay drawn IN FRONT of the stream top ---
  // Visually locks the pouring yellow liquid so it emerges from inside the horizontal split
  const capW = 112;
  const capH = 44;
  const capRaw = document.createElement("canvas");
  capRaw.width = capW;
  capRaw.height = capH;
  const cc = capRaw.getContext("2d");

  cc.save();
  cc.translate(capW / 2, capH / 2);

  // Exact same horizontal shading as the bottle so the overlay blends seamlessly
  const lipGrad = cc.createLinearGradient(-bHalfW, 0, bHalfW, 0);
  lipGrad.addColorStop(0, "#aab6c2");
  lipGrad.addColorStop(0.24, "#dde4ea");
  lipGrad.addColorStop(0.45, "#d6dfe6");
  lipGrad.addColorStop(0.78, "#bcc6d0");
  lipGrad.addColorStop(1, "#95a2ae");

  cc.beginPath();
  cc.moveTo(-48, -22);
  cc.lineTo(48, -22);
  for (let i = pour.splitUpper.length - 1; i >= 0; i--) {
    const [px, py] = pour.splitUpper[i];
    cc.lineTo(px, py);
  }
  cc.closePath();
  cc.fillStyle = lipGrad;
  cc.fill();

  // Soft dark rim shadow cast along the torn upper edge onto the pouring liquid
  cc.strokeStyle = "rgba(74, 55, 14, 0.58)";
  cc.lineWidth = 2.6;
  cc.beginPath();
  pour.splitUpper.forEach(([px, py], i) => {
    if (i === 0) cc.moveTo(px, py + 0.5);
    else cc.lineTo(px, py + 0.5);
  });
  cc.stroke();
  cc.restore();

  const capBlurred = document.createElement("canvas");
  capBlurred.width = capW;
  capBlurred.height = capH;
  const cbc = capBlurred.getContext("2d");
  try {
    cbc.filter = "blur(1.4px)";
  } catch (_) {}
  cbc.drawImage(capRaw, 0, 0);
  cbc.filter = "none";

  hospitalJugCapCache = {
    canvas: capBlurred,
    drawX: pour.mouthX - capW / 2,
    drawY: pour.mouthY - capH / 2
  };
}

function getHospitalBgCache(w, h, waterY) {
  if (!hospitalBgCache || !hospitalJugCapCache || hospitalBgCache.width !== w || hospitalBgCache.height !== h) {
    buildHospitalCaches(w, h, waterY);
  }
  return hospitalBgCache;
}

// =============================================================================
// MIRRORED ARENA GEOMETRY — QC redesign
// Every playable surface below is defined once on the left half and mirrored
// across x = WIDTH / 2 (1440) for the right half.
//
// LEFT-HALF TIER PROFILE (top surfaces, heights above WATER_Y = 1525):
//   low bench      x   70..280   y 1350  (175 above water)
//   step locker    x  280..420   y 1260  ( 90 up from low)
//   mid bed deck   x  420..1004  y 1170  ( 90 up from step; top tier band)
//   privacy rail   x  944..1004  y 1080  ( 90 up from bed)
//   step tower     x 1004..1100  y 1080  ( 90 up from bed)
//   supply tower   x 1100..1200  y  990  ( 90 up)
//   gurney bridge  x 1200..1385  y  900  ( 90 up; 625 above water; centre gap 110)
//   wall cabinet   x  200..380   y 1080  (overhead cover over low pocket + step)
// RIGHT HALF is the exact mirror: x' = 2880 - x.
// =============================================================================

// Upper wall cabinet: overhead cover over the low corner + spawnable mid ledge
function drawWallCabinet(c, x, yTop, w, h, doors = 3) {
  c.save();
  mapRoundRect(c, x, yTop, w, h, 5);
  c.fillStyle = "#d7dee4";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  // pale counter top strip
  c.fillStyle = "#f8fafc";
  c.fillRect(x + 1.5, yTop + 1.5, w - 3, 12);
  c.fillStyle = "#94a3b8";
  c.fillRect(x + 1.5, yTop + 13.5, w - 3, 4);

  // doors with recessed panels + handles
  const pad = 10;
  const top = yTop + 24;
  const dh = h - 36;
  const dw = (w - pad * 2 - (doors - 1) * 6) / doors;
  for (let i = 0; i < doors; i++) {
    const dx = x + pad + i * (dw + 6);
    c.fillStyle = i % 2 === 0 ? "#eef2f6" : "#e6ebef";
    c.fillRect(dx, top, dw, dh);
    c.strokeStyle = "#475569";
    c.lineWidth = 1.8;
    c.strokeRect(dx, top, dw, dh);
    c.fillStyle = "#334155";
    c.fillRect(dx + dw - 9, top + dh / 2 - 8, 4, 16);
  }

  // underside shadow band
  c.fillStyle = "#94a3b8";
  c.fillRect(x + 2, yTop + h - 6, w - 4, 4);
  c.restore();
}

// Low padded bench with storage drawers; casters sit submerged in the pool
function drawLowBench(c, x, topY, w) {
  c.save();
  const bodyY = topY + 30;
  const bodyBottom = 1610;

  // solid storage body
  c.fillStyle = "#dfe6ea";
  c.fillRect(x + 6, bodyY, w - 12, bodyBottom - bodyY);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.strokeRect(x + 6, bodyY, w - 12, bodyBottom - bodyY);

  // drawers
  const dx = x + 18;
  const dw = w - 36;
  for (const dy of [topY + 46, topY + 116]) {
    c.fillStyle = "#eef2f6";
    c.fillRect(dx, dy, dw, 54);
    c.strokeStyle = "#475569";
    c.lineWidth = 2;
    c.strokeRect(dx, dy, dw, 54);
    c.fillStyle = "#334155";
    c.fillRect(x + w / 2 - 24, dy + 24, 48, 6);
  }
  // lower panel (mostly below the waterline)
  c.fillStyle = "#c5cfd7";
  c.fillRect(dx, topY + 186, dw, 74);
  c.strokeStyle = "#475569";
  c.lineWidth = 2;
  c.strokeRect(dx, topY + 186, dw, 74);

  // padded blue seat cushion (top surface)
  mapRoundRect(c, x, topY, w, 32, 11);
  c.fillStyle = "#3b82f6";
  c.fill();
  c.strokeStyle = "#0f172a";
  c.lineWidth = 2.8;
  c.stroke();
  c.fillStyle = "rgba(255, 255, 255, 0.30)";
  c.fillRect(x + 16, topY + 5, w - 32, 5);

  // casters submerged under WATER_Y
  for (const wx of [x + 34, x + w - 34]) {
    c.fillStyle = "#1e293b";
    c.beginPath();
    c.arc(wx, 1576, 26, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#cbd5e1";
    c.beginPath();
    c.arc(wx, 1576, 10, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#0f172a";
    c.lineWidth = 2.2;
    c.beginPath();
    c.arc(wx, 1576, 10, 0, Math.PI * 2);
    c.stroke();
  }
  c.restore();
}

// Bedside locker / drawer pedestal that doubles as a staircase step
function drawStepLocker(c, x, topY, w, bottomY) {
  c.save();
  // solid body
  c.fillStyle = "#e6ebef";
  c.fillRect(x, topY, w, bottomY - topY);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.strokeRect(x, topY, w, bottomY - topY);

  // top slab (walkable surface at y = topY)
  c.fillStyle = "#94a3b8";
  c.fillRect(x, topY, w, 12);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;
  c.strokeRect(x, topY, w, 12);

  // drawers
  const pad = 9;
  const dh = 48;
  let dy = topY + 22;
  while (dy + dh < Math.min(bottomY - 56, 1500)) {
    c.fillStyle = "#eef2f6";
    c.fillRect(x + pad, dy, w - pad * 2, dh);
    c.strokeStyle = "#475569";
    c.lineWidth = 2;
    c.strokeRect(x + pad, dy, w - pad * 2, dh);
    c.fillStyle = "#334155";
    c.fillRect(x + w / 2 - Math.min(20, (w - pad * 2) / 3), dy + dh / 2 - 3, Math.min(40, (w - pad * 2) / 1.5), 6);
    dy += dh + 9;
  }
  // lower cabinet panel
  const panelY = dy;
  if (panelY < bottomY - 20) {
    c.fillStyle = "#c5cfd7";
    c.fillRect(x + pad, panelY, w - pad * 2, bottomY - panelY - 20);
    c.strokeStyle = "#475569";
    c.lineWidth = 2;
    c.strokeRect(x + pad, panelY, w - pad * 2, bottomY - panelY - 20);
  }

  // casters partially submerged
  if (bottomY > 1500) {
    for (const wx of [x + 24, x + w - 24]) {
      c.fillStyle = "#1e293b";
      c.beginPath();
      c.arc(wx, bottomY + 8, 22, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#cbd5e1";
      c.beginPath();
      c.arc(wx, bottomY + 8, 8, 0, Math.PI * 2);
      c.fill();
    }
  }
  c.restore();
}

// Tall open-shelf supply cupboard used as the step below the centre bridge
function drawSupplyTower(c, x, topY, w, bottomY) {
  c.save();
  const inset = 10;

  // solid body
  c.fillStyle = "#d2dae1";
  c.fillRect(x, topY, w, bottomY - topY);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.8;
  c.strokeRect(x, topY, w, bottomY - topY);

  // top slab
  c.fillStyle = "#eef2f6";
  c.fillRect(x, topY, w, 16);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;
  c.strokeRect(x, topY, w, 16);

  // open cubbies with rolled towels / folded linen
  for (let i = 0; i < 3; i++) {
    const sy = topY + 28 + i * 78;
    c.fillStyle = "#9fb0bd";
    c.fillRect(x + inset, sy, w - inset * 2, 62);
    c.strokeStyle = "#334155";
    c.lineWidth = 1.8;
    c.strokeRect(x + inset, sy, w - inset * 2, 62);

    c.fillStyle = i % 2 === 0 ? "#f1f5f9" : "#99f6e4";
    mapRoundRect(c, x + inset + 6, sy + 14, w - inset * 2 - 12, 22, 10);
    c.fill();
    c.strokeStyle = "#1e293b";
    c.lineWidth = 1.6;
    c.stroke();

    c.fillStyle = i % 2 === 0 ? "#5eead4" : "#f1f5f9";
    mapRoundRect(c, x + inset + 12, sy + 36, w - inset * 2 - 24, 20, 9);
    c.fill();
    c.stroke();
  }

  // lower cabinet doors
  const doorTop = topY + 28 + 3 * 78 + 6;
  const doorW = (w - inset * 2 - 6) / 2;
  for (let i = 0; i < 2; i++) {
    const dx = x + inset + i * (doorW + 6);
    c.fillStyle = i === 0 ? "#eef2f6" : "#e6ebef";
    c.fillRect(dx, doorTop, doorW, 86);
    c.strokeStyle = "#475569";
    c.lineWidth = 2;
    c.strokeRect(dx, doorTop, doorW, 86);
    c.fillStyle = "#334155";
    c.fillRect(i === 0 ? dx + doorW - 8 : dx + 4, doorTop + 35, 4, 16);
  }

  // lower solid body
  c.fillStyle = "#c2ccd5";
  c.fillRect(x + 2, doorTop + 94, w - 4, bottomY - (doorTop + 94) - 2);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.4;
  c.strokeRect(x + 2, doorTop + 94, w - 4, bottomY - (doorTop + 94) - 2);
  c.restore();
}

// Small folding privacy screen standing on a bed deck (step up + lateral cover)
function drawStandingPrivacyScreen(c, x, topY, w, bottomY) {
  c.save();
  const railH = 10;
  const leaves = 2;
  const lw = w / leaves;

  for (let i = 0; i < leaves; i++) {
    const lx = x + i * lw;
    c.fillStyle = i === 0 ? "#d0dcd5" : "#dce6e0";
    c.fillRect(lx + 2, topY + railH, lw - 4, bottomY - (topY + railH));
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2.2;
    c.strokeRect(lx + 2, topY + railH, lw - 4, bottomY - (topY + railH));

    c.strokeStyle = "rgba(51, 65, 85, 0.35)";
    c.lineWidth = 1.4;
    for (let sx = lx + 8; sx < lx + lw - 4; sx += 7) {
      c.beginPath();
      c.moveTo(sx, topY + railH + 6);
      c.lineTo(sx, bottomY - 12);
      c.stroke();
    }
    // bottom frame bar
    c.fillStyle = "#94a3b8";
    c.fillRect(lx + 2, bottomY - 10, lw - 4, 9);
    c.strokeStyle = "#1e293b";
    c.lineWidth = 1.8;
    c.strokeRect(lx + 2, bottomY - 10, lw - 4, 9);
  }

  // top rail (walkable at y = topY)
  mapRoundRect(c, x, topY, w, railH, 4);
  c.fillStyle = "#e2e8f0";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.2;
  c.stroke();
  c.fillStyle = "#f8fafc";
  c.fillRect(x + 4, topY + 2, w - 8, 2.5);
  c.restore();
}

// Chunky under-deck storage base: gives beds and gurneys real destructible mass
function drawMassBase(c, x, y, w, h, drawers = 3) {
  c.save();
  mapRoundRect(c, x, y, w, h, 7);
  c.fillStyle = "#cbd5e1";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  c.fillStyle = "#94a3b8";
  c.fillRect(x + 4, y + 5, w - 8, 8);

  const pad = 14;
  const gap = 8;
  const dw = (w - pad * 2 - gap * (drawers - 1)) / drawers;
  const dy = y + 22;
  const dh = h - 36;
  for (let i = 0; i < drawers; i++) {
    const dx = x + pad + i * (dw + gap);
    c.fillStyle = i % 2 === 0 ? "#eef2f6" : "#e6ebef";
    c.fillRect(dx, dy, dw, dh);
    c.strokeStyle = "#475569";
    c.lineWidth = 2;
    c.strokeRect(dx, dy, dw, dh);
    c.fillStyle = "#334155";
    c.fillRect(dx + dw / 2 - 16, dy + dh / 2 - 3, 32, 6);
  }
  c.restore();
}

// Wheeled gurney half that reaches toward the centre gap (top at y = topY)
function drawGurneyBridge(c, x, topY, w, pillowRight = false) {
  c.save();
  const deckBottomY = topY + 62;

  // legs + casters down into the pool
  for (const lx of [x + 26, x + w - 26]) {
    c.fillStyle = "#cbd5e1";
    c.fillRect(lx - 9, deckBottomY, 18, 1586 - deckBottomY);
    c.strokeStyle = "#1e293b";
    c.lineWidth = 2.2;
    c.strokeRect(lx - 9, deckBottomY, 18, 1586 - deckBottomY);

    c.fillStyle = "#1e293b";
    c.beginPath();
    c.arc(lx, 1592, 24, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = "#cbd5e1";
    c.beginPath();
    c.arc(lx, 1592, 9, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "#0f172a";
    c.lineWidth = 2;
    c.beginPath();
    c.arc(lx, 1592, 9, 0, Math.PI * 2);
    c.stroke();
  }

  // steel deck frame
  c.fillStyle = "#64748b";
  c.fillRect(x, topY + 34, w, 28);
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.strokeRect(x, topY + 34, w, 28);
  for (let bx = x + 16; bx < x + w - 12; bx += 22) {
    c.fillStyle = "#e2e8f0";
    c.fillRect(bx, topY + 45, 8, 6);
  }

  // padded mattress top
  mapRoundRect(c, x, topY, w, 36, 9);
  c.fillStyle = "#f4f6f3";
  c.fill();
  c.strokeStyle = "#1e293b";
  c.lineWidth = 2.6;
  c.stroke();

  // teal blanket band + flat sheet, all flush with the walkable surface
  c.fillStyle = "#2e7573";
  c.fillRect(x + 46, topY + 1.5, w - 92, 33);
  c.fillStyle = "#1e5250";
  c.fillRect(x + 46, topY + 24, w - 92, 10);
  c.fillStyle = "#f8f9f5";
  c.fillRect(pillowRight ? x + w - 56 : x + 10, topY + 3, 46, 30);
  c.strokeStyle = "rgba(30, 41, 59, 0.35)";
  c.lineWidth = 1.6;
  c.strokeRect(x + 46, topY + 1.5, w - 92, 33);

  // flat inked pillow at the outer end
  const pillowX = pillowRight ? x + w - 44 : x + 8;
  c.fillStyle = "#e2e8f0";
  mapRoundRect(c, pillowX, topY + 4, 36, 28, 10);
  c.fill();
  c.strokeStyle = "rgba(30, 41, 59, 0.4)";
  c.lineWidth = 1.5;
  c.stroke();

  // under-frame storage basket for destructible mass
  drawMassBase(c, x + 12, topY + 60, w - 24, 86, 2);
  c.restore();
}

MAPS.hospital = {
  id: "hospital",
  name: "Hospital Ward",
  backdropColor: "#5b6773",
  hazeTop: "rgba(96, 110, 126, 0.16)",
  hazeBottom: "rgba(64, 76, 88, 0.34)",
  // Mirrored 3-band staircase arena (see tier profile above the helper functions).
  // Fallback spawns only; getSpawnXs scans every valid surface on each half:
  //   Left:  cabinet 200..380 @1080 | low bench 70..200 @1350 | step 280..420 @1260
  //          mid bed 420..944 @1170 | privacy/tower 944..1134 @1080
  //          supply tower 1100..1200 @990 | gurney bridge 1200..1330 @900
  //   Right: exact mirror across x = 1440.
  spawnLeft: [150, 1250],
  spawnRight: [1630, 2730],
  craterScorchColor: "rgba(20, 30, 40, 0.55)",
  dissolveText: "DISINFECTED!",
  sporeColor: "226, 232, 240",
  // Translucent yellow pool so submerged wheels and furniture stay visible underwater
  liquid: {
    topColor: "rgba(250, 204, 21, 0.56)",
    bottomColor: "rgba(180, 108, 6, 0.80)",
    crestColor: "rgba(254, 249, 195, 0.94)",
    splashColor: "#facc15"
  },

  generateTerrain(tCtx, w, h) {
    tCtx.clearRect(0, 0, w, h);

    const drawHalf = (mirror) => {
      const mx = (x, ww) => (mirror ? w - x - ww : x);

      // 1. Wall cabinet — overhead cover over the low pocket + 1080 ledge
      drawWallCabinet(tCtx, mx(200, 180), 1080, 180, 70, 2);

      // 2. Low bench — lowest tier at 1350 (175px above water)
      drawLowBench(tCtx, mx(70, 210), 1350, 210);

      // 3. Step locker from low bench (1350) up to mid bed (1170)
      drawStepLocker(tCtx, mx(280, 140), 1260, 140, 1580);

      // 4. Mid hospital bed deck at 1170, plus under-bed storage mass
      if (!mirror) {
        tCtx.save();
        tCtx.translate(420 - 2254, 0);
        drawTerrainElevatedBed(tCtx, { pillow: false, panels: false, clutter: false });
        tCtx.restore();
        drawMassBase(tCtx, 430, 1258, 564, 98, 3);
      } else {
        tCtx.save();
        tCtx.translate(4714, 0);
        tCtx.scale(-1, 1);
        drawTerrainElevatedBed(tCtx, { pillow: false, panels: false, clutter: false });
        tCtx.restore();
        drawMassBase(tCtx, 1886, 1258, 564, 98, 3);
      }

      // 5. Standing privacy screen at the inner end of the bed (1080 step + lateral cover)
      drawStandingPrivacyScreen(tCtx, mx(944, 60), 1080, 60, 1170);

      // 6. Tall locker tower from the bed (1170) up to the 1080 ledge
      drawStepLocker(tCtx, mx(1004, 96), 1080, 96, 1590);

      // 7. Supply tower from the 1080 ledge up to 990
      drawSupplyTower(tCtx, mx(1100, 100), 990, 100, 1600);

      // 8. Gurney bridge half at 900 (625px above water), reaching toward the centre gap
      drawGurneyBridge(tCtx, mx(1200, 185), 900, 185, mirror);
    };

    drawHalf(false);
    drawHalf(true);
  },

  drawBackground(ctx, w, h, waterY, elapsedTime) {
    const pour = getHospitalPourGeometry();

    ctx.drawImage(getHospitalBgCache(w, h, waterY), 0, 0);

    // Set dressing is drawn here, behind the terrain layer, so it never acts
    // as an accidental projectile-blocking collider (see G6 in MAP_FUNDAMENTALS).
    drawTerrainHangingTV(ctx, 22, 550, 326, 192, 0, "sport");
    drawTerrainBalloons(ctx, 1216, 490, 1160, 992);
    drawTerrainHangingTV(ctx, 2528, 520, 326, 192, w, "bars");

    const wobbleA = Math.sin(elapsedTime * 10.5) * 2.8;
    const wobbleB = Math.cos(elapsedTime * 13.5) * 3.4;
    const streamTopY = pour.mouthY - 2;
    const streamBottomY = h + 420;
    const topHalfW = pour.mouthRx;
    const botHalfW = 11.5;

    ctx.save();

    const glowGrad = ctx.createLinearGradient(0, streamTopY - 2, 0, waterY);
    glowGrad.addColorStop(0, "rgba(234, 192, 54, 0)");
    glowGrad.addColorStop(0.06, "rgba(234, 192, 54, 0.16)");
    glowGrad.addColorStop(0.65, "rgba(234, 192, 54, 0.14)");
    glowGrad.addColorStop(1, "rgba(234, 192, 54, 0.22)");
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.moveTo(pour.mouthX - topHalfW - 6, streamTopY + 10);
    ctx.lineTo(pour.mouthX + topHalfW + 6, streamTopY + 10);
    ctx.lineTo(pour.impactX + botHalfW + 18 + wobbleB, streamBottomY);
    ctx.lineTo(pour.impactX - botHalfW - 18 + wobbleA, streamBottomY);
    ctx.closePath();
    ctx.fill();

    const traceStreamPath = (padTop, padMid, padBot) => {
      ctx.beginPath();
      ctx.moveTo(pour.mouthX - topHalfW - padTop, streamTopY + 2);
      ctx.ellipse(pour.mouthX, streamTopY + 2, topHalfW + padTop, pour.mouthRy, 0, Math.PI, Math.PI * 2, false);
      ctx.quadraticCurveTo(
        pour.mouthX + topHalfW * 0.8 + padMid + wobbleA * 0.5,
        (streamTopY + waterY) * 0.48,
        pour.impactX + botHalfW + padBot + wobbleB * 0.35,
        streamBottomY
      );
      ctx.lineTo(pour.impactX - botHalfW - padBot + wobbleB * 0.35, streamBottomY);
      ctx.quadraticCurveTo(
        pour.mouthX - topHalfW * 0.8 - padMid + wobbleA * 0.5,
        (streamTopY + waterY) * 0.48,
        pour.mouthX - topHalfW - padTop,
        streamTopY + 2
      );
      ctx.closePath();
    };

    ctx.fillStyle = "rgba(218, 178, 42, 0.24)";
    traceStreamPath(4.5, 4.0, 5.0);
    ctx.fill();

    ctx.fillStyle = "rgba(222, 184, 46, 0.45)";
    traceStreamPath(1.8, 1.5, 2.0);
    ctx.fill();

    const streamGrad = ctx.createLinearGradient(0, streamTopY, 0, waterY);
    streamGrad.addColorStop(0, "rgba(212, 174, 48, 0.92)");
    streamGrad.addColorStop(0.05, "rgba(234, 206, 82, 0.88)");
    streamGrad.addColorStop(0.65, "rgba(222, 184, 46, 0.84)");
    streamGrad.addColorStop(1, "rgba(220, 176, 36, 0.82)");
    ctx.fillStyle = streamGrad;
    traceStreamPath(0, 0, 0);
    ctx.fill();

    const sheenGradA = ctx.createLinearGradient(0, streamTopY, 0, streamTopY + 120);
    sheenGradA.addColorStop(0, "rgba(255, 250, 215, 0)");
    sheenGradA.addColorStop(0.6, "rgba(255, 250, 215, 0.42)");
    sheenGradA.addColorStop(1, "rgba(255, 250, 215, 0.36)");
    ctx.strokeStyle = sheenGradA;
    ctx.lineWidth = 4.2;
    ctx.lineCap = "round";
    ctx.setLineDash([50, 42]);
    ctx.lineDashOffset = -elapsedTime * 410;
    ctx.beginPath();
    ctx.moveTo(pour.mouthX - 4.5, streamTopY + 6);
    ctx.quadraticCurveTo(
      pour.mouthX - 3 + wobbleA * 0.4,
      (streamTopY + waterY) * 0.48,
      pour.impactX - 3 + wobbleB * 0.3,
      streamBottomY
    );
    ctx.stroke();

    const sheenGradB = ctx.createLinearGradient(0, streamTopY, 0, streamTopY + 140);
    sheenGradB.addColorStop(0, "rgba(255, 248, 200, 0)");
    sheenGradB.addColorStop(1, "rgba(255, 248, 200, 0.28)");
    ctx.strokeStyle = sheenGradB;
    ctx.lineWidth = 2.8;
    ctx.setLineDash([34, 48]);
    ctx.lineDashOffset = -elapsedTime * 350 + 26;
    ctx.beginPath();
    ctx.moveTo(pour.mouthX + 5.5, streamTopY + 10);
    ctx.quadraticCurveTo(
      pour.mouthX + 4 + wobbleA * 0.4,
      (streamTopY + waterY) * 0.48,
      pour.impactX + 4 + wobbleB * 0.3,
      streamBottomY
    );
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    if (hospitalJugCapCache) {
      ctx.drawImage(
        hospitalJugCapCache.canvas,
        hospitalJugCapCache.drawX,
        hospitalJugCapCache.drawY
      );
    }
  },

  drawLiquidOverlay(ctx, w, h, waterY, elapsedTime) {
    const pour = getHospitalPourGeometry();

    let ix = pour.impactX;
    let splashScale = 1;
    if (
      typeof camX !== "undefined" &&
      typeof camZoom !== "undefined" &&
      typeof MIN_ZOOM !== "undefined" &&
      typeof BG_PARALLAX !== "undefined"
    ) {
      const bgZoom = MIN_ZOOM + (camZoom - MIN_ZOOM) * BG_PARALLAX;
      const bgCamX = w / 2 + (camX - w / 2) * BG_PARALLAX;
      ix = camX + ((pour.impactX - bgCamX) * bgZoom) / camZoom;
      splashScale = Math.max(0.58, Math.min(1.15, bgZoom / camZoom));
    }

    ctx.save();
    const pulse = Math.sin(elapsedTime * 14) * 6;
    ctx.fillStyle = "rgba(254, 249, 195, 0.78)";
    ctx.beginPath();
    ctx.ellipse(ix, waterY + 4, (42 + pulse) * splashScale, 9 * splashScale, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let r = 0; r < 2; r++) {
      const phase = (elapsedTime * 1.15 + r * 0.5) % 1;
      ctx.strokeStyle = `rgba(254, 249, 195, ${(1 - phase) * 0.65})`;
      ctx.lineWidth = 3.4 * splashScale;
      ctx.beginPath();
      ctx.ellipse(
        ix,
        waterY + 4,
        (32 + phase * 96) * splashScale,
        (6 + phase * 10) * splashScale,
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    }

    for (let i = 0; i < 8; i++) {
      const p = (elapsedTime * 2.4 + i * 0.13) % 1;
      const side = i % 2 === 0 ? -1 : 1;
      const spread = (24 + (i % 4) * 18) * splashScale;
      const dx = side * spread * p;
      const dy = -(52 * p - 64 * p * p) * splashScale;
      ctx.fillStyle = `rgba(250, 204, 21, ${(1 - p) * 0.85})`;
      ctx.beginPath();
      ctx.arc(ix + dx, waterY + dy, 4.4 * splashScale * (1 - p * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < 32; i++) {
      const seed = i * 97.3;
      const bx = ((seed * 27.7) % (w - 80)) + 40;
      const cycle = (elapsedTime * (0.45 + (i % 4) * 0.12) + i * 0.31) % 1;
      const by = waterY + 52 - cycle * 60;
      const br = 3.8 + (i % 3) * 2.4;
      ctx.strokeStyle = `rgba(254, 249, 195, ${(1 - cycle) * 0.6})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }
};
