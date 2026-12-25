// Senica: biela stanica: poschodový dom s červenou strechou uprostred, nízke ploché krídla a dlhé rovné prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const senica = blok({
  nazov: 'Senica', p: [173346341, 486658210], os: [-0.72924, -0.68425], podlazia: 2,
  obrys: [[2.8, 11.3], [0.0, 11.3], [0.0, 1.5], [31.3, 1.5], [31.3, -0.0], [36.6, 0.0], [36.6, 1.5], [43.3, 1.5], [43.3, 14.6], [31.9, 14.6], [31.9, 16.1], [30.1, 16.1], [5.2, 16.1], [2.8, 16.1]],
st: { OM: 0xefefec, SOK: 0x9a9a94, RAM: 0xf5f5f0, KR: 0xb5553c, LEM: 0xd9d9d4, DR: 0x5f86a8 }, dl: 7.6,
  D: [[24, 38, 1.5, 15.6, 7.4, 'q', { r: 3.4, k: [[31, 9]] }], [0, 24, 1.5, 15.6, 4.1, 'p'], [38, 43.3, 1.5, 14.6, 4.1, 'p']],
  K: [[-2, 43.3, -3.6, 1.5, 3.4, 'k', { l: 0xf2f2ee, pod: 0xe9e9e4, st: 0x8f5a48, zs: -2.6, k: 5 }]], T: [['N', 31, 4.5, 1.5, 3.4], ['S', 31, 4.9, 15.6, 3.6]],
});
