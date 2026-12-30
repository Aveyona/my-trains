// Vojčice: biela prízemná stanica s hnedou stanovou strechou, červenými dverami a stĺpmi verandy.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vojcice = blok({
  nazov: 'Vojčice', p: [216991721, 486802423], os: [-0.26340, -0.96469], podlazia: 1,
  obrys: [[9.4, 1.2], [9.4, -0.0], [13.7, 0.0], [13.7, 1.2], [22.1, 1.2], [22.1, 12.3], [8.9, 12.3], [8.8, 14.2], [5.7, 14.2], [5.8, 12.4], [0.0, 12.3], [0.0, 1.2]],
st: { OM: 0xe9e7e0, SOK: 0x8a5a50, vs: 0.6, RAM: 0x57443a, KR: 0x7e5648, LEM: 0x57342a, DR: 0x9a2e2a, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 22.1, 1.2, 12.3, 4.9, 'v', { r: 3.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[8, 6], [14, 6]] }]], K: [[7, 15.6, -0.3, 1.3, 3.2, 'p', { c: 0x7e5648, st: 0x9a3430, k: 2.4, dy: 0.4 }]], T: [['N', 17, 3.4, 1.2, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
