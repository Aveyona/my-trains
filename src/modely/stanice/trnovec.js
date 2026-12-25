// Trnovec nad Váhom: dlhá nízka budova s vysunutou plochou strechou, ružovou poschodovou časťou a vežičkou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const trnovec = blok({
  nazov: 'Trnovec nad Váhom', p: [179282369, 481524174], os: [0.96727, 0.25375], podlazia: 2,
  obrys: [[29.3, 12.6], [-0.0, 11.8], [0.8, 0.0], [56.4, 0.0], [56.8, 4.8], [86.6, 4.8], [87.4, 15.9], [73.8, 18.4], [73.8, 18.7], [70.6, 18.7], [70.6, 18.5], [52.2, 17.5], [30.0, 17.8]],
st: { OM: 0xc98a74, SOK: 0x7a5a4c, RAM: 0xe9e4da, LEM: 0x8a5a48, DR: 0x5a3f36 }, dl: 14, lampy: 1,
  D: [[0.6, 29.6, 0, 12.2, 7, 'p', { c: 0xdcb9a6, w: 3, ow: [1.8, 1.7], lem: 0xc9a08c }], [29.6, 56.6, 1.6, 17.4, 4.1, 'p', { ow: [1.8, 1.7], w: 3.2 }], [56.6, 87, 5, 17.4, 4.1, 'p', { ow: [1.8, 1.7], w: 3.2 }], [22, 27, 4, 9, 9.6, 'p', { c: 0xdcb9a6, w: 2.4, lem: 0xc9a08c }]],
  K: [[29.6, 87.6, -1.4, 5, 3.6, 'k', { l: 0x9a6a58, c: 0x8a867c, pod: 0xb59a88, st: 0x8a5a48, zs: -0.8, k: 5.6, h: 0.45 }]], T: [['N', 55, 4.55, -1.2, 9]],
});
