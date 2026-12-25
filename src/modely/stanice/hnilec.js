// Hnilec: ružovobéžová prízemná stanica s tmavočervenou valbovou strechou a krytou drevenou čakárňou na konci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hnilec = blok({
  nazov: 'Hnilec', p: [205007228, 488305474], os: [-0.05562, 0.99845], podlazia: 1,
  obrys: [[0.1, 0.0], [19.1, 0.0], [19.0, 8.3], [13.7, 8.3], [13.7, 10.7], [3.3, 10.6], [3.3, 8.0], [-0.0, 8.0]],
st: { OM: 0xe0c8a8, SOK: 0xa08a78, vs: 0.8, RAM: 0xe6e2d6, KR: 0x8f3a36, LEM: 0x57282a, DR: 0x57302a, KM: 0x9a4a40 }, dl: 5.8,
  D: [[0, 14, 0, 8.2, 3.7, 'v', { r: 2.7, h1: 0.1, w: 2.7, k: [[6, 4], [10, 5]] }], [14, 19.1, 2.6, 8.3, 3.7, 'v', { r: 2.7, h0: 0.1, w: 2.4 }], [3.3, 13.7, 8.2, 10.7, 3.2, 'p']], K: [[14, 19.1, 0, 2.7, 3.2, 'p', { c: 0x8f3a36, st: 0x57302a, k: 2.5, dy: 0.5 }]], T: [['N', 9, 3.3, -0.62, 3], ['V', 5.6, 3.2, 19.75, 3]],
});
