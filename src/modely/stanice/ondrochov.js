// Ondrochov: krémová stanica so štítom, hnedou strechou a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const ondrochov = blok({
  nazov: 'Ondrochov', p: [181651540, 481215372], os: [-0.07061, -0.99750], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 11], [0, 11]],
st: { OM: 0xe6dab4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f4640, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 11, 3.8, 'q', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[4.9, 6.1]] }]],  T: [['N', 4.5, 3.65, 0, 1.8]],
});
