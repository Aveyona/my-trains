// Radzovce: sivá poschodová stanica s oranžovohnedou strechou a dlhým nízkym krídlom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const radzovce = blok({
  nazov: 'Radzovce', p: [198307121, 482200528], os: [0.16872, -0.98566], podlazia: 2,
  obrys: [[0, 0], [24, 0], [24, 9], [0, 9]],
st: { OM: 0xa8a498, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0xa0583f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[12.0, 24, 0, 9, 6.6, 'v', { r: 2.6, w: 2.9, ow: [1.1, 1.6], pe: 0.7, n: 2, k: [[18.0, 5.0]] }], [0, 12.1, 1.1, 9, 3.7, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 19.6, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
