// Dyčka: biela nízka stanica s plochou strechou a krytou čakárňou na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dycka = blok({
  nazov: 'Dyčka', p: [182871849, 482346625], os: [0.07330, -0.99731], podlazia: 1,
  obrys: [[23.9, 6.3], [0.0, 6.3], [0.0, 0.0], [23.9, 0.0]],
st: { OM: 0xe9e6dc, SOK: 0x9a948a, vs: 0.4, RAM: 0x7a5a48, LEM: 0x6b5a50, DR: 0x57342a, KM: 0x8a4a3c }, dl: 3.4,
  D: [[0, 15, 0, 6.3, 3.5, 'p', { w: 3.4, ow: [2, 1.5], dv: 0, k: [[2, 4], [6, 4]] }], [15, 23.9, 3.4, 6.3, 3.4, 'p', { w: 3, dv: 2 }]], K: [[15, 23.9, 0, 3.5, 3.4, 'k', { l: 0x6b5a50, c: 0x8a867d, pod: 0xd9d4c8, st: 0xe9e6dc, zs: 0.3, k: 2.9, h: 0.4, rs: 0.14 }]], T: [['N', 12, 3.1, 0, 1.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
