// Kalná nad Hronom: biela panelová stanica s plochou strechou: poschodová časť s radom okien a nízke krídlo.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kalna = blok({
  nazov: 'Kalná nad Hronom', p: [185167778, 482039590], os: [0.97434, 0.22509], podlazia: 2,
  skryte: [[199.1, 58.2]],
  obrys: [[0.0, 1.8], [11.9, 1.8], [11.9, 0.0], [17.8, 0.0], [17.8, 1.9], [33.0, 1.9], [33.0, 14.4], [11.8, 14.4], [0.0, 14.4]],
st: { OM: 0xe2e2dc, SOK: 0x8f8a80, vs: 0.5, RAM: 0x6b7a84, LEM: 0xc9c8c0, DR: 0x57443a }, dl: 2.5,
  D: [[11.8, 33, 1.9, 14.4, 7.4, 'p', { n: 2, w: 2.9, ow: [1.8, 1.5], lh: 0.5 }], [0, 11.9, 1.8, 14.4, 4.4, 'p', { w: 4, ow: [1.2, 1.1], dv: 0 }], [11.9, 17.8, 0, 2, 3.5, 'p', { w: 2.6, ow: [1.6, 1.5] }]], T: [['N', 26, 4.05, 1.9, 5]],
});
