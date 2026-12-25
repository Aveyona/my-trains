// Galanta: krémová budova s modrosivými strechami: poschodový stred so štítmi, nízke krídla a dlhý modrý prístrešok.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const galanta = blok({
  nazov: 'Galanta', p: [177236982, 481851437], os: [-0.98990, -0.14173], podlazia: 2,
  skryte: [[75.2, 6.1], [64.9, -1.1]],
  obrys: [[51.9, 17.2], [49.5, 17.2], [49.4, 13.5], [45.9, 13.6], [41.9, 13.7], [41.8, 13.0], [39.5, 13.1], [14.8, 12.7], [13.4, 12.6], [13.3, 9.8], [12.0, 9.8], [12.0, 9.0], [0.1, 9.0], [-0.0, 1.8], [14.2, 1.9], [49.3, 1.9], [49.3, 0.5], [55.7, 0.4], [60.4, 0.4], [61.3, -0.0], [62.1, 0.3], [62.1, 1.7], [68.2, 1.6], [68.2, 13.5], [63.8, 18.4], [57.4, 19.5]],
st: { OM: 0xefe3bf, SOK: 0x8fa3b0, vs: 0.9, RAM: 0x5f86a8, KR: 0x5f7788, LEM: 0x3f6488, DR: 0x4a6f95 }, dl: 4.2,
  D: [[36, 58, 1.8, 13.6, 7.6, 's', { r: 3.4, k: [[41, 8], [53, 6]] }], [0, 36, 1.8, 12.4, 4.2, 's', { r: 2.8 }], [58, 68.2, 1.6, 15.5, 4.4, 'v', { r: 2.8 }]],
  Q: [[42, 51, 'S', 7.8, 3.4]], K: [[0.2, 68, -3.6, 1.8, 3.4, 'p', { c: 0x5f7788, st: 0x3f6fa0, pod: 0x8a5a40 }]], T: [['Z', 7.7, 7.6, 36, 4], ['V', 7.7, 7.6, 58, 4], ['N', 47, 4.5, 1.8, 4]],
});
