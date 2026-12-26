// Lipníky: svetlá stanica s plochou strechou a hrubým lemom.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const lipniky = blok({
  nazov: 'Lipníky', p: [214051715, 490489501], os: [0.99109, 0.13320], podlazia: 1,
  obrys: [[0.2, -0.0], [34.8, 0.0], [34.7, 10.3], [0.0, 10.3]],
st: { OM: 0xdcd6c6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x8a4a3c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 34.8, 0, 10.3, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]],  T: [['N', 21.9, 3.4, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
