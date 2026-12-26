// Poluvsie: žltá zastávka s vysokou sivou polvalbovou strechou a širokou drevenou strieškou nad nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const poluvsie = blok({
  nazov: 'Poluvsie', p: [187035586, 491331168], os: [0.88020, -0.47461], podlazia: 1,
  skryte: [[12.5, 2.7]],
  obrys: [[0.0, 0.0], [15.4, 0.0], [15.4, 5.4], [0.0, 5.4]],
st: { OM: 0xe6d29c, SOK: 0xa89870, vs: 0.4, RAM: 0xe0d8c4, KR: 0x7c746a, LEM: 0x4a382e, DR: 0x57392e, KM: 0xb5ada0 }, dl: 2,
  D: [[0, 15.4, 5.4, 14.1, 3.8, 's', { r: 4.2, pr: 0.6, w: 3, k: [[5, 9.7], [11, 9.7]] }]], K: [[0, 15.4, 0.2, 5.5, 3.1, 'p', { c: 0x7c746a, st: 0x57402f, k: 3.7, dy: 0.7, pod: 0x6b4a36 }]], T: [['N', 4, 3.0, 5.4, 2.8]],
});
