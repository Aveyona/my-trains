// Kochanovce: biela hranatá zastávka s plochou strechou a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const kochanovce = blok({
  nazov: 'Kochanovce', p: [219454583, 489534897], os: [0.09120, -0.99583], podlazia: 1,
  skryte: [[52.5, -79.8]],
  obrys: [[0, 0], [10, 0], [10, 6], [0, 6]],
st: { OM: 0xeceae2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a4a3c, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 10, 0, 6, 4, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 6.3, 3.6, 0, 2.0]],
});
