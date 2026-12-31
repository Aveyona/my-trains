// Závody pri Hornom Hričove: terminál pohonných hmôt medzi traťou a lesom, sklady, výrobňa betónových dielov Prefa s vlečkou, čistiareň odpadových vôd (1985) a triedenie odpadu. Je to päť samostatných závodov vedľa seba.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/hricov-areal.py do udaje-hricov-areal.js.
// Odhad: farby a okná stien, brány, stohy dielov na dvore Prefy, nohy portálov, hĺbka hladiny. V hre nie sú logá firiem.
import { hala, kv, nadstavba, novy, valec } from './svit-areal.js';
import { H } from './udaje-hricov-areal.js';

const KX = 72693, KZ = 111200, BET = 0xb5b1a5, BET2 = 0x9a978d, OC = 0x858d90, TM = 0x474d50, ZL = 0xd2a21c, RUR = 0x8a5a48, VODA = 0x27403f;
/** okrúhla usadzovacia nádrž: nízky betónový okraj, hladina pri zemi a otočný most od stredu k okraju */
function bazen(b, x, z, r, y, farba, uhol) {
  const c = parseInt(farba, 16), v = c ? (((c >> 17) & 127) << 16) | (((c >> 9) & 127) << 8) | ((c >> 1) & 127) : VODA; valec(b, x, z, y + 0.45, y + 0.5, r - 0.4, r - 0.4, v, 36, true); prstenec(b, x, z, r - 0.4, r, y - 1.5, y + 1); prstenec(b, x, z, r - 1.5, r - 1.3, y, y + 0.62);
  valec(b, x, z, y, y + 1.6, 1.3, 1.3, BET, 14, true); const a = Math.cos(uhol), s = Math.sin(uhol); for (const d of [-0.6, 0.6]) { b.rod([x - s * d, y + 1.5, z + a * d], [x + a * r - s * d, y + 1.5, z + s * r + a * d], 0.13, OC, 4); b.rod([x - s * d, y + 2.5, z + a * d], [x + a * r - s * d, y + 2.5, z + s * r + a * d], 0.04, OC, 4); }
  for (let i = 0; i <= 6; i++) { const t = r * i / 6; for (const d of [-0.6, 0.6]) b.rod([x + a * t - s * d, y + 1.4, z + s * t + a * d], [x + a * t - s * d, y + 2.5, z + s * t + a * d], 0.03, OC, 4); } b.quad([x + s * 0.6, y + 1.64, z - a * 0.6], [x - s * 0.6, y + 1.64, z + a * 0.6], [x + a * r - s * 0.6, y + 1.64, z + s * r + a * 0.6], [x + a * r + s * 0.6, y + 1.64, z + s * r - a * 0.6], 0x6c7276);
}
/** stena kruhu s vnútornou, vonkajšou a hornou plochou */
function prstenec(b, x, z, r0, r1, y0, y1, n = 36) { const P = (i, r, y) => { const t = i / n * Math.PI * 2; return [x + Math.cos(t) * r, y, z + Math.sin(t) * r]; }; for (let i = 0; i < n; i++) { b.quad(P(i + 1, r1, y0), P(i, r1, y0), P(i, r1, y1), P(i + 1, r1, y1), BET); b.quad(P(i, r0, y0), P(i + 1, r0, y0), P(i + 1, r0, y1), P(i, r0, y1), BET2); b.quad(P(i, r0, y1), P(i + 1, r0, y1), P(i + 1, r1, y1), P(i, r1, y1), BET); } }
/** pole obdĺžnikových nádrží s prevzdušňovaním: múriky po obvode a priečky, hladina pri zemi */
function vane(b, x0, x1, z0, z1, X, Z, y) { kv(b, x0, x1, y - 0.5, y + 0.4, z0, z1, 0x3a4240); for (const x of X) kv(b, x - 0.35, x + 0.35, y - 1.5, y + 1, z0, z1, BET); for (const z of Z) { kv(b, x0, x1, y - 1.5, y + 1, z - 0.35, z + 0.35, BET); for (const s of [-0.5, 0.5]) b.rod([x0, y + 2, z + s], [x1, y + 2, z + s], 0.03, OC, 4); } }
/** potrubný most: h = výška nad zemou, g0 a g1 = zem na koncoch */
export function most(b, [x0, z0, x1, z1, h, g0, g1]) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L; if (L < 1) return; for (const [s, r, col] of [[-0.9, 0.24, RUR], [-0.2, 0.17, 0xb9bfc0], [0.4, 0.24, RUR], [0.95, 0.12, ZL]]) b.rod([x0 - c * s, g0 + h - 0.3, z0 + a * s], [x1 - c * s, g1 + h - 0.3, z1 + a * s], r, col, 6);
  const n = Math.max(1, Math.round(L / 12)); for (let i = 0; i <= n; i++) { const t = Math.min(L - 0.4, Math.max(0.4, L * i / n)), x = x0 + a * t, z = z0 + c * t, g = g0 + (g1 - g0) * t / L; for (const s of [-1.1, 1.1]) b.rod([x - c * s, g - 1.5, z + a * s], [x - c * s, g + h - 0.6, z + a * s], 0.12, OC, 5); b.rod([x + c * 1.3, g + h - 0.6, z - a * 1.3], [x - c * 1.3, g + h - 0.6, z + a * 1.3], 0.12, OC, 5); }
}
/** nadzemná nádrž na nízkom betónovom základe s lemom, rebríkom a zábradlím */
function nadrz(b, x, z, r, g, v, c = 0xd8dcda) { valec(b, x, z, g - 1.5, g + 0.4, r + 0.4, r + 0.4, BET, 24, true); valec(b, x, z, g + 0.4, g + v - 0.5, r, r, c, 28); valec(b, x, z, g + v - 0.5, g + v, r, 0.4, 0xb9bfc0, 28, true); for (let i = 1; i < 4; i++) valec(b, x, z, g + v * i / 4, g + v * i / 4 + 0.12, r + 0.05, r + 0.05, OC, 28); prstenecTyc(b, x, z, r - 0.2, g + v + 0.4); b.rod([x + r + 0.3, g, z], [x + r + 0.3, g + v + 0.4, z], 0.1, TM, 4); }
function prstenecTyc(b, x, z, r, y) { for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI, c = (i + 1) / 6 * Math.PI; b.rod([x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x + Math.cos(c) * r, y, z + Math.sin(c) * r], 0.04, OC, 4); b.rod([x + Math.cos(a) * r, y - 1, z + Math.sin(a) * r], [x + Math.cos(a) * r, y, z + Math.sin(a) * r], 0.04, OC, 4); } }
/** portálový žeriav: nosník pozdĺž u v mieste v, nohy v bodoch N */
function portal(b, x0, x1, z, g, h, N) { for (const s of [-0.8, 0.8]) { kv(b, x0, x1, g + h - 1.4, g + h, z + s - 0.25, z + s + 0.25, ZL); for (const x of N) { b.rod([x, g, z + s * 3], [x, g + h - 1.2, z + s], 0.22, ZL, 6); } } for (const x of N) { b.rod([x, g + 0.4, z - 2.6], [x, g + 0.4, z + 2.6], 0.2, TM, 5); } const m = (x0 + x1) / 2 + 14; kv(b, m - 1.4, m + 1.4, g + h, g + h + 1.3, z - 1.2, z + 1.2, TM); b.rod([m, g + h - 1, z], [m, g + 5.5, z], 0.05, TM, 4); }
/** vežový žeriav na dvore */
function veza(b, x, z, g, h, uhol, L) { for (const [i, k] of [[-0.7, -0.7], [0.7, -0.7], [0.7, 0.7], [-0.7, 0.7]]) b.rod([x + i, g - 1, z + k], [x + i, g + h, z + k], 0.09, ZL, 4); for (let y = 0; y < h - 1; y += 1.8) { b.rod([x - 0.7, g + y, z - 0.7], [x + 0.7, g + y + 1.8, z - 0.7], 0.05, ZL, 4); b.rod([x + 0.7, g + y, z + 0.7], [x - 0.7, g + y + 1.8, z + 0.7], 0.05, ZL, 4); } const a = Math.cos(uhol), s = Math.sin(uhol), T = [x, g + h + 5, z], E = [x + a * L, g + h, z + s * L], Q = [x - a * 9, g + h, z - s * 9]; kv(b, x - 2, x + 2, g - 1, g + 0.6, z - 2, z + 2, BET); b.rod(Q, E, 0.28, ZL, 5); b.rod([x, g + h, z], T, 0.14, ZL, 5); b.rod(T, [x + a * L * 0.7, g + h, z + s * L * 0.7], 0.05, TM, 4); b.rod(T, Q, 0.05, TM, 4); b.box(Q[0], g + h - 1, Q[2], 1.8, 2, 1.8, BET2); }

