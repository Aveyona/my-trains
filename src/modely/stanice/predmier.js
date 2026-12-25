// Predmier: biela prízemná stanica so zelenou valbovou strechou a stĺporadím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const predmier = blok({
  nazov: 'Predmier', p: [185356696, 491975365], os: [-0.75350, 0.65745], podlazia: 1,
  obrys: [[15.5, 3.2], [27.2, 3.2], [27.3, 12.9], [15.4, 13.0], [15.4, 11.0], [-0.0, 11.0], [0.0, 0.1], [15.5, 0.0]],
st: { OM: 0xf0eee6, SOK: 0x33332f, vs: 0.7, RAM: 0x5a4a40, KR: 0x4f6b58, LEM: 0x3f5546, DR: 0x5a4030 }, dl: 4.6,
  D: [[0, 15.4, 0.1, 11, 4.2, 'v', { r: 2.6, w: 2.7 }], [15.4, 27.3, 3.2, 13, 4.2, 'v', { r: 2.4, w: 2.7 }]], K: [[15.4, 27.3, 0.2, 3.2, 3.6, 'k', { l: 0xe3e1d8, c: 0x4f6b58, pod: 0xd9d6cc, st: 0xf0eee6, zs: 0.6, k: 2.7, rs: 0.22 }]], T: [['N', 7.7, 3.6, -0.55, 4]],
});
