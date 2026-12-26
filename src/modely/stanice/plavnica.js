// Plavnica: biela výhybňa s plochou strechou: poschodový blok, presklená kancelária s názvom a krytá čakáreň.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const plavnica = blok({
  nazov: 'Plavnica', p: [207789322, 492878396], os: [0.75680, 0.65364], podlazia: 2,
  obrys: [[0.0, 13.3], [31.7, 13.3], [31.8, 3.9], [21.3, 3.9], [21.3, 1.5], [18.0, 1.5], [18.0, -0.0], [12.9, 0.0], [12.9, 1.4], [10.0, 1.4], [9.9, 5.2], [0.0, 5.2]],
st: { OM: 0xe6e4de, SOK: 0xa8a49a, vs: 0.4, RAM: 0x57443a, LEM: 0x6b4a3a, DR: 0x57302a }, dl: 6,
  D: [[21.3, 31.8, 3.9, 13.3, 6.9, 'p', { n: 2, w: 2.6, ow: [1.2, 1.5], lh: 0.35 }], [9.9, 21.4, 1.4, 13.3, 4, 'p', { w: 2.8, ow: [1.7, 1.5], dv: 4, lh: 0.35 }], [12.9, 18, 0, 1.5, 3.6, 'p', { sk: 'N', dv: 0, w: 5, lh: 0.2 }], [0, 10, 9.4, 13.3, 3.6, 'p', { w: 2.4, ow: [1, 0.6], dv: 0 }]], K: [[-0.4, 10, 5, 9.5, 3.5, 'k', { l: 0x6b4a3a, c: 0x8a867d, pod: 0xd9d4c8, st: 0xd9d6ce, zs: 5.6, k: 4.6, h: 0.5, rs: 0.18 }]], T: [['N', 15.45, 3.9, -0.1, 4.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
