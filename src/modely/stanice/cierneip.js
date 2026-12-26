// Čierne-Polesie: malá biela zastávka s hnedou sedlovou strechou a radom okienok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cierneip = blok({
  nazov: 'Čierne-Polesie', p: [188603818, 495117146], os: [0.99857, -0.05339], podlazia: 1,
  obrys: [[0.0, 0.0], [0.0, 9.8], [10.8, 9.8], [10.8, -0.0]],
st: { OM: 0xeceae4, SOK: 0xb5b0a4, vs: 0.4, RAM: 0xd9d4c8, KR: 0x86685c, LEM: 0x4a332c, DR: 0x57392e, KM: 0xc9c2b6 }, dl: 2.2,
  D: [[0, 10.8, 2, 9.8, 3.3, 's', { r: 2.7, pe: 0.8, w: 2.2, k: [[4.4, 7], [7.4, 7]] }]], K: [[0, 10.8, 0.2, 2.1, 2.7, 'p', { c: 0x86685c, st: 0x57392e, k: 3.4, dy: 0.45 }]], T: [['N', 5.4, 2.75, 0.1, 3.4]],
});
