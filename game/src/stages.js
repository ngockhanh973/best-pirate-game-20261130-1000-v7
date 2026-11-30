// stages.js — the four shot compositions. Each shot renders the live
// game at one point in the canon voyage, from the same state machine
// the player actually plays. No composited images, no post-edits.
import { CANON, fmtGold } from './run.js';
import { ballastTonnes } from './cargo.js';
import { ARC1, ARC3, drawArc1, drawArc3, drawFlash, drawTargetRings, drawSplash, drawWake, drawCourseLine } from './cannon.js';
import { SLOOP } from './foe.js';
import { INK, paintSky, paintSea, paintIsland, paintCompass, paintFrame } from './sea.js';
import { drawBrig, drawSloop, drawCrate } from './ships.js';
import { parchment, darkPill, goldPill, redBanner, hullBar, ballastStrip, portCard } from './panels.js';
import { drawMiniChart, drawTrail } from './charts.js';

function seaBackdrop(ctx, sunX = 700) {
  paintSky(ctx, sunX);
  paintSea(ctx);
  paintFrame(ctx);
}

function islands13(ctx) {
  paintIsland(ctx, 110, 240, 70, 'MARROW CAY', 288);
  paintIsland(ctx, 640, 140, 70, 'GULLREST', 188);
  paintIsland(ctx, 1030, 230, 70, 'SALTPIRE', 278);
  paintIsland(ctx, 130, 620, 70, 'COPPERLAW REACH', 668);
  paintIsland(ctx, 620, 660, 70, 'WRECKBELL SOUND', 708);
}

function shipPanel(ctx, run, topGold) {
  parchment(ctx, 28, 28, 380, 150);
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('BRINE MERIDIAN', 46, 62);
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(`GOLD ${fmtGold(topGold)}`, 46, 98);
  ctx.fillText(`HULL ${run.hull}%`, 46, 130);
  hullBar(ctx, 175, 120, 165, 20, run.hull / 100);
  ctx.font = '20px Georgia, serif';
  ctx.fillText(`CREW ${run.crew} · CACAO ${run.cacao} · POWDER ${run.powder}`, 46, 158);
  ctx.restore();
}

function windPanel(ctx, run) {
  parchment(ctx, 905, 28, 347, 150);
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(`HEEL ${run.heel}°`, 923, 62);
  ctx.fillText(`SPEED ${run.speed.toFixed(1)} kn`, 923, 96);
  ctx.fillText(`WIND ${run.wind.dir} ${run.wind.kt} kt`, 923, 130);
  ctx.font = '17px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(13, 28, 26, 0.75)';
  ctx.fillText(`Reload ${run.reload.toFixed(1)}s · Kills ${run.kills} · Ports ${run.ports}/6`, 923, 158);
  ctx.restore();
}

function keysLine(ctx) {
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('WASD HELM · SPACE FIRE · C DUMP', 28, 768);
  ctx.restore();
}

// ---- SHOT 1 — cover: cargo is ballast, arc bends with heel, miss.
function shot1(ctx, run) {
  seaBackdrop(ctx);
  islands13(ctx);
  paintCompass(ctx, 1155, 360, 55);
  shipPanel(ctx, run, run.gold);
  windPanel(ctx, run);
  // v7 wake first, so the hull sits on top of the streaks' roots.
  drawWake(ctx);
  drawCourseLine(ctx);
  drawBrig(ctx, 480, 450, run.heel, 1);
  drawArc1(ctx);
  // The arc pill is drawn after the brig, so the sail corner never
  // covers its text.
  darkPill(ctx, 150, 288, 395, 35, 'ARC BENDS WITH HEEL — MISS', 'bold 20px Georgia, serif');
  drawSloop(ctx, SLOOP.hullCentre[0], SLOOP.hullCentre[1], 1);
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(6, 38, 46, 0.9)';
  ctx.shadowBlur = 6;
  ctx.fillText('CRIMSON SLOOP', 855, 352);
  ctx.restore();
  darkPill(ctx, 700, 372, 310, 34, SLOOP.rangeShot1, 'bold 20px Georgia, serif');
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BRINE MERIDIAN', 480, 568);
  ctx.restore();
  keysLine(ctx);
  ballastStrip(ctx, 330, 735, 520, 45, ballastTonnes(run), CANON.ballastCap, run.heel);
  drawMiniChart(ctx);
}

