// Ruskov: sivá poschodová stanica s vysokou hnedou strechou a štyrmi komínmi.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const ruskov = blok({
  nazov: 'Ruskov', p: [214276184, 486724883], os: [-0.64489, 0.76428], podlazia: 2,
  obrys: [[0, 0], [20, 0], [20, 10], [0, 10]],
st: { OM: 0xa8a298, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4a42, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15.0, 0, 10, 6.6, 'v', { r: 3.4, w: 2.9, ow: [1.1, 1.6], pe: 0.7, n: 2, k: [[3.0, 5.5], [6.0, 5.5], [9.0, 5.5], [12.0, 5.5]] }], [14.9, 20, 1.2, 10, 6.2, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 9.4, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
