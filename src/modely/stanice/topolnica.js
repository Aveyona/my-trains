// Topoľnica: oranžová prízemná zastávka s červenou strechou, stredným štítom a oblúkovými dverami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const topolnica = blok({
  nazov: 'Topoľnica', p: [177952139, 481665248], os: [-0.90713, -0.42084], podlazia: 1,
  obrys: [[17.7, 7.3], [11.7, 7.3], [11.7, 8.5], [5.6, 8.5], [5.6, 7.0], [0.0, 7.0], [0.0, 1.5], [6.1, 1.5], [6.1, 0.0], [12.1, 0.0], [12.1, 1.5], [17.8, 1.5]],
st: { OM: 0xe0a064, SOK: 0x8a4f40, RAM: 0x57302a, KR: 0x9a4a48, LEM: 0x6b2c2c, DR: 0x57302a, KM: 0xd9925a }, dl: 4.4,
  D: [[0, 17.7, 1.5, 7.1, 3.7, 'v', { r: 2.2, w: 2.9, k: [[13, 4]] }]], Q: [[5.8, 12, 'N', 4.1, 2.2, 4, { n: 1, m: 2 }]], T: [['N', 8.9, 4.4, 0.75, 4]],
});
