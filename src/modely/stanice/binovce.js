// Bíňovce: sivá poschodová kocka a krytá čakáreň s červenými stĺpmi, obe s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const binovce = blok({
  nazov: 'Bíňovce', p: [174728104, 485012244], os: [-0.34560, -0.93838], podlazia: 2,
  obrys: [[19.9, 0.1], [19.8, 9.7], [13.3, 9.7], [13.3, 8.8], [0.0, 8.8], [0.1, 2.2], [13.3, 2.1], [13.3, 0.0]],
st: { OM: 0xc6c2b8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x57443a, LEM: 0x9a958a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3, lampy: 0,
  D: [[13.3, 19.9, 0, 9.7, 6.8, 'p', { w: 2.9, ow: [1.4, 1.3], n: 2, lh: 0.35, k: [[15, 8]] }], [0, 13.4, 2.2, 8.8, 3.7, 'p', { w: 2.9, ow: [1.4, 1.3], dv: 2 }]], K: [[0, 13.3, 0.2, 2.3, 3.3, 'k', { l: 0x57443a, c: 0x8a867d, pod: 0xb5ae9e, st: 0x8a3a34, zs: 0.7, k: 3.5, h: 0.45 }]], T: [['N', 16.6, 4, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
