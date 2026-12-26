// Zbehy obec: svetlá prízemná zastávka s hnedou stanovou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zbehyo = blok({
  nazov: 'Zbehy obec', p: [180134995, 483670111], os: [-0.40938, -0.91236], podlazia: 1,
  obrys: [[0.0, 9.4], [0.3, 0.0], [11.2, -0.0], [11.4, 9.1]],
st: { OM: 0xdcd6c8, SOK: 0x9a7a64, vs: 0.6, RAM: 0x57443a, KR: 0x6b504a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[0, 11.3, 0, 9.3, 3.9, 'v', { r: 3, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[6, 5]] }]], T: [['N', 8, 3.2, 0, 1.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
