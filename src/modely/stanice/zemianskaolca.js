// Zemianska Olča: žltá poschodová stanica s hranatými nárožiami, svetlými pásmi a oranžovou strechou.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const zemianskaolca = blok({
  nazov: 'Zemianska Olča', p: [178525983, 478080001], os: [-0.92328, -0.38412], podlazia: 2,
  obrys: [[0, 0], [15, 0], [15, 9.5], [0, 9.5]],
st: { OM: 0xdcc08c, SOK: 0x8a8276, vs: 0.6, RAM: 0x57443a, KR: 0xb8583c, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4,
  D: [[0, 15, 0, 9.5, 6.6, 'v', { r: 2.6, w: 2.9, ow: [1.1, 1.6], pe: 0.7, n: 2, k: [[5.0, 5.2], [10.0, 5.2]] }]],  T: [['N', 9.4, 3.7, 0, 2.8, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 6.5, -1], [0.25, 9.5, 6.5, 1], [14.75, 0, 6.5, -1], [14.75, 9.5, 6.5, 1]], 0xefe2c0, 0.5); },
});
