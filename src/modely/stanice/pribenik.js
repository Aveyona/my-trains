// Pribeník: dlhá krémová prízemná stanica s nízkou hnedou strechou, stĺpovým podlubím a poschodovou časťou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pribenik = blok({
  nazov: 'Pribeník', p: [219994719, 483998138], os: [-0.89721, 0.44160], podlazia: 1,
  obrys: [[0.0, 13.2], [0.0, 1.9], [9.1, 1.9], [9.1, 0.1], [13.6, -0.0], [13.6, 1.8], [21.7, 1.8], [21.7, 1.3], [32.6, 1.4], [32.6, 1.8], [63.9, 1.8], [64.0, 13.2], [32.5, 13.2], [32.5, 13.7]],
st: { OM: 0xe2dac4, SOK: 0x8f8674, vs: 0.6, RAM: 0x6b4a3a, KR: 0x7a5c4c, LEM: 0x57382c, DR: 0x57382c, KM: 0xb5a898 }, dl: 5,
  D: [[0, 21.7, 1.9, 13.2, 6.6, 'v', { r: 2.5, pe: 0.6, n: 2, w: 3, ow: [1.2, 1.5], k: [[6, 7], [15, 7]] }], [21.6, 63.9, 4.2, 13.3, 4, 'v', { r: 2.4, h0: 0.1, pe: 0.5, w: 3.1, ow: [1.4, 1.6], dv: 4, k: [[35, 8], [52, 8]] }]], K: [[21.7, 63.9, 1.3, 4.3, 3.3, 'p', { c: 0x7a5c4c, st: 0xd9d0ba, k: 3.8, dy: 0.7 }]], T: [['N', 43, 3.25, 1.25, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
