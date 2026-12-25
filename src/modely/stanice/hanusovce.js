// Hanušovce nad Topľou: biely poschodový dom s oranžovou stanovou strechou a dlhá prízemná časť s krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hanusovce = blok({
  nazov: 'Hanušovce nad Topľou', p: [215201004, 490187914], os: [-0.39200, -0.91996], podlazia: 2,
  obrys: [[35.0, 12.1], [23.9, 12.0], [24.0, 9.8], [-0.0, 10.0], [0.4, 0.0], [35.0, 0.0]],
st: { OM: 0xeceae2, SOK: 0x8a867c, RAM: 0x5a463c, KR: 0xb8553c, LEM: 0x6b3428, KM: 0x7a6a60 }, dl: 6.2,
  D: [[23.9, 35, 0, 12.1, 7.2, 'v', { r: 2.8, w: 2.6, k: [[28, 6], [31, 6]] }], [0, 23.9, 1.4, 10, 4, 'v', { r: 2.8, h1: 0, w: 2.9 }]], K: [[7, 23.8, -1.2, 1.4, 3.3, 'p', { c: 0xb8553c, st: 0xe3ddd0, k: 3.4 }]], T: [['N', 29.4, 4.5, 0, 5], ['Z', 5.7, 3.7, 0, 4]],
});
