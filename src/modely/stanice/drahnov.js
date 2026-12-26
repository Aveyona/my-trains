// Drahňov: biela prízemná stanica s hnedou stanovou strechou a krytým vchodom s bielymi oblúkmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const drahnov = blok({
  nazov: 'Drahňov', p: [219715497, 485972495], os: [0.72907, 0.68444], podlazia: 1,
  obrys: [[0.0, 9.2], [0.0, 1.0], [7.0, 1.0], [7.0, 0.0], [11.7, -0.0], [11.7, 1.3], [16.3, 1.3], [16.3, 9.2]],
st: { OM: 0xe6e2d8, SOK: 0x8a7a70, vs: 0.5, RAM: 0x6b3a34, KR: 0x7a4840, LEM: 0x57302a, DR: 0x57302a, KM: 0xb5a898 }, dl: 4.6,
  D: [[0, 16.3, 1.3, 9.2, 4, 'v', { r: 2.8, pe: 0.8, w: 3, ow: [1.4, 1.5], k: [[11, 5]] }]], K: [[3.5, 13, -1.2, 1.4, 3.1, 'p', { c: 0x7a4840, st: 0xe6e2d8, k: 2.2, dy: 0.6 }]], T: [['N', 8.2, 3.05, -1.3, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
