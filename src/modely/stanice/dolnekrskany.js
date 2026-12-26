// Dolné Krškany: biela nízka stanica s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const dolnekrskany = blok({
  nazov: 'Dolné Krškany', p: [180930522, 482709794], os: [0.30700, 0.95171], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 7], [0, 7]],
st: { OM: 0xe6e4dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 13, 0, 7, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 8.2, 3.4, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
