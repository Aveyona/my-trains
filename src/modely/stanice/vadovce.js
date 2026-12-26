// Vaďovce: krémová poschodová stanica s vysokou sivou valbovou strechou a nízkym krídlom s čakárňou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vadovce = blok({
  nazov: 'Vaďovce', p: [177246115, 487313091], os: [-0.25763, 0.96624], podlazia: 2,
  obrys: [[8.8, 6.5], [0.0, 6.6], [0.1, -0.0], [34.6, 0.0], [34.6, 11.4], [25.2, 11.8], [25.1, 11.4], [19.2, 11.3], [19.0, 9.8], [8.8, 9.8]],
st: { OM: 0xe2d2a8, SOK: 0x8f8470, vs: 0.6, RAM: 0x6b4a3a, KR: 0x5c5450, LEM: 0x4a342c, DR: 0x57342a, KM: 0x8a5a4c }, dl: 5,
  D: [[19.1, 34.6, 0, 11.4, 6.9, 'v', { r: 4.6, pe: 0.8, n: 2, w: 2.9, ow: [1.1, 1.6], k: [[24, 6], [30, 6]] }], [0, 19.2, 0.2, 9.8, 3.7, 's', { r: 3.1, w: 3 }]], K: [[2, 18, -1.6, 0.3, 3, 'p', { c: 0x5c5450, st: 0x57382c, k: 4, dy: 0.6 }]], T: [['N', 26.8, 4.05, 0, 3.4]],
});
