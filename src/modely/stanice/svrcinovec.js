// Svrčinovec: svetlá prízemná stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const svrcinovec = blok({
  nazov: 'Svrčinovec', p: [187931836, 494802304], os: [0.80718, -0.59031], podlazia: 1,
  skryte: [[98.9, 157.4]],
  obrys: [[17.7, 8.1], [9.5, 8.0], [9.7, 6.2], [0.0, 6.2], [0.1, 0.9], [9.6, 1.0], [9.5, -0.0], [17.7, 0.1]],
st: { OM: 0xe2dac8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a4a3c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 17.7, 0, 8.1, 3.8, 's', { r: 2.3, w: 2.9, ow: [1.1, 1.5], k: [[8.8, 4.5]] }]],  T: [['N', 11.2, 3.15, 0, 2.0, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
