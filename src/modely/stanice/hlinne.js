// Hlinné: biela zastávka s plochou strechou, krytým vchodom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hlinne = blok({
  nazov: 'Hlinné', p: [215840580, 489529400], os: [0.15731, 0.98755], podlazia: 1,
  skryte: [[-93.6, 158.2]],
  obrys: [[0.0, 0.0], [11.1, -0.0], [11.1, 3.7], [6.4, 3.7], [6.4, 5.5], [2.2, 5.5], [2.2, 3.9], [-0.0, 3.9]],
st: { OM: 0xeceae4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 11.1, 1.7, 5.5, 3.8, 'p', { w: 2.9, ow: [1.1, 1.5] }]], K: [[0.0, 6.7, -0.1, 1.8, 3.0, 'p', { c: 0x57504a, st: 0x7a4a38, k: 2.8, dy: 0.45 }]], T: [['N', 3.4, 2.95, -0.05, 1.8]],
});
