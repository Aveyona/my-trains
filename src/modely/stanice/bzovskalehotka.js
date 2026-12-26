// Bzovská Lehôtka: malá biela zastávka s hnedou stanovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const bzovskalehotka = blok({
  nazov: 'Bzovská Lehôtka', p: [191290489, 484206798], os: [-0.98544, -0.17000], podlazia: 1,
  obrys: [[0, 0], [5.5, 0], [5.5, 5], [0, 5]],
st: { OM: 0xe9e7e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745046, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 5.5, 0, 5, 3.4, 'v', { r: 1.7, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[2.8, 2.8]], dv: 2 }]],  T: [['N', 2.8, 2.75, 0, 3.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
