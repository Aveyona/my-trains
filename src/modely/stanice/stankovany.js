// Stankovany: krémová stanica so štítom, valbovou strechou a červenou drevenou verandou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const stankovany = blok({
  nazov: 'Stankovany', p: [191730943, 491431981], os: [-0.03974, -0.99921], podlazia: 1,
  obrys: [[0, 0], [14, 0], [14, 9], [0, 9]],
st: { OM: 0xe9dfc0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x9a7a62, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 14, 1.7, 9, 3.8, 'v', { r: 3.6, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[7.0, 5.7]] }]], K: [[0, 8.4, -0.1, 1.8, 3.0, 'p', { c: 0x9a7a62, st: 0x9a3a34, k: 2.8, dy: 0.45 }]], T: [['N', 4.2, 2.95, -0.05, 2.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
