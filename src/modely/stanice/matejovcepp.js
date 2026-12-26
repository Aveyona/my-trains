// Matejovce pri Poprade: béžová nízka stanica s vyvýšenou atikou, veľkým názvom a krytým nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const matejovcepp = blok({
  nazov: 'Matejovce pri Poprade', p: [203339511, 490815901], os: [-0.15829, 0.98739], podlazia: 1,
  obrys: [[0.0, 8.2], [10.8, 8.2], [10.9, 10.4], [14.7, 10.4], [14.7, 8.2], [15.6, 8.2], [15.6, 0.0], [9.9, 0.0], [9.9, 2.2], [0.0, 2.3]],
st: { OM: 0xe2c9a6, SOK: 0x8a7a68, vs: 0.6, RAM: 0x57443a, LEM: 0xc9b08c, DR: 0x57342a }, dl: 1,
  D: [[0, 15.6, 2.3, 8.2, 5, 'p', { n: 1, w: 3, ow: [1.4, 1.5], lh: 0.4 }], [9.9, 15.6, 0.2, 2.4, 3.6, 'p', { w: 2.7, dv: 0 }]], K: [[0, 9.9, 0.2, 2.4, 3.3, 'k', { l: 0x57443a, c: 0x7a746a, pod: 0xb5a88f, st: 0x57443a, zs: 0.6, k: 3, h: 0.4 }]], T: [['N', 6, 4.45, 2.3, 7, 'MATEJOVCE PRI POPRADE', { bg: '#e2c9a6', fg: '#3a2f2a', h: 0.7 }]],
});
