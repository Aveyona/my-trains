// Rožkovany: malá ružovkastá zastávka so sivou stanovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const rozkovany = blok({
  nazov: 'Rožkovany', p: [209933509, 491432526], os: [-0.94575, -0.32490], podlazia: 1,
  obrys: [[0, 0], [6, 0], [6, 6], [0, 6]],
st: { OM: 0xd3bcb0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6f6862, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6, 0, 6, 3.4, 'v', { r: 2, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[3.0, 3.3]], dv: 2 }]],  T: [['N', 3.0, 2.75, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
