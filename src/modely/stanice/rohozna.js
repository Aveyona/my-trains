// Brezno-Rohozná: biela prízemná zastávka s hnedou valbovou strechou a dreveným podstienkom uprostred.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const rohozna = blok({
  nazov: 'Brezno-Rohozná', p: [197089718, 487948920], os: [-0.82323, -0.56770], podlazia: 1,
  obrys: [[0.0, 0.0], [16.1, -0.0], [16.2, 7.6], [8.4, 7.6], [8.4, 9.2], [0.1, 9.3]],
st: { OM: 0xe9e7e0, SOK: 0xa8a294, vs: 0.6, RAM: 0x57443a, KR: 0x8f6650, LEM: 0x4a3228, DR: 0x57342a, KM: 0xa8604a }, dl: 6.8,
  D: [[9.6, 16.1, 0, 7.6, 3.5, 'v', { r: 2.5, h0: 0.1, w: 2.8 }], [0, 5.4, 0, 9.3, 3.5, 'v', { r: 2.5, h1: 0.1, w: 2.8 }], [5.4, 9.6, 2.6, 9, 3.5, 's', { r: 2.5, w: 2, k: [[6.4, 5], [8.4, 5]] }]], K: [[5.4, 9.6, 0.1, 2.7, 3, 'p', { c: 0x8f6650, st: 0x5a3428, k: 2, dy: 0.5 }]], T: [['Z', 4.6, 3.05, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
