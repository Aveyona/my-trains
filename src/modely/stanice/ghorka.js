// Gemerská Hôrka: dlhá biela prízemná stanica s červenou strechou a štítom s modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ghorka = blok({
  nazov: 'Gemerská Hôrka', p: [203854872, 485366073], os: [-0.51119, 0.85946], podlazia: 1,
  obrys: [[39.4, 0.0], [39.4, 8.4], [22.5, 8.4], [22.5, 10.0], [0.0, 10.0], [0.0, 0.0]],
st: { OM: 0xe6e4dc, SOK: 0xa8a297, vs: 0.5, RAM: 0xe9e6dc, KR: 0x9c3438, LEM: 0x8a3030, DR: 0x6b3a2c, KM: 0xb0a89c }, dl: 2.8,
  D: [[0, 39.4, 0, 9, 4.3, 's', { r: 2.9, pe: 0.7, w: 3.2, ow: [1.2, 1.9], k: [[14, 4], [27, 4], [34, 4]] }]], Q: [[0.3, 9.7, 'N', 4.3, 2.8, 5, { m: 3, n: 1 }], [0.3, 9.7, 'S', 4.3, 2.8, 5, { m: 3, n: 1 }]], T: [['N', 5, 5, -0.75, 4.4], ['S', 5, 5, 9.75, 4.4]],
});