const RUCNE = {
  // štyri nádrže v záchytnej vani
  terminal1(q, X, y) { const { b } = q, g = y(323.2); for (const [a, c, e, f] of [[-46.5, -14.5, 13.6, 14], [-46.5, -14.5, 46, 46.4], [-46.5, -46.1, 14, 46], [-14.9, -14.5, 14, 46]]) kv(b, X(a), X(c), g - 1, g + 1.2, e, f, BET2); for (const u of [-38, -23]) for (const v of [22.5, 38]) nadrz(b, X(u), v, 4.6, g, 12); },
  prefa0(q, X, y) {
    const { b, svetla } = q, g = y(316.6); portal(b, X(-58), X(52), 5.4, g, 14, [X(-58), X(13), X(51.5)]); portal(b, X(-58), X(52), 19.4, g, 13.4, [X(-58), X(13), X(51.5)]); veza(b, X(-31), 97, g, 17, 5.6, 32);
    // betonáreň: šikmý dopravník od zásobníkov kameniva k miešacej veži
    kv(b, X(-4), X(4), g + 6, g + 16, -96, -88, 0xb9bfc0); for (const i of [-3.5, 3.5]) for (const k of [-95.5, -88.5]) b.box(X(i), g + 3, k, 0.5, 8, 0.5, OC); for (const v of [-99.5, -84.5]) { valec(b, X(0), v, g + 3, g + 14, 1.7, 1.7, 0xd8dcda, 16); valec(b, X(0), v, g + 1, g + 3, 0.4, 1.7, OC, 16); valec(b, X(0), v, g + 14, g + 14.8, 1.7, 0.3, OC, 16, true); for (const i of [-1.3, 1.3]) b.rod([X(i), g - 1, v], [X(i), g + 5, v], 0.12, OC, 5); }
    for (const s of [-0.9, 0.9]) b.rod([X(-78), g + 3, -92 + s], [X(-4), g + 14.5, -92 + s], 0.16, OC, 5); b.quad([X(-78), g + 3.1, -91], [X(-4), g + 14.6, -91], [X(-4), g + 14.6, -93], [X(-78), g + 3.1, -93], TM); b.quad([X(-78), g + 3, -93], [X(-4), g + 14.5, -93], [X(-4), g + 14.5, -91], [X(-78), g + 3, -91], TM); for (const u of [-70, -20]) b.rod([X(u), g - 1, -92], [X(u), g + 3 + (u + 78) * 0.155, -92], 0.2, OC, 5);
    // stohy hotových dielov na podkladoch
    for (let i = 0; i < 16; i++) { const v = 34 + i * 7.2 - (i > 8 ? 2 : 0), n = 3 + (i * 5) % 4; if (v < 142) for (let k = 0; k < n; k++) kv(b, X(56), X(60 + (i % 3)), g + 0.15 + k * 0.42, g + 0.45 + k * 0.42, v - 2.6, v + 2.6, k % 2 ? 0xc6c3b8 : 0xbdbab0); }
    for (let i = 0; i < 9; i++) for (let k = 0; k < 2 + i % 3; k++) kv(b, X(-14), X(8), g + 0.2 + k * 0.7, g + 0.75 + k * 0.7, 34 + i * 6.5, 35.4 + i * 6.5, 0xc2bfb4); svetla.push([X(-2), g + 14, 5.4, 0.5, 0.5], [X(-2), g + 13, 19.4, 0.5, 0.5]);
  },
  cistiaren0(q, X, y) { vane(q.b, X(-35), X(4), -41, 20.5, [-35, -14].map(X), [-41, -26, -10.4, 5, 20.5], y(315)); },
  cistiaren1(q, X, y) { vane(q.b, X(4), X(26), -41, 20.5, [25.8].map(X), [-41, -26, -10.4, 5, 20.5], y(315)); vane(q.b, X(33), X(126), -41, 20.5, [33.3, 48, 95, 125.7].map(X), [-41, -26, -10.4, 5, 20.5], y(315)); },
};

