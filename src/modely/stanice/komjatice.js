// Komjatice: biela poschodová stanica s červenými pásmi a nárožiami, stredným štítom a tmavou strechou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const komjatice = blok({
  nazov: 'Komjatice', p: [181640297, 481519791], os: [0.09112, -0.99584], podlazia: 2,
  obrys: [[20.1, 0.0], [20.2, 8.1], [15.1, 8.2], [15.2, 12.0], [5.0, 12.0], [5.1, 8.1], [-0.0, 8.1], [0.1, 0.0]],
st: { OM: 0xe9e8e4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x4a4444, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 5,
  D: [[0, 20.2, 0.8, 8.1, 9.2, 's', { r: 1.3, w: 2.9, ow: [1.1, 1.5], n: 2, on: { sam: 0xa84a40 } }]], Q: [[5, 15.2, 'N', 9.6, 3, 5, { n: 2, m: 4 }], [5, 15.2, 'S', 9.6, 3, 5, { n: 2, m: 4 }]], T: [['N', 10.1, 4.05, 0.05, 3, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0.8, 6.5, -1], [0.25, 8.1, 6.5, 1], [19.95, 0.8, 6.5, -1], [19.95, 8.1, 6.5, 1]], 0xa84a40, 0.5); rohy([[5.3, 0.05, 6.9, -1], [14.9, 0.05, 6.9, -1]], 0xa84a40); },
});
