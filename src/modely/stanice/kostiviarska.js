// Kostiviarska: biela poschodová kocka s červenou ihlanovou strechou a nízkou prístavbou s krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kostiviarska = blok({
  nazov: 'Kostiviarska', p: [191448576, 487573775], os: [0.55706, 0.83047], podlazia: 2,
  skryte: [[5.4, 177.5]],
  obrys: [[0.1, 14.8], [0.0, 2.8], [7.1, 2.7], [7.1, 0.0], [12.2, 0.0], [12.3, 2.7], [17.1, 2.6], [17.1, 11.6], [12.2, 11.8], [12.2, 14.0], [3.3, 14.2], [3.3, 14.8]],
st: { OM: 0xeceae4, SOK: 0xa8a49a, vs: 0.8, RAM: 0x57504a, KR: 0xa04a40, LEM: 0x6b3a32, DR: 0x57443a, KM: 0x9a4a3c }, dl: 3.6,
  D: [[0, 12.2, 2.7, 14.4, 7.2, 'v', { r: 3, w: 3, k: [[7, 8.6]] }], [12.2, 17.1, 2.6, 11.7, 3.5, 'p', { w: 2.6 }]], K: [[7.1, 17.1, 0, 2.7, 3.2, 'p', { c: 0x8d8a84, st: 0xd9d6ce, k: 3.3, dy: 0.4 }]], T: [['N', 5.4, 6.6, 2.7, 4.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 8.5, 6.6, 0, 4.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
