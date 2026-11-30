// ports.js — the six ports of the charted sea, and the route the
// Brine Meridian has actually sailed. Chart coordinates are local to a
// mini-chart box; sea coordinates are canvas coordinates for islands.
export const PORTS = [
  { key: 'copperlaw', name: 'COPPERLAW', full: 'Copperlaw Reach', sea: [130, 620], chart: [60, 150] },
  { key: 'marrow', name: 'MARROW', full: 'Marrow Cay', sea: [110, 240], chart: [60, 80] },
  { key: 'gullrest', name: 'GULLREST', full: 'Gullrest', sea: [640, 140], chart: [200, 60] },
  { key: 'wreckbell', name: 'WRECKBELL', full: 'Wreckbell Sound', sea: [620, 660], chart: [200, 150] },
  { key: 'saltpire', name: 'SALTPIRE', full: 'Saltpire', sea: [1030, 230], chart: [330, 70] },
  { key: 'blacktide', name: 'BLACKTIDE', full: 'Blacktide', sea: null, chart: [330, 150] },
];

// Sailed so far: Copperlaw -> Gullrest -> Saltpire. Blacktide and the
// rest stay unvisited dots until a later voyage.
export const SAILED = ['copperlaw', 'gullrest', 'saltpire'];

export function portByKey(key) {
  return PORTS.find((p) => p.key === key);
}

export function sailedRoute() {
  return SAILED.map(portByKey);
}
