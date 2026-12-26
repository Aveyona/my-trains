// Prša: svetlá prízemná stanica s plochou strechou a stĺpovým podstienkom, z lúky pri obci.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const prsa = blok({
  nazov: 'Prša', p: [197906173, 482970084], os: [0.97598, 0.21785], podlazia: 1,
  obrys: [[1.3, 10.5], [1.3, -0.0], [5.6, 0.0], [5.6, 3.9], [8.7, 3.9], [8.7, 2.6], [12.0, 2.6], [12.0, 3.9], [15.2, 3.8], [15.2, 2.2], [20.7, 2.2], [20.7, 3.8], [27.6, 3.8], [27.6, 15.0], [12.9, 15.0], [12.9, 16.5], [7.9, 16.5], [7.9, 15.0], [0.0, 15.0], [0.0, 10.5]],
st: { OM: 0xd9cdb4, SOK: 0xa89c86, vs: 0.3, RAM: 0xc9c2b2, LEM: 0xb5aa94, DR: 0x7a2e2c, KM: 0x9a5444 }, dl: 4,
  D: [[0, 27.6, 3.9, 15, 3.9, 'p', { w: 2.9, ow: [1.5, 1.6], pe: 0.15, lh: 0.5, k: [[20, 12]] }]], K: [[0.2, 9, 0, 4, 3.55, 'k', { l: 0xb5aa94, c: 0x8a857d, pod: 0xc9bfa8, st: 0xcfc4ac, zs: 0.5, k: 2.7, h: 0.8, rs: 0.28 }]], T: [['N', 17, 3.4, 3.9, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
