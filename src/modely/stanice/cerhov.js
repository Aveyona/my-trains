// Čerhov: biela poschodová stanica s vysokou polvalbovou strechou a prízemnou verandou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cerhov = blok({
  nazov: 'Čerhov', p: [216444116, 484607323], os: [0.44378, 0.89614], podlazia: 2,
  obrys: [[10.0, 11.2], [10.0, 9.4], [-0.0, 9.4], [0.0, 0.8], [16.6, 0.0], [17.0, 11.2]],
st: { OM: 0xe6e3dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7e6c62, LEM: 0x7a302c, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 10, 0.8, 9.6, 5.6, 'v', { r: 3.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5], n: 2, k: [[5, 5]] }], [9.8, 16.8, 0.4, 11.2, 3.6, 's', { r: 2.2, w: 2.9, ow: [1.1, 1.5] }]], T: [['N', 5, 3.5, 0.8, 1.5, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
