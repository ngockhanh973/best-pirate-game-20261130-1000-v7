// cannon.js — cannon arcs, the v7 target rings, and the v7 wake.
// Geometry first, drawing second: every probe in boot.js measures the
// same constants the painter uses, so a number on screen is a number
// the machine can check.

// Shot 1: the arc bends with heel and misses. P0 is the brig's bow,
// P2 is the red X where the shot lands wide of the sloop.
export const ARC1 = {
  from: [610, 430],
  to: [930, 195],
  control: [659, 161], // bend 94px off the chord, X 121px off the sloop
  xMark: [930, 195],
  sloopCentre: [880, 305],
};

// Shot 3: two arcs from the same muzzle flash. BEFORE (red dashed,
// heel 20, wide) lands at the X; AFTER (gold, heel 9, on target)
// lands on the sloop's hull at the hit point.
export const ARC3 = {
  flash: [575, 455],
  beforeTo: [935, 190],
  beforeControl: [760, 175],
  afterTo: [815, 345],
  afterControl: [700, 360],
  hit: [815, 345],
};

// v7 — TARGET RINGS: three white concentric circles around the hit
// point, the way v4 had them. Radii step 24px; the outer ring stops
// 14px short of the CRIMSON SLOOP label and 19px short of the
// AFTER DUMP pill, and never touches the STRUCK pill or the chart.
export const RINGS = {
  centre: [815, 345],
  radii: [28, 52, 76],
  widths: [5, 4.5, 4],
  alpha: 0.92,
};

// v7 — WAKE: three pale curved streaks trailing the brig's stern on
// shot 1, long enough to read at 300px, running above the dashed
// course line and clear of the ship's name.
export const WAKE = [
  { from: [362, 438], control: [315, 425], to: [268, 418], width: 5, alpha: 0.55 },
  { from: [360, 452], control: [305, 462], to: [252, 458], width: 4, alpha: 0.45 },
  { from: [358, 468], control: [315, 488], to: [278, 496], width: 3.5, alpha: 0.4 },
];

export const COURSE_LINE = { from: [375, 485], to: [165, 605] };

function dist(a, b) {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

function quadPoint(p0, c, p2, t) {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * c[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * c[1] + t * t * p2[1],
  ];
}

function quadMid(p0, c, p2) {
  return quadPoint(p0, c, p2, 0.5);
}

// Perpendicular distance of the curve's midpoint from its chord:
// for a quadratic this is half the control point's offset.
export function arcBend(p0, c, p2) {
  const mid = [(p0[0] + p2[0]) / 2, (p0[1] + p2[1]) / 2];
  return dist(quadMid(p0, c, p2), mid);
}

// Fraction of sampled points on arc A that fall within 12px of arc B.
export function arcOverlap(a, b) {
  let close = 0;
  const n = 40;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const pa = quadPoint(a.from, a.control, a.to, t);
    let best = Infinity;
    for (let j = 0; j <= n; j++) {
      const pb = quadPoint(b.from, b.control, b.to, j);
      best = Math.min(best, dist(pa, pb));
    }
    if (best < 12) close += 1;
  }
  return close / (n + 1);
}

export function drawArc1(ctx) {
  ctx.save();
  ctx.strokeStyle = '#e2482f';
  ctx.lineWidth = 6;
  ctx.setLineDash([14, 10]);
  ctx.beginPath();
  ctx.moveTo(...ARC1.from);
  ctx.quadraticCurveTo(...ARC1.control, ...ARC1.to);
  ctx.stroke();
  ctx.setLineDash([]);
  // The red X where the shot lands wide.
  const [x, y] = ARC1.xMark;
  ctx.strokeStyle = '#e2482f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 26, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
  ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
  ctx.stroke();
  ctx.restore();
}

export function drawArc3(ctx) {
  ctx.save();
  // BEFORE: red dashed, wide of the mark.
  ctx.strokeStyle = '#e2482f';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 9]);
  ctx.beginPath();
  ctx.moveTo(...ARC3.flash);
  ctx.quadraticCurveTo(...ARC3.beforeControl, ...ARC3.beforeTo);
  ctx.stroke();
  ctx.setLineDash([]);
  const [bx, by] = ARC3.beforeTo;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(bx, by, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bx - 12, by - 12); ctx.lineTo(bx + 12, by + 12);
  ctx.moveTo(bx + 12, by - 12); ctx.lineTo(bx - 12, by + 12);
  ctx.stroke();
  // AFTER: gold, straight onto the sloop.
  ctx.strokeStyle = '#f6a93b';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(...ARC3.flash);
  ctx.quadraticCurveTo(...ARC3.afterControl, ...ARC3.afterTo);
  ctx.stroke();
  ctx.restore();
}

// Muzzle flash: a four-point star at the bow gun.
export function drawFlash(ctx, x, y, r) {
  ctx.save();
  ctx.fillStyle = '#ffd977';
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 === 0 ? r : r * 0.38;
    const px = x + Math.cos(ang) * rad;
    const py = y + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// v7 target rings around the hit point.
export function drawTargetRings(ctx) {
  ctx.save();
  ctx.strokeStyle = `rgba(242, 247, 240, ${RINGS.alpha})`;
  RINGS.radii.forEach((r, i) => {
    ctx.lineWidth = RINGS.widths[i];
    ctx.beginPath();
    ctx.arc(RINGS.centre[0], RINGS.centre[1], r, 0, Math.PI * 2);
    ctx.stroke();
  });
  // Splash columns where the shot struck home.
  ctx.strokeStyle = 'rgba(242, 247, 240, 0.85)';
  ctx.lineWidth = 3;
  [[795, 296, 795, 322], [815, 288, 815, 316], [835, 298, 835, 324]].forEach(([x1, y1, x2, y2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });
  ctx.restore();
}

// Small white splash ellipses on the water (kept clear of the rings'
// centre so the bullseye reads clean).
export function drawSplash(ctx, x, y, rx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(242, 247, 240, 0.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, rx * 0.32, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

// v7 wake: three pale streaks fanning off the stern.
export function drawWake(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  WAKE.forEach((w) => {
    ctx.strokeStyle = `rgba(242, 247, 240, ${w.alpha})`;
    ctx.lineWidth = w.width;
    ctx.beginPath();
    ctx.moveTo(...w.from);
    ctx.quadraticCurveTo(...w.control, ...w.to);
    ctx.stroke();
  });
  ctx.restore();
}

export function drawCourseLine(ctx) {
  ctx.save();
  ctx.strokeStyle = '#f6a93b';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 8]);
  ctx.beginPath();
  ctx.moveTo(...COURSE_LINE.from);
  ctx.lineTo(...COURSE_LINE.to);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

export { dist, quadPoint };
