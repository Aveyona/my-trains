// Lastovce: malá biela zastávka s červeným lemom plochej strechy a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const lastovce = blok({
  nazov: 'Lastovce', p: [216235811, 485336551], os: [-0.98670, 0.16257], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 6], [0, 6]],
st: { OM: 0xeceae6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a302c, KR: 0x57443a, LEM: 0x9a3a34, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 6, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 5.7, 3.4, 0, 1.8]],
});
