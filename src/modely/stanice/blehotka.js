// Bartošova Lehôtka: sivobiela prízemná stanica s hnedou strechou a štítom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const blehotka = blok({
  nazov: 'Bartošova Lehôtka', p: [189117406, 486373384], os: [0.14298, 0.98973], podlazia: 1,
  obrys: [[0.0, 0.0], [20.1, -0.0], [20.1, 11.3], [6.0, 11.3], [6.0, 4.1], [0.0, 4.1]],
st: { OM: 0xd9d2c4, SOK: 0x8a7a6e, vs: 0.6, RAM: 0x6b3a30, KR: 0x7a5248, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5a4c }, dl: 4,
  D: [[6, 20.1, 0.8, 11.3, 4.2, 's', { r: 3.2, pr: 0.6, w: 3, ow: [1.1, 1.6], k: [[17, 6]] }], [0, 6.1, 0.8, 4.1, 3.2, 's', { r: 1, w: 2.8 }]], Q: [[8.5, 15.5, 'N', 4.4, 2.8, 6, { n: 1, m: 2 }]], T: [['N', 12, 4.35, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
