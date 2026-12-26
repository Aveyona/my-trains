// Spišská Belá: oranžová prízemná stanica s jasnou škridlovou strechou a radom komínov.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const spbela = blok({
  nazov: 'Spišská Belá', p: [204516984, 491867475], os: [-0.80154, -0.59793], podlazia: 1,
  obrys: [[24.5, 11.7], [0.0, 11.7], [-0.0, 11.0], [0.0, 7.6], [0.0, 0.0], [24.5, 0.0]],
st: { OM: 0xe6b678, SOK: 0xa89478, vs: 0.6, RAM: 0x6b4a3a, KR: 0xb45038, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 4.6,
  D: [[0, 24.5, 0, 11.7, 4.4, 's', { r: 3.6, pr: 0.6, w: 3, ow: [1, 1.7], dv: 4, k: [[5, 6], [10, 6], [15, 6], [20, 6]] }]], T: [['N', 9, 3.8, 0, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 5.8, 4.1, 0, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
