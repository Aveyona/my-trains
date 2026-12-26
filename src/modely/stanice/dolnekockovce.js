// Dolné Kočkovce: sivobiela nízka zastávka s plochou strechou a krytou čakárňou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const dolnekockovce = blok({
  nazov: 'Dolné Kočkovce', p: [183223224, 490912897], os: [-0.32764, -0.94480], podlazia: 1,
  skryte: [[83.1, -15.3], [-67.4, -1.1], [84.2, -1.4], [-67.0, -15.4]],
  obrys: [[0, 0], [12, 0], [12, 6], [0, 6]],
st: { OM: 0xcfccc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12, 1.7, 6, 3.4, 'p', { w: 2.9, ow: [1.1, 1.5] }]], K: [[0, 8.4, -0.1, 1.8, 2.6, 'p', { c: 0x57504a, st: 0xb5b0a4, k: 2.8, dy: 0.45 }]], T: [['N', 4.2, 2.95, -0.05, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
