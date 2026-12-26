// Maťovce: sivá trojpodlažná budova stanice s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const matovce = blok({
  nazov: 'Maťovce', p: [221225180, 485569219], os: [-0.97556, 0.21974], podlazia: 3,
  obrys: [[0, 0], [20, 0], [20, 11], [0, 11]],
st: { OM: 0xb5b2aa, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 20, 0, 11, 9.8, 'p', { w: 2.9, ow: [1.1, 1.6], n: 3 }]],  T: [['N', 12.6, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
