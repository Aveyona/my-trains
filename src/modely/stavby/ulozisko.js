// Vysielač Úložisko nad Havránkom podľa dvoch fotografií: 65 m vysoká priehradová veža s dvoma veľkými plošinami, úzkym nadstavcom a červeno-bielym hrotom, pri päte prízemná budova.
// Poloha, pôdorys a výška veže sú z OpenStreetMap. Os x = východ, z = juh, y = 0 terén pri päte veže. Nohy sú pootočené o UH.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { vystrazne } from '../../vystrazne.js';

const UH = 0.536, C = Math.cos(UH), S = Math.sin(UH), HR = 0x7d3d37, HR2 = 0x64302c, SI = 0x8f9493, BI = 0xe8eae8, CE = 0xb02a20, OM = 0xe0d6b8, BET = 0xa39d90;
const W = (a, y, c) => [a * C + c * S, y, -a * S + c * C], R = [[-1, -1], [1, -1], [1, 1], [-1, 1]];

const CIST = [[-46, -20], [-20, -30], [12, -26], [27, -10], [25, 14], [12, 36], [-14, 46], [-44, 38], [-58, 8]];
function postav() {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [];
  const p = (s, y, i) => W(R[(i + 4) % 4][0] * s, y, R[(i + 4) % 4][1] * s), kv = (a, y, c, w, h, d, col) => { const q = W(a, y, c); b.box(q[0], q[1], q[2], w, h, d, col, UH); };
  /** priehradový úsek: polovičná šírka podľa výšky, vystužený krížom, veľké polia aj rozperami */
  const usek = (s, y0, y1, n, r, q, col, stred) => { for (let k = 0; k < n; k++) { const a = y0 + (y1 - y0) * k / n, c = y0 + (y1 - y0) * (k + 1) / n; for (let i = 0; i < 4; i++) { b.rod(p(s(a), a, i), p(s(c), c, i), r, col, 5).rod(p(s(c), c, i), p(s(c), c, i + 1), q, col, 4); if (stred) { const m = p(s(a), a, i).map((v, j) => (v + p(s(a), a, i + 1)[j]) / 2); b.rod(m, p(s(c), c, i), q, col, 4).rod(m, p(s(c), c, i + 1), q, col, 4); const h = (a + c) / 2, L = (u, v) => u.map((x, j) => (x + v[j]) / 2); b.rod(p(s(h), h, i), L(m, p(s(c), c, i)), q * 0.8, col, 4).rod(p(s(h), h, i + 1), L(m, p(s(c), c, i + 1)), q * 0.8, col, 4); } else b.rod(p(s(a), a, i), p(s(c), c, i + 1), q, col, 4).rod(p(s(a), a, i + 1), p(s(c), c, i), q, col, 4); } } };
  const zab = (s, y, col, h = 1.15) => { for (let i = 0; i < 4; i++) { const A = p(s, y, i), B = p(s, y, i + 1); for (const e of [0.4, 0.78, 1]) b.rod([A[0], y + h * e, A[2]], [B[0], y + h * e, B[2]], 0.035, col, 4); const n = Math.round(s * 1.3); for (let k = 0; k < n; k++) { const q = A.map((v, j) => v + (B[j] - v) * k / n); b.rod(q, [q[0], y + h, q[2]], 0.035, col, 4); } } };
  const tanier = (a, y, c, r, al) => { const q = W(a, y, c), d = [Math.sin(al), 0, Math.cos(al)], P = (k) => q.map((v, j) => v + d[j] * k); b.rod(P(0), P(0.35 * r + 0.1), r, BI, 16).rod(P(-0.5), P(0), 0.09, SI, 5); };

  // nohy na betónových pätkách, vnútorná šachta s rebríkom a malá obslužná plošina
  const s1 = (y) => 2.25 + 4.05 * Math.max(0, 1 - y / 22.4) ** 1.12; usek(s1, 0.4, 22.4, 5, 0.2, 0.085, HR, true); for (let i = 0; i < 4; i++) { const q = p(6.3, 0, i); b.box(q[0], -0.6, q[2], 1.5, 2.1, 1.5, BET, UH); }
  usek(() => 0.95, 0, 22.4, 12, 0.06, 0.035, SI); for (let y = 0.4; y < 22; y += 0.45) b.rod(W(-0.3, y, 0), W(0.3, y, 0), 0.02, SI, 3); for (const e of [-0.3, 0.3]) b.rod(W(e, 0, 0), W(e, 22.4, 0), 0.03, SI, 4);
  kv(0, 8.8, 0, 4.4, 0.16, 4.4, HR2); zab(2.2, 8.9, HR); tanier(2.6, 10.5, 2.2, 0.75, 1.1);
  // prvá veľká plošina: skosený spodok, podlaha, zábradlie, technika
  { const a = 2.3, c = 4.9; for (let i = 0; i < 4; i++) { const A = p(a, 21.6, i), B = p(a, 21.6, i + 1), D = p(c, 23.1, i + 1), E = p(c, 23.1, i); b.quad(A, B, D, E, HR2); b.quad(E, D, B, A, HR2); for (const e of [0.25, 0.5, 0.75]) b.rod(A.map((v, j) => v + (B[j] - v) * e), E.map((v, j) => v + (D[j] - v) * e), 0.09, HR, 4); } }
  kv(0, 23.25, 0, 10, 0.35, 10, HR); zab(4.95, 23.4, BI); for (let i = 0; i < 4; i++) for (const e of [0, 0.5]) { const A = p(4.2, 0, i), B = p(4.2, 0, i + 1), x = A[0] + (B[0] - A[0]) * e, z = A[2] + (B[2] - A[2]) * e; b.rod([x, 23.4, z], [x, 28.2, z], 0.11, HR, 6); }
  usek(() => 1.6, 23.4, 33.6, 5, 0.1, 0.05, HR); kv(-1.8, 24.6, 1.6, 1.8, 2.3, 1.4, 0x9ba3a5); kv(2, 24.5, -1.4, 1.5, 2.1, 2, 0xb9bdbb); kv(0, 24.4, 2.9, 2.6, 1.9, 0.9, 0x7f8788);
  // druhá plošina a nad ňou rozšírený otvorený rám
  { const a = 4.2, c = 4.75; for (let i = 0; i < 4; i++) { const A = p(a, 27.4, i), B = p(a, 27.4, i + 1), D = p(c, 28.4, i + 1), E = p(c, 28.4, i); b.quad(A, B, D, E, HR2); b.quad(E, D, B, A, HR2); } } kv(0, 28.5, 0, 9.6, 0.32, 9.6, HR); zab(4.75, 28.65, BI);
  for (let i = 0; i < 4; i++) { b.rod(p(4.3, 28.6, i), p(5.5, 33.6, i), 0.1, HR, 6); const A = p(5.5, 33.6, i), B = p(5.5, 33.6, i + 1), D = p(1.6, 33.6, i); b.rod(A, B, 0.11, HR, 5).rod(p(5.4, 32.7, i), p(5.4, 32.7, i + 1), 0.06, HR, 4).rod(A, D, 0.08, HR, 5); for (const e of [0.2, 0.4, 0.6, 0.8]) { const q = A.map((v, j) => v + (B[j] - v) * e); b.rod(q, [q[0], 32.7, q[2]], 0.05, HR, 4).rod(q, D.map((v, j) => v + (p(1.6, 33.6, i + 1)[j] - v) * e), 0.05, HR, 4); } }
  kv(5.3, 31.6, 5.3, 0.16, 3.4, 1.1, CE); kv(-5.3, 31.8, 5.3, 0.16, 3, 0.9, CE);
  // paraboly, tyčové a doskové antény okolo plošín
  for (const [a, y, c, r, al] of [[-5.4, 26, 2, 1.15, 5.2], [-5.4, 24.9, -1.6, 0.8, 5], [5.4, 25.2, 1.2, 0.95, 2], [1.4, 25, 5.4, 0.7, 0.6], [-2.6, 30, 5.2, 0.9, 0.2], [5.2, 30.1, -2.4, 1, 1.9], [-5.2, 30.3, -2.8, 0.7, 4.6], [0.5, 30.1, -5.2, 0.85, 3.6], [3.4, 26.6, -5.4, 0.6, 3.3]]) tanier(a, y, c, r, al);
  for (let i = 0; i < 16; i++) { const e = (i % 4) * 0.25 + 0.12, k = i >> 2, A = p(5.05, 0, k), B = p(5.05, 0, k + 1), x = A[0] + (B[0] - A[0]) * e, z = A[2] + (B[2] - A[2]) * e, y = i % 3 ? 28.4 : 23.2; b.rod([x, y, z], [x, y + 3.1 + (i % 4) * 0.35, z], 0.05, i % 2 ? BI : SI, 5); if (i % 2) b.box(x, y + 2.4, z, 0.3, 1.5, 0.2, BI, UH + k * 1.571); }
  // úzky nadstavec s anténami a dvoma malými plošinami, rúra a červeno-biely hrot do 65 m
  usek((y) => 1.45 - (y - 33.6) * 0.035, 33.6, 51.4, 9, 0.09, 0.045, 0x8b7a76); for (const [y, s, c] of [[37.6, 2, HR], [42.8, 2.1, SI], [51.4, 2.3, HR]]) { kv(0, y, 0, s * 2, 0.16, s * 2, c); zab(s, y + 0.08, BI, 1); }
  for (let i = 0; i < 26; i++) { const y = 35 + (i * 0.618 % 1) * 15, k = i % 4, q = W(R[k][0] * 1.7, y, R[k][1] * 1.7 * ((i % 3) - 1)); b.box(q[0], y, q[2], 0.34, 1.5 + (i % 3) * 0.4, 0.22, i % 5 ? BI : SI, UH + k); if (i % 6 === 0) tanier(R[k][0] * 1.9, y + 0.8, R[k][1] * 0.9, 0.5, i); }
  usek(() => 0.55, 51.5, 56.6, 4, 0.06, 0.035, SI); kv(0, 56.6, 0, 1.8, 0.12, 1.8, SI); for (let i = 0; i < 4; i++) { const q = W(R[i][0] * 0.9, 0, R[i][1] * 0.9); b.box(q[0], 54.2, q[2], 0.3, 2.4, 0.3, BI, UH); }
  for (const [y0, y1, c, r] of [[56.6, 58.6, CE, 0.42], [58.6, 60.4, BI, 0.42], [60.4, 62.6, CE, 0.4], [62.6, 63.8, BI, 0.34], [63.8, 65, CE, 0.12]]) b.rod(W(0, y0, 0), W(0, y1, 0), r, c, 12); G.add(vystrazne([[0, 65.3, 0, 1], ...[0, 1, 2, 3].map((i) => { const q = p(4.9, 0, i); b.box(q[0], 30.1, q[2], 0.4, 0.5, 0.4, 0x8e1512); return [q[0], 30.1, q[2], 0]; })])); // hrot bliká, plošina svieti

  // prízemná budova do L s plochou strechou, káblový most k veži, rozvádzače
  const dom = (x0, x1, z0, z1) => { o.kvader(x0, x1, -1.5, 3.7, z0, z1, OM); b.box((x0 + x1) / 2, 0.1, (z0 + z1) / 2, x1 - x0 + 0.1, 0.9, z1 - z0 + 0.1, 0x8b857a).box((x0 + x1) / 2, 3.8, (z0 + z1) / 2, x1 - x0 + 0.7, 0.26, z1 - z0 + 0.7, 0xbfb9aa).box((x0 + x1) / 2, 3.96, (z0 + z1) / 2, x1 - x0 + 0.4, 0.08, z1 - z0 + 0.4, 0x5d6062); }; dom(-23.4, -8.1, 6, 12.4); dom(-23.4, -16, -5, 6);
  const okno = (x, z, w, h, nz) => b.box(x, 2.1, z + nz * 0.02, nz ? w + 0.14 : 0.07, h + 0.14, nz ? 0.07 : w + 0.14, 0xe9e6da).box(x + (nz ? 0 : 0.03), 2.1, z + nz * 0.05, nz ? w : 0.06, h, nz ? 0.05 : w, 0x27323a); for (const x of [-21.5, -18.6, -15.4, -12.4, -10]) okno(x, 12.4, 1.3, 1.2, 1); okno(-13.9, 6, 1.1, 1, -1); for (const z of [-3.2, 0]) okno(-16, z, 1.2, 1.1, 0);
  b.box(-8.07, 1.35, 9.4, 0.08, 2.3, 1.9, 0xc99a3c).box(-15.97, 1.2, 3.6, 0.08, 2.1, 1.1, 0x6b4a32).box(-10.6, 1.3, 5.96, 2.6, 2.6, 0.08, 0x8e979b); for (const [x, z, h] of [[-19, 9, 0.9], [-13, 9.8, 0.7], [-20.5, -1, 1]]) b.box(x, 4 + h / 2, z, 1.4, h, 1, SI);
  for (const z of [6.4, 7.5]) b.rod([-8.1, 2.9, z], [-3.2, 2.9, z - 3.6], 0.06, HR, 5); b.quad([-8.1, 3.1, 7.7], [-3.2, 3.1, 4.1], [-3.2, 3.1, 2.7], [-8.1, 3.1, 6.2], HR2); b.quad([-8.1, 3.1, 6.2], [-3.2, 3.1, 2.7], [-3.2, 3.1, 4.1], [-8.1, 3.1, 7.7], HR2); b.rod([-5.6, 0, 5.4], [-5.6, 3, 5.4], 0.06, HR, 5);
  for (const [x, z] of [[-7, 1], [-7, -0.6], [7.5, -9.5]]) b.box(x, 0.75, z, 0.9, 1.5, 1.4, 0x78807f).box(x, 1.54, z, 1, 0.08, 1.5, 0x5b6362);
  return { G, b, o, t, svetla };
}

export const ulozisko = {
  nazov: 'Vysielač Úložisko', druh: 'televízny a rozhlasový vysielač', p: [194702781, 491045741], os: [1, 0], podlazia: 1,
  /** výška päty v metroch nad morom, dominanta = z koľkých metrov ho ešte vidno */ nm: 738.9, dominanta: 12000, zem: 0,
  casti: [[-8, 8, -8, 8], [-23.4, -8.1, 6, 12.4], [-23.4, -16, -5, 6]],
  /** čistina okolo vysielača */ obrys: CIST, oblast: true, okolie: () => ({ cistina: [CIST.map(([x, z]) => [194702781 + x / 0.007295, 491045741 - z / 0.01112])] }),
  plocha: [-25, 9, -10, 14],
  postav,
};
