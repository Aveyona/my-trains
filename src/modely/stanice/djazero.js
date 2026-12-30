// Devínske Jazero: opustená sivá stanica s dvoma štítmi, zamurovanými oknami a dlhou prízemnou časťou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const djazero = blok({
  nazov: 'Devínske Jazero', p: [169608042, 482506068], os: [0.05202, 0.99865], podlazia: 2,
  obrys: [[0.0, 11.4], [5.4, 11.4], [5.4, 12.3], [12.2, 12.3], [12.2, 11.4], [19.2, 11.4], [19.2, 12.4], [26.3, 12.4], [26.3, 11.4], [30.8, 11.4], [30.7, 0.8], [26.2, 0.8], [26.2, -0.0], [18.7, -0.0], [18.7, 0.8], [12.1, 0.8], [12.1, 0.0], [5.7, 0.0], [5.7, 0.9], [0.0, 0.9]],
st: { OM: 0xa89c8a, SOK: 0x7a7064, vs: 0.6, RAM: 0xd9d4c8, KR: 0x6b5a50, LEM: 0x4a3a32, DR: 0x57443a, KM: 0x8a4a3c }, dl: 5,
  D: [[0, 30.8, 0.9, 11.4, 4.8, 's', { r: 2.9, w: 2.8, ow: [1.1, 1.8], n: 1, k: [[9, 6], [15, 6], [22, 6]] }], [-37.9, -17.4, -2.4, 7.9, 2.2, 's', { r: 2.7, w: 3, ow: [1.2, 1.6] }]], Q: [[5.7, 12.1, 'N', 6.6, 2.3, 5, { n: 2, m: 2 }], [18.7, 26.2, 'N', 6.6, 2.5, 5, { n: 2, m: 2 }], [5.4, 12.2, 'S', 6.6, 2.4, 5, { n: 2, m: 2 }], [19.2, 26.3, 'S', 6.6, 2.4, 5, { n: 2, m: 2 }]], T: [['N', 8.9, 4.1, 0.15, 4, undefined, { bg: '#3f7f94', fg: '#ffffff' }]],
});
