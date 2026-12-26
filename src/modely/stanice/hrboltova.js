// Hrboltová: žltá dlhá nízka budova s plochou strechou a červenými oknami.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const hrboltova = blok({
  nazov: 'Hrboltová', p: [192475945, 491001512], os: [-0.93261, -0.36089], podlazia: 1,
  obrys: [[0, 0], [18, 0], [18, 6], [0, 6]],
st: { OM: 0xd9c080, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x9a4438, KR: 0x57443a, LEM: 0x57342a, DR: 0x8a3a34, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 18, 0, 6, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 11.3, 3.4, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
