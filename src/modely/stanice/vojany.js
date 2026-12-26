// Vojany: dlhá sivobiela prízemná stanica so sivou sedlovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vojany = blok({
  nazov: 'Vojany', p: [219974815, 485715472], os: [0.93393, 0.35747], podlazia: 1,
  obrys: [[15.7, 3.4], [15.7, 0.0], [28.4, -0.0], [28.4, 11.9], [0.0, 11.9], [0.0, 3.4]],
st: { OM: 0xdedac8, SOK: 0x8a8470, vs: 0.6, RAM: 0x6b5a4a, KR: 0x7e6e64, LEM: 0x57443a, DR: 0x57443a, KM: 0xb5a898 }, dl: 3.4,
  D: [[0, 28.4, 3.4, 11.9, 4, 's', { r: 2.8, pr: 0.6, w: 3, ow: [1.3, 1.5], k: [[9, 7]] }], [15.7, 28.4, 0, 3.6, 3.6, 'p', { w: 3, ow: [1.4, 1.5] }]], T: [['N', 22, 3.2, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
