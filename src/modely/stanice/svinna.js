// Svinná: biela prízemná stanica so širokým štítom ku koľaji a tmavočervenou drevenou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const svinna = blok({
  nazov: 'Svinná', p: [181726591, 487810099], os: [-0.83357, -0.55242], podlazia: 1,
  obrys: [[0.1, 11.0], [0.0, 7.6], [5.0, 7.4], [4.7, 3.0], [7.6, 2.6], [7.4, 0.1], [21.4, 0.0], [21.2, 11.0]],
st: { OM: 0xe9e7e0, SOK: 0x57504c, vs: 0.6, RAM: 0x3a3432, KR: 0x7e5248, LEM: 0x57302a, DR: 0x3a302c, KM: 0x9a5444 }, dl: 3.4,
  D: [[9.4, 21.3, 0, 11, 4.3, 'q', { r: 3.3, w: 2.8, ow: [1.1, 1.8], k: [[12, 7]] }], [4.8, 9.5, 2.8, 11, 3.8, 's', { r: 2, w: 2.6, c: 0x7a3a34 }], [0, 4.9, 7.5, 11, 3.2, 'p', { w: 2.6, dv: 0 }]], T: [['N', 15.35, 4.4, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
