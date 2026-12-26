// Bielovce: krémová zastávka s hnedou stanovou strechou a krytým vchodom so stĺpmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bielovce = blok({
  nazov: 'Bielovce', p: [187745053, 479961924], os: [0.93989, -0.34148], podlazia: 1,
  obrys: [[11.8, 0.0], [11.8, 8.3], [0.2, 8.2], [0.0, 0.0]],
st: { OM: 0xe6dcc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4a40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2, lampy: 0,
  D: [[0, 11.8, 1.6, 8.2, 3.8, 'v', { r: 2.5, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }]], K: [[0, 11.8, 0, 1.7, 3.1, 'p', { c: 0x6b4a40, st: 0xe6dcc2, k: 2.9, dy: 0.4 }]], T: [['N', 9, 3, -0.1, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
