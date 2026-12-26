// Kalinovo: béžová prízemná stanica so sivou valbovou strechou a dlhým podlubím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const kalinovo = blok({
  nazov: 'Kalinovo', p: [197054606, 483950187], os: [0.88115, -0.47285], podlazia: 1,
  obrys: [[0.0, 4.1], [16.3, 4.1], [16.3, -0.0], [19.7, 0.0], [19.6, 6.2], [16.5, 6.1], [16.3, 11.1], [0.0, 11.1]],
st: { OM: 0xdccdb2, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x5f5854, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 30, 4.1, 11.1, 3.9, 'v', { r: 2.4, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[9, 7]] }], [16.3, 22, 0, 6.2, 3.9, 'q', { r: 1.9, w: 2.8, ow: [1, 1.6] }]], K: [[0, 16.3, 1.8, 4.2, 3.2, 'p', { c: 0x5f5854, st: 0x6b4a3a, k: 3.2, dy: 0.6 }]], T: [['N', 8, 3.05, 1.7, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
