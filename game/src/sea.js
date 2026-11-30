// sea.js — the charted dusk sea: amber sunset band, deep teal water
// with a faint chart grid and contour rings, sand islands, a compass,
// and the gold frame painted inside the canvas.
export const INK = {
  deep: '#06262e',
  mid: '#0b423d',
  light: '#2f7d5e',
  sun: '#f6a93b',
  ember: '#bd3220',
  parch: '#f8eecb',
  parchDark: '#e6cf9e',
  ink: '#0d1c1a',
  foam: '#eef6ee',
  rope: '#7d5f36',
  seaTop: '#0d4a44',
  seaBottom: '#083038',
};

export function paintSky(ctx, sunX = 700) {
  const g = ctx.createLinearGradient(0, 0, 0, 120);
  g.addColorStop(0, '#2a1230');
  g.addColorStop(0.55, '#7a2d1e');
  g.addColorStop(1, '#f6a93b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 1280, 120);
  // Low dusk clouds.
  ctx.fillStyle = 'rgba(42, 18, 48, 0.55)';
  ctx.beginPath();
  ctx.ellipse(180, 42, 150, 16, 0, 0, Math.PI * 2);
  ctx.ellipse(1080, 30, 170, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  // Sun.
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  ctx.arc(sunX, 62, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 217, 119, 0.25)';
  ctx.beginPath();
  ctx.arc(sunX, 62, 62, 0, Math.PI * 2);
  ctx.fill();
}

export function paintSea(ctx) {
  const g = ctx.createLinearGradient(0, 110, 0, 800);
  g.addColorStop(0, INK.seaTop);
  g.addColorStop(1, INK.seaBottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 110, 1280, 690);
  // Faint chart grid on the water.
  ctx.strokeStyle = 'rgba(238, 246, 238, 0.07)';
  ctx.lineWidth = 1;
  for (let x = 64; x < 1280; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 110);
    ctx.lineTo(x, 800);
    ctx.stroke();
  }
  for (let y = 176; y < 800; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1280, y);
    ctx.stroke();
  }
  // Contour rings: the sea is charted, not flat.
  ctx.strokeStyle = 'rgba(238, 246, 238, 0.10)';
  [[320, 480, 150, 42], [880, 460, 170, 46], [180, 700, 140, 36], [1000, 700, 150, 38]].forEach(([x, y, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  // Two-tone wave dashes.
  ctx.strokeStyle = 'rgba(47, 125, 94, 0.9)';
  ctx.lineWidth = 3;
  [[180, 480], [760, 560], [1120, 560], [420, 700], [960, 700]].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.moveTo(x - 18, y);
    ctx.quadraticCurveTo(x, y - 8, x + 18, y);
    ctx.stroke();
  });
}

export function paintIsland(ctx, x, y, rx, label, labelY) {
  ctx.save();
  ctx.setLineDash([6, 6]);
  ctx.strokeStyle = 'rgba(248, 238, 203, 0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y, rx + 14, 30, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#e6cf9e';
  ctx.beginPath();
  ctx.ellipse(x, y, rx, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#7d5f36';
  ctx.beginPath();
  ctx.arc(x - rx * 0.3, y - 2, 4, 0, Math.PI * 2);
  ctx.arc(x + rx * 0.25, y + 2, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, labelY);
  ctx.restore();
}

export function paintCompass(ctx, cx, cy, r) {
  ctx.save();
  ctx.strokeStyle = INK.parch;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(cx, cy, r - 14, 0, Math.PI * 2);
  ctx.stroke();
  // Needle.
  ctx.fillStyle = INK.sun;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r + 10);
  ctx.lineTo(cx + 9, cy + 12);
  ctx.lineTo(cx - 9, cy + 12);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('N', cx, cy - r - 8);
  ctx.fillText('S', cx, cy + r + 22);
  ctx.fillText('E', cx + r + 14, cy + 6);
  ctx.fillText('W', cx - r - 14, cy + 6);
  ctx.restore();
}

export function paintFrame(ctx) {
  ctx.save();
  ctx.strokeStyle = INK.sun;
  ctx.lineWidth = 3;
  ctx.strokeRect(6, 6, 1268, 788);
  ctx.strokeStyle = 'rgba(246, 169, 59, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(14, 14, 1252, 772);
  ctx.restore();
}
