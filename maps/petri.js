// =============================================================================
// MAP: PETRI DISH (Classic rescaled 2880x1620 arena)
// =============================================================================

MAPS.petri = {
  id: "petri",
  name: "Petri Dish",
  backdropColor: "#07111a",
  hazeTop: null,
  hazeBottom: null,
  spawnLeft: [380, 1020],
  spawnRight: [1860, 2500],
  craterScorchColor: "rgba(12, 24, 18, 0.62)",
  dissolveText: "DISSOLVED!",
  sporeColor: "110, 230, 195",
  liquid: {
    topColor: "rgba(163, 230, 53, 0.72)",
    bottomColor: "rgba(38, 102, 46, 0.92)",
    crestColor: "rgba(217, 249, 157, 0.55)",
    splashColor: "#a3e635"
  },

  generateTerrain(tCtx, w, h) {
    const seed = Math.random() * Math.PI * 2;
    const startX = 210;
    const endX = w - 210;
    const span = endX - startX;
    const topPoints = [];

    tCtx.clearRect(0, 0, w, h);
    tCtx.save();

    tCtx.beginPath();
    for (let x = startX; x <= endX; x += 12) {
      const t = (x - startX) / span;
      const arch = Math.pow(Math.sin(t * Math.PI), 0.7);
      const centerHill = Math.exp(-Math.pow((t - 0.5) / 0.17, 2)) * 260;
      const bumps =
        Math.sin(t * Math.PI * 4 + seed) * 56 +
        Math.sin(t * Math.PI * 7 + seed * 1.6) * 26;
      const topY = 1110 - arch * 72 - centerHill + bumps;

      topPoints.push({ x, y: topY });
      if (x === startX) tCtx.moveTo(x, topY);
      else tCtx.lineTo(x, topY);
    }

    tCtx.lineTo(endX + 40, h);
    tCtx.lineTo(startX - 40, h);
    tCtx.closePath();

    const grad = tCtx.createLinearGradient(0, 690, 0, h);
    grad.addColorStop(0, "#2d6a62");
    grad.addColorStop(0.45, "#1f4a4c");
    grad.addColorStop(1, "#122930");
    tCtx.fillStyle = grad;
    tCtx.fill();

    tCtx.globalCompositeOperation = "source-atop";

    for (let i = 0; i < 280; i++) {
      const sx = startX + Math.random() * span;
      const sy = 720 + Math.random() * (h - 720);
      const sr = 12 + Math.random() * 44;
      tCtx.fillStyle =
        Math.random() > 0.5
          ? "rgba(86, 200, 170, 0.08)"
          : "rgba(5, 15, 20, 0.22)";
      tCtx.beginPath();
      tCtx.arc(sx, sy, sr, 0, Math.PI * 2);
      tCtx.fill();
    }

    tCtx.beginPath();
    topPoints.forEach((pt, i) => {
      if (i === 0) tCtx.moveTo(pt.x, pt.y);
      else tCtx.lineTo(pt.x, pt.y);
    });
    tCtx.lineWidth = 32;
    tCtx.strokeStyle = "#48b89f";
    tCtx.stroke();

    tCtx.lineWidth = 12;
    tCtx.strokeStyle = "#8ce8cc";
    tCtx.stroke();

    tCtx.restore();
  },

  drawBackground(ctx, w, h) {
    const bgGrad = ctx.createRadialGradient(
      w / 2,
      h * 0.35,
      200,
      w / 2,
      h / 2,
      w * 0.7
    );
    bgGrad.addColorStop(0, "#122c3c");
    bgGrad.addColorStop(1, "#07111a");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(-40, -40, w + 80, h + 80);
  },

  drawLiquidOverlay() {}
};
