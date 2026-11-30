# TIDEWRAKE v7 — progress.md

Builder session: this session (v7-local). v6 parent: commit `e1b541d`,
repo `best-pirate-game-20261130-1000-v6-local` (verdict vs v4: CHIA
LEGS — leg01 v6 +2, leg02 v4 +2, 0,50 < 0,65, KHÔNG nộp).
No v2/v3/v4/v5/v6 code file was opened — only their screenshots (v4,
v6), `4-shot-design.md`, `progress.md` of v6 and the v7 brief were
read. All game files were written fresh in this session, own
organization and names (13 files, new filenames: boot/run/ports/
cargo/cannon/foe/sea/ships/panels/charts/stages/helm — none matches
v6's filenames).

## The v7 fix — the 2 details v4 won on leg02
- **Shot 3 — target rings.** 3 white concentric circles around the
  hit point (815,345), radii 28/52/76px, stroke 5/4.5/4, alpha 0.92,
  plus splash columns at the strike. Clearances measured live:
  CRIMSON SLOOP label 14px, AFTER DUMP pill 19px, chart top 159px.
  Pixel proof (shot 3): 48/48 sampled points on the outer ring are
  bright. 2 arcs kept: endpoint gap 196px (≥60), overlap 2.4%
  (≤30%, the shared muzzle flash only).
- **Shot 1 — wake.** 3 pale curved streaks trailing the brig's stern
  (lengths ~95–110px, alpha 0.55/0.45/0.4), readable at 300px.
  Pixel proof (shot 1): 15/15 sampled streak points bright against
  the sea; nearest approach to the course line 23px; clear of the
  ship's name and the arc. Shot-1 arc kept: bend 94px (≥60), X clear
  of the sloop centre 121px (≥40).

## Defects found by viewing the renders (show-me style, fixed directly)
- W1 helm buttons overlaid the keys line + ballast strip in all 4
  shots → bar is opacity 0 until keyboard focus reaches it
  (`:focus-within` shows it); buttons stay Tab-focusable with a
  visible focus ring (check_ui focus walk: 5/5 visible).
- W2 "ARC BENDS WITH HEEL — MISS" pill covered by the brig's left
  sail → pill moved to y=288 and drawn AFTER the brig.
- W3 "BEFORE — HEEL 20° · WIDE" chip covered by the sail → chip
  drawn after the brig; banner shortened 760→720px so the red X no
  longer sits on its corner.
- W4 chart bottom labels (COPPERLAW / WRECKBELL / BLACKTIDE) clipped
  by the chart box edge → chart y-mapping compressed (44px bottom
  margin) + labels flip above the dot when below would clip.
- W5 "BALLAST … HEEL 14°" text ran under the gauge bar → strip font
  19px, bar narrowed to 150px (barX = x+w−165).
- W6 "✓ PICKED" tab covered the O of CACAO → tab now straddles the
  card's top-right corner (y−14), title fully clear.
- W7 shot-2 brig sails grazed the card's bottom edge → brig to
  (200,665), scale 0.5, label to y=725.
- W8 live play always painted shot 1 → redraw() now paints the shot
  matching run.stage (sail 1 / port 2 / battle 3 / tally 4).
- W9 375px check overflowed 905px (fixed 1280px body) → canvas
  shrinks to 100vw below 1280px via media query; backing store
  stays 1280×800, desktop captures unchanged.

## Kept from v6 (all verified again live, TW.*)
- No scrollbar: docScroll 1280×800 = client 1280×800, hasVScrollbar
  false, canvas rect 1280×800 at (0,0). Right 15px of the final
  shots: mean ~83–94 (dark sea), 2,457–2,875 distinct RGB colours —
  sea and chart, never a grey track (v5's track was mean 193, 272).
- Canon numbers unchanged, computed by one state machine:
  goldChain [1240,1060,2460,2860], heelTrail [14,20,9],
  speedTrail [9.2,7.8,8.4], tallyTotal 2860.
- Chart "CHART — 6 PORTS" reads in full on shots 1/3/4 (title at
  box.x+12, all 6 port names inside the box).

## Design identity (frontend-design §2b.1 — KEPT, brief canon)
- Identity: "Salt-chart dusk". Subject vernacular: an inked sea chart
  at sunset, not a generic game UI.
- Tokens (v7, new hexes inside the same dusk family — not v6's):
  deep #06262e · mid #0b423d · light #2f7d5e · sun #f6a93b ·
  ember #bd3220 · parch #f8eecb · parchDark #e6cf9e · ink #0d1c1a ·
  foam #eef6ee · rope #7d5f36.
- Type: Georgia serif display + system-ui body. Layout: 1280×800
  fixed stage; parchment panels with a double ink rule; dusk
  gradient sky band; faint chart grid + contour lines on the sea.
  Boldness in ONE place: the cannon arc.
- Anti-default review: not a cream page + terracotta accent; accent
  is sunset gold on deep teal; caps only for ship/port names; port
  cards are the game's decision, not SaaS chrome.

## ui-ux-pro-max design system (§2b.2)
- Ran: `python3 ~/workspace/custom-skills/ui-ux-pro-max/scripts/search.py
  "pirate game nautical adventure" --design-system -p "TIDEWRAKE"`.
- Output pattern: Feature-Rich Showcase; style Retro-Futurism (neon
  glow, CRT scanlines); palette #2563EB/#3B82F6/#F97316 on #F8FAFC;
  type Inter/Inter.
- Judgement: style + palette REJECTED — neon/retro-futurism clashes
  with the salt-chart dusk identity (brief canon: identity KEPT) and
  the tool itself flags high contrast/strain. ADOPTED: bold impactful
  display type (already Georgia bold), warm CTA accent ≈ #F97316 →
  kept as sun #f6a93b, and the pre-delivery checklist (no emoji icons
  — all marks are drawn shapes; visible focus states; 375px + 1280px
  check via check_ui.mjs).

## Verification (this session)
- 4 screenshots 1280×800, 127–201 KiB each, 0 console errors, 0
  exceptions (CDP capture, viewport 1280×800, clipped,
  `window.__shotReady` per shot).
- 300px legibility (PIL): all 4 shots — headlines, key numbers,
  shot-1 wake + arc + X, shot-3 rings read as a bullseye, shot-3
  pills + chart, shot-4 ledger + tally.
- check_ui.mjs 375px + 1280px: 0 console errors, 0 overflow, 5/5
  helm buttons focusable with visible focus; only "0 <h1>" (a canvas
  game by design; the canvas carries an aria-label and the page has
  a <title>) — same as v6.
- Live-play probe (CDP keys): D heel 14→16, SPACE in sail = no-op,
  ENTER port (gold 1,240), 1 buy cacao (gold 1,060, heel 20, cacao
  24), 1 again = no-op (guard), ENTER battle (hull 31), C dump
  (heel 9°, speed 8.4, wind W 18, cacao 18), SPACE volleys (foe 71
  → 42, prize +1,400g, gold 2,460, powder 8→6), ENTER tally.
- `main.ts` local run: dossier written (936,290 bytes), exit 0.
- `makefun init` anchor `b13aed6e196d81e9e81b96bb62a0ca9488f3d941`
  round 34412682; root commit holds ONLY `.makefun/freshness.json`
  (LICENSE is the init's second commit).
- Standing auto-approve (user 28/11): exec security flags self-approved,
  build continued, noted here.

## TODO
- [x] All game files written fresh (own organization, never read v2/v3/v4/v5/v6 code)
- [x] main.ts in 2 messages + later edit (fail-fast copy check)
- [x] Served + shot 4 shots with headless Chromium (CDP); viewed each image;
      300px legibility pass (PIL); right-edge PIL proof
- [x] check_ui.mjs 375px + 1280px; live-play probe (helm/fire/port/dump/buy-guard)
- [x] show-me: defects W1–W9 fixed directly and re-shot
- [x] Spec-compliance review vs brief + 4-shot-design.md (self, §2b.4)
- [x] pre-submit-check --session <own jsonl> --kit <kit dir> — PASS:
  authored 98.3% (≥30%), unwritten 1.7% (≤40%), main.ts 165 authored
  lines, 14 files from ≥2 messages; beacon root PASS; 4 screenshots PASS
- [x] Commit + push to https://github.com/ngockhanh973/best-pirate-game-20261130-1000-v7
  — commit `27a6637`, pushed to main (repo created public, MIT).
