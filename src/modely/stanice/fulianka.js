// Fulianka: biela stanica so štítom, červeným lemom a červenými oknami.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const fulianka = blok({
  nazov: 'Fulianka', p: [213347087, 490669733], os: [-0.66173, -0.74974], podlazia: 1,
  obrys: [[0, 0], [8, 0], [8, 11], [0, 11]],
st: { OM: 0xeceae6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x8a302c, KR: 0x6b4a40, LEM: 0x9a3a34, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8, 0, 11, 3.8, 'q', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[4.4, 6.1]], dv: 3 }]],  T: [['N', 4.0, 3.65, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
