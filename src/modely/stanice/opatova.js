// Trenčín-Opatová: zastávka po modernizácii: modrá oceľová konštrukcia, tehlový parapet a presklené steny.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const opatova = blok({
  nazov: 'Trenčín-Opatová', p: [180882352, 489100965], os: [0.12514, -0.99214], podlazia: 1,
  skryte: [[20.0, 1.2], [-23.3, 1.2], [20.8, -15.3], [-81.2, 1.0], [-81.7, -14.2]],
  obrys: [[13.5, 0.0], [0.0, -0.0], [0.0, 3.3], [0.0, 8.6], [7.0, 8.6], [7.0, 6.8], [13.5, 6.8], [13.5, 3.3]],
st: { OM: 0xb25a48, SOK: 0xb5aea2, vs: 0.3, RAM: 0xc9ccd0, LEM: 0x4f86c4, DR: 0x3e6ca8 }, dl: 1.6, lampy: 0, dlx: [-0.6, 14.2],
  D: [[0, 3.2, 4.2, 8.4, 2.8, 'p', { bez: 'NSZV', dv: 0, pe: 0.1, lh: 0.2 }]], K: [[0, 13.5, 0.4, 6.8, 3.2, 'k', { l: 0x4f86c4, c: 0x8a8f94, pod: 0xd6cdb8, st: 0x4f86c4, zs: 1, k: 4.2, h: 0.5 }]], T: [['N', 6.7, 2.75, 0.5, 3.8]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const R = 0xb25a48; kv(3.2, 13.5, 0, 0.35, 6.55, 6.8, 0xb5aea2); kv(3.2, 13.5, 0.35, 1.25, 6.55, 6.8, R); kv(13.25, 13.5, 0, 1.25, 1.6, 6.8, R); for (let x = 3.3; x < 13.2; x += 1.7) { kv(x, x + 1.6, 1.3, 2.85, 6.64, 6.7, 0xa9b8bd); kv(x - 0.05, x + 0.03, 1.25, 3, 6.6, 6.76, 0x4f86c4); } for (let z = 1.7; z < 6.5; z += 1.65) kv(13.34, 13.4, 1.3, 2.85, z, z + 1.5, 0xa9b8bd); },
});
