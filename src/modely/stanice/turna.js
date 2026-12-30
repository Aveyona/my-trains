// Trenčianska Turná: okrová prízemná stanica so širokým štítom ku koľajam a sivohnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const turna = blok({
  nazov: 'Trenčianska Turná', p: [180193649, 488588621], os: [0.27953, 0.96014], podlazia: 1,
  obrys: [[-0.0, 0.0], [0.3, 12.4], [17.9, 12.4], [17.8, 0.1]],
st: { OM: 0xdc9a3c, SOK: 0x7a5a40, vs: 0.8, RAM: 0x57392c, KR: 0x857a70, LEM: 0x57483e, KM: 0x8a8078 }, dl: 1.3,
  D: [[0, 17.9, 0.7, 12.4, 4.9, 's', { r: 3.2, w: 2.9, k: [[4, 7]] }]], Q: [[7.4, 17.4, 'N', 4.9, 3.2, 6, { n: 1, m: 3 }]], T: [['N', 12.4, 5.3, -0.05, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
