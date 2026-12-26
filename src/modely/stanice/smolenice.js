// Smolenice: žltá poschodová stanica so štítom ku koľaji, hnedou strechou a nízkym bočným krídlom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const smolenice = blok({
  nazov: 'Smolenice', p: [174555154, 485203844], os: [-0.35789, -0.93376], podlazia: 2,
  obrys: [[0.0, 11.3], [0.0, 0.0], [2.5, 0.0], [6.2, 0.0], [14.1, 0.0], [14.1, 2.1], [20.0, 2.1], [20.0, 11.0], [15.9, 11.0], [15.9, 14.0], [5.0, 14.0], [5.0, 11.3]],
st: { OM: 0xe2cb8c, SOK: 0xa8a090, vs: 0.6, RAM: 0xe6e4dc, KR: 0x74483c, LEM: 0x57342a, DR: 0x6b3a30, KM: 0x8a4438 }, dl: 2.2,
  D: [[0, 14.1, 0, 12, 7, 's', { r: 3.3, n: 2, w: 3, ow: [1.1, 1.7], k: [[11, 7]] }], [14, 20, 2.1, 11, 3.4, 'p', { w: 2.9 }]], Q: [[4.6, 11.6, 'N', 7, 3, 6, { n: 2, m: 3 }], [5, 12, 'S', 7, 3, 5, { n: 2, m: 3 }]], T: [['N', 8.1, 4.05, -0.75, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 5.5, 5.6, 0, 2.6]],
});
