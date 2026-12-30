// Telekomunikačná veža Mních nad stanicou Ružomberok podľa fotografií: 40 m priehradová veža s červenými a bielymi pásmi, dvoma plošinami a anténami, pri päte biely domček a dva kontajnery.
// Poloha a výška sú z OpenStreetMap, pôdorys podľa leteckej snímky. Osi: x = východ, z = juh, pootočené o 17°, y = 0 terén pri päte.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { vystrazne } from '../../vystrazne.js';

const CE = 0xb3202a, BI = 0xeceae4, SI = 0x8f9493, TM = 0x4b5256, P0 = [193180132, 490840790], CU = 0.956, SU = 0.292;
const R = [[-1, -1], [1, -1], [1, 1], [-1, 1]], PAS = [[7.6, CE], [11, BI], [16, CE], [20.8, BI], [25, CE], [29, BI], [33.3, CE], [36.6, BI], [40, CE]], farba = (y) => PAS.find((p) => y < p[0] + 0.01)[1];
/** polovica šírky veže vo výške y */
const sirka = (y) => y < 20.8 ? 3.35 - 2.15 * (y / 20.8) ** 0.86 : y < 33.3 ? 0.78 - 0.16 * (y - 20.8) / 12.5 : 0.32;
const OBR = [[-17, -30], [22, -28], [26, 8], [12, 17], [-14, 15], [-20, -6]];

