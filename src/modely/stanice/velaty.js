// Veľaty: žltkastá stanica so štítom, dvoma komínmi a hnedou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const velaty = blok({
  nazov: 'Veľaty', p: [216546232, 485284609], os: [-0.21435, -0.97676], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 13], [0, 13]],
st: { OM: 0xe6d2a4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5a4c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 13, 3.8, 'q', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[3.4, 7.2], [6.4, 7.2]] }]],  T: [['N', 4.5, 3.65, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
