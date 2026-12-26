// Holíč nad Moravou: biela poschodová stanica s hnedou strechou, stredným štítom, modrým názvom a tmavou drevenou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const holic = blok({
  nazov: 'Holíč nad Moravou', p: [171502230, 488146480], os: [0.58554, -0.81064], podlazia: 2,
  obrys: [[20.4, 0.0], [20.5, 4.8], [20.6, 9.2], [16.0, 9.2], [16.1, 10.6], [12.8, 10.7], [12.9, 9.2], [0.1, 9.3], [0.0, 0.0]],
st: { OM: 0xe6e4df, SOK: 0x8a7a72, vs: 0.6, RAM: 0x57342a, KR: 0x7a4c40, LEM: 0x4a2f28, DR: 0x57302a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 20.5, 0.6, 9.2, 7.3, 's', { r: 2.7, n: 2, w: 3.1, ow: [1.1, 1.7], k: [[3, 5], [5.5, 5]] }], [20.4, 31.3, 0.6, 4.8, 3.4, 's', { r: 1.4, w: 3, c: 0x4f403a, cs: 0x4f403a }]], Q: [[7.6, 16.2, 'N', 7.3, 2.9, 5, { n: 2, m: 3 }], [8.6, 16.2, 'S', 7.3, 2.8, 5, { n: 2, m: 3 }]], T: [['N', 11.9, 4.1, -0.15, 4.8]],
});
