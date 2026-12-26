// Jasov: dlhá biela prízemná stanica s hnedou strechou s polvalbami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const jasov = blok({
  nazov: 'Jasov', p: [209684574, 486835068], os: [0.66720, 0.74488], podlazia: 1,
  obrys: [[26.0, 0.0], [25.9, 6.0], [0.0, 5.9], [0.1, 0.0]],
st: { OM: 0xe4e1d8, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x7a5e52, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4.4,
  D: [[0, 26, 0, 6, 3.9, 'v', { r: 2.2, pe: 0.7, w: 2.9, ow: [1.1, 1.5], dv: 3, k: [[8, 3], [18, 3]] }]], T: [['N', 20, 3.3, 0, 2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
