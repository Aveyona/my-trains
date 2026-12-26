// Mlynárce: biela stanica s hnedou sedlovou strechou a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mlynarce = blok({
  nazov: 'Mlynárce', p: [180397003, 483252206], os: [0.62068, 0.78406], podlazia: 1,
  skryte: [[1.7, 233.2]],
  obrys: [[14.3, 0.1], [14.3, 11.1], [0.2, 11.1], [-0.0, 6.0], [6.5, 6.1], [6.4, -0.0]],
st: { OM: 0xe4e2dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b4a40, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 14.3, 0, 11.1, 3.8, 'q', { r: 3.4, w: 2.9, ow: [1.1, 1.5], k: [[7.6, 6.1]] }]],  T: [['N', 7.2, 3.65, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
