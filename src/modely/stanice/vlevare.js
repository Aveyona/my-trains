// Veľké Leváre: sivobéžová stanica s tehlovou strechou, štítom ku koľaji a nízkou čakárňou s prístreškom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vlevare = blok({
  nazov: 'Veľké Leváre', p: [170184006, 485092537], os: [0.23527, 0.97193], podlazia: 1,
  skryte: [[-1.9, 1.9]],
  obrys: [[17.9, 9.7], [14.0, 9.7], [14.0, 10.5], [5.7, 10.5], [5.7, 9.8], [-0.0, 9.8], [0.0, 3.8], [0.0, -0.0], [17.9, 0.0]],
st: { OM: 0xd9d4c4, SOK: 0x8a8274, vs: 0.6, RAM: 0x6b4a3a, KR: 0x7c4c3e, LEM: 0x57342a, DR: 0x7a3a30, KM: 0x9a5444 }, dl: 2.5,
  D: [[0, 17.9, 0.2, 9.8, 4.5, 's', { r: 3, w: 3, ow: [1.1, 1.8], k: [[3, 5], [16, 5]] }], [-12.2, 0.1, 3.8, 9.8, 3.6, 'p', { w: 3 }]], Q: [[5.7, 14, 'N', 5.2, 2.8, 5, { n: 1, m: 3 }], [5.7, 14, 'S', 5.2, 2.8, 5, { n: 1, m: 3 }]], K: [[-12.2, 0, 0.6, 3.9, 3.2, 'k', { l: 0x6b655c, c: 0x8a867d, pod: 0xa89a88, st: 0x57443a, zs: 1.1, k: 4 }]], T: [['N', 9.9, 4.25, -0.55, 3.4]],
});
