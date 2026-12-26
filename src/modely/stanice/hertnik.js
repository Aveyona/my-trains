// Hertník: sivá stanica so stredným poschodovým štítom, prízemnými krídlami a tabuľou s názvom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const hertnik = blok({
  nazov: 'Hertník', p: [212664371, 492159309], os: [0.58954, 0.80774], podlazia: 2,
  obrys: [[0.0, 9.1], [-0.0, 0.3], [4.0, 0.3], [4.0, 0.0], [10.3, -0.0], [10.3, 0.3], [14.3, 0.3], [14.4, 9.2], [10.4, 9.2], [10.4, 9.5], [4.1, 9.4], [4.0, 9.1]],
st: { OM: 0xbfbbb2, SOK: 0x8a867e, vs: 0.6, RAM: 0x8a857a, KR: 0x74706c, LEM: 0x57443a, DR: 0x57443a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 14.4, 0.3, 9.2, 4.9, 's', { r: 2.6, n: 1, w: 3, ow: [1, 1.7], k: [[6, 5], [8, 5]] }]], Q: [[4, 10.3, 'N', 6.5, 2.1, 5, { n: 2, m: 2 }], [4.1, 10.4, 'S', 6.5, 2.1, 5, { n: 2, m: 2 }]], T: [['N', 7.15, 4.1, -0.45, 2.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
