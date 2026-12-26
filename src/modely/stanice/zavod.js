// Závod: béžová nízka stanica s plochou strechou a podstienkom na červených stĺpikoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const zavod = blok({
  nazov: 'Závod', p: [170075842, 485391438], os: [0.25337, 0.96737], podlazia: 1,
  obrys: [[27.6, 2.8], [27.6, 10.8], [6.3, 10.8], [6.3, 9.3], [-0.0, 9.3], [0.0, 2.7], [6.0, 2.7], [6.0, -0.0], [11.8, 0.0], [11.9, 2.8]],
st: { OM: 0xd2c0a0, SOK: 0x8a7660, vs: 0.5, RAM: 0x7a3a34, LEM: 0xa88a74, DR: 0x7a3a34, KM: 0x9a5444 }, dl: 2.6,
  D: [[0, 27.6, 2.8, 10.5, 3.8, 'p', { w: 3, ow: [1.6, 1.4], dv: 3, lh: 0.45, k: [[20, 7]] }], [6, 11.8, 0, 2.9, 3.6, 'p', { sk: 'N', w: 2.7, dv: 0 }]], K: [[11.8, 27.6, 0.2, 2.9, 3.3, 'k', { l: 0xa88a74, c: 0x8a867d, pod: 0xc9b99c, st: 0x9a3a34, zs: 0.6, k: 3.8, h: 0.45 }]], T: [['N', 20, 3.55, 0.15, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
