// Štítnik mesto: sivá prízemná stanica s hnedou strechou, stredným štítom a dvoma krídlami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const stitnikm = blok({
  nazov: 'Štítnik mesto', p: [203688684, 486614484], os: [0.35557, 0.93465], podlazia: 1,
  skryte: [[-8.9, -79.9]],
  obrys: [[21.0, 5.3], [25.3, 5.3], [25.2, 12.8], [10.4, 12.8], [10.4, 9.1], [-0.0, 9.1], [0.0, 0.4], [10.9, 0.4], [10.9, -0.0], [21.0, 0.0]],
st: { OM: 0xc4c1b6, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5a4e, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 3.4,
  D: [[10.4, 21, 0, 12.8, 4.5, 'q', { r: 3.6, w: 2.8, ow: [1, 1.6] }], [0, 10.5, 0.4, 9.1, 4.5, 's', { r: 2.9, w: 2.9, ow: [1.1, 1.5], k: [[6, 5]] }], [20.9, 25.2, 5.3, 12.8, 3.8, 's', { r: 2.1, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 15.7, 3.9, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
