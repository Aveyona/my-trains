// Roštár: svetlá prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const rostar = blok({
  nazov: 'Roštár', p: [203531218, 486788596], os: [-0.96138, -0.27521], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 6.5], [0, 6.5]],
st: { OM: 0xdcd4c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745648, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 6.5, 3.8, 's', { r: 1.9, w: 2.9, ow: [1.1, 1.5], k: [[4.5, 3.6]] }]],  T: [['N', 5.7, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
