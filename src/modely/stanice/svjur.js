// Svätý Jur: béžový poschodový dom s červenohnedou strechou a štítom, po stranách nízke prístavby.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const svjur = blok({
  nazov: 'Svätý Jur', p: [172173286, 482475522], os: [-0.70751, 0.70671], podlazia: 2,
  skryte: [[-38.9, -9.5], [-51.5, -30.3], [-39.0, 0.4]],
  obrys: [[14.9, 0.0], [14.3, 8.5], [14.4, 12.5], [0.1, 12.7], [0.0, 0.0]],
st: { OM: 0xe3d6bc, SOK: 0x8f8776, vs: 0.9, RAM: 0x5a4a40, KR: 0x8f5442, LEM: 0x57352c, KM: 0xa8604c }, dl: 11.4,
  D: [[0, 14.4, 0.7, 12.6, 7.2, 's', { r: 3.2, w: 2.5, k: [[3, 6], [6, 7]] }], [14.4, 29.3, 0.8, 8.5, 3.8, 'p', { lem: 0x7a6a58 }], [-6.8, 0, 0.8, 12.7, 4, 'p', { lem: 0x9a8f7c }]], Q: [[6.8, 13.8, 'N', 7.2, 3.2, 6, { m: 2 }], [6.8, 13.8, 'S', 7.2, 3.2, 6, { m: 2 }]], K: [[14.6, 29.4, -1.2, 0.9, 3.3, 'k', { l: 0x7a6a58, st: 0x57443a, k: 3.6 }]], T: [['N', 10.3, 4.35, -0.05, 4.4], ['N', 3.4, 4.35, 0.7, 4]],
});
