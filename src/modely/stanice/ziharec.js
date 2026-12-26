// Žihárec: svetložltá prízemná stanica s hnedými tehlovými nárožiami, zubatým štítom a kosoštvorcovým oknom.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const ziharec = blok({
  nazov: 'Žihárec', p: [178812431, 480789178], os: [0.99664, 0.08188], podlazia: 1,
  obrys: [[0.0, 5.4], [3.2, 5.4], [3.2, 0.0], [18.0, 0.0], [18.0, 8.0], [13.5, 8.0], [13.5, 12.8], [2.9, 12.8], [2.9, 11.7], [0.0, 11.7]],
st: { OM: 0xeae0c0, SOK: 0x6b4438, vs: 0.7, RAM: 0x57342a, KR: 0x6b4a40, LEM: 0x57302a, DR: 0x57302a, KM: 0x9a5444 }, dl: 4,
  D: [[3.2, 13.6, 0, 12.8, 4.5, 'q', { r: 3.3, w: 3, ow: [1, 1.8], on: { sam: 0x7a4438 } }], [13.5, 18, 0.6, 8, 4, 's', { r: 2.2, w: 2.6, ow: [1, 1.6] }], [0, 3.3, 5.4, 11.7, 3.2, 'p', { w: 2.6, dv: 0 }]], T: [['N', 8.4, 4.35, 0, 1.9]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[3.5, 0, 4.4, -1], [3.5, 12.8, 4.4, 1], [13.3, 0, 4.4, -1], [13.3, 12.8, 4.4, 1]], 0x7a4438, 0.6); for (const z of [-0.06, 12.86]) S.b.quad([8.4, F + 5.6, z], [8.9, F + 6.2, z], [8.4, F + 6.8, z], [7.9, F + 6.2, z], 0x3f3a38), S.b.quad([7.9, F + 6.2, z], [8.4, F + 6.8, z], [8.9, F + 6.2, z], [8.4, F + 5.6, z], 0x3f3a38); },
});
