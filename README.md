# TIDEWRAKE v7 — Cargo Is Ballast

A pirate game for the make.fun bounty
`best-pirate-game-20261130-1000`. One voyage, one idea: **trade is
ballast**. Every crate you load tilts the Brine Meridian, and a tilted
ship bends her cannon arc — so mid-battle you dump cargo over the side
to level the guns and land the shot.

## The voyage (canon numbers, computed by one state machine)

- Sail: GOLD 1,240 · CACAO 12 · POWDER 8 · CREW 24 · HULL 100% ·
  HEEL 14° · SPEED 9.2 kn · WIND NW 14 kt.
- Port (Copperlaw Reach): pick 1 of 3 — CACAO +12 crates for −180g
  (heel 14°→20°, speed 9.2→7.8 kn).
- Battle: the Crimson Sloop fires first (−69, hull 31%). Dump 6
  crates (24→18) → heel 20°→9°, speed 7.8→8.4 kn, wind veers W 18.
  Two volleys land −29 ×2 (foe hull 100%→42%), prize +1,400g.
- Tally: 1,240 − 180 + 1,400 + 640 − 240 = **GOLD 2,860** ★ NEW BEST.

## Play

`node serve.ts`, then open http://localhost:8080. WASD / arrow keys
helm (heel answers at once), SPACE fires, C dumps cargo, ENTER sails
on, 1/2/3 buys at port. The five helm buttons do the same as the keys.

Staged shots: `?shot=1..4&seed=7` renders each moment of the canon
voyage; `window.__shotReady` fires when the frame is painted.

## v7 — what changed

v6 lost a judging leg to two details v4 had and v6 did not. v7 is v6
plus exactly those two, nothing else:

1. **Shot 3 — target rings.** Three white concentric circles around
   the hit point on the sloop (radii 28/52/76px), clear of the
   CRIMSON SLOOP label (14px), the AFTER DUMP pill (19px) and the
   chart. The two arcs stay: BEFORE wide, AFTER on target, endpoint
   gap 196px, overlap 0%.
2. **Shot 1 — wake.** Three pale curved streaks trailing the brig's
   stern, long enough to read at 300px, running above the dashed
   course line and clear of the ship's name.

Everything else is v6 kept: canon numbers, salt-chart dusk identity,
13 files one-job-each, no scrollbar (right 15px is sea and chart),
chart "CHART — 6 PORTS" reads in full.

## Files (13, one job each)

- `game/index.html` — the fixed 1280×800 stage (no scroll, no border)
- `game/src/boot.js` — entry, staging, `window.TW` diagnostics
- `game/src/run.js` — the voyage state machine and canon numbers
- `game/src/ports.js` — the six ports and the sailed route
- `game/src/cargo.js` — hold, ballast tonnes, heel from load
- `game/src/cannon.js` — cannon arcs, target rings, wake
- `game/src/foe.js` — the Crimson Sloop
- `game/src/sea.js` — dusk sky, charted sea, islands, compass, frame
- `game/src/ships.js` — the brig and the sloop, silhouettes apart
- `game/src/panels.js` — parchment panels, pills, gauges, banners
- `game/src/stages.js` — the four shot compositions
- `game/src/helm.js` — keyboard and button helm
- `game/src/charts.js` — the mini chart and the tally graphs

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` (or `$MAKEFUN_OUTPUT_DIR`) and writes
`/output/dossier.json` with the vendored make.fun library.
