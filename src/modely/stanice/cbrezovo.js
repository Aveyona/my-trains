// České Brezovo: sivá prízemná stanica so sivou plechovou strechou a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cbrezovo = blok({
  nazov: 'České Brezovo', p: [198017683, 484769067], os: [0.30043, -0.95380], podlazia: 1,
  obrys: [[12.2, 0.2], [12.3, 8.1], [0.0, 8.1], [0.0, 0.0]],
st: { OM: 0xcdcbc2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8f9294, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4, lampy: 0,
  D: [[-10.2, 12.3, 0, 8.1, 4, 's', { r: 2.4, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[2, 4.5]] }]], K: [[-9, -1, -1.3, 0.1, 3.1, 'p', { c: 0x8f9294, st: 0xcdcbc2, k: 2.6, dy: 0.3 }]], T: [['N', 7, 3.35, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
