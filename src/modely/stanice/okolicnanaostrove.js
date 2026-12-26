// Okoličná na Ostrove: žltá dlhá prízemná stanica s hnedou strechou, troma komínmi a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const okolicnanaostrove = blok({
  nazov: 'Okoličná na Ostrove', p: [179007520, 477929236], os: [0.90779, 0.41942], podlazia: 1,
  obrys: [[0, 0], [20, 0], [20, 7], [0, 7]],
st: { OM: 0xe4cf98, SOK: 0x6b4a50, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 20, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[5.0, 3.9], [10.0, 3.9], [15.0, 3.9]] }]],  T: [['N', 12.6, 3.15, 0, 3.8]],
});
