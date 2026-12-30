// Stará Turá: krémová stanica s poschodovou budovou pod červenou valbovou strechou, zelenými oknami a krytým podstienkom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const staratura = blok({
  nazov: 'Stará Turá', p: [177000843, 487733075], os: [0.30866, 0.95117], podlazia: 2,
  obrys: [[-0.0, 7.8], [0.0, 0.0], [23.2, 0.0], [23.2, 9.8], [9.1, 9.8], [9.1, 7.8]],
st: { OM: 0xeae0c4, SOK: 0x8f8674, vs: 0.6, RAM: 0x3f6b57, KR: 0x963c34, LEM: 0x57302a, DR: 0x3f5f4e, KM: 0x9a5444 }, dl: 5,
  D: [[23.2, 38.4, 0, 11.1, 7.9, 'v', { r: 5.5, pe: 0.9, n: 2, w: 2.9, ow: [1.1, 1.6], k: [[28, 6], [34, 6]] }], [0, 23.3, 2.4, 9.8, 4, 's', { r: 2.8, w: 3 }]], K: [[0, 23.2, 0, 2.5, 3.2, 'p', { c: 0x963c34, st: 0x3f5f4e, k: 3.6, dy: 0.7 }]], T: [['N', 30.8, 4.05, 0, 3.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 5.5, 6, 23.2, 3]],
});
