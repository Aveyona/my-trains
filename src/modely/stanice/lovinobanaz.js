// Lovinobaňa zastávka: ružová prízemná zastávka s tmavou valbovou strechou a drevenou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const lovinobanaz = blok({
  nazov: 'Lovinobaňa zastávka', p: [195852999, 484340651], os: [0.33145, 0.94347], podlazia: 1,
  obrys: [[23.8, 10.5], [0.2, 10.5], [-0.0, 0.5], [24.1, 0.0]],
st: { OM: 0xdcb096, SOK: 0xb08c78, vs: 0.7, RAM: 0x6b3f34, KR: 0x57463c, LEM: 0x5a3028, DR: 0x5a3a2e, KM: 0x7a4a3c }, dl: 5.6,
  D: [[0.1, 9, 0.4, 10.5, 4, 'v', { r: 3, w: 3, h1: 0.2 }], [9, 24, 2.4, 10.5, 4.7, 'v', { r: 3, h0: 0.2, w: 2.9, k: [[13, 6], [18, 6]] }]], K: [[9, 23.8, 0.3, 2.5, 3.2, 'p', { c: 0x57463c, st: 0x6b3f34, k: 3, dy: 0.6 }]], T: [['Z', 5.4, 3.4, 0.1, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['N', 16, 3.05, 0.2, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
