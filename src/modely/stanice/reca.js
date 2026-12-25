// Reca: stará žltkastá prízemná zastávka v tvare L s hnedou strechou a štítom ku koľajam.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const reca = blok({
  nazov: 'Reca', p: [174554854, 482193619], os: [-0.99603, 0.08898], podlazia: 1,
  obrys: [[13.5, 6.8], [8.2, 6.8], [8.2, 12.2], [0.0, 12.2], [0.0, 0.0], [13.5, 0.0]],
st: { OM: 0xe0d2a4, SOK: 0x9a9080, RAM: 0x6b4438, KR: 0x7a4c40, LEM: 0x4a3028, DR: 0x7a3a32, KM: 0x57443c }, dl: 2.6,
  D: [[8.2, 13.5, 0.5, 6.8, 3.4, 's', { r: 1.9, w: 2.6 }], [0, 8.2, 0, 12.2, 3.8, 'q', { r: 2.7, w: 2.6, k: [[6, 6], [6, 9]] }]], T: [['N', 4.1, 4.4, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
