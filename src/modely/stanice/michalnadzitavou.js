// Michal nad Žitavou: žltá nízka zastávka so šikmou strechou a krytým vchodom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const michalnadzitavou = blok({
  nazov: 'Michal nad Žitavou', p: [182818177, 481847027], os: [-0.21210, 0.97725], podlazia: 1,
  skryte: [[14.1, -78.6]],
  obrys: [[0, 0], [11, 0], [11, 7], [0, 7]],
st: { OM: 0xe2c884, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b625a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11, 1.7, 7, 3.8, 's', { r: 1.4, w: 2.9, ow: [1.1, 1.5], k: [[5.5, 4.6]] }]], K: [[0, 4.4, -0.1, 1.8, 3.0, 'p', { c: 0x6b625a, st: 0x57443a, k: 2.8, dy: 0.45 }]], T: [['N', 2.2, 2.95, -0.05, 3.6]],
});
