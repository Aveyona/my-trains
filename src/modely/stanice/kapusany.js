// Kapušany pri Prešove: krémová stanica s poschodovou budovou pod valbovou strechou a dlhou nízkou časťou so stĺpovým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kapusany = blok({
  nazov: 'Kapušany pri Prešove', p: [213203185, 490436586], os: [0.98285, -0.18441], podlazia: 2,
  obrys: [[-0.0, 1.3], [9.8, 1.0], [9.7, 0.0], [35.9, 0.0], [35.9, 10.2], [24.7, 10.3], [24.6, 12.3], [21.4, 12.4], [21.4, 10.3], [0.0, 10.4]],
st: { OM: 0xe0d4b4, SOK: 0x8f866f, vs: 0.6, RAM: 0x6b4a3a, KR: 0x86493c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a4a3a }, dl: 4.6,
  D: [[0, 12.4, 1.1, 10.3, 8.1, 'v', { r: 3.5, pe: 0.7, n: 2, w: 2.8, ow: [1.2, 1.5], k: [[4, 6], [9, 6]] }], [12.3, 35.9, 2.9, 10.3, 4, 'v', { r: 2.6, h0: 0.1, pe: 0.5, w: 3, ow: [1.4, 1.6], k: [[24, 7]] }]], K: [[12.4, 35.9, -0.1, 3, 3.3, 'p', { c: 0x86493c, st: 0xd9ccae, k: 3.3, dy: 0.7 }]], T: [['N', 17, 3.25, -0.15, 4.8]],
});
