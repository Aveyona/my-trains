// Hrkovce: malá okrová zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const hrkovce = blok({
  nazov: 'Hrkovce', p: [189090045, 480871856], os: [0.62641, 0.77949], podlazia: 1,
  obrys: [[8.1, 5.6], [0.0, 5.5], [0.1, -0.0], [8.1, 0.0]],
st: { OM: 0xdcc090, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.1, 0, 5.6, 3.8, 's', { r: 1.6, w: 2.9, ow: [1.1, 1.5], k: [[4.0, 3.1]], dv: 3 }]],  T: [['N', 5.1, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
