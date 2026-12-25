// Prievidza: biela budova s tmavohnedými strechami a priečnymi štítmi, nízke krídlo a dlhý drevený prístrešok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const prievidza = blok({
  nazov: 'Prievidza', p: [186166789, 487743881], os: [0.51123, -0.85945], podlazia: 2,
  skryte: [[-34.5, -43.4], [19.8, 9.5], [-7.5, -1.6]],
  obrys: [[46.9, 8.0], [38.9, 8.0], [31.7, 8.0], [31.8, 11.0], [23.1, 10.9], [23.1, 8.0], [21.0, 8.1], [18.1, 8.1], [11.2, 8.1], [-0.0, 8.1], [0.1, 1.1], [0.1, 0.0], [4.7, 0.0], [18.0, 0.0], [21.0, 0.0], [23.0, 0.0], [24.2, 0.0], [31.6, 0.0], [38.9, 0.0], [46.8, 0.0]],
st: { OM: 0xefece2, SOK: 0x7a6a5e, vs: 1, RAM: 0x5a4238, KR: 0x6b4438, LEM: 0x4a2f26 }, dl: 4.2,
  D: [[21, 46.9, 0, 8.1, 7, 's', { r: 3, k: [[28, 5]] }], [0, 21, 0, 8.1, 4.1, 's', { r: 2.7 }], [23.1, 31.8, 8.1, 11, 4.1, 'q', { r: 2 }], [-25.9, -10, 0.5, 12.4, 4, 's', { r: 2.8 }]],
  Q: [[36.5, 45.5, 'N', 7.2, 4], [36.5, 45.5, 'S', 7.2, 4, 4]], K: [[-17, 24.2, -4.1, 0.2, 3.3, 'p', { k: 3.7 }]], T: [['N', 41, 4.5, -0.75, 4], ['N', 4, 3.3, -4.1, 4]],
});
