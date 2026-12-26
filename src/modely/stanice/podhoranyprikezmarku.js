// Podhorany pri Kežmarku: biela prízemná stanica s valbovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, miesto a rozmery sú odhad.
import { blok } from './bloky.js';

export const podhoranyprikezmarku = blok({
  nazov: 'Podhorany pri Kežmarku', p: [204912550, 492311222], os: [0.19734, -0.98034], podlazia: 1,
  obrys: [[0, 0], [13, 0], [13, 8], [0, 8]],
st: { OM: 0xe4e0d4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745046, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 13, 0, 8, 3.8, 'v', { r: 2.3, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[6.5, 4.4]] }]],  T: [['N', 8.2, 3.15, 0, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
