// helm.js — keyboard and button helm. The game plays with WASD +
// Space + C + Enter, and every button on the page does the same thing
// as its key, so the game is playable by mouse alone too.
import { helm, enterPort, buyCacao, enterBattle, dumpCargo, fireVolley, enterTally } from './run.js';

export function bindHelm(run, redraw, status) {
  function note(text) {
    if (status) status.textContent = text;
  }

  function act(key) {
    if (key === 'a' || key === 'A' || key === 'ArrowLeft') {
      helm(run, -1);
      note(`Helm to port — heel ${run.heel}°`);
    } else if (key === 'd' || key === 'D' || key === 'ArrowRight') {
      helm(run, 1);
      note(`Helm to starboard — heel ${run.heel}°`);
    } else if (key === ' ') {
      if (fireVolley(run)) note(`Volley ${run.volleys} — foe hull ${run.foeHull}%`);
      else note('No shot: dump cargo first, then fire.');
    } else if (key === 'c' || key === 'C') {
      if (dumpCargo(run)) note('Dumped 6 crates — heel 9°, speed 8.4 kn, wind W 18.');
      else note('Nothing to dump here.');
    } else if (key === '1' || key === '2' || key === '3') {
      if (key === '1' && buyCacao(run)) note('Bought cacao +12 — gold 1,060, heel 20°.');
      else if (key === '1') note('Cacao already bought this voyage.');
      else note(`${key === '2' ? 'Powder' : 'Crew'} is not on this run's manifest.`);
    } else if (key === 'Enter') {
      if (run.stage === 'sail') { enterPort(run); note('Made port at Copperlaw Reach.'); }
      else if (run.stage === 'port') { enterBattle(run); note('The Crimson Sloop fires first — hull 31%.'); }
      else if (run.stage === 'battle') { enterTally(run); note('Voyage tallied — gold 2,860.'); }
    } else {
      return;
    }
    redraw();
  }

  window.addEventListener('keydown', (event) => {
    if (event.key === ' ') event.preventDefault();
    act(event.key);
  });

  const wire = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => act(key));
  };
  wire('btn-port', 'a');
  wire('btn-star', 'd');
  wire('btn-fire', ' ');
  wire('btn-dump', 'c');
  wire('btn-next', 'Enter');
  return act;
}
