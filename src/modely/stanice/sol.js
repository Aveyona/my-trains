// Soľ: okrovožltá poschodová stanica s dlhým prízemným krídlom a tmavou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sol = blok({
  nazov: 'Soľ', p: [216002480, 489319497], os: [0.83068, 0.55675], podlazia: 2,
  obrys: [[34.7, 10.7], [23.6, 10.6], [23.6, 10.2], [-0.0, 10.2], [0.0, -0.0], [24.1, 0.0], [24.1, 0.5], [34.8, 0.4]],
st: { OM: 0xdcae5c, SOK: 0x8a7050, vs: 0.6, RAM: 0xeae2ce, KR: 0x57504c, LEM: 0x4a3a34, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[23.6, 34.7, 0.4, 10.6, 8.6, 'v', { r: 3.7, pe: 0.7, n: 2, w: 2.9, ow: [1.4, 1.5] }], [0, 23.7, 0, 10.2, 4.4, 'v', { r: 3.2, h1: 0.1, pe: 0.6, w: 3.1, ow: [1.4, 1.5], dv: 3, k: [[8, 6]] }]], T: [['N', 29.2, 4.4, 0.4, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 5, 3.45, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
