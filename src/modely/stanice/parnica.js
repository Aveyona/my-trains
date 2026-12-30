// Párnica: biela prízemná stanica s vysokým štítom ku koľaji, nízkymi plochými prístavbami a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const parnica = blok({
  nazov: 'Párnica', p: [191969746, 491931028], os: [-0.80783, 0.58941], podlazia: 1,
  obrys: [[4.9, 4.8], [0.0, 4.8], [-0.0, 0.0], [5.4, 0.0], [5.5, 2.1], [13.7, 2.0], [13.7, 0.0], [18.6, 0.1], [18.7, 1.9], [21.1, 2.0], [21.1, 4.5], [13.7, 4.4], [13.7, 8.0], [16.1, 8.0], [16.0, 13.2], [4.9, 13.2]],
st: { OM: 0xe6e5e0, SOK: 0x8a7a70, vs: 0.6, RAM: 0x6b3a30, KR: 0x74493c, LEM: 0x57302a, DR: 0x57302a, KM: 0xa8584a }, dl: 1.8,
  D: [[4.9, 15, 2.1, 13.2, 4.8, 'q', { r: 3.6, w: 2.9, ow: [1.4, 1.5], k: [[12.5, 9]] }], [0, 5, 0, 4.8, 3.4, 'p', { w: 2.4, ow: [1, 1.4], dv: 0 }], [13.7, 21.1, 0.2, 4.5, 3.4, 'p', { w: 2.4, ow: [1.8, 1.3], dv: 0 }]], K: [[4.9, 13.8, 0.2, 2.2, 3.2, 'k', { l: 0x57302a, c: 0x8a867d, pod: 0xb5b0a4, st: 0x57443a, zs: 0.6, k: 4, h: 0.3 }]], T: [['N', 9.4, 3.75, 0.1, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }], ['Z', 2.4, 2.9, 0, 2.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { S.b.rod([9.95, F + 5.6, 2.08], [9.95, F + 5.6, 2], 0.32, 0x4a3a32, 14); },
});
