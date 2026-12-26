// Mokraď: biela prízemná zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const mokrad = blok({
  nazov: 'Mokraď', p: [193085217, 492354949], os: [-0.98337, -0.18164], podlazia: 1,
  obrys: [[0.5, 0.0], [6.5, 0.0], [6.4, 5.6], [8.4, 5.6], [8.3, 9.6], [6.2, 9.6], [6.0, 18.1], [-0.0, 18.0]],
st: { OM: 0xe6e3da, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x74503f, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 8.4, 0, 18.1, 3.8, 's', { r: 3.4, w: 2.9, ow: [1.1, 1.5], k: [[4.2, 10.0]], dv: 3 }]],  T: [['N', 5.3, 3.15, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
