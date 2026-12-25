// Plevník-Drienové: malá biela prízemná zastávka so zelenou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const plevnik = blok({
  nazov: 'Plevník-Drienové', p: [184910043, 491713267], os: [-0.65048, 0.75952], podlazia: 1,
  skryte: [[155.4, -17.5], [155.9, 0.4]],
  obrys: [[12.7, 7.2], [0.1, 7.2], [-0.0, 1.7], [9.3, 1.6], [9.4, 0.1], [12.7, -0.0], [12.6, 1.3], [18.2, 1.5], [18.1, 4.7], [20.4, 4.7], [20.5, 9.8], [17.7, 9.9], [17.8, 8.9], [12.7, 9.0]],
st: { OM: 0xefede5, SOK: 0x8a867c, RAM: 0x5a4a40, KR: 0x4f6b52, LEM: 0x3f5542, KM: 0xe3e1d8 }, dl: 4,
  D: [[0, 18, 1.6, 9, 3.7, 's', { r: 2.6, w: 2.9, k: [[6, 6]] }], [9.4, 12.7, 0.1, 1.7, 3.1, 'p', { w: 2 }], [18, 20.4, 4.7, 9.8, 3, 'p']], T: [['N', 5, 3.3, 1, 3.6], ['Z', 5.3, 4.2, 0, 3.6]],
});
