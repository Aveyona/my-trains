// Veľký Kýr: žltá prízemná stanica s ružovými nárožiami, hnedou strechou a modrými názvami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const vkyr = blok({
  nazov: 'Veľký Kýr', p: [181509167, 481832910], os: [-0.18426, -0.98288], podlazia: 1,
  obrys: [[11.0, 8.7], [11.0, 11.6], [8.8, 11.7], [4.5, 11.7], [0.2, 11.8], [0.0, -0.0], [10.8, -0.0]],
st: { OM: 0xe9c258, SOK: 0x7a4a3c, vs: 0.7, RAM: 0x57342a, KR: 0x5f4a40, LEM: 0x57302a, DR: 0x57342a, KM: 0x8a4a3c }, dl: 5,
  D: [[0, 10.8, 0, 8, 2.5, 's', { r: 2.5, pr: 0.6, w: 2.7, ow: [1.2, 1.5], k: [[5.4, 4]] }], [0.2, 10.9, 7.9, 11.7, 3, 'p', { w: 3, dv: 0 }]], T: [['N', 7.6, 1.9, 0, 2.6], ['V', 4, 2.6, 10.8, 2.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 3.9, -1], [0.25, 8, 3.9, 1], [10.55, 0, 3.9, -1], [10.55, 8, 3.9, 1]], 0xdc9c8a, 0.5); },
});
