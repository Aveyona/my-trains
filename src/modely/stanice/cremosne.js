// Čremošné: krémovožltá poschodová stanica s hnedočervenou valbovou strechou a nižšou bočnou časťou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const cremosne = blok({
  nazov: 'Čremošné', p: [189512370, 488400753], os: [-0.96100, -0.27656], podlazia: 2,
  obrys: [[0.0, 0.0], [17.0, -0.0], [17.0, 9.6], [9.9, 9.6], [9.9, 11.5], [0.0, 11.5]],
st: { OM: 0xeadcae, SOK: 0xa89a80, vs: 0.8, RAM: 0x8a4a3c, KR: 0xa05a48, LEM: 0x6b4034, DR: 0x57443a, KM: 0x8a5a4c }, dl: 6.4,
  D: [[0, 9.9, 0, 11.5, 7.7, 'v', { r: 4.5, w: 2.9, k: [[3, 5], [7, 7]] }], [9.9, 17, 0.4, 9.6, 3.7, 'v', { r: 2.6, h0: 0.1, w: 2.9, k: [[13, 6]] }]], K: [[3.6, 6.6, -1.4, 0.1, 3, 'k', { l: 0x8d8a80, c: 0x8d8a80, pod: 0xd9d0b0, st: 0x8d8a80, zs: -1, k: 2.6, rs: 0.05, h: 0.16 }]], T: [['N', 5, 3.85, 0, 3.4, undefined, { bg: '#3a332c', fg: '#e9e2cc' }], ['V', 8, 5.6, 9.9, 3.4, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
});
