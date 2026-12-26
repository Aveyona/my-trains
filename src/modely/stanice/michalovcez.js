// Michalovce zastávka: biela zastávka s dvomi kockami a krytou čakárňou na červených stĺpoch.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const michalovcez = blok({
  nazov: 'Michalovce zastávka', p: [218861848, 487290438], os: [0.62672, -0.77924], podlazia: 1,
  obrys: [[0, 0], [14, 0], [14, 5], [0, 5]],
st: { OM: 0xe9e6de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8a5a4a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[4.2, 14, 1.7, 5, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }], [0, 4.3, 0.6, 5, 4.4, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]], K: [[7.6, 14.0, -0.1, 1.8, 3.0, 'p', { c: 0x57504a, st: 0x9a3a34, k: 2.8, dy: 0.45 }]], T: [['N', 10.8, 2.95, -0.05, 3.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
