// Plešivec: biela budova s červenou strechou: poschodová časť s priečnymi štítmi, nízke konce a dlhá veranda.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const plesivec = blok({
  nazov: 'Plešivec', p: [204084966, 485524373], os: [0.99287, -0.11916], podlazia: 2,
  obrys: [[58.4, -0.0], [58.4, 8.1], [0.0, 8.1], [0.0, -0.0]],
st: { OM: 0xece9df, SOK: 0x7a6a5e, vs: 1, RAM: 0x6b4a3c, KR: 0x9a463a, LEM: 0x5a3028 }, dl: 3.7,
  D: [[8, 50, 0, 8.1, 7, 's', { r: 2.4, w: 2.8, k: [[20, 3.6], [29, 4.6], [38, 3.6]] }], [0, 8, 0, 8.1, 4.1, 's', { r: 2.2 }], [50, 58.4, 0, 8.1, 4.1, 's', { r: 2.2 }]],
  Q: [[8.2, 16.4, 'S', 7.2, 3, 4], [41.6, 49.8, 'S', 7.2, 3, 4]], K: [[-0.6, 59, -3, 0, 3.2, 'p', { c: 0x6a4a40, k: 4 }]], T: [['Z', 4, 6.6, 8, 3.6], ['V', 4, 6.6, 50, 3.6], ['N', 29, 4.5, 0, 4]],
});
