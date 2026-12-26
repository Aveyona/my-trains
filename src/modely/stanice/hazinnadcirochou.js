// Hažín nad Cirochou: biela stanica so sivou plechovou strechou a zelenými nárožiami.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const hazinnadcirochou = blok({
  nazov: 'Hažín nad Cirochou', p: [219575811, 489318055], os: [0.92150, -0.38837], podlazia: 1,
  obrys: [[0, 0], [10, 0], [10, 12], [0, 12]],
st: { OM: 0xeceae4, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x8f9698, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 10, 0, 12, 3.8, 'q', { r: 2.9, w: 2.9, ow: [1.1, 1.5], k: [[5.4, 6.6]] }]],  T: [['N', 5.0, 3.65, 0, 3.6, undefined, { bg: '#e9e6dc', fg: '#2f2c28' }]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 3.6999999999999997, -1], [0.25, 12, 3.6999999999999997, 1], [9.75, 0, 3.6999999999999997, -1], [9.75, 12, 3.6999999999999997, 1]], 0x3f6a58, 0.5); },
});