function postav() {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), B = (y, i, s = sirka(y)) => [R[i % 4][0] * s, y, R[i % 4][1] * s], st = (p, q) => p.map((v, j) => (v + q[j]) / 2);
  const usek = (y0, y1, n, r, v, K) => { for (let k = 0; k < n; k++) { const a = y0 + (y1 - y0) * k / n, c = y0 + (y1 - y0) * (k + 1) / n, col = farba((a + c) / 2); for (let i = 0; i < 4; i++) {
    b.rod(B(a, i), B(c, i), r, col, 5).rod(B(c, i), B(c, i + 1), v, col, 4); if (K) { const m = st(B(c, i), B(c, i + 1)); b.rod(B(a, i), m, v, col, 4).rod(B(a, i + 1), m, v, col, 4); } else b.rod(k % 2 ? B(a, i) : B(a, i + 1), k % 2 ? B(c, i + 1) : B(c, i), v, col, 4); } } };
  // široká spodná časť s vystužením do V, užší nadstavec, úzky hrot
  usek(0.3, 7.6, 3, 0.15, 0.075, true); usek(7.6, 11, 2, 0.13, 0.06, true); usek(11, 16, 3, 0.12, 0.06, true); usek(16, 20.8, 4, 0.1, 0.05, true); usek(20.8, 25, 5, 0.08, 0.035); usek(25, 29, 5, 0.075, 0.032); usek(29, 33.3, 5, 0.07, 0.03); usek(33.3, 36.6, 5, 0.05, 0.022); usek(36.6, 40, 5, 0.05, 0.022);
  for (let i = 0; i < 4; i++) { const q = B(0, i); b.box(q[0], -0.7, q[2], 1.1, 2.2, 1.1, 0xa39d90); }
  // rebrík s káblami stredom veže
  for (const e of [-0.22, 0.22]) b.rod([e, 0, 0.1], [e, 33.3, 0.1], 0.03, SI, 4); for (let y = 0.4; y < 33; y += 0.5) b.rod([-0.22, y, 0.1], [0.22, y, 0.1], 0.018, SI, 3); for (const e of [-0.28, -0.12, 0.04, 0.2]) b.rod([e, 0.4, -0.24], [e * 0.7, 32, -0.2], 0.035, 0x1d2022, 4);
  // plošiny so zábradlím
  const plosina = (y, s, h, col) => { b.box(0, y, 0, s * 2, 0.12, s * 2, col).box(0, y - 0.18, 0, s * 2, 0.16, 0.14, CE).box(0, y - 0.18, 0, 0.14, 0.16, s * 2, CE); for (let i = 0; i < 4; i++) { const A = B(y, i, s), D = B(y, i + 1, s); for (const e of [0.5, 1]) b.rod([A[0], y + h * e, A[2]], [D[0], y + h * e, D[2]], 0.035, CE, 4); for (let k = 0; k < 4; k++) { const q = A.map((v, j) => v + (D[j] - v) * k / 4); b.rod(q, [q[0], y + h, q[2]], 0.035, CE, 4); } } }; plosina(20.8, 2.45, 1.2, 0x9c3a36); plosina(33.3, 1.25, 1.05, 0x3f4548);
  // paraboly, doskové a tyčové antény
  const tanier = (x, y, z, r, a) => { const d = [Math.sin(a), 0, Math.cos(a)], P = (k) => [x + d[0] * k, y, z + d[2] * k]; b.rod(P(0), P(0.35 * r + 0.08), r, BI, 14).rod(P(-0.6), P(0), 0.05, SI, 5); };
  for (const q of [[-1.5, 20, 1.5, 0.45, 5.6], [-1.3, 24.2, 0.7, 0.42, 5], [1.35, 22.8, 0.9, 0.5, 1.2], [-1.2, 26, 0.6, 0.45, 5.2], [0.8, 26.4, -1, 0.35, 3], [1.1, 29, 0.5, 0.3, 1.6], [-1, 29.6, -0.6, 0.3, 4.4], [2, 13.4, 1.7, 0.4, 0.9]]) tanier(...q);
  for (let i = 0; i < 4; i++) { const q = B(33.3, i, 1.35); b.rod(q, [q[0], 35.3, q[2]], 0.04, SI, 5).box(q[0], 34.6, q[2], 0.26, 1.5, 0.16, BI, i * 1.571 + 0.785); const w = B(20.8, i, 2.6); b.rod(w, [w[0], 23, w[2]], 0.04, SI, 5); }
  b.box(-0.55, 35.6, 0.2, 0.3, 1, 0.2, 0xc7a64a).box(0.6, 31.2, 0.3, 0.24, 1.3, 0.16, BI).box(-0.62, 31.4, -0.3, 0.24, 1.3, 0.16, BI); for (const y of [37.6, 38.6, 39.4]) b.rod([-0.55, y, 0], [0.55, y, 0], 0.025, SI, 4);
  b.rod([0, 39.9, 0], [0, 40.5, 0], 0.05, SI, 5).box(0, 40.7, 0, 0.34, 0.4, 0.34, 0x8e1512); G.add(vystrazne([[0, 40.8, 0, 1]])); // bliká len na vrchu

  // biely domček s pultovou strechou, okná a dvere smerom k veži
  const x0 = -1.8, x1 = 6.8, z0 = -16.4, z1 = -8.8; o.kvader(x0, x1, -1.6, 3.1, z0, z1, 0xe9e7df); b.box(2.5, 0, -12.6, 8.7, 0.7, 7.7, 0x8c877c); { const y = (z) => 3.18 + (z1 + 0.4 - z) * 0.05, a = x0 - 0.35, c = x1 + 0.35, m = z0 - 0.35, n = z1 + 0.4; b.quad([a, y(n), n], [c, y(n), n], [c, y(m), m], [a, y(m), m], 0x555b5e); b.quad([a, 3.02, m], [c, 3.02, m], [c, 3.02, n], [a, 3.02, n], 0x8b8880); for (const [p, q] of [[[a, n], [c, n]], [[c, n], [c, m]], [[c, m], [a, m]], [[a, m], [a, n]]]) b.quad([p[0], 3.02, p[1]], [q[0], 3.02, q[1]], [q[0], y(q[1]), q[1]], [p[0], y(p[1]), p[1]], 0xd6d3ca); }
  b.box(-0.4, 1.15, z1 + 0.03, 1, 2.1, 0.08, 0x6d4a34).box(-0.4, 2.35, z1 + 0.25, 1.3, 0.08, 0.6, TM); for (const x of [2.2, 4.6]) b.box(x, 1.75, z1 + 0.02, 1.3, 1, 0.06, 0xd9d6cc).box(x, 1.75, z1 + 0.05, 1.14, 0.84, 0.05, 0x27323a); b.box(x1 + 0.03, 1.8, -12.4, 0.06, 0.8, 1.1, 0x27323a);
  // káblový mostík k veži a dva kontajnery s klimatizáciou
  b.box(0.6, 2.75, -6, 0.5, 0.07, 5.8, SI); b.rod([0.6, 0, -5], [0.6, 2.7, -5], 0.05, SI, 5);
  for (const [x, z, w, d, h, c] of [[10.3, -12.5, 2.6, 6.6, 2.7, 0xc9cbc6], [9.9, -3, 3.9, 3.2, 2.7, 0xdddcd4]]) { b.box(x, 1.5, z, w, h, d, c).box(x, 2.9, z, w + 0.16, 0.12, d + 0.16, TM).box(x, -0.1, z, w - 0.2, 1, d - 0.2, 0x8c877c).box(x - w / 2 - 0.02, 1.3, z + d * 0.22, 0.06, 2, 0.95, 0x868d91).box(x - w / 2 - 0.2, 1.9, z - d * 0.22, 0.38, 0.6, 0.85, BI); }
  // plot z pletiva okolo veže
  for (const [p, q] of [[[-5, 5], [13, 5]], [[13, 5], [13, -18]], [[13, -18], [-5, -18]], [[-5, -18], [-5, -2]], [[-5, 1.5], [-5, 5]]]) { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(l / 2.8); for (let i = 0; i <= n; i++) { const x = p[0] + (q[0] - p[0]) * i / n, z = p[1] + (q[1] - p[1]) * i / n; b.rod([x, -0.5, z], [x, 1.75, z], 0.035, SI, 5); } for (const y of [0.25, 0.75, 1.25, 1.7]) b.rod([p[0], y, p[1]], [q[0], y, q[1]], 0.012, SI, 3); }
  return { G, b, o, t, svetla: [] };
}

export const mnich = {
  nazov: 'Vysielač Mních Ružomberok', druh: 'telekomunikačná veža', p: P0, os: [CU, SU], podlazia: 1, nm: 649.2, dominanta: 7000, zem: 0,
  casti: [[-3.4, 3.4, -3.4, 3.4], [-1.8, 6.8, -16.4, -8.8], [9, 11.6, -15.8, -9.2], [7.9, 11.9, -4.6, -1.4]],
  obrys: OBR, oblast: true, okolie: () => ({ cistina: [OBR.map(([u, v]) => [P0[0] + (u * CU - v * SU) / 0.007295, P0[1] - (u * SU + v * CU) / 0.01112])] }),
  plocha: [-5, 13, -18, 5],
  postav,
};
