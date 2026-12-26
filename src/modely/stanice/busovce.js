// Bušovce: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const busovce = blok({
  nazov: 'Bušovce', p: [204933593, 492190639], os: [0.07505, 0.99718], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 7.5], [0, 7.5]],
st: { OM: 0xe0d8c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 13, 0, 7.5, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[4.3, 4.1], [8.7, 4.1]] }]],  T: [['N', 8.2, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
