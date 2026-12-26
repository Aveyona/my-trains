// Nosice: sivobéžová stanica: poschodová kocka a nízka krytá časť.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const nosice = blok({
  nazov: 'Nosice', p: [183540194, 491331686], os: [0.99815, -0.06081], podlazia: 2,
  obrys: [[0, 0], [24, 0], [24, 8], [0, 8]],
st: { OM: 0xc4bcac, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[14.4, 24, 0, 8, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }], [0, 14.5, 1.0, 8, 3.6, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 20.4, 3.7, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
