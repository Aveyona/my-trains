// Rimavské Zalužany: malá svetlá stanica so sedlovou strechou.
// Fotografia sa nenašla: vzhľad je vymyslený podľa podobných staníc v okolí, pôdorys je z OpenStreetMap.
import { blok } from './bloky.js';

export const rimavskezaluzany = blok({
  nazov: 'Rimavské Zalužany', p: [199403299, 485000638], os: [-0.04995, 0.99875], podlazia: 1,
  obrys: [[9.2, 7.0], [0.0, 7.0], [-0.0, 0.0], [9.2, 0.0]],
st: { OM: 0xdedac8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2.2, lampy: 0,
  D: [[0, 9.2, 0, 7.0, 3.8, 's', { r: 2.0, w: 2.9, ow: [1.1, 1.5], k: [[4.6, 3.9]] }]],  T: [['N', 5.8, 3.15, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
