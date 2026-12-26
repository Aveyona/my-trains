// Orechová Potôň: biela poschodová stanica s červenou valbovou strechou a tmavým prístreškom po celej šírke.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const orechpoton = blok({
  nazov: 'Orechová Potôň', p: [175295671, 480143900], os: [0.97951, 0.20138], podlazia: 2,
  obrys: [[15.0, 11.5], [4.4, 11.5], [4.4, 9.1], [0.0, 9.1], [0.0, 0.0], [15.0, 0.0]],
st: { OM: 0xe6e5e1, SOK: 0x8a857c, vs: 0.5, RAM: 0xb5b0a6, KR: 0x84443c, LEM: 0x4a2f28, DR: 0x4a302a, KM: 0x8a5a4c }, dl: 5,
  D: [[0, 15, 0, 11.4, 7.2, 'v', { r: 3, pe: 0.8, n: 2, w: 3.6, ow: [1.1, 1.8], k: [[5, 6], [10, 6]] }]], K: [[-0.3, 15.3, -3, 0.1, 3.2, 'p', { c: 0x4a4442, st: 0x4a332a, k: 3.8, dy: 0.6 }]], T: [['N', 7.5, 4.3, 0, 4.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
