// Letanovce: žltá zastávka s plochou strechou, vínovočervenými stĺpmi a krytou čakárňou na násype.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const letanovce = blok({
  nazov: 'Letanovce', p: [204607739, 489736672], os: [-0.68343, -0.73002], podlazia: 1,
  obrys: [[14.2, 0.0], [14.1, 8.2], [-0.0, 8.2], [0.0, -0.0]],
st: { OM: 0xe6d28c, SOK: 0x7a3430, vs: 0.6, RAM: 0xc9bfa4, LEM: 0xd9c88c, DR: 0x7a3430 }, dl: 4.4, dlx: [-1.4, 16],
  D: [[4.2, 14.1, 0, 8.2, 3.4, 'p', { w: 3, ow: [1.4, 1.2], pe: 0.4, lh: 0.6 }]], K: [[0, 4.3, 0, 8.2, 3.45, 'k', { l: 0xd9c88c, c: 0x8a857d, pod: 0xe0d6b4, st: 0x7a3430, zs: 0.6, k: 3.3, h: 0.6, rs: 0.17 }], [-0.4, 14.5, -1.4, 0.05, 3.45, 'k', { l: 0xd9c88c, c: 0x8a857d, pod: 0xe0d6b4, st: 0x7a3430, zs: -0.8, k: 4.7, h: 0.6 }]], T: [['N', 9, 3.75, -1.45, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
