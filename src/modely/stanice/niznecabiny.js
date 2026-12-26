// Nižné Čabiny: biela stanica so štítom a hnedou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const niznecabiny = blok({
  nazov: 'Nižné Čabiny', p: [219009774, 491727969], os: [-0.40169, -0.91578], podlazia: 1,
  obrys: [[0, 0], [10, 0], [10, 12], [0, 12]],
st: { OM: 0xe9e6da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4a40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 10, 0, 12, 3.8, 'q', { r: 2.9, w: 2.9, ow: [1.1, 1.5], k: [[3.7, 6.6], [7.1, 6.6]] }]],  T: [['N', 5.0, 3.65, 0, 2.4]],
});
