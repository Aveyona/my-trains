// Pašková: malá krémová zastávka s hnedou strechou a dreveným zádverím na boku.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const paskova = blok({
  nazov: 'Pašková', p: [203880032, 485920842], os: [0.47565, 0.87964], podlazia: 1,
  obrys: [[0.0, 3.1], [2.0, 3.1], [2.0, 0.0], [9.3, 0.0], [9.2, 7.6], [1.8, 7.6], [1.8, 6.2], [0.0, 6.2]],
st: { OM: 0xe2d3b4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x75584a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[1.9, 9.3, 0, 7.6, 3.9, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], k: [[5.5, 3.8]] }], [0, 2, 3.1, 6.2, 2.6, 'p', { c: 0x4a3830, dv: 0 }]], T: [['N', 5.6, 3.3, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
