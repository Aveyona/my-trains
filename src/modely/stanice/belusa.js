// Beluša: žltá poschodová stanica s hnedou strechou a stredným štítom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const belusa = blok({
  nazov: 'Beluša', p: [183194599, 490629016], os: [-0.56873, 0.82252], podlazia: 2,
  skryte: [[-10.9, -0.9], [67.0, -15.3], [67.7, -1.0], [-11.0, -15.5]],
  obrys: [[0, 0], [26, 0], [26, 11], [0, 11]],
st: { OM: 0xe6cf94, SOK: 0x9a8a74, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 26, 0, 11, 6.6, 's', { r: 3.2, w: 2.9, ow: [1.1, 1.6], n: 2, k: [[6.5, 6.1], [13.0, 6.1], [19.5, 6.1]] }]],  Q: [[8.6, 17.4, 'N', 6.6, 2.5, 5, { n: 2, m: 3 }]], T: [['N', 13.0, 3.75, -0.75, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
