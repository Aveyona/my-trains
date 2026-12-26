// Vyšná Myšľa: krémová nízka zastávka s plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const vysnamysla = blok({
  nazov: 'Vyšná Myšľa', p: [213826870, 486375315], os: [0.43184, -0.90195], podlazia: 1,
  obrys: [[0, 0], [12, 0], [12, 6], [0, 6]],
st: { OM: 0xe6d8b0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 12, 0, 6, 3.5, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 7.6, 3.1, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
