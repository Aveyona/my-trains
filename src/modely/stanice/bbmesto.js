// Banská Bystrica mesto: biela prízemná zastávka s tehlovočerveným soklom, nízkou tmavou strechou a dlhým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bbmesto = blok({
  nazov: 'Banská Bystrica mesto', p: [191463630, 487314417], os: [0.97564, -0.21940], podlazia: 1,
  obrys: [[0.1, 0.0], [0.1, 2.1], [-0.0, 6.7], [4.4, 6.8], [4.3, 14.1], [9.4, 14.1], [9.6, 5.3], [23.7, 5.4], [23.7, 0.0]],
st: { OM: 0xe9e2d2, SOK: 0x9a5a48, vs: 0.8, RAM: 0x6b4438, KR: 0x57473e, LEM: 0x3f302a, DR: 0x57342c, KM: 0x8a5a48 }, dl: 7.1,
  D: [[0, 23.7, 1.8, 6.7, 3.6, 's', { r: 1.7, w: 2.8, pe: 0.5, k: [[8, 4]] }], [4.3, 9.6, 6.7, 14.1, 3.4, 'p']], K: [[0, 23.7, -0.2, 1.9, 3.1, 'p', { c: 0x57473e, st: 0x8a6a54, k: 3, dy: 0.5 }]], T: [['Z', 4.2, 3.4, 0, 4.2, 'BANSKÁ BYSTRICA MESTO'], ['N', 12, 3, -0.3, 6, 'BANSKÁ BYSTRICA MESTO']],
});
