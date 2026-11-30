// ships.js — the two silhouettes, kept apart on purpose: the brig
// Brine Meridian carries two square amber sails on two masts; the
// sloop carries one black-and-coral lateen sail.
import { INK } from './sea.js';

// Brig, drawn around its centre, tilted by heel degrees to starboard.
export function drawBrig(ctx, cx, cy, heelDeg, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((heelDeg * Math.PI) / 180);
  ctx.scale(scale, scale);
  // Hull: dark timber with a coral stern and gold gun ports.
  ctx.fillStyle = '#2b1608';
  ctx.beginPath();
  ctx.moveTo(-130, -8);
  ctx.lineTo(120, -14);
  ctx.lineTo(138, 2);
  ctx.lineTo(120, 22);
  ctx.lineTo(-120, 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#bd3220';
  ctx.fillRect(-132, -10, 16, 34);
  ctx.fillStyle = '#f6a93b';
  for (let i = -90; i <= 90; i += 30) {
    ctx.beginPath();
    ctx.arc(i, 8, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Two masts, two square amber sails.
  ctx.fillStyle = '#1c0f05';
  ctx.fillRect(-62, -118, 6, 118);
  ctx.fillRect(48, -108, 6, 108);
  ctx.fillStyle = '#f6b84e';
  ctx.strokeStyle = '#7d5f36';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.rect(-102, -116, 86, 62);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.rect(14, -106, 76, 56);
  ctx.fill();
  ctx.stroke();
  // Sail seams.
  ctx.strokeStyle = 'rgba(125, 95, 54, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-102, -85); ctx.lineTo(-16, -85);
  ctx.moveTo(14, -78); ctx.lineTo(90, -78);
  ctx.stroke();
  ctx.restore();
}

// Sloop, drawn around its hull centre, upright: one lateen sail.
export function drawSloop(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = '#1c0f05';
  ctx.beginPath();
  ctx.moveTo(-62, -6);
  ctx.lineTo(58, -10);
  ctx.lineTo(66, 4);
  ctx.lineTo(56, 16);
  ctx.lineTo(-56, 18);
  ctx.closePath();
  ctx.fill();
  // Lateen sail: coral front, black back.
  ctx.fillStyle = '#bd3220';
  ctx.beginPath();
  ctx.moveTo(-8, -118);
  ctx.lineTo(38, 0);
  ctx.lineTo(-8, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#14100c';
  ctx.beginPath();
  ctx.moveTo(-8, -118);
  ctx.lineTo(-8, 0);
  ctx.lineTo(-52, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#1c0f05';
  ctx.fillRect(-11, -120, 6, 122);
  ctx.restore();
}

// A dumped crate, floating with a splash ring.
export function drawCrate(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = 'rgba(238, 246, 238, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(x, y + 12, 20, 6, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#8a5a28';
  ctx.strokeStyle = '#5d3a16';
  ctx.lineWidth = 2;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-0.12);
  ctx.fillRect(-13, -13, 26, 26);
  ctx.strokeRect(-13, -13, 26, 26);
  ctx.beginPath();
  ctx.moveTo(-13, -13); ctx.lineTo(13, 13);
  ctx.moveTo(13, -13); ctx.lineTo(-13, 13);
  ctx.stroke();
  ctx.restore();
  ctx.restore();
}
