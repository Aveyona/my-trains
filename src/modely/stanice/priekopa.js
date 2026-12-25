// Priekopa: nízka sivobéžová zastávka s vysunutou plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const priekopa = blok({
  nazov: 'Priekopa', p: [189340502, 490972968], os: [-0.36561, 0.93077], podlazia: 1,
  obrys: [[0.0, 8.0], [20.3, 7.8], [20.1, 11.0], [23.0, 11.0], [23.3, 7.8], [24.0, 7.8], [24.3, 1.6], [5.2, 1.6], [5.2, 0.5], [3.8, 0.5], [3.8, 0.0], [1.9, 0.0], [1.7, 0.6], [-0.0, 0.7]],
st: { OM: 0xb5aa98, SOK: 0x8a8274, RAM: 0x4a443e, LEM: 0x6b5a4c, DR: 0x4a3f38, KM: 0x9a5a48 }, dl: 4.3,
  D: [[0, 24.2, 1.6, 7.9, 3.3, 'p', { pe: 0.9, w: 3, ow: [1.3, 1], k: [[9, 5]] }], [20.2, 23.1, 7.9, 11, 3, 'p']], K: [[0, 24.2, -0.4, 1.6, 3.2, 'k', { l: 0x57483e, c: 0x8a8274, pod: 0x8a7a68, st: 0x57504a, zs: 0.2, k: 6, h: 0.35 }]], T: [['N', 12, 3.4, -0.4, 4]],
});
