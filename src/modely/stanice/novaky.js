// Nováky: oranžová poschodová stanica s hnedou valbovou strechou, nízkym krídlom a dlhou strieškou pozdĺž nástupišťa.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const novaky = blok({
  nazov: 'Nováky', p: [185363010, 487180123], os: [0.61683, -0.78710], podlazia: 2,
  skryte: [[12.9, -1.1]],
  obrys: [[0.3, 10.9], [-0.0, 0.8], [14.5, 0.8], [14.6, 0.2], [20.9, 0.0], [21.3, 0.5], [30.0, 0.0], [30.3, 11.1], [22.2, 11.2], [22.1, 12.2], [14.7, 12.3], [14.8, 10.9]],
st: { OM: 0xe6b277, SOK: 0x7a6e78, vs: 0.8, RAM: 0x6b4a3a, KR: 0x5f4a42, LEM: 0x4a332a, DR: 0x57342a, KM: 0xb5aca0 }, dl: 4.4, dlx: [-1, 32],
  D: [[13.6, 30.2, 0.5, 11.6, 7.2, 'v', { r: 3, pe: 0.8, n: 2, w: 3, ow: [1.1, 1.7], k: [[18, 6], [26, 6]] }], [-0.1, 13.7, 0.8, 10.9, 4.1, 's', { r: 2.8, w: 3 }], [-30.2, -9.1, -2.1, 8.3, 4, 's', { r: 2.7, w: 3.1, ow: [1.2, 1.6], k: [[-20, 3]] }]], K: [[0, 30, -3.4, 0.7, 3.3, 'p', { c: 0x5f4a42, st: 0x57342a, k: 3.8, dy: 0.7 }]], T: [['N', 21.5, 6.9, 0.4, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
