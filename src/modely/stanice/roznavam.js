// Rožňava mesto: biela prízemná zastávka s červenohnedou valbovou strechou a hlbokou verandou na tmavočervených stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const roznavam = blok({
  nazov: 'Rožňava mesto', p: [205197117, 486600539], os: [-0.16040, -0.98705], podlazia: 1,
  obrys: [[0.0, -0.0], [9.7, 0.1], [9.5, 2.8], [23.5, 2.8], [23.5, 11.2], [14.8, 11.0], [14.8, 9.0], [-0.0, 8.4]],
st: { OM: 0xe9e7e0, SOK: 0xa89a8a, vs: 0.6, RAM: 0x6b332c, KR: 0x8f5444, LEM: 0x4a2c26, DR: 0x6b332c, KM: 0xb5a08c }, dl: 1.7,
  D: [[0, 9.7, 0.1, 8.6, 3.8, 'v', { r: 2.8, h0: 1.4, w: 2.8 }], [9.7, 23.5, 2.8, 11.1, 3.8, 'v', { r: 2.8, h0: 0, w: 2.8, k: [[15, 7]] }]], K: [[9.7, 23.5, 0, 2.9, 3.1, 'p', { c: 0x8f5444, st: 0x7a332c, k: 3.2, dy: 0.6 }]], T: [['V', 6.9, 3.4, 23.5, 3.6]],
});
