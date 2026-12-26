// Pusté Pole: biela stanica s tmavou strechou, štítom a modrým názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const pustepole = blok({
  nazov: 'Pusté Pole', p: [209148332, 492138193], os: [-0.94151, -0.33698], podlazia: 1,
  skryte: [[-186.2, 255.2]],
  obrys: [[19.1, 9.9], [19.1, 2.9], [13.4, 2.9], [13.4, 0.0], [7.9, 0.0], [7.9, 3.0], [0.0, 3.0], [0.0, 10.0], [7.9, 10.0], [7.9, 12.3], [11.6, 12.3], [11.6, 9.9]],
st: { OM: 0xeae8e2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x4a4a4e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 19.1, 0, 12.3, 3.8, 'v', { r: 3.4, w: 2.9, ow: [1.1, 1.5], pe: 0.7, k: [[6.4, 6.8], [12.7, 6.8]] }]],  T: [['N', 12.0, 3.15, 0, 2.0]],
});
