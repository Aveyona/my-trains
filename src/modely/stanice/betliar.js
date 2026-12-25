// Betliar: prízemná bielosivá stanica s dlhou oranžovočervenou strechou a drevenou kôlňou, ďalej od koľají.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const betliar = blok({
  nazov: 'Betliar', p: [205009319, 486991978], os: [-0.67778, -0.73526], podlazia: 1,
  obrys: [[8.1, 8.2], [8.2, 13.0], [2.5, 13.0], [2.4, 8.1], [0.0, 8.2], [0.0, 1.7], [8.9, 1.5], [9.0, 0.0], [11.6, -0.0], [11.6, 1.5], [18.8, 1.5], [18.9, 0.0], [22.2, 0.1], [22.2, 1.4], [23.9, 1.4], [23.8, 8.2]],
st: { OM: 0xe0dccf, SOK: 0x9a8f7c, vs: 0.7, RAM: 0x57443a, KR: 0xb0644a, LEM: 0x6b4034, KM: 0xa8604c }, dl: 1.6,
  D: [[0, 23.9, 1.4, 8.2, 3.7, 's', { r: 2.6, w: 2.9, k: [[7, 4], [12, 5], [18, 5]] }], [2.4, 8.2, 8.2, 13, 3, 'p', { c: 0x6b5442 }]], Q: [[8.9, 11.6, 'N', 3.6, 1, 3, { n: 1, m: 1 }]], T: [['V', 4.8, 4.2, 23.9, 3]],
});
