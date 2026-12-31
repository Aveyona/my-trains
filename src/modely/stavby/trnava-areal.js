// Dva závody na západe Trnavy pri trati Bratislava – Žilina, na jednej vlečke: strojárne (železiarne z roku 1907, neskôr smaltovňa, výroba práčok a automobilka) a skláreň vlákien (od roku 1966).
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky z roku 2017 (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/trnava-areal.py do udaje-trnava-areal.js.
// Odhad: farby a okná stien, brány, priemer komínov sklárne. Komín teplárne je v assets/priemysel.json. V hre nie sú logá firiem.
import { hala, nadstavba, novy, valec } from './svit-areal.js';
import { H } from './udaje-trnava-areal.js';

const KX = 73977, KZ = 111200, TM = 0x474d50, OC = 0x9aa0a3, BET = 0xb5b1a5, SV = 0xe2e3df, SK = 0x34424a;
/** oceľový komín sklárne s ochodzami */
function komin(b, x, z, g, h, r) { valec(b, x, z, g - 1, g + h, r * 1.25, r, OC, 16, true); for (const t of [0.4, 0.7, 0.97]) valec(b, x, z, g + h * t, g + h * t + 0.25, r + 0.75, r + 0.75, TM, 14, true); b.rod([x + r + 0.5, g, z], [x + r + 0.5, g + h, z], 0.06, TM, 4); }
/** sklad postavený šikmo k ostatným halám: a → c dlhšia stena, w = šírka doprava, y0 = zem, y1 = strecha */
function sikma(b, a, c, w, y0, y1) {
  const L = Math.hypot(c[0] - a[0], c[1] - a[1]), tx = (c[0] - a[0]) / L, tz = (c[1] - a[1]) / L, P = (t, s) => [a[0] + tx * t - tz * s, a[1] + tz * t + tx * s], v = (t, s, y) => { const p = P(t, s); return [p[0], y, p[1]]; };
  const st = (p, q, lo, hi, col) => b.quad(v(...p, lo), v(...q, lo), v(...q, hi), v(...p, hi), col), R = [[0, 0], [0, w], [L, w], [L, 0]]; for (let i = 0; i < 4; i++) { st(R[i], R[(i + 1) % 4], y0 - 4, y1, SV); }
  const d = 0.07, O = [[-d, -d], [-d, w + d], [L + d, w + d], [L + d, -d]]; for (let i = 0; i < 4; i++) st(O[i], O[(i + 1) % 4], y1 - 2.1, y1 - 1.1, SK);
  b.quad(v(0, w, y1), v(L, w, y1), v(L, 0, y1), v(0, 0, y1), 0xd9dbd8); for (let r = 0; r < 3; r++) for (let i = 0; i < 8; i++) { const t = 8 + i * (L - 16) / 8, s = w * (0.2 + r * 0.28); b.quad(v(t, s + 2, y1 + 0.5), v(t + 11, s + 2, y1 + 0.5), v(t + 11, s, y1 + 0.5), v(t, s, y1 + 0.5), 0xaebcc2); st([t, s], [t, s + 2], y1, y1 + 0.5, TM); st([t, s + 2], [t + 11, s + 2], y1, y1 + 0.5, TM); st([t + 11, s + 2], [t + 11, s], y1, y1 + 0.5, TM); st([t + 11, s], [t, s], y1, y1 + 0.5, TM); }
  for (let t = 14; t < L - 10; t += 18) st([t, w + d], [t + 4, w + d], y0 - 0.3, y0 + 4, 0x7f878a);
}
const RUCNE = {
  // tri komíny pecí a šikmý sklad na juhu
  sklaren1(q, X, y) { const g = y(144.3); for (const [u, v, vr] of [[11, 508, 208.5], [45, 507, 208.1], [-37, 509, 206.8]]) komin(q.b, X(u), v, g, vr - 144.3, 1.5); sikma(q.b, [X(-68), 710.7], [X(77.4), 650.4], 63, y(144.2), y(157.4)); },
};

const MENA = { sever: 'Strojárne Trnava, sever', stred: 'Strojárne Trnava, stred', sklaren: 'Skláreň vlákien Trnava' };
export const TRNAVA_AREAL = Object.entries(H).flatMap(([meno, c]) => c.d.map((D, i) => {
  const a = c.uhol * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), m = (D.u[0] + D.u[1]) / 2, X = (u) => u - m, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]), r = (D.u[1] - D.u[0]) / 2, V = c.v, vm = (V[0] + V[1]) / 2, sk = meno + i === 'sklaren1';
  return { nazov: MENA[meno] + ' ' + (i + 1), druh: 'továrenský areál', p: [Math.round((c.lo + (m * C) / KX) * 1e7), Math.round((c.la - (m * S) / KZ) * 1e7)], os: [C, S], podlazia: 1, nm: D.nm, zem: 0, dominanta: 3000, stred: [0, vm], obrys: [[-r, V[0]], [r, V[0]], [r, V[1]], [-r, V[1]]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: [...K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), ...(sk ? [[X(-45), X(75), 690, 735]] : [])], stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() {
      const q = novy(); for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]);
      D.o.forEach(([u, v, R, h, d, f]) => { const g = h < 25 ? 0.2 : 0; valec(q.b, X(u), v, g - 1, h / 10, R, R, h < 25 ? BET : OC, 26, true); valec(q.b, X(u), v, h / 10, h / 10 + 0.06, R - 0.4, R - 0.4, parseInt(f, 16), 26, true); });
      const F = RUCNE[meno + i]; if (F) F(q, X, (h) => h - D.nm); return q;
    } };
}));
