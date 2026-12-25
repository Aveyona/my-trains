// Krásna nad Hornádom: biela poschodová budova s hnedou strechou a štítmi, vedľa nej nízke krídlo s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const krasna = blok({
  nazov: 'Krásna nad Hornádom', p: [212963166, 486699713], os: [-0.77227, -0.63530], podlazia: 2,
  obrys: [[30.6, 6.5], [30.6, 13.1], [20.5, 13.0], [19.9, 13.6], [18.1, 13.6], [17.5, 13.1], [9.3, 13.0], [9.3, 14.0], [6.2, 14.0], [6.2, 13.0], [0.6, 13.0], [0.5, 6.2], [0.0, 6.1], [0.0, 5.1], [0.5, 5.2], [0.6, 2.6], [9.6, 2.6], [9.6, -0.0], [16.3, 0.1], [16.2, 2.6], [38.8, 2.6], [38.8, 6.5]],
st: { OM: 0xe9e4d6, SOK: 0x8a867c, vs: 0.8, RAM: 0x57453c, KR: 0x6b4438, LEM: 0x4a2c24 }, dl: 3.6,
  D: [[0.5, 20.4, 2.6, 13, 7.2, 's', { r: 3.6, w: 2.7, k: [[4, 7]] }], [20.4, 38.8, 2.6, 6.6, 4, 'p', { w: 2.8 }], [20.4, 30.6, 6.6, 13, 4, 'p']],
  Q: [[9.4, 16.4, 'N', 7.4, 3.4, 6], [9.4, 16.4, 'S', 7.4, 3.4, 6]], T: [['N', 29, 3.65, 2.6, 6], ['Z', 7.8, 4.8, 0.5, 5]],
});
