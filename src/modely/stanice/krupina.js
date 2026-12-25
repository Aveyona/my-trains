// Krupina: nízka biela budova s dlhým prestrešením, vysoká hala s pilierami a poschodový dom na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krupina = blok({
  nazov: 'Krupina', p: [190685999, 483468633], os: [-0.25837, 0.96605], podlazia: 2,
  obrys: [[53.4, 0.0], [53.3, 12.8], [0.1, 12.8], [-0.0, 3.4], [25.1, 3.5], [25.0, 0.0]],
st: { OM: 0xe3e0d6, SOK: 0x7a6a5e, RAM: 0x6b5a4e, KR: 0x6b4a40, LEM: 0x8a867d, KM: 0x9a4438 }, dl: 5.4,
  D: [[0, 25, 3.5, 12.8, 4.1, 'p', { k: [[6, 9], [15, 9]] }], [25, 41, 0, 12.8, 10, 'p', { c: 0xbab8b1, sk: 'S', w: 3, n: 1, bez: 'Z' }], [41, 53.4, 0, 12.8, 7.2, 'p', { w: 2.8 }]],
  K: [[-0.4, 25, -1.6, 3.5, 3.5, 'k', { l: 0x8a7a6a, st: 0xb9b3a4, zs: -1, k: 4.2 }], [25, 41, -1.6, 0, 3.5, 'k', { l: 0x8a7a6a, st: 0xb9b3a4, zs: -1, k: 4.2 }]], T: [['N', 33, 5.6, 0, 5], ['S', 33, 9.4, 12.8, 5]],
});
