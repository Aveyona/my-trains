// Myjava: žltý poschodový dom s podlomenicovou strechou, dlhé nízke krídla so sivou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const myjava = blok({
  nazov: 'Myjava', p: [175706838, 487636656], os: [0.29280, 0.95617], podlazia: 2,
  skryte: [[77.1, -166.1]],
  obrys: [[37.8, 6.7], [37.8, 3.5], [37.8, -0.0], [0.0, -0.0], [-0.0, 10.3], [3.0, 10.3], [3.0, 12.0], [9.5, 12.0], [9.5, 10.2], [21.9, 10.2], [21.9, 6.2], [29.2, 6.2], [29.2, 6.9], [37.8, 6.9]],
st: { OM: 0xeadb9a, SOK: 0x8a7f6c, vs: 0.9, RAM: 0x6b4a3a, KR: 0x7d7f7e, LEM: 0x5a4a42, KM: 0x9a8a78 }, dl: 6,
  D: [[0, 15, 0, 10.3, 7.2, 's', { r: 4.2, cs: 0x8a3f38, k: [[4, 4], [11, 6]] }], [15, 56, 0.1, 10.2, 4, 'v', { r: 3, h0: 0, k: [[44, 5]] }], [-17.5, 0, -0.1, 11.4, 3.9, 'p']],
  Q: [[4, 11, 'S', 7.4, 3]], K: [[16, 38, -2.6, 0.1, 3.1, 'p', { k: 3.6 }]], T: [['N', 7.5, 4.5, 0, 3.4], ['Z', 5.1, 5, 0, 3.4]],
});
