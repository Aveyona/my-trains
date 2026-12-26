// Porúbka: biely domček s červenou strechou a stredným štítom, pri ňom zastávka.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const porubka = blok({
  nazov: 'Porúbka', p: [187281193, 491499155], os: [0.55382, 0.83264], podlazia: 1,
  obrys: [[12.5, 8.0], [12.5, 11.4], [7.1, 11.4], [7.1, 7.9], [0.0, 7.9], [0.0, 1.7], [1.7, 1.7], [1.7, 0.0], [3.1, 0.0], [3.1, 1.8], [17.4, 1.8], [17.4, 8.0]],
st: { OM: 0xe9e8e2, SOK: 0xa8a49a, vs: 0.5, RAM: 0x7a4a34, KR: 0x963432, LEM: 0x8a302c, DR: 0x6b4030, KM: 0xc9b8a0 }, dl: 2.4,
  D: [[0, 17.4, 1.8, 7.9, 4.1, 's', { r: 2.8, w: 2.8, k: [[3.6, 5]] }]], Q: [[7.1, 12.5, 'S', 4, 2.9, 5, { n: 1, m: 2 }]], T: [['N', 8.7, 3.15, 1.8, 3]],
});
