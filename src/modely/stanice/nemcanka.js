// Nemčanka: béžové trojpodlažné stavadlo s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const nemcanka = blok({
  nazov: 'Nemčanka', p: [175647599, 483942519], os: [-0.70360, -0.71060], podlazia: 3,
  skryte: [[-39.2, -216.3]],
  obrys: [[0, 0], [9, 0], [9, 7], [0, 7]],
st: { OM: 0xd3c6a8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 9, 0, 7, 9.8, 'p', { w: 2.9, ow: [1.1, 1.6], n: 3 }]],  T: [['N', 5.7, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
