// Jesenské: žltá poschodová budova s dlhou červenohnedou verandou na stĺpikoch, vedľa nej nízka budova.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jesenske = blok({
  nazov: 'Jesenské', p: [200623339, 482997568], os: [-0.99977, -0.02138], podlazia: 2,
  obrys: [[45.2, 9.2], [45.2, 15.8], [30.1, 15.8], [30.1, 14.3], [16.2, 14.3], [16.2, 11.6], [7.6, 11.6], [7.6, 9.4], [0.0, 9.4], [-0.0, 3.0], [0.4, 3.0], [0.4, 0.0], [45.2, -0.0]],
st: { OM: 0xeac778, SOK: 0xb5603c, vs: 0.8, RAM: 0xefeadb, KR: 0x7a5648, LEM: 0x57382e, KM: 0xd9d0c0 }, dl: 0.6, dlx: [-2, 47], lampy: 0,
  D: [[4, 36, 3, 13.4, 7, 'v', { r: 2.4, w: 2.8, k: [[8, 8], [30, 7]] }], [36, 45.2, 3, 15.8, 4.1, 'p'], [0, 4, 3, 9.4, 4, 'p'], [60.2, 91, 1, 15.2, 4.4, 'p', { w: 3.4 }]], K: [[0.2, 45.2, 0.1, 3.1, 3.2, 'p', { c: 0x8a4a3c, st: 0x9a4a38, k: 3.6 }]], T: [['N', 20, 5.0, 3, 5], ['N', 22, 3, 0.1, 5]],
});
