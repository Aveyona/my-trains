// Malé Zálužie: hnedožltá prízemná zastávka s hnedou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const mzaluzie = blok({
  nazov: 'Malé Zálužie', p: [179868481, 484364355], os: [0.22908, 0.97341], podlazia: 1,
  obrys: [[0.0, 6.2], [0.0, 2.2], [2.4, 2.2], [2.4, 0.0], [13.4, -0.0], [13.4, 6.2]],
st: { OM: 0xd9a868, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b5248, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 13.4, 0.6, 6.2, 3.8, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5], k: [[7, 3.4]] }], [2.4, 8, 0, 0.7, 3.2, 'p', { w: 2.9, ow: [1.4, 1.3] }]], T: [['N', 10, 3.2, 0.6, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
