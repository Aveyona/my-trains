// Brezno: svetlá poschodová budova s vysokou sivou strechou, vežovitý trojpodlažný koniec a dlhé prestrešenie.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const brezno = blok({
  nazov: 'Brezno', p: [196295674, 488016029], os: [-0.88415, -0.46720], podlazia: 3,
  obrys: [[80.9, 0.0], [80.9, 15.1], [47.9, 15.1], [0.0, 15.1], [0.0, 12.7], [0.2, 0.0], [62.4, 0.0]],
st: { OM: 0xefe8d2, SOK: 0x8f897d, vs: 0.9, RAM: 0x6b5a4c, KR: 0x8b949a, LEM: 0x5f676c }, dl: 7.3,
  D: [[0, 62.4, 0.1, 15.1, 7.2, 'v', { r: 5.2, h0: 4, h1: 0, w: 3, k: [[14, 6], [40, 9]] }], [62.4, 80.9, 0, 15.1, 9.6, 'v', { r: 5, n: 3 }]],
  K: [[-0.6, 62, -4, 0.1, 3.4, 'k', { l: 0x7a8286, st: 0x6b6f70, zs: -3.4, k: 4.8, h: 0.4 }]], T: [['N', 30, 6.95, -0.62, 5], ['N', 71.6, 4.7, 0, 4]],
});
