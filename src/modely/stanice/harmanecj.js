// Harmanec jaskyňa: oranžovožltá stanica: poschodová časť s valbovou strechou a dlhé prízemné krídlo s podstienkom na drevených stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const harmanecj = blok({
  nazov: 'Harmanec jaskyňa', p: [190339753, 488227005], os: [0.81773, 0.57561], podlazia: 2,
  obrys: [[10.9, 2.5], [10.9, 0.0], [27.7, -0.0], [27.7, 3.1], [42.1, 3.1], [42.1, 9.6], [11.0, 9.6], [11.0, 17.6], [0.0, 17.6], [0.0, 2.5]],
st: { OM: 0xeab868, SOK: 0x7d8086, vs: 0.8, RAM: 0x57443a, KR: 0xb0583c, LEM: 0x57382c, DR: 0xd9d4c4, KM: 0xa85a44 }, dl: 3.6,
  D: [[0, 11, 2.5, 17.6, 7.2, 'v', { r: 3, w: 2.8, k: [[5, 9], [7, 11]] }], [11, 42.1, 3.1, 9.6, 3.7, 'v', { r: 2.6, h0: 0.2, w: 2.9, k: [[36, 6]] }]], K: [[11, 27.7, 0, 3.2, 3.2, 'p', { c: 0xb0583c, st: 0x57392c, k: 3, dy: 0.7 }]], T: [['N', 5.5, 3.75, 2.5, 6, undefined, { bg: '#3a332c', fg: '#e9d9b0' }], ['V', 6.3, 3.3, 42.75, 4.6, undefined, { bg: '#3a332c', fg: '#e9d9b0' }], ['Z', 10, 3.75, 0, 5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
