// Volica: krémová hranatá zastávka s atikou, červenými oknami a plochou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const volica = blok({
  nazov: 'Volica', p: [219133503, 491543128], os: [-0.40205, -0.91562], podlazia: 1,
  obrys: [[0, 0], [7.5, 0], [7.5, 8], [0, 8]],
st: { OM: 0xe6dec4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x9a3a34, KR: 0x57443a, LEM: 0x57342a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 7.5, 0, 8, 4.6, 'p', { w: 2.9, ow: [1.1, 1.5], dv: 3 }]],  T: [['N', 3.8, 4.2, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
