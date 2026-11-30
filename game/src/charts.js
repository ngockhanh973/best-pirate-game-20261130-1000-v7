// charts.js — the mini sea chart (six ports, sailed route in gold)
// and the heel / wind trail graphs on the tally.
import { INK } from './sea.js';
import { PORTS, SAILED, portByKey } from './ports.js';

export const MINI_CHART = { x: 870, y: 580, w: 395, h: 190 };

// Ports are drawn at their chart coordinates, scaled to the box.
export function drawMiniChart(ctx, box = MINI_CHART) {
  ctx.save();
  ctx.fillStyle = 'rgba(6, 38, 46, 0.92)';
  ctx.fillRect(box.x, box.y, box.w, box.h);
  ctx.strokeStyle = INK.sun;
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.w, box.h);
  const sx = box.w / 395;
  const sy = (box.h - 44) / 190;
  const px = (cx) => box.x + 14 + cx * sx;
  const py = (cy) => box.y + 30 + cy * sy;
  // Grid.
  ctx.strokeStyle = 'rgba(238, 246, 238, 0.10)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(box.x + (box.w * i) / 4, box.y + 30);
    ctx.lineTo(box.x + (box.w * i) / 4, box.y + box.h);
    ctx.stroke();
  }
  ctx.fillStyle = INK.sun;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('CHART — 6 PORTS', box.x + 12, box.y + 18);
  // Sailed route in gold.
  ctx.strokeStyle = INK.sun;
  ctx.lineWidth = 3;
  ctx.beginPath();
  SAILED.forEach((key, i) => {
    const p = portByKey(key);
    if (i === 0) ctx.moveTo(px(p.chart[0]), py(p.chart[1]));
    else ctx.lineTo(px(p.chart[0]), py(p.chart[1]));
  });
  ctx.stroke();
  // Every port: a dot, a name, gold when sailed.
  ctx.font = 'bold 13px Georgia, serif';
  PORTS.forEach((p) => {
    const x = px(p.chart[0]);
    const y = py(p.chart[1]);
    const sailed = SAILED.includes(p.key);
    ctx.fillStyle = sailed ? INK.sun : INK.parch;
    ctx.beginPath();
    ctx.arc(x, y, sailed ? 6 : 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK.parch;
    ctx.textAlign = 'center';
    // Labels sit above the dot when the dot is in the bottom row, so
    // no name is ever clipped by the chart box's bottom edge.
    const above = p.chart[1] < 100 || py(p.chart[1]) + 18 > box.y + box.h - 8;
    ctx.fillText(p.name, x, y + (above ? -14 : 18));
  });
  ctx.restore();
}

// A small trail graph: values joined in order, labels at each point.
export function drawTrail(ctx, x, y, w, h, title, values, unit, color) {
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK.ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(title, x + 8, y + 14);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const gx = (i) => x + 24 + (i * (w - 48)) / (values.length - 1);
  const gy = (v) => y + h - 22 - ((v - min) / span) * (h - 48);
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  values.forEach((v, i) => {
    if (i === 0) ctx.moveTo(gx(i), gy(v));
    else ctx.lineTo(gx(i), gy(v));
  });
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  values.forEach((v, i) => {
    ctx.fillText(String(v), gx(i), gy(v) - 12);
  });
  ctx.restore();
}
