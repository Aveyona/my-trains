// Vyškovce nad Ipľom: béžová poschodová stanica s hnedou valbovou strechou a prízemným krídlom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const vyskovcenadiplom = blok({
  nazov: 'Vyškovce nad Ipľom', p: [188572108, 480546599], os: [0.99059, 0.13688], podlazia: 2,
  obrys: [[0, 0], [18, 0], [18, 10], [0, 10]],
st: { OM: 0xd9c4a0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 11.7, 0, 10, 6.6, 'v', { r: 2.9, w: 2.9, ow: [1.1, 1.6], pe: 0.7, n: 2, k: [[5.8, 5.5]] }], [11.6, 18, 1.2, 10, 3.6, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 7.4, 3.7, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
