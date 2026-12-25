// Zlaté Moravce: biela poschodová budova so stredným štítom, tmavou valbovou strechou a dlhou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zmoravce = blok({
  nazov: 'Zlaté Moravce', p: [183766203, 483856619], os: [0.35088, -0.93642], podlazia: 2,
  skryte: [[180.1, -4.8]],
  obrys: [[46.0, 8.1], [36.1, 8.1], [36.0, 11.0], [29.6, 11.0], [27.5, 11.0], [27.5, 8.2], [9.2, 8.2], [9.2, 11.1], [-0.0, 11.2], [0.1, 7.6], [0.1, 0.0], [29.3, 0.0], [46.0, 0.0]],
st: { OM: 0xefede4, SOK: 0x6b5a50, vs: 1, RAM: 0x5a4a42, KR: 0x57504c, LEM: 0x3f3632 }, dl: 5.2,
  D: [[0, 46, 0, 8.2, 7.2, 'v', { r: 2.8, w: 2.8, k: [[10, 4], [35, 4]] }], [0, 9.2, 8.2, 11.1, 4, 'p'], [27.5, 36.1, 8.2, 11, 4, 'p']],
  Q: [[17.4, 28.6, 'N', 7.4, 3.4, 4], [14, 24, 'S', 7.4, 3.4, 4]], K: [[-0.4, 46.4, -3.6, 0, 3.3, 'p', { c: 0x7a4038, st: 0xd9d3c4, k: 3.6 }]], T: [['N', 23, 4.5, -0.75, 6]],
});
