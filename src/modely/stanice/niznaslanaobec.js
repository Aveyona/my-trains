// Nižná Slaná obec: sivá stanica so stanovou strechou, dvoma komínmi a krytou verandou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const niznaslanaobec = blok({
  nazov: 'Nižná Slaná obec', p: [204176525, 487247779], os: [-0.34451, -0.93878], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 9], [0, 9]],
st: { OM: 0xa8a298, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57504c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12, 1.7, 9, 3.8, 'v', { r: 2.1, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[4.0, 5.7], [8.0, 5.7]] }]], K: [[0, 6.0, -0.1, 1.8, 3.0, 'p', { c: 0x57504c, st: 0x8a8478, k: 2.8, dy: 0.45 }]], T: [['N', 3.0, 2.95, -0.05, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
