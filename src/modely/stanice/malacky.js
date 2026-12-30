// Malacky: bielomodrý trojpodlažný dom so štítmi a dlhé nízke krídlo so stredným štítom a verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const malacky = blok({
  nazov: 'Malacky', p: [170230745, 484332499], os: [-0.13464, 0.99090], podlazia: 3,
  obrys: [[0.0, 1.5], [8.6, 1.6], [8.6, 1.0], [14.2, 0.9], [20.2, 0.8], [20.3, 1.2], [38.8, 0.9], [38.8, 0.4], [39.6, 0.4], [41.0, 0.3], [54.9, -0.0], [55.1, 0.5], [59.4, 0.5], [59.7, 9.1], [55.0, 9.2], [55.0, 9.8], [50.6, 9.7], [50.6, 10.3], [43.5, 10.6], [43.5, 10.0], [39.9, 10.0], [20.0, 9.9], [20.1, 10.2], [0.2, 10.2]],
st: { OM: 0xe6ebf0, SOK: 0x5f86b0, vs: 1, RAM: 0x5a7fa5, KR: 0x5f4a40, LEM: 0x3f5f85, DR: 0x4a6f95 }, dl: 3.1,
  D: [[40, 55, 0.2, 9.8, 10, 's', { r: 2.8, w: 2.6 }], [55, 59.6, 0.5, 9.1, 4.2, 's', { r: 2.2 }], [0, 40, 1, 10, 4.2, 's', { r: 2.8, k: [[28, 5]] }], [69.4, 96.3, 0.3, 14.6, 11.1, 'p', { n: 2, c: 0xdfe3e6, pas: 1, w: 2.6 }]],
  Q: [[43.5, 50.6, 'S', 10.2, 2.8], [44, 51, 'N', 10.2, 2.8], [8.6, 20.2, 'N', 4.6, 2.9, 5, { n: 1 }]], K: [[0, 39.8, -2.8, 0.9, 3.1, 'p', { st: 0x4a6f9a, k: 3.6 }]], T: [['N', 14.4, 5.4, 0.25, 4], ['V', 5, 11.7, 55, 3.6]],
});
