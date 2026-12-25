// Bratislava predmestie: sivobiela trojpodlažná budova s pásmi okien a červenými prvkami, na konci červený blok a veža riadenia so širokou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const predmestie = blok({
  nazov: 'Bratislava predmestie', p: [171344264, 481849846], os: [-0.49161, 0.87081], podlazia: 3,
  skryte: [[205.3, 173.2], [69.1, -265.4], [75.6, -37.3]],
  obrys: [[0.0, -0.0], [8.6, 0.0], [8.6, 0.8], [68.3, 0.8], [68.3, 4.4], [68.3, 6.4], [68.3, 8.0], [68.3, 13.2], [64.7, 13.2], [64.7, 22.3], [58.2, 22.3], [51.3, 22.3], [51.3, 13.3], [46.7, 13.3], [46.7, 13.9], [26.8, 13.9], [0.0, 13.9]],
st: { OM: 0xd3d5d4, SOK: 0x8a8d8f, RAM: 0x57606a, LEM: 0xb5b9ba, DR: 0x4a5054 }, dl: 10.2,
  D: [[0, 51.3, 0.8, 13.9, 10.2, 'p', { pas: 1, w: 2.6, ow: [1.8, 1.8] }], [51.3, 68.3, 0.8, 13.2, 7.2, 'p', { c: 0xb5503c, ow: [1.8, 1.7], w: 3.2 }], [51.3, 64.7, 13.2, 22.3, 10.4, 'p', { c: 0xb5503c, w: 3 }]], T: [['N', 25, 8.6, 0.8, 11]],
  e: (S, { F }) => { for (let i = 0; i < 19; i++) for (const y of [6.1, 8.9]) if ((i * 7 + y * 10) % 4 < 1) S.b.box(1.7 + i * 2.66, F + y - 0.85, 0.7, 0.5, 1.6, 0.12, 0xc9543c); S.stena(54, 62, 3, 11, F + 10.4, 0xb9bcbc); S.b.box(58, F + 11.7, 7, 8.6, 2.2, 8.6, 0x3d4a50); for (let i = 0; i <= 5; i++) for (const s of [-1, 1]) { S.b.box(53.7 + i * 1.72, F + 11.7, 7 + s * 4.3, 0.14, 2.2, 0.12, 0xd3d5d4); S.b.box(58 + s * 4.3, F + 11.7, 2.7 + i * 1.72, 0.12, 2.2, 0.14, 0xd3d5d4); } S.b.box(58, F + 13.05, 7, 12.6, 0.5, 12.6, 0x8a8d8f); },
});
