// Čachtice: krémová poschodová časť s vysokou valbovou strechou a dlhá prízemná časť s drevenou arkádou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cachtice = blok({
  nazov: 'Čachtice', p: [177987845, 487217030], os: [-0.81589, 0.57821], podlazia: 2,
  obrys: [[38.7, 11.8], [32.6, 11.9], [32.6, 12.5], [29.3, 12.4], [29.2, 11.9], [23.2, 11.9], [23.2, 10.5], [9.8, 10.7], [9.1, 10.6], [9.1, 8.4], [0.0, 8.3], [0.0, 0.7], [35.7, 0.7], [35.7, 0.1], [38.0, -0.0], [39.1, 1.2], [39.1, 3.5], [38.7, 4.0]],
st: { OM: 0xead9a8, SOK: 0x9a9080, vs: 0.9, RAM: 0x6b4a38, KR: 0x7d6a58, LEM: 0x57443a, DR: 0x5a3a2a, KM: 0x9a5a48 }, dl: 5.6,
  D: [[23.2, 38.8, 0.5, 11.9, 6.6, 'v', { r: 4.6, w: 2.5, kr: 0x6f6a66 }], [0, 23.2, 3.2, 10.6, 4, 's', { r: 3.8, w: 2.7, k: [[9, 7]] }]], K: [[0, 23.2, 0.5, 3.4, 3.2, 'p', { c: 0x7d6a58, st: 0x57382a, k: 3.3, dy: 1 }]], T: [['N', 11, 3.05, 0.5, 4.4], ['N', 31, 4.2, 0.5, 4.4]],
  e: (S, { F }) => { S.sedlo(1, 1.6, 5, 29, 33, F + 8, F + 9.6, { pe: 0.2, pr: 0.2, st: 0x57382a, st1: 0, c: 0x6f6a66 }); },
});
