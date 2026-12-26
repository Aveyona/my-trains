// Spišské Tomášovce: biela stanica s hnedou polvalbovou strechou a krytým vchodom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const spissketomasovce = blok({
  nazov: 'Spišské Tomášovce', p: [204743771, 489646993], os: [-0.91000, -0.41461], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 9], [0, 9]],
st: { OM: 0xeae8e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745a4e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 13, 1.7, 9, 3.8, 'v', { r: 3.4, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[6.5, 5.7]] }]], K: [[0, 6.5, -0.1, 1.8, 3.0, 'p', { c: 0x745a4e, st: 0xe4e2da, k: 2.8, dy: 0.45 }]], T: [['N', 3.2, 2.95, -0.05, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
