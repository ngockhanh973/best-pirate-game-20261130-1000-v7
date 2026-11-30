// panels.js — parchment panels, dark pills, banners, gauges, and the
// port cards. One double ink rule on every parchment panel: that is
// the chart identity, repeated, never re-invented per shot.
import { INK } from './sea.js';

export function parchment(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK.ink;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.strokeStyle = 'rgba(13, 28, 26, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 8, y + 8, w - 16, h - 16);
  ctx.restore();
}

export function darkPill(ctx, x, y, w, h, text, font = 'bold 20px Georgia, serif', fg = INK.parch) {
  ctx.save();
  ctx.fillStyle = 'rgba(13, 28, 26, 0.82)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = fg;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

export function goldPill(ctx, x, y, w, h, text, font = 'bold 20px Georgia, serif') {
  ctx.save();
  ctx.fillStyle = INK.sun;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = INK.ink;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

export function redBanner(ctx, x, y, w, h, text) {
  ctx.save();
  ctx.fillStyle = INK.ember;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK.parch;
  ctx.lineWidth = 2;
  ctx.strokeRect(x + 3, y + 3, w - 6, h - 6);
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 32px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

// Hull bar: fraction 0..1, green while sound, ember when hurt.
export function hullBar(ctx, x, y, w, h, fraction) {
  ctx.save();
  ctx.fillStyle = INK.parchDark;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = INK.ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = fraction > 0.5 ? '#2f7d5e' : INK.ember;
  ctx.fillRect(x + 2, y + 2, (w - 4) * fraction, h - 4);
  ctx.restore();
}

// Ballast gauge strip along the bottom of shots 1 and 3.
export function ballastStrip(ctx, x, y, w, h, tonnes, cap, heelDeg) {
  parchment(ctx, x, y, w, h);
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(`BALLAST ${tonnes}t / ${cap}t   HEEL ${heelDeg}°`, x + 18, y + h / 2 + 1);
  const barX = x + w - 165;
  const barW = 150;
  ctx.fillStyle = INK.parchDark;
  ctx.fillRect(barX, y + 12, barW, h - 24);
  ctx.strokeStyle = INK.ink;
  ctx.lineWidth = 2;
  ctx.strokeRect(barX, y + 12, barW, h - 24);
  ctx.fillStyle = INK.sun;
  ctx.fillRect(barX + 2, y + 14, (barW - 4) * (tonnes / cap), h - 28);
  ctx.restore();
}

// One port decision card for shot 2.
export function portCard(ctx, x, y, w, h, card, picked) {
  if (picked) {
    ctx.save();
    ctx.fillStyle = INK.sun;
    ctx.fillRect(x - 6, y - 6, w + 12, h + 12);
    ctx.restore();
  }
  parchment(ctx, x, y, w, h);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText(card.name, x + w / 2, y + 52);
  ctx.fillStyle = INK.ember;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(card.bonus, x + w / 2, y + 108);
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(card.price, x + w / 2, y + 158);
  ctx.font = '20px system-ui, sans-serif';
  card.lines.forEach((line, i) => {
    ctx.fillText(line, x + w / 2, y + 208 + i * 34);
  });
  ctx.fillStyle = 'rgba(13, 28, 26, 0.6)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.fillText(card.hint, x + w / 2, y + h - 26);
  ctx.restore();
  if (picked) {
    // Ribbon tab straddling the card's top-right corner: it never
    // covers the card title the way an inside tab does.
    ctx.save();
    ctx.fillStyle = INK.sun;
    ctx.fillRect(x + w - 110, y - 14, 104, 30);
    ctx.fillStyle = INK.ink;
    ctx.font = 'bold 17px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('✓ PICKED', x + w - 58, y + 2);
    ctx.restore();
  }
}
