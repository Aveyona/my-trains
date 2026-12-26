// Slančík ŠRT: biela nízka prevádzková budova s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const slanciksrt = blok({
  nazov: 'Slančík ŠRT', p: [214752570, 486665821], os: [0.83371, 0.55220], podlazia: 1,
  obrys: [[0, 0], [20, 0], [20, 9], [0, 9]],
st: { OM: 0xe6e4de, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 20, 0, 9, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 12.6, 3.4, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
