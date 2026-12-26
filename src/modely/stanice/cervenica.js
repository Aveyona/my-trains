// Červenica: malá sivá zastávka s tmavou stanovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const cervenica = blok({
  nazov: 'Červenica', p: [210252051, 491322406], os: [-0.63081, -0.77594], podlazia: 1,
  obrys: [[0, 0], [7, 0], [7, 7], [0, 7]],
st: { OM: 0xb8b5ae, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f5650, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 7, 0, 7, 3.8, 'v', { r: 2.4, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[3.5, 3.9]], dv: 3 }]],  T: [['N', 3.5, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
