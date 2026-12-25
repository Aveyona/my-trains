// Jazernica: biela prízemná zastávka s kamenným soklom, hnedočervenou plechovou strechou a krytou čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jazernica = blok({
  nazov: 'Jazernica', p: [188346206, 489280536], os: [-0.23541, -0.97190], podlazia: 1,
  skryte: [[3.6, -18.6]],
  obrys: [[12.1, 0.1], [11.8, 7.3], [0.0, 7.3], [0.0, -0.0]],
st: { OM: 0xe9e4d6, SOK: 0x7a5a50, vs: 0.8, RAM: 0x8a5a44, KR: 0x7a4840, LEM: 0x4a2f2a, DR: 0x57382e, KM: 0xc9c4b8 }, dl: 4.6,
  D: [[5, 12, 0, 7.3, 3.4, 'v', { r: 2, h0: 0.1, w: 2.8, k: [[7.4, 3.6]] }], [0, 5, 2.2, 7.3, 3.4, 'v', { r: 2, h1: 0.1, w: 2.6 }]], K: [[0, 5, 0, 2.3, 2.9, 'p', { c: 0x7a4840, st: 0x7a4438, k: 2.4, dy: 0.5 }]], T: [['N', 9, 3.05, -0.62, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
