// Gánovce: biela stanica s vysokou strmou tmavou strechou a verandou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const ganovce = blok({
  nazov: 'Gánovce', p: [203166946, 490234499], os: [-0.96490, -0.26263], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 8.5], [0, 8.5]],
st: { OM: 0xeceae4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57504c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12, 1.7, 8.5, 3.8, 's', { r: 4.4, w: 2.9, ow: [1.1, 1.5], k: [[6.0, 5.4]] }]], K: [[6.0, 12, -0.1, 1.8, 3.0, 'p', { c: 0x57504c, st: 0xe4e2dc, k: 2.8, dy: 0.45 }]], T: [['N', 9.0, 2.95, -0.05, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
