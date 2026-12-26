// Čeľovce: dlhá biela nízka stanica s plochou strechou a červenými výplňami okien.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const celovce = blok({
  nazov: 'Čeľovce', p: [216288418, 486133512], os: [-0.84737, -0.53100], podlazia: 1,
  obrys: [[0, 0], [30, 0], [30, 10], [0, 10]],
st: { OM: 0xe6e4de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x9a3a34, KR: 0x57443a, LEM: 0x57342a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 30, 0, 10, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 18.9, 3.4, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
