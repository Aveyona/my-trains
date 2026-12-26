// Monastyr: biela nízka zastávka s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const monastyr = blok({
  nazov: 'Monastyr', p: [218949290, 492284536], os: [0.38630, -0.92237], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 5], [0, 5]],
st: { OM: 0xe9e6de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 5, 3.3, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 5.7, 2.9, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
