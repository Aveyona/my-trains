// Chvatimech: malá biela zastávka s tehlovočervenou valbovou strechou a otvorenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const chvatimech = blok({
  nazov: 'Chvatimech', p: [195602505, 488042219], os: [0.78451, -0.62011], podlazia: 1,
  obrys: [[4.4, -0.0], [4.4, 2.5], [15.6, 2.4], [15.6, 8.0], [0.0, 8.0], [-0.0, 0.0]],
st: { OM: 0xe6e3da, SOK: 0xa8a294, vs: 0.6, RAM: 0x57443a, KR: 0xa8583f, LEM: 0x57382c, DR: 0x57443a, KM: 0x9a5a48 }, dl: 4.2,
  D: [[0, 4.6, 0, 8, 3.4, 'v', { r: 2.4, h1: 0.2, w: 2.6 }], [4.4, 15.6, 2.4, 8, 3.4, 'v', { r: 2.4, h0: 0.2, w: 2.8, k: [[8, 5]] }]], K: [[4.4, 15.6, 0, 2.5, 2.9, 'p', { c: 0xa8583f, st: 0xd9d6cc, k: 2.8, dy: 0.5 }]], T: [['N', 10, 2.8, -0.1, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
