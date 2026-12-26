// Harmanec: biela prízemná horská stanica s tmavou sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const harmanec = blok({
  nazov: 'Harmanec', p: [190758386, 487973532], os: [0.98973, 0.14293], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 7], [0, 7]],
st: { OM: 0xe4e0d6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 13, 0, 7, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[4.3, 3.9], [8.7, 3.9]] }]],  T: [['N', 8.2, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
