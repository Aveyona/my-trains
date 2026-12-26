// Nedožery: biela prízemná zastávka s hnedou strechou v záhrade.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const nedozery = blok({
  nazov: 'Nedožery', p: [186455051, 488155020], os: [-0.09252, 0.99571], podlazia: 1,
  obrys: [[0.3, 11.0], [-0.0, 0.4], [6.1, -0.0], [6.7, 11.0]],
st: { OM: 0xe9e7e0, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x745246, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 2, lampy: 0,
  D: [[0.2, 6.5, 0, 11, 3.8, 'q', { r: 2.1, w: 2.8, ow: [1, 1.6], k: [[3, 5]] }]], T: [['N', 3.35, 3.6, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
