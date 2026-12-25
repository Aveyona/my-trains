// Medzilaborce: svetlá poschodová budova s vysokou sivou valbovou strechou a otvoreným stĺporadím pri koľajach.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const medzilaborce = blok({
  nazov: 'Medzilaborce', p: [219057050, 492611619], os: [-0.42140, -0.90688], podlazia: 2,
  obrys: [[-0.0, 15.9], [0.0, -0.0], [10.6, 0.0], [74.6, 0.0], [74.5, 1.7], [93.6, 1.7], [93.6, 15.9], [13.5, 15.9], [13.5, 16.9], [10.5, 16.9], [9.1, 16.9], [9.1, 15.9]],
st: { OM: 0xe9e4d0, SOK: 0x9a9484, RAM: 0x5a4c40, KR: 0x8d9295, LEM: 0x5f6568 }, dl: 3.1,
  D: [[0, 28, 0, 15.9, 7.2, 'v', { r: 4.8 }], [28, 74.6, 1.8, 15.9, 6.6, 's', { r: 4 }], [74.6, 93.6, 1.7, 15.9, 7.2, 'v', { r: 4.6 }]],
  K: [[28, 74.6, -1.2, 1.8, 3.5, 'k', { l: 0xc9c2ae, st: 0xd9d3c0, zs: -0.6, k: 3.6, rs: 0.2 }]], T: [['N', 14, 4.5, 0, 6], ['N', 51, 3.8, -1.2, 6]],
});
