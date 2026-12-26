// Bystré: biela stanica s hnedou stanovou strechou, dvoma komínmi a krytou verandou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const bystre = blok({
  nazov: 'Bystré', p: [215425560, 490033194], os: [-0.87841, -0.47791], podlazia: 1,
  obrys: [[0, 0], [16, 0], [16, 9], [0, 9]],
st: { OM: 0xe9e6de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b584e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 16, 1.7, 9, 3.8, 'v', { r: 2.1, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[5.3, 5.7], [10.7, 5.7]] }]], K: [[5.6, 12.0, -0.1, 1.8, 3.0, 'p', { c: 0x6b584e, st: 0x57443a, k: 2.8, dy: 0.45 }]], T: [['N', 8.8, 2.95, -0.05, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
