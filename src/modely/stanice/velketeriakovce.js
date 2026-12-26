// Veľké Teriakovce: malá svetlá zastávka so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const velketeriakovce = blok({
  nazov: 'Veľké Teriakovce', p: [199734173, 484373180], os: [-0.41676, -0.90902], podlazia: 1,
  obrys: [[5.6, 8.4], [0.1, 8.4], [-0.0, 0.0], [5.5, -0.0]],
st: { OM: 0xe0d8c0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.0, lampy: 0,
  D: [[0, 5.6, 0, 8.4, 3.8, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[2.8, 4.6]], dv: 2 }]],  T: [['N', 2.8, 3.15, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
