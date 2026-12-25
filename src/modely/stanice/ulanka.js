// Uľanka: žltá poschodová stanica s hnedou valbovou strechou a dlhým prízemným krídlom s verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ulanka = blok({
  nazov: 'Uľanka', p: [190993119, 488018031], os: [0.05215, 0.99864], podlazia: 2,
  skryte: [[20.7, -2.0]],
  obrys: [[0.0, 6.7], [22.1, 6.7], [22.1, 15.4], [33.5, 15.4], [33.5, 0.0], [22.9, 0.0], [1.3, -0.0], [0.0, 0.0]],
st: { OM: 0xe9d08c, SOK: 0x8a7a68, vs: 0.8, RAM: 0x57443a, KR: 0x6f564a, LEM: 0x4a3630, DR: 0x57392e, KM: 0x9a5a48 }, dl: 6.4,
  D: [[22.1, 33.5, 0, 15.4, 7.2, 'v', { r: 3, w: 2.9, k: [[27, 6], [29, 9]] }], [0, 22.1, 0, 6.7, 3.7, 'v', { r: 2.4, h1: 0.2, w: 2.9 }]], K: [[1.2, 22.1, -3.6, 0.1, 3.3, 'p', { c: 0x6f564a, st: 0xd9c084, k: 3.2, dy: 0.7 }]], T: [['N', 27.8, 3.75, 0, 4.4]],
});
