// foe.js — the Crimson Sloop: one lateen sail, black-and-coral, a
// silhouette nothing like the brig's two square sails. She fires
// first (-69) and ends the battle at 42% hull.
import { CANON } from './run.js';

export const SLOOP = {
  hullCentre: [880, 305],
  hull: [800, 288, 920, 318], // x, y, x2, y2 of the hull box
  sailTop: [872, 188],
  labelAt: [905, 345],
  rangeShot1: 'ENEMY 2.1 nm',
  rangeShot2: 'ENEMY 4.5 nm',
};

export function foeHullAfterVolleys(n) {
  return CANON.foeStartHull - n * CANON.ourHit;
}
