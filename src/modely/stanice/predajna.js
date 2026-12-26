// Predajná: malá biela zastávka so štítom a červenohnedou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const predajna = blok({
  nazov: 'Predajná', p: [194655990, 488071933], os: [0.49172, -0.87075], podlazia: 1,
  obrys: [[0, 0], [5, 0], [5, 6], [0, 6]],
st: { OM: 0xe6e4dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x9a5040, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 5, 0, 6, 3.2, 'q', { r: 1.5, w: 2.9, ow: [1.1, 1.5], dv: 2 }]],  T: [['N', 2.5, 3.05, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
