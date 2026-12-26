// Dlhé nad Cirochou: biela prízemná stanica so štítom ku koľaji a krytým vchodom pod červenou strieškou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dlhenc = blok({
  nazov: 'Dlhé nad Cirochou', p: [220545745, 489547970], os: [-0.89934, 0.43726], podlazia: 1,
  obrys: [[10.7, 12.8], [0.0, 12.8], [0.1, 0.0], [5.2, 0.0], [5.2, 1.6], [8.7, 1.6], [8.7, 6.9], [10.8, 6.8]],
st: { OM: 0xe9e6dd, SOK: 0x8a7a70, vs: 0.6, RAM: 0x7a3434, KR: 0x7e5a4c, LEM: 0x7a302c, DR: 0x7a302c, KM: 0xb5684a }, dl: 3,
  D: [[0, 10.7, 1.6, 12.8, 4.3, 'q', { r: 3.4, w: 2.8, ow: [1.1, 1.7], k: [[3, 8]] }]], K: [[0.8, 8.7, 0, 1.7, 3, 'p', { c: 0x8a3c34, st: 0xd9d4c8, k: 2.6, dy: 0.5 }]], T: [['N', 5.35, 4.5, 1.6, 3.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
