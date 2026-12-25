// Snina: biela poschodová budova s červenou valbovou strechou a vikierom, vedľa nej nízka plochá budova so stĺpmi.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const snina = blok({
  nazov: 'Snina', p: [221728269, 489836470], os: [0.99784, 0.06575], podlazia: 2,
  obrys: [[0.3, 0.0], [-0.0, 13.3], [47.4, 13.8], [48.1, 0.0]],
st: { OM: 0xeeede8, SOK: 0x9a9890, RAM: 0x57504a, KR: 0xb8553c, LEM: 0x7a3a2c }, dl: 8.4,
  D: [[0.2, 47.8, 0, 13.5, 7.2, 'v', { r: 3.6, w: 2.7, k: [[18, 5]] }], [59.3, 103, -5.9, 4, 3.9, 'p', { ow: [2, 1.6], w: 3.4 }]],
  Q: [[19, 29, 'N', 7.4, 1.4, 4, { m: 4 }]], K: [[47.8, 59.4, -3, 1, 3.4, 'k', { l: 0xe3e1da, st: 0xd3d0c6, zs: -2.4, k: 3.4 }]], T: [['N', 24, 4.5, -0.75, 5]],
});
