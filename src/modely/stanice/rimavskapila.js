// Rimavská Píla: sivá poschodová stanica s plochou strechou a dreveným krytým schodiskom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const rimavskapila = blok({
  nazov: 'Rimavská Píla', p: [199476814, 486505032], os: [-0.20650, -0.97845], podlazia: 2,
  obrys: [[0, 0], [12, 0], [12, 9], [0, 9]],
st: { OM: 0xc4c0b2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[4.8, 12, 0, 9, 6.6, 'p', { w: 2.9, ow: [1.1, 1.6], n: 2 }], [0, 4.9, 1.1, 9, 3.6, 'p', { w: 2.9, ow: [1.2, 1.3], dv: 3 }]],  T: [['N', 8.4, 3.7, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
