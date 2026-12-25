// Gočovo: biely prízemný domček: jedna polovica má zelenú strechu, druhá hnedú.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const gocovo = blok({
  nazov: 'Gočovo', p: [204165935, 487554698], os: [0.43847, 0.89875], podlazia: 1,
  obrys: [[14.1, 1.3], [14.0, 8.2], [5.9, 8.1], [6.0, 10.3], [0.0, 10.3], [0.1, 0.0], [6.2, 0.0], [6.2, 1.1]],
st: { OM: 0xe6e4dd, SOK: 0x9a9890, vs: 0.8, RAM: 0x6b5a4c, KR: 0x3f6b4a, LEM: 0x3a3f38, DR: 0x57443a, KM: 0x8a5a4a }, dl: 1.6,
  D: [[6.2, 14.1, 1.1, 8.2, 3.6, 'v', { r: 2.7, h0: 0.2, w: 3 }], [0, 6.2, 0, 10.3, 3.6, 'v', { r: 2.7, h1: 0.2, kr: 0x6b4a40, w: 3, k: [[4.6, 5]] }]],
});
