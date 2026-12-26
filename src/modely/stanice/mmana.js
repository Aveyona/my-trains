// Malá Maňa: krémová prízemná stanica s tehlovou strechou, červenými okenicami a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mmana = blok({
  nazov: 'Malá Maňa', p: [182582474, 481363737], os: [0.26812, -0.96339], podlazia: 1,
  obrys: [[-0.0, 0.1], [4.1, 0.4], [4.1, 0.1], [10.2, 0.0], [10.2, 0.3], [14.7, 0.1], [14.7, 5.2], [10.3, 5.2], [10.3, 7.1], [6.6, 7.2], [6.6, 5.7], [4.2, 5.8], [4.3, 5.3], [0.0, 5.3]],
st: { OM: 0xead8b0, SOK: 0x8a7a68, vs: 0.6, RAM: 0x9a3430, KR: 0x8e5a48, LEM: 0x57342a, DR: 0x8a302c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 14.7, 0.7, 5.6, 3.8, 's', { r: 2.1, w: 2.8, ow: [1.1, 1.4], k: [[4, 3.2]] }], [4.2, 10.3, 5.5, 7.1, 3, 'p', { w: 2.6, dv: 0 }]], Q: [[4.1, 10.2, 'N', 3.9, 2.3, 4, { n: 1, m: 2 }]], T: [['N', 7.15, 3.7, 0, 2.6]],
});
