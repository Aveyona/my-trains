// Biskupová: žltá prízemná zastávka s hnedou strechou a dvoma štítmi do pravého uhla.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const biskupova = blok({
  nazov: 'Biskupová', p: [179799555, 484624179], os: [-0.04681, -0.99890], podlazia: 1,
  obrys: [[0.0, 0.0], [10.7, 0.0], [10.7, 12.3], [3.4, 12.3], [3.4, 7.5], [0.0, 7.5]],
st: { OM: 0xe4c98a, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e5a4a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[3.4, 10.7, 0, 12.3, 4.1, 'q', { r: 2.4, w: 2.8, ow: [1, 1.6], k: [[7, 8]] }], [0, 3.5, 0.2, 7.5, 3.9, 's', { r: 2.1, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 7.05, 3.9, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
