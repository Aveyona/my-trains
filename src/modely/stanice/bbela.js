// Banská Belá: béžová stanica s poschodovou budovou pod hnedou valbovou strechou a dlhým krídlom s podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bbela = blok({
  nazov: 'Banská Belá', p: [189475422, 484733612], os: [0.33030, 0.94388], podlazia: 2,
  obrys: [[0.0, 0.3], [10.7, 0.3], [10.7, -0.0], [20.7, 0.0], [20.7, 0.3], [43.8, 0.3], [43.8, 9.2], [31.6, 9.2], [31.6, 10.7], [25.1, 10.7], [25.1, 12.2], [14.1, 12.2], [14.1, 10.8], [10.8, 10.8], [10.8, 10.5], [0.0, 10.5]],
st: { OM: 0xe0cfa2, SOK: 0x8a7a62, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0xd9cfc0 }, dl: 5,
  D: [[0, 14.1, 0.2, 10.6, 7, 'v', { r: 3.4, pe: 0.8, n: 2, w: 2.7, ow: [1, 1.5], k: [[5, 5], [9, 5]] }], [14, 43.8, 2.4, 10, 3.9, 's', { r: 2.6, w: 3, ow: [1.4, 1.6], k: [[30, 6]] }]], K: [[14.1, 43.8, 0.2, 2.5, 3.2, 'p', { c: 0x74503f, st: 0xd9cba2, k: 3.6, dy: 0.7 }]], T: [['N', 7, 4.05, 0.2, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
