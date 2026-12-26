// Somotor: dlhá biela prízemná stanica so sivohnedou strechou a vyššou valbovou časťou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const somotor = blok({
  nazov: 'Somotor', p: [218090899, 483897722], os: [-0.99659, 0.08251], podlazia: 1,
  obrys: [[0.0, 0.0], [39.3, 0.0], [39.4, 12.6], [-0.0, 12.6]],
st: { OM: 0xe0ddd2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x746860, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[9, 39.3, 0, 12.6, 4, 'v', { r: 3.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 5, k: [[20, 6], [30, 6]] }], [0, 9.2, -0.3, 12.6, 5.2, 'v', { r: 2.8, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[4.5, 6]] }]], T: [['N', 26, 3.4, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
