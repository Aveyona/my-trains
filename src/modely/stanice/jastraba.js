// Jastrabá: malá krémová zastávka s hnedou stanovou strechou a tehlovými pásmi pod krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jastraba = blok({
  nazov: 'Jastrabá', p: [189245041, 486440455], os: [-0.79235, -0.61007], podlazia: 1,
  obrys: [[12.0, 0.0], [12.0, 8.0], [0.0, 8.0], [0.0, 0.0]],
st: { OM: 0xe0d2ae, SOK: 0x9a5a48, vs: 0.5, RAM: 0x57342a, KR: 0x74564a, LEM: 0x57302a, DR: 0x57302a, KM: 0xb5684a }, dl: 3, lampy: 0,
  D: [[0, 12, 1.8, 8, 3.7, 'v', { r: 2.5, pe: 0.7, w: 2.8, ow: [1.1, 1.4], k: [[6, 5]] }]], K: [[0.3, 11.7, 0, 1.9, 3.1, 'p', { c: 0x74564a, st: 0xd9c9a4, k: 2.8, dy: 0.4 }]], T: [['N', 6, 2.95, -0.1, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const z of [1.74, 8]) kv(0, 12, 3.2, 3.45, z, z + 0.06, 0x9a5a48); },
});
