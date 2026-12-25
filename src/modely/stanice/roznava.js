// Rožňava: moderná budova: červenohnedé prízemie pod dlhým prestrešením, biele poschodie s pásom okien a hala so zvislým rebrovaním k mestu.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const roznava = blok({
  nazov: 'Rožňava', p: [205141767, 486357797], os: [-0.67305, 0.73960], podlazia: 2,
  obrys: [[96.7, 20.4], [57.7, 20.4], [57.7, 19.7], [44.7, 20.1], [44.7, 22.3], [31.7, 22.2], [19.2, 21.8], [19.2, 20.1], [0.0, 19.8], [0.4, 1.3], [33.7, 1.6], [40.2, 1.5], [45.2, 1.4], [45.1, 0.0], [58.2, 0.0], [58.1, 1.5], [96.4, 1.6]],
st: { OM: 0xe6e5df, SOK: 0x8a4a40, RAM: 0xd9d9d4, LEM: 0xcfcec8, DR: 0x4a3a34 }, dl: 7,
  D: [[0, 72, 1.5, 20, 8, 'p', { dolu: [3.8, 0x9a554a], pas: 1, w: 2.4, ow: [1.8, 1.8] }], [72, 96.7, 1.6, 20.4, 4.3, 'p', { c: 0x9a554a, ow: [1.8, 1.6] }], [19.2, 44.7, 20, 22.3, 9.6, 'p', { sk: 'S', w: 2, bez: 'ZV', c: 0xa8433a }]],
  K: [[1, 95, -4.4, 1.5, 3.7, 'k', { l: 0xd9d9d4, st: 0x8f8a80, k: 6.2, zs: -3.2, h: 0.5, rs: 0.14 }]], T: [['N', 36, 7.6, 1.5, 6], ['S', 32, 8.9, 22.3, 7]],
});
