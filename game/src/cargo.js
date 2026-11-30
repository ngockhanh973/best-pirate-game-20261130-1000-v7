// cargo.js — the hold: ballast tonnes and the heel the load causes.
// Trade is ballast: every crate loaded tilts the ship, and tilting
// the ship bends the guns.
import { CANON } from './run.js';

export function ballastTonnes(run) {
  // 44t at sailing, 60t after the dump (24 crates aboard, 6 overboard
  // leaves 18, and the prize ballast makes up the rest).
  if (run.stage === 'battle' && run.dumped) return CANON.battleBallast;
  if (run.stage === 'battle' || run.stage === 'tally') return CANON.battleBallast;
  if (run.bought) return 56;
  return CANON.startBallast;
}

export function heelFromLoad(cacao, powder) {
  // Rough rule the ballast gauge shows: 12 crates -> 14 deg, 24 -> 20.
  return Math.round(8 + cacao * 0.5 + powder * 0);
}

export function cargoLine(run) {
  return `CACAO ${run.cacao} · POWDER ${run.powder}`;
}

export function holdLine(run) {
  return `HOLD NOW — CACAO ${run.cacao} crates · POWDER ${run.powder} kegs · CREW ${run.crew} hands`;
}
