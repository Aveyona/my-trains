// Vranov nad Topľou: biela budova s červenými valbovými strechami: dva poschodové konce a nízka časť so stĺporadím medzi nimi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vranov = blok({
  nazov: 'Vranov nad Topľou', p: [216745447, 488899009], os: [-0.68929, -0.72449], podlazia: 2,
  skryte: [[181.9, 87.2], [168.2, 87.6], [154.7, 87.9], [141.7, 88.4], [127.8, 88.6], [114.6, 88.9], [101.0, 89.3], [87.6, 89.5]],
  obrys: [[68.8, 14.1], [47.1, 14.1], [47.1, 13.4], [33.7, 13.4], [33.7, 13.9], [21.1, 13.9], [21.1, 12.8], [12.4, 12.8], [12.4, 13.0], [9.0, 13.0], [9.0, 12.5], [-0.0, 12.5], [0.0, 1.2], [21.4, 1.2], [21.4, 0.0], [46.7, -0.0], [46.7, 0.3], [68.9, 0.3]],
st: { OM: 0xf0efe9, SOK: 0x8f897d, RAM: 0x5a4a42, KR: 0xb8553c, LEM: 0x7a3a2c }, dl: 3.2,
  D: [[0, 21.4, 1.2, 12.8, 7.4, 'v', { r: 3, w: 2.7 }], [46.9, 68.9, 0.3, 14, 7.4, 'v', { r: 3.2, w: 2.7 }], [21.4, 46.9, 2.4, 13.6, 4.2, 's', { r: 2.8, ow: [1.7, 1.8] }]],
  K: [[21.4, 46.9, -0.6, 2.5, 3.5, 'p', { c: 0xb8553c, st: 0xe3e0d6, k: 3.6 }]], T: [['N', 10.7, 4.5, 1.2, 5], ['N', 58, 4.5, 0.3, 5]],
});
