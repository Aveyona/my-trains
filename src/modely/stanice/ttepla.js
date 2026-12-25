// Trenčianska Teplá: stará krémová budova s dvoma priečnymi štítmi, sivou strechou a dlhou drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ttepla = blok({
  nazov: 'Trenčianska Teplá', p: [181133661, 489372270], os: [0.58444, -0.81143], podlazia: 2,
  obrys: [[73.1, 0.1], [73.0, 11.0], [65.6, 10.9], [65.5, 11.4], [60.0, 11.3], [60.0, 11.8], [47.9, 11.5], [47.8, 11.0], [28.8, 11.0], [25.1, 11.0], [25.0, 11.6], [19.7, 11.5], [19.7, 11.9], [13.0, 11.8], [13.1, 11.3], [-0.0, 11.2], [0.0, 7.1], [0.0, 0.0], [28.7, 0.1]],
st: { OM: 0xe6dcc0, SOK: 0x8f8776, RAM: 0x6b5448, KR: 0x6d655c, LEM: 0x4a3f38 }, dl: 5.5,
  D: [[13, 65.5, 0, 11.2, 7.2, 's', { r: 3.2, k: [[30, 5], [38, 7], [47, 5]] }], [0, 13, 0, 11.2, 4.1, 's', { r: 2.9 }], [65.5, 73.1, 0, 11, 4.1, 's', { r: 2.9 }], [73.1, 116.8, 0.6, 11.4, 3.8, 'p', { c: 0xe0a850 }]],
  Q: [[13.2, 24.6, 'N', 7.4, 3.9, 6], [48.2, 59.8, 'N', 7.4, 3.9, 6], [13.2, 24.6, 'S', 7.4, 3.9, 6], [48.2, 59.8, 'S', 7.4, 3.9, 6]], K: [[-1, 74, -4.4, 0, 3.3, 'p', { c: 0x6a5a50, st: 0x7a4436, k: 3.6 }]], T: [['N', 36.4, 4.5, 0, 5], ['N', 36.4, 3.1, -4.4, 5]],
});
