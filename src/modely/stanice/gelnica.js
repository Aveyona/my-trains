// Gelnica: prízemná tmavočervená stanica so svetlou plechovou sedlovou strechou a malým vstupným prístavkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gelnica = blok({
  nazov: 'Gelnica', p: [209470477, 488586542], os: [-0.51136, 0.85937], podlazia: 1,
  obrys: [[0.0, 13.4], [-0.0, 2.3], [13.8, 2.3], [13.8, 0.0], [16.9, 0.0], [16.9, 2.3], [23.6, 2.3], [25.4, 2.3], [25.4, 5.5], [25.4, 13.4]],
st: { OM: 0x9a4238, SOK: 0x7d7a72, RAM: 0xf0ede4, KR: 0xb5bcc0, LEM: 0x8f979b, DR: 0x5a2f28 }, dl: 2,
  D: [[0, 25.4, 2.3, 13.4, 5.2, 's', { r: 3.2, w: 2.8, k: [[7, 7], [18, 9]] }]], Q: [[13.4, 17.2, 'N', 4.3, 1.2, 3, { n: 1, m: 1 }]], T: [['N', 7, 3.5, 1.66, 3.4], ['Z', 7.8, 3.7, 0, 3]],
});
