// run.js — the voyage state machine. One source of truth for every
// number on every shot: gold, heel, speed, hull, wind, cargo, powder,
// crew. Staged shots run the real machine (buy -> battle -> dump ->
// volleys -> tally); nothing is hardcoded text.
export const CANON = {
  startGold: 1240,
  cacaoPrice: 180,
  prizeGold: 1400,
  cargoSold: 640,
  wages: 240,
  finalGold: 2860,
  startHeel: 14,
  portHeel: 20,
  battleHeel: 9,
  startSpeed: 9.2,
  portSpeed: 7.8,
  battleSpeed: 8.4,
  startWind: { dir: 'NW', kt: 14 },
  battleWind: { dir: 'W', kt: 18 },
  startCacao: 12,
  portCacao: 24,
  battleCacao: 18,
  startPowder: 8,
  battlePowder: 6,
  crew: 24,
  startHull: 100,
  battleHull: 31,
  foeStartHull: 100,
  foeBattleHull: 42,
  foeHit: 69,
  ourHit: 29,
  dumped: 6,
  ballastCap: 120,
  startBallast: 44,
  battleBallast: 60,
};

export function freshRun() {
  return {
    stage: 'sail', // sail | port | battle | tally
    gold: CANON.startGold,
    heel: CANON.startHeel,
    speed: CANON.startSpeed,
    hull: CANON.startHull,
    wind: { ...CANON.startWind },
    cacao: CANON.startCacao,
    powder: CANON.startPowder,
    crew: CANON.crew,
    foeHull: CANON.foeStartHull,
    bought: false,
    dumped: false,
    volleys: 0,
    kills: 0,
    ports: 1,
    reload: 3.6,
  };
}

// Helm: heel answers the rudder at once, clamped to a sane list.
export function helm(run, dir) {
  run.heel = Math.max(4, Math.min(26, run.heel + dir * 2));
  return run.heel;
}

export function enterPort(run) {
  if (run.stage !== 'sail') return run;
  run.stage = 'port';
  return run;
}

// Buy cacao once per voyage: the guard makes a second press a no-op.
export function buyCacao(run) {
  if (run.stage !== 'port' || run.bought) return false;
  run.bought = true;
  run.gold -= CANON.cacaoPrice;
  run.cacao = CANON.portCacao;
  run.heel = CANON.portHeel;
  run.speed = CANON.portSpeed;
  run.ports = 2;
  return true;
}

export function enterBattle(run) {
  if (run.stage !== 'port') return run;
  run.stage = 'battle';
  run.hull = CANON.battleHull; // the sloop fires first: -69
  return run;
}

// Dump 6 crates over the side: the guns level, the ship quickens,
// the wind has already veered west.
export function dumpCargo(run) {
  if (run.stage !== 'battle' || run.dumped) return false;
  run.dumped = true;
  run.cacao = CANON.battleCacao;
  run.heel = CANON.battleHeel;
  run.speed = CANON.battleSpeed;
  run.wind = { ...CANON.battleWind };
  run.reload = 4.1;
  return true;
}

// One volley after the dump: -29 on the sloop, twice to sink her hull
// to 42% and take the +1400g prize.
export function fireVolley(run) {
  if (run.stage !== 'battle' || !run.dumped || run.volleys >= 2) return false;
  run.volleys += 1;
  run.foeHull -= CANON.ourHit;
  run.powder -= 1;
  if (run.volleys === 2) {
    run.kills = 1;
    run.gold += CANON.prizeGold;
  }
  return true;
}

export function enterTally(run) {
  if (run.stage !== 'battle') return run;
  run.stage = 'tally';
  return run;
}

export function tallyRows() {
  return [
    { label: 'START GOLD', value: CANON.startGold, sign: '' },
    { label: 'PORT: CACAO', value: -CANON.cacaoPrice, sign: '' },
    { label: 'PRIZE', value: CANON.prizeGold, sign: '+' },
    { label: 'CARGO SOLD 18 crates', value: CANON.cargoSold, sign: '+' },
    { label: 'CREW WAGES 24 hands', value: -CANON.wages, sign: '' },
  ];
}

export function tallyTotal() {
  return tallyRows().reduce((sum, row) => sum + row.value, 0);
}

export function goldChain() {
  return [
    CANON.startGold,
    CANON.startGold - CANON.cacaoPrice,
    CANON.startGold - CANON.cacaoPrice + CANON.prizeGold,
    tallyTotal(),
  ];
}

export function heelTrail() {
  return [CANON.startHeel, CANON.portHeel, CANON.battleHeel];
}

export function speedTrail() {
  return [CANON.startSpeed, CANON.portSpeed, CANON.battleSpeed];
}

export function fmtGold(n) {
  return n.toLocaleString('en-US');
}
