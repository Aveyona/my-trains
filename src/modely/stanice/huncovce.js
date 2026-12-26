// Huncovce: svetlá prízemná stanica s hnedou valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const huncovce = blok({
  nazov: 'Huncovce', p: [203748432, 491211385], os: [0.86135, -0.50801], podlazia: 1,
  obrys: [[0, 0], [14, 0], [14, 8], [0, 8]],
st: { OM: 0xe2dac4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745046, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 14, 0, 8, 3.8, 'v', { r: 2.3, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[7.0, 4.4]] }]],  T: [['N', 8.8, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
