// Dulov: biela stanica so štítom, okrúhlym okienkom, tmavou strechou a modrým názvom.
// Vzhľad podľa verejných fotografií. Budova v mape nie je: miesto, rozmery a strany, ktoré na fotografiách nevidno, sú odhad.
import { blok } from './bloky.js';

export const dulov = blok({
  nazov: 'Dulov', p: [182347307, 490343559], os: [0.62932, -0.77715], podlazia: 1,
  obrys: [[0, 0], [9, 0], [9, 13], [0, 13]],
st: { OM: 0xe4e2dc, SOK: 0x8a7c6c, vs: 0.6, RAM: 0x57443a, KR: 0x4f4442, LEM: 0x57342a, DR: 0x57342a, KM: 0x9a5444 }, dl: 4, lampy: 0,
  D: [[0, 9, 0, 13, 3.8, 'q', { r: 2.6, w: 2.9, ow: [1.1, 1.5], k: [[4.9, 7.2]] }]],  T: [['N', 4.5, 3.65, 0, 1.8]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const rohy = (L, c, w = 0.5) => { for (const [x, z, h, s] of L) kv(x - w / 2, x + w / 2, 0, h, z - (s < 0 ? 0.08 : 0), z + (s < 0 ? 0 : 0.08), c); }; rohy([[0.25, 0, 3.6999999999999997, -1], [0.25, 13, 3.6999999999999997, 1], [8.75, 0, 3.6999999999999997, -1], [8.75, 13, 3.6999999999999997, 1]], 0xc9b89a, 0.5); },
});
