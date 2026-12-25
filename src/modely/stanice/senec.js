// Senec: biela poschodová budova s červenou strechou a modrým prestrešením, vedľa nej žltá budova s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const senec = blok({
  nazov: 'Senec', p: [174144250, 482137977], os: [-0.97645, 0.21573], podlazia: 2,
  skryte: [[90.7, 121.4]],
  obrys: [[38.6, 12.3], [38.9, 0.2], [0.1, 0.0], [0.1, 4.6], [0.0, 12.3]],
st: { OM: 0xeceae3, SOK: 0x8a867c, RAM: 0x57504a, KR: 0xa8543f, LEM: 0x6b3a2e, DR: 0x4a5a6a }, dl: 5.8,
  D: [[0, 38.8, 0.2, 12.2, 7.2, 's', { r: 2.8, w: 2.8, k: [[12, 5], [27, 5]] }]],
  casti: [[0, 38.8, -4.6, 12.2], [44.8, 63.9, -1.4, 12]],
  e: (S, { F }) => { S.stena(44.8, 63.9, -1.4, 12, F + 7, 0xe0c070); S.plocha(44.8, 63.9, -1.4, 12, F + 7, { c: 0xc9a85c }); for (const y of [2.1, 5.4]) { for (const [d, k] of [['N', -1.4], ['S', 12]]) S.rad(d, k, 45.4, 63.3, F + y, 1.2, 1.6, 6); for (const [d, k] of [['Z', 44.8], ['V', 63.9]]) S.rad(d, k, -0.8, 11.4, F + y, 1.2, 1.6, 4); } },
  K: [[-1.6, 38.9, -4.6, 0.2, 3.6, 'k', { l: 0x5f7f9a, c: 0x7a8a94, pod: 0xc9cdcd, st: 0xd9b84c, zs: -3.8, k: 5.2, h: 0.5 }]], T: [['N', 19, 4.55, 0.2, 5], ['Z', 6.2, 4.6, 0, 4.4]],
});
