// Nadabula: biela prízemná zastávka s tmavočervenou valbovou strechou a stredným murovaným štítom s názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nadabula = blok({
  nazov: 'Nadabula', p: [205206959, 486805902], os: [-0.35576, -0.93458], podlazia: 1,
  obrys: [[22.0, 7.3], [13.1, 7.4], [13.0, 7.8], [9.3, 7.8], [9.3, 7.4], [0.0, 7.4], [0.0, 0.4], [9.3, 0.4], [9.3, 0.0], [11.0, 0.0], [11.0, 0.4], [22.0, 0.4]],
st: { OM: 0xe2ded4, SOK: 0x8d8a84, vs: 0.6, RAM: 0x57443a, KR: 0x6f4a40, LEM: 0x4a2f28, DR: 0x6b4a38, KM: 0x8a5a4a }, dl: 6.8,
  D: [[11, 22, 0.4, 7.4, 3.6, 'v', { r: 2.4, h0: 0.2, w: 2.8, k: [[14, 4]] }], [0, 9.3, 2.2, 7.4, 3.6, 'v', { r: 2.4, h1: 0.2, w: 2.8 }], [9.2, 11.1, 0, 7.8, 4.7, 'p', { n: 1, w: 1.8, dv: 1 }]], K: [[0, 9.3, 0.3, 2.3, 3, 'p', { c: 0x6f4a40, st: 0x8a7a68, k: 3, dy: 0.6 }]], T: [['N', 10.15, 4.15, 0, 1.85, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
