// Ličartovce: svetlá prízemná stanica s plochou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const licartovce = blok({
  nazov: 'Ličartovce', p: [212410438, 488750709], os: [-0.06974, -0.99757], podlazia: 1,
  obrys: [[0, 0], [14, 0], [14, 7], [0, 7]],
st: { OM: 0xd9d4c4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 14, 0, 7, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 8.8, 3.4, 0, 2.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
