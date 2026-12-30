// Brodské: broskyňová stanica s oranžovou mansardovou strechou: poschodové priečelie, dlhé krídlo a krajný pavilón.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brodske = blok({
  nazov: 'Brodské', p: [170226721, 486926832], os: [0.46009, 0.88787], podlazia: 2,
  obrys: [[17.7, 0.3], [17.7, 4.0], [35.2, 4.0], [35.2, 0.0], [40.9, -0.0], [40.9, 11.7], [35.2, 11.7], [35.2, 11.3], [17.7, 11.3], [17.7, 11.8], [13.0, 11.8], [13.0, 12.5], [4.2, 12.5], [4.2, 11.7], [-0.0, 11.7], [0.0, 0.3]],
st: { OM: 0xe2b886, SOK: 0x8a6a54, vs: 0.6, RAM: 0xeae2d2, KR: 0xa85634, LEM: 0x57342a, DR: 0x57382c, KM: 0xa86a50 }, dl: 5,
  D: [[0, 17.7, 0.3, 12, 7.9, 'v', { r: 5.2, pe: 0.7, n: 2, w: 2.9, ow: [1.1, 1.7], k: [[5, 7], [13, 7]] }], [17.6, 35.3, 4, 11.3, 4.1, 's', { r: 2.7, w: 3, ow: [1.1, 1.8] }], [35.2, 40.9, 0, 11.7, 4.2, 'q', { r: 2.8, w: 2.7, ow: [1.1, 1.8] }]], Q: [[4.8, 12.6, 'N', 8.5, 3.4, 6, { n: 2, m: 3 }]], K: [[17.7, 35.2, 1.4, 4.1, 3.3, 'p', { c: 0xa85634, st: 0x57382c, k: 3.5, dy: 0.7 }]], T: [['V', 6, 3.6, 40.9, 3.4], ['N', 8.7, 4.05, -0.45, 3.4]],
});
