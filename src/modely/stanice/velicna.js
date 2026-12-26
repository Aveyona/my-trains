// Veličná: béžová dlhá prízemná stanica s hnedočervenou strechou pod stromami.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const velicna = blok({
  nazov: 'Veličná', p: [192504252, 492018222], os: [0.95377, -0.30054], podlazia: 1,
  obrys: [[0, 0], [18, 0], [18, 7], [0, 7]],
st: { OM: 0xd3b88c, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 18, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[6.0, 3.9], [12.0, 3.9]] }]],  T: [['N', 11.3, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
