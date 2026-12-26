// Ludanice: biela stanica s poschodovým stredom a štítom, ukrytá za smrekmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ludanice = blok({
  nazov: 'Ludanice', p: [181189579, 485041918], os: [0.35854, -0.93351], podlazia: 2,
  obrys: [[0.3, 0.6], [4.5, 0.8], [4.6, 0.0], [11.2, 0.0], [11.3, 0.7], [15.6, 0.6], [15.5, 10.2], [10.9, 10.1], [10.8, 10.7], [4.3, 10.6], [4.4, 9.9], [-0.0, 9.7]],
st: { OM: 0xe9e6da, SOK: 0x8a857a, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4c, LEM: 0x57382c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.6,
  D: [[0, 15.6, 0.7, 10, 6, 's', { r: 2.6, n: 2, w: 2.6, ow: [1, 1.4], k: [[4, 5]] }]], Q: [[4.5, 11.2, 'N', 6.6, 2.1, 5, { n: 2, m: 3 }], [4.4, 10.9, 'S', 6.6, 2.1, 5, { n: 2, m: 3 }]], T: [['N', 7.85, 4.05, -0.05, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
