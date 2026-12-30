// Nová Baňa: biela stanica s tmavými nárožiami a šambránami, štítom a nízkym krídlom s krytým nástupišťom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const novabana = blok({
  nazov: 'Nová Baňa', p: [186479372, 484134850], os: [-0.65360, 0.75684], podlazia: 2,
  obrys: [[0.2, 0.0], [13.8, -0.0], [13.5, 11.2], [5.0, 10.9], [5.1, 8.1], [0.0, 8.0], [0.0, 7.5]],
st: { OM: 0xebeae5, SOK: 0x4f4642, vs: 0.8, RAM: 0x57443a, KR: 0x86483c, LEM: 0x4a2f28, DR: 0x4a302a, KM: 0x8a5a4c }, dl: 4,
  D: [[5, 13.8, 0, 11.1, 9.1, 'q', { r: 1.9, n: 2, w: 2.7, ow: [1, 1.6], on: { sam: 0x4f403a } }], [0, 5.1, 0.1, 8, 6.9, 's', { r: 2.5, n: 2, w: 2.5, ow: [1, 1.6], on: { sam: 0x4f403a } }], [-22.7, 0.1, 2, 11.5, 4, 's', { r: 2.7, w: 3, ow: [1.2, 1.6], on: { sam: 0x4f403a } }]], K: [[-22.7, 0, -0.5, 2.1, 3.1, 'p', { c: 0x86483c, st: 0x4a302a, k: 4, dy: 0.8 }]], T: [['N', 9.4, 4.05, 0, 3.4], ['V', 5.5, 5.8, 13.8, 3.4]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[5.3, 0, 6.9, -1], [13.5, 0, 6.9, -1], [0.3, 0.1, 6.8, -1], [5.3, 11.1, 6.9, 1], [13.5, 11.1, 6.9, 1]], 0x4f403a, 0.55); },
});
