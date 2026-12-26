// Belá nad Cirochou: biela stanica so štítom, hnedou strechou a nižším krídlom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const belanadcirochou = blok({
  nazov: 'Belá nad Cirochou', p: [221029328, 489776730], os: [0.34776, -0.93759], podlazia: 1,
  obrys: [[0, 0], [17, 0], [17, 8.5], [0, 8.5]],
st: { OM: 0xe9e7e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745046, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 17, 0, 8.5, 3.8, 's', { r: 2.5, w: 2.9, ow: [1.1, 1.5], k: [[5.7, 4.7], [11.3, 4.7]] }]],  Q: [[9.4, 16.1, 'N', 3.8, 1.9, 5, { n: 1, m: 2 }]], T: [['N', 12.8, 3.6, -0.75, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
