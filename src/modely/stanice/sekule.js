// Sekule: vysoký svetlý trojpodlažný dom s tmavou sedlovou strechou a štítmi, vedľa neho nízka hala s modrým lemom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const sekule = blok({
  nazov: 'Sekule', p: [170188837, 486078344], os: [-0.31041, 0.95060], podlazia: 3,
  obrys: [[4.9, 2.0], [4.9, -0.0], [11.8, 0.0], [11.8, 2.0], [16.6, 2.0], [16.6, 10.7], [11.9, 10.7], [11.9, 12.9], [5.2, 12.9], [5.2, 11.4], [0.0, 11.4], [0.0, 1.9]],
st: { OM: 0xdcd9d0, SOK: 0x7d7a72, vs: 0.9, RAM: 0x5a4a42, KR: 0x57443c, LEM: 0x3f2f28 }, dl: 3.2,
  D: [[0, 16.6, 1.9, 11, 8.6, 's', { r: 3.2, n: 3, w: 2.7, ow: [1.1, 1.6], k: [[8, 7]] }]],
  casti: [[0, 16.6, 0, 12.9], [-57.5, -8.4, 3.2, 17]],
  Q: [[4.9, 11.8, 'N', 8.8, 2.8, 5, { n: 3, m: 2 }], [4.9, 11.8, 'S', 8.8, 2.8, 5, { n: 3, m: 2 }]], T: [['Z', 6.4, 5.4, 0, 3.6]],
  e: (S, { F }) => { S.stena(-57.5, -8.4, 3.2, 17, F + 5.6, 0xd9dee2); S.plocha(-57.5, -8.4, 3.2, 17, F + 5.6, { c: 0x4a6f95 }); for (const [d, k] of [['N', 3.2], ['S', 17]]) S.rad(d, k, -56.5, -9.4, F + 2.6, 2.2, 2.2, 14); },
});
