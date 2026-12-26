// Budkovce ŠRT: biela nízka budova s plochou strechou a červenými stĺpmi pri vchode.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const budkovcesrt = blok({
  nazov: 'Budkovce ŠRT', p: [219284915, 486282726], os: [0.55183, 0.83395], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 9], [0, 9]],
st: { OM: 0xe9e7e0, SOK: 0x9a4438, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 12, 1.7, 9, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]], K: [[5.4, 12, -0.1, 1.8, 3.0, 'p', { c: 0x57504a, st: 0x9a3a34, k: 2.8, dy: 0.45 }]], T: [['N', 8.7, 2.95, -0.05, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
