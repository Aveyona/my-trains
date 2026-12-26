// Moravský Svätý Ján: svetlá prízemná stanica s hnedou sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const moravskysvatyjan = blok({
  nazov: 'Moravský Svätý Ján', p: [170089216, 485874938], os: [-0.26864, 0.96324], podlazia: 1,
  skryte: [[123.2, -19.9], [122.6, -31.8], [109.1, -0.4]],
  obrys: [[0.0, 7.1], [0.0, -0.0], [15.3, -0.0], [15.3, 9.7], [8.8, 9.7], [8.8, 7.1]],
st: { OM: 0xe4dab8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x84503e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15.3, 0, 9.7, 3.8, 's', { r: 2.8, w: 2.9, ow: [1.1, 1.5], k: [[7.7, 5.3]] }]],  T: [['N', 9.6, 3.15, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
