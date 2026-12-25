// Pezinok-Grinava: žltý domček s hnedou valbovou strechou a červeným vstupom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const grinava = blok({
  nazov: 'Pezinok-Grinava', p: [172464809, 482671489], os: [0.69654, -0.71752], podlazia: 1,
  obrys: [[18.1, 0.0], [18.2, 6.7], [0.0, 6.7], [0.0, 0.0]],
st: { OM: 0xecd083, SOK: 0x8a7a64, RAM: 0x7a3f34, KR: 0x6b4a3e, LEM: 0x4a332a, DR: 0x5a3a30, KM: 0x9a5444 }, dl: 8.4,
  D: [[0, 18.2, 0.8, 6.7, 3.6, 'v', { r: 3.2, w: 2.8, k: [[10, 4]] }], [2, 7.4, 0, 2, 4.3, 'p', { c: 0xa83c36, w: 2.6, lem: 0x8a2f2c, dv: 2 }]], T: [['N', 4.7, 3.7, 0, 4.4]],
});
