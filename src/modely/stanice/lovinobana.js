// Lovinobaňa: dlhá sivobéžová prízemná stanica so sedlovou strechou, radom komínov, verandou a nízkou plochou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lovinobana = blok({
  nazov: 'Lovinobaňa', p: [195752723, 484447257], os: [-0.48166, -0.87636], podlazia: 1,
  obrys: [[30.6, 0.0], [30.0, 11.0], [0.2, 11.4], [0.0, 0.0]],
st: { OM: 0xcfc8b8, SOK: 0x8a857a, vs: 0.7, RAM: 0x5a4a40, KR: 0x8a7058, LEM: 0x57362c, KM: 0xa05c48 }, dl: 4.4,
  D: [[0, 30.4, 1.6, 11.2, 4.2, 's', { r: 3.4, w: 2.8, k: [[5, 5], [9, 7], [15, 6], [20, 7], [26, 5]] }], [-9, 0, 1.4, 9, 3.6, 'p', { c: 0xd9d5ca, ow: [0.9, 0.8] }]], K: [[8, 23, -1, 1.7, 3.2, 'p', { c: 0x7a6250, st: 0x57443a, k: 3.5 }]], T: [['N', 15.5, 3, -1, 4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
