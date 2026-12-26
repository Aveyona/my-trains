// Kendice: biela stanica s vysokou hnedou polvalbovou strechou a dvoma komínmi.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const kendice = blok({
  nazov: 'Kendice', p: [212475591, 489266490], os: [-0.02017, -0.99980], podlazia: 1,
  obrys: [[0, 0], [11, 0], [11, 9], [0, 9]],
st: { OM: 0xeae8e2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 11, 0, 9, 3.8, 'v', { r: 3.8, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[3.7, 5.0], [7.3, 5.0]] }]],  T: [['N', 6.9, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
