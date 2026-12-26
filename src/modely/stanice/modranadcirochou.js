// Modra nad Cirochou: biela zastávka so štítom, červeným lemom a sivou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const modranadcirochou = blok({
  nazov: 'Modra nad Cirochou', p: [220345530, 489476812], os: [0.78089, -0.62467], podlazia: 1,
  obrys: [[0, 0], [6.5, 0], [6.5, 8], [0, 8]],
st: { OM: 0xe9e7e2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a302c, KR: 0x6b645e, LEM: 0x9a3a34, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 6.5, 0, 8, 3.8, 'q', { r: 1.9, w: 2.9, ow: [1.1, 1.5], k: [[3.6, 4.4]], dv: 3 }]],  T: [['N', 3.2, 3.65, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
