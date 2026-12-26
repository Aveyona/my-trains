// Budkovce: dlhá biela prízemná stanica s hnedočervenými dverami a nízkou valbovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const budkovce = blok({
  nazov: 'Budkovce', p: [219241797, 486320511], os: [-0.66092, -0.75045], podlazia: 1,
  obrys: [[26.9, 12.2], [21.8, 12.2], [21.8, 14.3], [19.4, 14.3], [19.4, 12.3], [11.1, 12.3], [11.1, 14.1], [7.9, 14.1], [7.9, 12.3], [0.0, 12.3], [0.0, 1.2], [13.5, 1.2], [13.5, -0.0], [17.9, 0.0], [17.9, 1.2], [27.0, 1.2]],
st: { OM: 0xe9e6de, SOK: 0x8a8278, vs: 0.5, RAM: 0x7a3434, KR: 0x9a6e58, LEM: 0x6b3a30, DR: 0x7a3030, KM: 0xc9b8a4 }, dl: 5,
  D: [[0, 27, 1.2, 12.3, 4.1, 'v', { r: 2.7, pe: 0.8, w: 3.1, ow: [1.6, 1.5], dv: 3, k: [[20, 7]] }], [13.5, 17.9, 0, 1.3, 3.3, 'p', { w: 2.2 }]], T: [['N', 8, 3.55, 1.2, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
