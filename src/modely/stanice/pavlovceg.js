// Pavlovce: biela prízemná stanica so sivohnedou stanovou strechou a krytou verandou na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pavlovceg = blok({
  nazov: 'Pavlovce', p: [214595812, 490338394], os: [-0.97253, -0.23277], podlazia: 1,
  obrys: [[0.0, -0.0], [4.1, 0.0], [4.2, 4.8], [0.1, 4.8]],
st: { OM: 0xe4e1d8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6f625a, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[7, 18.3, 0, 9.6, 4, 'v', { r: 2.7, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[12, 5]] }], [0, 7.2, 2.4, 9.6, 3.8, 'v', { r: 2.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5] }]], K: [[0, 7, 0, 2.5, 3.1, 'p', { c: 0x6f625a, st: 0x57504a, k: 3, dy: 0.4 }]], T: [['N', 12.6, 3.3, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
