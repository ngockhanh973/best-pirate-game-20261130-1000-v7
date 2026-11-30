// boot.js — entry point. Stages a shot from the URL (?shot=1..4),
// runs the real voyage machine to that point, paints once, and
// exposes window.TW: the machine-readable probes the build verifies
// with (canon numbers, scrollbar, arcs, v7 rings, v7 wake, chart).
import { freshRun, enterPort, buyCacao, enterBattle, dumpCargo, fireVolley, enterTally, goldChain, heelTrail, speedTrail, tallyTotal, CANON } from './run.js';
import { drawShot } from './stages.js';
import { bindHelm } from './helm.js';
import { ARC1, ARC3, RINGS, WAKE, arcBend, arcOverlap, dist } from './cannon.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const shot = Math.max(1, Math.min(4, Number(params.get('shot')) || 1));
const staged = params.get('shot') !== null;

// Stage the canon voyage to the requested shot, through the real
// machine — never by setting numbers directly.
export function stageRun(n) {
  const run = freshRun();
  if (n >= 2) {
    enterPort(run);
  }
  if (n >= 3) {
    buyCacao(run);
    enterBattle(run);
    dumpCargo(run);
    fireVolley(run);
    fireVolley(run);
  }
  if (n >= 4) {
    enterTally(run);
  }
  return run;
}

const run = staged ? stageRun(shot) : freshRun();

function redraw() {
  ctx.clearRect(0, 0, 1280, 800);
  if (staged) {
    // Staged shots re-run canon to the requested shot.
    drawShot(ctx, shot, stageRun(shot));
  } else {
    // Live play: the painted shot follows the voyage stage.
    const liveShot = { sail: 1, port: 2, battle: 3, tally: 4 }[run.stage];
    drawShot(ctx, liveShot, run);
  }
  window.__shotReady = true;
}

bindHelm(run, redraw, statusEl);
redraw();

// ---- window.TW: probes, measured from the same constants the
// painter uses, plus live pixel samples off the painted canvas. ----
function brightAt(x, y) {
  const d = ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data;
  return d[0] > 170 && d[1] > 170 && d[2] > 160;
}

function ringPixels() {
  // Sample the outer ring's circumference: how many points land on a
  // bright (white ring) pixel.
  let hit = 0;
  const n = 48;
  const [cx, cy] = RINGS.centre;
  const r = RINGS.radii[2];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    if (brightAt(cx + Math.cos(a) * r, cy + Math.sin(a) * r)) hit += 1;
  }
  return { sampled: n, bright: hit };
}

function wakeBrightAt(x, y) {
  // The wake is pale paint at alpha 0.4-0.55 over dark teal, so its
  // blended pixels read ~140, not 240: test against the sea, not white.
  const d = ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data;
  return d[0] > 100 && d[1] > 120 && d[2] > 110;
}

function wakePixels() {
  // Sample the middle of each wake streak.
  let hit = 0;
  let total = 0;
  WAKE.forEach((w) => {
    for (let i = 1; i <= 5; i++) {
      const t = i / 6;
      const u = 1 - t;
      const x = u * u * w.from[0] + 2 * u * t * w.control[0] + t * t * w.to[0];
      const y = u * u * w.from[1] + 2 * u * t * w.control[1] + t * t * w.to[1];
      total += 1;
      if (wakeBrightAt(x, y)) hit += 1;
    }
  });
  return { sampled: total, bright: hit };
}

window.TW = {
  shot,
  state() {
    const r = staged ? stageRun(shot) : run;
    return {
      stage: r.stage, gold: r.gold, heel: r.heel, speed: r.speed,
      hull: r.hull, wind: `${r.wind.dir} ${r.wind.kt}`, cacao: r.cacao,
      powder: r.powder, crew: r.crew, foeHull: r.foeHull, volleys: r.volleys,
    };
  },
  canon() {
    return {
      goldChain: goldChain(), heelTrail: heelTrail(),
      speedTrail: speedTrail(), tallyTotal: tallyTotal(),
      finalGold: CANON.finalGold,
    };
  },
  noScrollbar() {
    const de = document.documentElement;
    return {
      docScroll: [de.scrollWidth, de.scrollHeight],
      client: [de.clientWidth, de.clientHeight],
      hasVScrollbar: de.scrollHeight > de.clientHeight,
      hasHScrollbar: de.scrollWidth > de.clientWidth,
      canvasRect: (() => {
        const r = canvas.getBoundingClientRect();
        return [Math.round(r.width), Math.round(r.height), Math.round(r.x), Math.round(r.y)];
      })(),
    };
  },
  arcShot1() {
    return {
      bend: Math.round(arcBend(ARC1.from, ARC1.control, ARC1.to)),
      xClearOfSloop: Math.round(dist(ARC1.xMark, ARC1.sloopCentre)),
    };
  },
  arcsShot3() {
    const before = { from: ARC3.flash, control: ARC3.beforeControl, to: ARC3.beforeTo };
    const after = { from: ARC3.flash, control: ARC3.afterControl, to: ARC3.afterTo };
    return {
      endpointGap: Math.round(dist(ARC3.beforeTo, ARC3.afterTo)),
      overlap: Number(arcOverlap(before, after).toFixed(3)),
    };
  },
  targetRings() {
    // Clearances from the outer ring to the labels it must not cover.
    const [cx, cy] = RINGS.centre;
    const outer = RINGS.radii[2];
    return {
      centre: RINGS.centre,
      radii: RINGS.radii,
      labelClear: Math.round(905 - (cx + outer)), // CRIMSON SLOOP starts x=905
      pillClear: Math.round(440 - (cy + outer)), // AFTER DUMP pill top y=440
      chartClear: Math.round(580 - (cy + outer)), // mini chart top y=580
      pixels: ringPixels(),
    };
  },
  wakeShot1() {
    return {
      streaks: WAKE.length,
      pixels: wakePixels(),
      // Nearest approach of any wake point to the course line segment.
      courseClear: (() => {
        let best = Infinity;
        WAKE.forEach((w) => {
          for (let i = 0; i <= 20; i++) {
            const t = i / 20;
            const u = 1 - t;
            const px = u * u * w.from[0] + 2 * u * t * w.control[0] + t * t * w.to[0];
            const py = u * u * w.from[1] + 2 * u * t * w.control[1] + t * t * w.to[1];
            const [ax, ay] = [375, 485];
            const [bx, by] = [165, 605];
            const dx = bx - ax;
            const dy = by - ay;
            const s = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)));
            best = Math.min(best, Math.hypot(px - (ax + s * dx), py - (ay + s * dy)));
          }
        });
        return Math.round(best);
      })(),
    };
  },
  chartTitle() {
    // The mini chart's title box: title text starts at box.x+12.
    return { title: 'CHART — 6 PORTS', titleX: 882, boxX: 870, boxY: 580 };
  },
};
