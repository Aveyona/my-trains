// Medzev: sivobiela prízemná stanica so sivou strechou, štítom ku koľaji a tmavým soklom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const medzev = blok({
  nazov: 'Medzev', p: [209037866, 486980199], os: [0.96900, 0.24707], podlazia: 1,
  obrys: [[0.1, 0.0], [31.2, 0.6], [31.2, 9.9], [0.0, 9.9]],
st: { OM: 0xdddcd8, SOK: 0x57504c, vs: 0.8, RAM: 0x57443a, KR: 0x6b635f, LEM: 0x57382c, DR: 0x4a4a5a, KM: 0x9a5a4a }, dl: 2.2,
  D: [[0, 31.2, 0.6, 9.9, 4.3, 's', { r: 3.2, pr: 0.6, w: 3.2, ow: [1.1, 1.6], k: [[6, 5], [13, 5], [26, 5]] }]], Q: [[17, 24.5, 'N', 4.5, 2.9, 5, { n: 1, m: 2 }]], T: [['N', 10, 3.65, 0.6, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['V', 5.2, 4.1, 31.2, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
