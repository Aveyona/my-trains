// Orlov: biela poschodová stanica s hnedou valbovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const orlov = blok({
  nazov: 'Orlov', p: [208705285, 492803991], os: [-0.58854, 0.80847], podlazia: 2,
  obrys: [[0, 0], [18, 0], [18, 10], [0, 10]],
st: { OM: 0xe9e7e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4e44, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 18, 0, 10, 6.6, 'v', { r: 2.9, w: 2.9, ow: [1.1, 1.6], pe: 0.7, n: 2, k: [[6.0, 5.5], [12.0, 5.5]] }]],  T: [['N', 11.3, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
