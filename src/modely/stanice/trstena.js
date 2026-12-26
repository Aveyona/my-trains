// Trstená: svetlá konečná stanica s tmavou strechou, sivými šambránami, poschodovou časťou a dlhou drevenou strieškou.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Výšky, rozdelenie okien a strany, ktoré na nich nevidno, sú odhad.
import { blok } from './bloky.js';

export const trstena = blok({
  nazov: 'Trstená', p: [196193552, 493610459], os: [-0.69457, 0.71942], podlazia: 2,
  obrys: [[31.3, 3.9], [31.9, 13.2], [25.8, 13.6], [25.8, 15.6], [19.2, 16.0], [0.7, 17.1], [-0.0, -0.0], [23.0, 0.0], [23.3, 3.9]],
st: { OM: 0xe6e4d6, SOK: 0x4f5558, vs: 0.9, RAM: 0x57342a, KR: 0x4a4442, LEM: 0x3c3634, DR: 0x57342a, KM: 0x8f8a82 }, dl: -0.2, lampy: 0,
  D: [[0, 22.8, 3.9, 16.3, 4.7, 's', { r: 4.6, w: 3.4, ow: [1.2, 1.9], on: { sam: 0x7a8084 }, k: [[17, 9]] }], [22.6, 31.7, 3.9, 14.4, 7.8, 'v', { r: 1.6, n: 2, w: 3, ow: [1.1, 1.7], on: { sam: 0x7a8084 }, k: [[25, 9]] }]], K: [[0, 22.8, 0.6, 4, 3.6, 'p', { c: 0x4a4442, st: 0x4a3328, k: 4.4, dy: 0.7, pod: 0x57443a }]], T: [['N', 26.2, 4.55, 3.9, 3.8], ['S', 26.5, 4.5, 14.4, 2.6]],
  e: (S, { F }) => { const kv = (x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, F + (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c); for (const [x, z, s] of [[28.9, 3.9, -1], [21, 16.3, 1]]) { const m = 8, w = 2.4, Z = z + s * 1.6; for (let i = 0; i < m; i++) { const a = -w + 2 * w * i / m, b = -w + 2 * w * (i + 1) / m, y = (q) => F + 3 + 0.8 * (1 - (q / w) ** 2), A = [x + a, y(a), z], C = [x + b, y(b), z], D2 = [x + b, y(b), Z], E = [x + a, y(a), Z]; S.b.quad(A, C, D2, E, 0xb5bcb4); S.b.quad(E, D2, C, A, 0xb5bcb4); } for (const q of [-w, w]) S.b.rod([x + q, F + 3, z], [x + q, F + 3, Z], 0.05, 0x7a4438, 6); S.b.rod([x - w, F + 3, Z], [x + w, F + 3, Z], 0.05, 0x7a4438, 6); } for (const q of [19.4, 22.4]) S.b.rod([q, F, 17.8], [q, F + 3, 17.8], 0.05, 0x7a4438, 6); },
});
