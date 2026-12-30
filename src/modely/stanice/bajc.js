// Bajč: biela poschodová stanica s červenými pásmi a nárožiami, kosoštvorcovým okienkom v štíte a nižšími krídlami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const bajc = blok({
  nazov: 'Bajč', p: [182113365, 479264543], os: [0.29207, 0.95640], podlazia: 2,
  skryte: [[-49.4, -78.3]],
  obrys: [[0.0, -0.0], [19.2, 0.0], [19.2, 10.2], [14.3, 10.2], [14.3, 12.8], [3.7, 12.8], [3.7, 7.6], [0.0, 7.6]],
st: { OM: 0xe4e2dc, SOK: 0xa0403c, vs: 0.7, RAM: 0x7a3a34, KR: 0xa06a54, LEM: 0x8a302e, DR: 0x57302a, KM: 0x8a4a3c }, dl: 2.6,
  D: [[3.7, 14.3, 0, 12.8, 6.8, 'q', { r: 3.5, n: 2, w: 3.2, ow: [1.2, 1.7], k: [[6, 9]] }], [14.2, 19.2, 0.3, 10.2, 7.6, 's', { r: 3.2, w: 2.4 }], [0, 3.8, 0.3, 7.6, 3.8, 's', { r: 2, w: 2.4 }]], T: [['N', 9, 4.05, 0, 2.2, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; const C = 0xa03c3a; rohy([[4, 0, 6.8, -1], [14, 0, 6.8, -1], [4, 12.8, 6.8, 1], [14, 12.8, 6.8, 1]], C); for (const z of [-0.06, 12.8]) kv(3.7, 14.3, 3.35, 3.6, z, z + 0.06, C); for (const z of [-0.09, 12.8]) S.b.quad([9, F + 7.5, z], [9.6, F + 8.2, z], [9, F + 8.9, z], [8.4, F + 8.2, z], C), S.b.quad([8.4, F + 8.2, z], [9, F + 8.9, z], [9.6, F + 8.2, z], [9, F + 7.5, z], C); },
});
