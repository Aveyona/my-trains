// Bytčica: svetlá broskyňová stanica: poschodová časť a prízemné krídlo s krytým nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bytcica = blok({
  nazov: 'Bytčica', p: [187307214, 491881043], os: [0.72615, -0.68753], podlazia: 2,
  obrys: [[11.1, 1.6], [11.1, 0.0], [23.5, 0.0], [23.6, 9.4], [11.0, 9.4], [11.0, 10.9], [0.0, 10.9], [0.0, 1.6]],
st: { OM: 0xecd2b8, SOK: 0x6b4038, vs: 0.6, RAM: 0xf0efe9, KR: 0x57504a, LEM: 0x3c3430, DR: 0x6b3f30, KM: 0x9a5444 }, dl: 4.2,
  D: [[0, 11.1, 1.6, 10.9, 7, 'v', { r: 1.7, n: 2, w: 3.1, ow: [1.7, 1.7], k: [[5, 6]] }], [11, 23.6, 2.6, 9.4, 3.8, 'v', { r: 1.3, h0: 0.1, w: 2.9, ow: [1.6, 1.6] }]], K: [[11.1, 23.6, 0, 2.7, 3.2, 'p', { c: 0x57504a, st: 0x7a4a3a, k: 4, dy: 0.5 }]], T: [['N', 5.5, 3.9, 1.6, 3]],
});
