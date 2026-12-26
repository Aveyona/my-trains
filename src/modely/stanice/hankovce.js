// Hankovce: sivobiela malá čakáreň s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const hankovce = blok({
  nazov: 'Hankovce', p: [219480628, 490260396], os: [0.03712, -0.99931], podlazia: 1,
  obrys: [[0, 0], [7, 0], [7, 5], [0, 5]],
st: { OM: 0xcfccc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 7, 0, 5, 3.2, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 3.5, 2.8, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
