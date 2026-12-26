// Podzámčok: biela prízemná stanica s hnedou strechou s polvalbami a drevenou prístavbou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const podzamcok = blok({
  nazov: 'Podzámčok', p: [190973013, 484997345], os: [0.31881, 0.94782], podlazia: 1,
  obrys: [[10.6, 11.7], [10.6, 10.0], [0.0, 10.0], [0.0, 0.0], [5.1, 0.1], [5.0, 1.5], [15.6, 1.5], [15.6, 11.6]],
st: { OM: 0xdcd8cc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x6b5148, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.4, lampy: 0,
  D: [[4.9, 15.6, 1.5, 11.6, 4, 'v', { r: 3, pe: 0.7, w: 2.9, ow: [1.1, 1.5], k: [[9, 6]] }], [0, 5, 0, 10, 3.3, 'p', { c: 0x57443a }]], T: [['N', 10.5, 3.4, 1.5, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
