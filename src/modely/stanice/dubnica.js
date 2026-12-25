// Dubnica nad Váhom: žltá poschodová budova s hnedou valbovou strechou, nízkym koncom so stĺpmi a vysokým portálom k mestu.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const dubnica = blok({
  nazov: 'Dubnica nad Váhom', p: [181675358, 489660577], os: [0.84658, -0.53226], podlazia: 2,
  skryte: [[-211.3, -38.2]],
  obrys: [[0.0, 18.0], [0.0, 5.3], [-0.0, 0.0], [18.1, -0.0], [36.3, 0.0], [36.3, 6.0], [44.3, 6.0], [44.2, 3.9], [49.9, 3.9], [49.9, 6.2], [62.5, 6.2], [62.5, 18.6], [23.5, 18.6], [23.5, 20.6], [11.6, 20.6], [11.6, 18.0]],
st: { OM: 0xe9c95f, SOK: 0x8a5a48, vs: 0.8, RAM: 0x6b4438, KR: 0x7a5a48, LEM: 0x4f3a30, DR: 0x7a332a }, dl: 6.6,
  D: [[18, 44, 0, 18.4, 7.4, 'v', { r: 3, w: 2.8, k: [[26, 8], [35, 10]] }], [44, 62.5, 6.2, 18.6, 6.6, 'v', { r: 2.4, h0: 0, w: 2.8 }], [0, 18, 2, 18, 4.1, 'v', { r: 2.8, h1: 0 }], [11.6, 23.5, 17.9, 20.6, 9.6, 'p', { sk: 'S', bez: 'ZV', w: 2.2, n: 1, lem: 0xd9b850 }]],
  K: [[-1, 44, -2.8, 0.4, 3.5, 'k', { l: 0x6b4a3c, pod: 0xb59a78, st: 0xd9b850, zs: -2.2, k: 4.4, rs: 0.18, h: 0.4 }]], T: [['N', 31, 4.5, 0, 6], ['S', 17.5, 9.1, 20.6, 8]],
});
