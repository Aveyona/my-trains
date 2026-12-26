// Detva: žltá prízemná stanica so štítom, oblúkovým podstienkom na kamenných stĺpoch a nižším výklenkom ku koľaji.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const detva = blok({
  nazov: 'Detva', p: [194062095, 485336372], os: [0.88607, 0.46356], podlazia: 1,
  obrys: [[17.8, 0.0], [17.8, 13.2], [0.0, 13.2], [0.0, 5.2], [7.3, 5.2], [7.3, 0.0]],
st: { OM: 0xe9d3a0, SOK: 0xb5a58a, vs: 0.4, RAM: 0x6b3f2c, KR: 0x5f4a40, LEM: 0x7a4436, DR: 0x57342a, KM: 0x9a8a7a }, dl: 5,
  D: [[0, 17.8, 5.2, 13.2, 4.7, 's', { r: 4.1, pe: 0.7, pr: 0.7, w: 3, bez: 'V', cs: 0xe6e2d8 }], [7.3, 14, 0.6, 5.2, 3.1, 'v', { r: 0.9, h0: 0.3, h1: 0.3, w: 3, pe: 0.3 }]], T: [['V', 11.8, 3.75, 17.8, 2], ['S', 16.2, 3.6, 13.2, 2]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); const K = 0x3b2f29, O = 0x9a938c, ob = (d, k, u, w) => { const s = d === 'S' ? 0.13 : 0.03, p = (a, b, y0, y1, r, c) => d === 'V' ? kv(k + Math.min(0, r), k + Math.max(0, r), y0, y1, a, b, c) : kv(a, b, y0, y1, k + Math.min(0, r), k + Math.max(0, r), c); p(u - w / 2, u + w / 2, 0, 2.2, s, K); const a = d === 'V' ? [k, F + 2.2, u] : [u, F + 2.2, k], b = d === 'V' ? [k + s, F + 2.2, u] : [u, F + 2.2, k + s]; S.b.rod(a, b, w / 2, K, 20); for (const q of [-1, 1]) p(u + q * (w / 2 + 0.3) - 0.3, u + q * (w / 2 + 0.3) + 0.3, 0, 2.2, 0.16, O); }; ob('V', 17.8, 11.4, 2.2); ob('V', 17.8, 8.1, 2.2); ob('S', 13.2, 16.2, 2.1); },
});
