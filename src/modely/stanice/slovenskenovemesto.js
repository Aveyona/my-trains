// Slovenské Nové Mesto: dlhá biela prízemná stanica s hnedočervenou strechou a červeným soklom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const slovenskenovemesto = blok({
  nazov: 'Slovenské Nové Mesto', p: [216674861, 484037232], os: [-0.08866, -0.99606], podlazia: 1,
  obrys: [[0, 0], [38, 0], [38, 11], [0, 11]],
st: { OM: 0xe9e6de, SOK: 0x8a3a34, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 38, 0, 11, 3.8, 'v', { r: 3.2, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[9.5, 6.1], [19.0, 6.1], [28.5, 6.1]] }]],  T: [['N', 23.9, 3.15, 0, 4.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