// ---- SHOT 2 — decision: pick 1 of 3, cacao picked.
function shot2(ctx, run) {
  seaBackdrop(ctx, 150);
  paintIsland(ctx, 110, 130, 70, 'SALTPIRE', 178);
  paintIsland(ctx, 1030, 660, 70, 'MARROW CAY', 708);
  paintFrame(ctx);
  drawSloop(ctx, 1010, 95, 0.6);
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CRIMSON SLOOP', 1010, 140);
  ctx.restore();
  darkPill(ctx, 905, 152, 210, 32, SLOOP.rangeShot2, 'bold 19px Georgia, serif');
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 44px Georgia, serif';
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK.ink;
  ctx.strokeText('COPPERLAW REACH', 640, 68);
  ctx.fillStyle = INK.parch;
  ctx.fillText('COPPERLAW REACH', 640, 68);
  ctx.restore();
  darkPill(ctx, 430, 95, 420, 34, 'Cheap cacao here — load deep, sell far.', 'italic 18px Georgia, serif');
  ctx.save();
  ctx.fillStyle = INK.sun;
  ctx.font = 'bold 32px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(`PICK 1 OF 3 — GOLD ${fmtGold(run.gold)}`, 640, 162);
  ctx.restore();
  const cards = [
    { name: 'CACAO', bonus: '+12 crates', price: '−180g', lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'], hint: 'Press 1 to select · ENTER to buy' },
    { name: 'POWDER', bonus: '+8 kegs', price: '−140g', lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'], hint: 'Press 2 to select · ENTER to buy' },
    { name: 'CREW', bonus: '+6 hands', price: '−200g', lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'], hint: 'Press 3 to select · ENTER to buy' },
  ];
  cards.forEach((card, i) => {
    portCard(ctx, 135 + i * 350, 205, 310, 380, card, i === 0);
  });
  drawBrig(ctx, 200, 665, 14, 0.5);
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('BRINE MERIDIAN', 130, 725);
  ctx.restore();
  parchment(ctx, 355, 625, 570, 60);
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('BALLAST 14° → 20°', 640, 648);
  ctx.font = '16px system-ui, sans-serif';
  ctx.fillText('HOLD NOW — CACAO 12 crates · POWDER 8 kegs · CREW 24 hands', 640, 672);
  ctx.restore();
  parchment(ctx, 520, 700, 240, 55);
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('SAIL ON', 640, 729);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('CHART OF THE SIX PORTS — TIDEWRAKE', 28, 778);
  ctx.restore();
}

// ---- SHOT 3 — battle: dump cargo to level guns. v7 adds the target
// rings around the hit point.
function shot3(ctx, run) {
  seaBackdrop(ctx);
  islands13(ctx);
  paintCompass(ctx, 1155, 360, 55);
  shipPanel(ctx, run, run.gold);
  windPanel(ctx, run);
  redBanner(ctx, 190, 165, 720, 45, 'DUMP CARGO TO LEVEL GUNS');
  darkPill(ctx, 205, 218, 700, 32, 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn · WIND W 18 kt', 'bold 19px Georgia, serif');
  drawBrig(ctx, 480, 430, 20, 1);
  // BEFORE chip, red — drawn after the brig so the sail corner never
  // covers its text.
  ctx.save();
  ctx.fillStyle = INK.ember;
  ctx.beginPath();
  ctx.roundRect(390, 282, 290, 30, 15);
  ctx.fill();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BEFORE — HEEL 20° · WIDE', 535, 298);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = '#ff6a55';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('−69', 300, 340);
  ctx.restore();
  drawFlash(ctx, ARC3.flash[0], ARC3.flash[1], 26);
  drawArc3(ctx);
  drawSloop(ctx, SLOOP.hullCentre[0], SLOOP.hullCentre[1], 1);
  drawTargetRings(ctx);
  drawSplash(ctx, 775, 400, 26);
  drawSplash(ctx, 985, 398, 26);
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(6, 38, 46, 0.9)';
  ctx.shadowBlur = 6;
  ctx.fillText('CRIMSON SLOOP', 1005, 345);
  ctx.restore();
  goldPill(ctx, 745, 440, 370, 32, 'AFTER DUMP — HEEL 9° · ON TARGET', 'bold 19px Georgia, serif');
  goldPill(ctx, 650, 468, 235, 32, 'STRUCK — PRIZE +1400g', 'bold 19px Georgia, serif');
  ctx.save();
  ctx.fillStyle = '#ff6a55';
  ctx.font = 'bold 28px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText('−29', 640, 484);
  ctx.textAlign = 'left';
  ctx.fillText('−29', 900, 484);
  ctx.restore();
  darkPill(ctx, 745, 535, 270, 32, 'ENEMY HULL 42%', 'bold 20px Georgia, serif');
  // Heading arrow + name under the brig.
  ctx.save();
  ctx.strokeStyle = INK.sun;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(360, 505);
  ctx.lineTo(420, 505);
  ctx.moveTo(408, 497);
  ctx.lineTo(420, 505);
  ctx.lineTo(408, 513);
  ctx.stroke();
  ctx.fillStyle = INK.parch;
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BRINE MERIDIAN', 480, 528);
  ctx.restore();
  // Six crates over the side.
  [[240, 600], [330, 575], [430, 600], [520, 575], [610, 600], [700, 575]].forEach(([x, y]) => {
    drawCrate(ctx, x, y);
  });
  keysLine(ctx);
  ballastStrip(ctx, 330, 735, 520, 45, ballastTonnes(run), CANON.ballastCap, run.heel);
  drawMiniChart(ctx);
}

// ---- SHOT 4 — debrief: the tally.
function shot4(ctx, run) {
  seaBackdrop(ctx);
  paintFrame(ctx);
  parchment(ctx, 90, 60, 1100, 680);
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 40px Georgia, serif';
  ctx.fillText('THE TALLY', 640, 108);
  ctx.fillStyle = INK.rope;
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(`GOLD ${fmtGold(2860)}`, 640, 152);
  ctx.restore();
  goldPill(ctx, 530, 172, 220, 40, '★ NEW BEST', 'bold 22px Georgia, serif');
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.textAlign = 'left';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('THE VOYAGE', 125, 238);
  ctx.fillText('LEDGER', 650, 238);
  ctx.restore();
  drawMiniChart(ctx, { x: 125, y: 255, w: 480, h: 190 });
  ctx.save();
  ctx.fillStyle = 'rgba(13, 28, 26, 0.8)';
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 125, 462);
  ctx.restore();
  drawTrail(ctx, 125, 505, 220, 90, 'HEEL °', [14, 20, 9], '°', '#bd3220');
  drawTrail(ctx, 385, 505, 220, 90, 'WIND kt', [14, 14, 18], 'kt', '#0b423d');
  const rows = [
    ['START GOLD', '1,240'],
    ['PORT: CACAO', '−180'],
    ['PRIZE', '+1,400'],
    ['CARGO SOLD 18 crates', '+640'],
    ['CREW WAGES 24 hands', '−240'],
  ];
  ctx.save();
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  rows.forEach(([label, value], i) => {
    const y = 278 + i * 42;
    ctx.fillText(label, 650, y);
    ctx.textAlign = 'right';
    ctx.fillText(value, 1055, y);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = INK.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(650, 490);
  ctx.lineTo(1055, 490);
  ctx.stroke();
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText('FINAL GOLD', 650, 530);
  ctx.textAlign = 'right';
  ctx.fillText('2,860', 1055, 530);
  ctx.textAlign = 'left';
  ctx.font = '18px system-ui, sans-serif';
  ctx.fillStyle = 'rgba(13, 28, 26, 0.8)';
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 650, 562);
  ctx.fillStyle = INK.ink;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 650, 606);
  ctx.font = '20px Georgia, serif';
  ctx.fillText('1 · SAIL NORTH — ICE & IVORY', 650, 640);
  ctx.fillText('2 · SAIL EAST — SPICE & STORM', 650, 668);
  ctx.fillText('3 · SAIL SOUTH — WRECK & GOLD', 650, 696);
  ctx.restore();
  ctx.save();
  ctx.fillStyle = INK.parch;
  ctx.font = 'italic 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('CHART OF THE SIX PORTS — TIDEWRAKE', 28, 778);
  ctx.restore();
}

export function drawShot(ctx, shot, run) {
  if (shot === 1) shot1(ctx, run);
  else if (shot === 2) shot2(ctx, run);
  else if (shot === 3) shot3(ctx, run);
  else shot4(ctx, run);
}
