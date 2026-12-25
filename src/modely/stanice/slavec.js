// Slavec jaskyňa: dlhá biela prízemná stanica s plochou strechou, pásom okien a tmavým prestrešením.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const slavec = blok({
  nazov: 'Slavec jaskyňa', p: [204675693, 485824660], os: [-0.38781, 0.92174], podlazia: 1,
  obrys: [[28.1, 13.3], [15.2, 13.3], [15.2, 11.7], [14.1, 11.7], [0.0, 11.7], [-0.0, 0.0], [27.7, 0.0], [51.9, 0.0], [51.9, 12.3], [28.1, 12.3]],
st: { OM: 0xe9e9e4, SOK: 0x8a8880, RAM: 0x3f4448, LEM: 0x57544e, DR: 0x3f3a34, KM: 0x9a5a44 }, dl: 8,
  D: [[27.7, 51.9, 0, 12.3, 4.4, 'p', { ow: [2.2, 1.7], w: 3.1, lem: 0xe0e0da }], [0, 27.7, 1.4, 11.7, 4, 'p', { ow: [2, 1.6], w: 3.3, k: [[12, 8]] }]], K: [[1, 27.7, -1.6, 1.4, 3.9, 'k', { l: 0x4a443e, c: 0x57544e, pod: 0x8a8478, st: 0x57544e, zs: -0.8, k: 5.2, h: 0.4 }]], T: [['N', 34, 4.05, 0, 6]],
});
