// Krásny Brod: krémová zastávka s plochou strechou a krytým schodiskom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const krasnybrod = blok({
  nazov: 'Krásny Brod', p: [219048380, 492421896], os: [0.87109, -0.49112], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 6], [0, 6]],
st: { OM: 0xe2dac0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 1.7, 6, 3.7, 'p', { w: 2.9, ow: [1.1, 1.5] }]], K: [[0, 4.0, -0.1, 1.8, 3.0, 'p', { c: 0x57504a, st: 0x4a4442, k: 2.8, dy: 0.45 }]], T: [['N', 2.0, 2.95, -0.05, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
