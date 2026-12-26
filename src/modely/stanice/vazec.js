// Važec: dlhá biela prízemná stanica so sivou šindľovou strechou a stredným štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vazec = blok({
  nazov: 'Važec', p: [199883850, 490670208], os: [0.55480, -0.83198], podlazia: 1,
  obrys: [[24.7, 10.0], [21.0, 10.0], [19.3, 10.0], [8.8, 10.0], [0.1, 10.0], [0.0, 2.3], [8.6, 2.2], [8.7, 0.0], [15.1, 0.0], [15.1, 2.2], [26.9, 2.2], [26.9, 9.9]],
st: { OM: 0xe9e6dc, SOK: 0xb5b0a2, vs: 0.5, RAM: 0x8a7a68, KR: 0x69645f, LEM: 0x7a4438, DR: 0x9a948a, KM: 0xb5b0a8 }, dl: 4,
  D: [[-11.9, 26.9, 2.2, 10, 4.1, 'v', { r: 2.6, pe: 0.9, w: 3.3, ow: [1, 1.9], dv: 4, k: [[-4, 6], [5, 6], [20, 6]] }]], Q: [[8.7, 15.1, 'N', 4.4, 2.7, 6, { m: 3, n: 1 }]], T: [['N', 11.9, 4.5, 1.45, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