const MENA = { terminal: 'Terminál pohonných hmôt Horný Hričov', sklady: 'Sklady Horný Hričov', prefa: 'Prefa Horný Hričov', cistiaren: 'Čistiareň odpadových vôd Horný Hričov', odpad: 'Triedenie odpadu Dolný Hričov' };
export const HRICOV_AREAL = Object.entries(H).flatMap(([meno, c]) => c.d.map((D, i) => {
  const a = c.uhol * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), m = (D.u[0] + D.u[1]) / 2, X = (u) => u - m, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]), voda = meno === 'cistiaren', r = (D.u[1] - D.u[0]) / 2, V = c.v;
  return { nazov: MENA[meno] + (c.d.length > 1 ? ' ' + (i + 1) : ''), druh: 'továrenský areál', p: [Math.round((c.lo + m * C / KX) * 1e7), Math.round((c.la - m * S / KZ) * 1e7)], os: [C, S], podlazia: 1, nm: D.nm, zem: voda ? 0.5 : 0, dominanta: 3000, stred: [0, 0], obrys: [[-r, V[0]], [r, V[0]], [r, V[1]], [-r, V[1]]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    ...(voda ? { plocha: [-r, r, -72, 34] } : {}), casti: K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() {
      const q = novy(); for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]); for (const k of D.p || []) most(q.b, [X(k[0]), k[1], X(k[2]), k[3], k[4] / 10, k[5] / 10, k[6] / 10]);
      D.o.forEach(([u, v, R, h, d, f], j) => { if (h < 20) bazen(q.b, X(u), v, R, 0.5, f, j * 1.7 + 0.6); else if (h > 100) { nadrz(q.b, X(u), v, R, 0.3, h / 10, 0xd2cfc6); } else { prstenec(q.b, X(u), v, R - 0.4, R, -1, h / 10); valec(q.b, X(u), v, 0, Math.min(h, Math.max(d, 25)) / 10 - 0.6, R - 0.4, R - 0.4, 0x4a5350, 32, true); } });
      const F = RUCNE[meno + i]; if (F) F(q, X, (h) => h - D.nm); return q;
    } };
}));
