// Dva areály pri vlečkách v Trenčíne-Zlatovciach: severná časť liehovaru a droždiarne (stáčanie z cisterien pod modrou strechou, výrobné budovy, nádrže, potrubné mosty) a sklady s krytou rampou medzi dvoma kusými koľajami.
// Pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0), farby striech z leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), merania vypíše tools/zlatovce-areal.py.
// Odhad: farby a okná stien, brány, stojky, rúrky pri stáčaní a počet rúr na mostoch. V hre nie je logo firmy.
// Osi liehovaru: stred 48.8999, 18.0322, otočenie 38,5°, y = 0 je 209,7 m n. m.; osi skladov: stred 48.9022, 18.0250, otočenie −15,5°, y = 0 je 209,6 m n. m.
import * as THREE from 'three';
import { novy, kv, valec, naStene, hala } from './svit-areal.js';

const RAD = Math.PI / 180, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5, OK = 0x2b363d, HRD = 0x8f5a48, MOD = 0x2458b8, RUR = 0xc3c8c8;
const L0 = 209.7, S0 = 209.6, y = (h) => h - L0, ys = (h) => h - S0;

/** okrúhla nádrž s kužeľovou strechou, zábradlím a rebríkom */
function nadrz(q, x, z, r, h, c, vrch = c) {
  const { b } = q; valec(b, x, z, -2, h - 0.9, r, r, c, 24); valec(b, x, z, h - 0.9, h, r + 0.1, r * 0.12, vrch, 24, true); valec(b, x, z, h - 1, h - 0.8, r + 0.12, r + 0.12, SI2, 24); for (const k of [0.33, 0.66]) valec(b, x, z, h * k, h * k + 0.12, r + 0.05, r + 0.05, SI2, 24);
  for (const s of [-0.3, 0.3]) b.rod([x + s, 0, z + r + 0.25], [x + s, h - 0.4, z + r + 0.25], 0.05, TM, 4); for (let k = 0.6; k < h - 0.8; k += 0.9) b.rod([x - 0.3, k, z + r + 0.25], [x + 0.3, k, z + r + 0.25], 0.03, TM, 3);
}
/** potrubný most na oceľových stojkách; bez = body, pri ktorých stojka byť nesmie */
function most(q, x0, z0, x1, z1, h, kr = 12) {
  const { b } = q, L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L; for (const [s, r, col] of [[-0.9, 0.26, RUR], [-0.2, 0.18, 0xa9b0b1], [0.4, 0.26, RUR], [1, 0.14, 0xc9b34a]]) b.rod([x0 - c * s, h, z0 + a * s], [x1 - c * s, h, z1 + a * s], r, col, 7);
  const n = Math.max(1, Math.round(L / kr)); for (let i = 0; i <= n; i++) { const t = Math.min(L - 0.4, Math.max(0.4, L * i / n)), x = x0 + a * t, z = z0 + c * t; for (const s of [-1.2, 1.2]) b.rod([x - c * s, -1, z + a * s], [x - c * s, h - 0.3, z + a * s], 0.11, SI2, 5); b.rod([x + c * 1.4, h - 0.35, z - a * 1.4], [x - c * 1.4, h - 0.35, z + a * 1.4], 0.11, SI2, 5); }
}
/** sedlová strecha pozdĺž osi x nad kvádrom */
function sedlo(b, [x0, x1, z0, z1], h, v, c, st) {
  const m = (z0 + z1) / 2, o = 0.35; b.quad([x0 - o, h - 0.05, z1 + o], [x1 + o, h - 0.05, z1 + o], [x1 + o, h + v, m], [x0 - o, h + v, m], c); b.quad([x0 - o, h + v, m], [x1 + o, h + v, m], [x1 + o, h - 0.05, z0 - o], [x0 - o, h - 0.05, z0 - o], c); b.tri([x1, h, z1], [x1, h, z0], [x1, h + v, m], st); b.tri([x0, h, z0], [x0, h, z1], [x0, h + v, m], st);
}

// [u0, u1, v0, v1, vrch, zem, farba strechy] v metroch n. m.
const LIEH = [
  [-89, -69, 27, 41, 226, L0, 'c9cbc6'], [-69, -52, 20, 41, 228.3, L0, 'dcdedb'], [-52, -36, 22, 41, 227, L0, 'a8aaa4'], [-36, -25, 22, 41, 223.7, L0, 'b0b2ac'], [-60, -47, 12, 20, 216.9, L0, 'a9aba5'], [-76, -69, 20, 27, 216.4, L0, 'b7b9b3'],
  [-26, -14, 7, 25, 219.2, L0, '8b9294'], [-14, -2, 7, 29, 228.6, L0, '6d7472'], [-2, 26, 15, 29, 228.6, L0, '5f6664'], [-25, 15, 29, 42, 218.2, L0, '7d8a76'], [8, 31, 4, 15, 213.9, L0, '9ea19b'], [15, 33, 25, 43, 222.6, L0, 'c6c8c2'], [33, 45, 25, 44, 218.2, L0, 'd2d3cf'], [26, 45, 16, 25, 214.8, L0, 'd2d3cf'],
  [-60, -50, 53, 62, 225.2, L0, 'c3c5bf'], [-50, -42, 52, 64, 223.2, L0, 'b9bbb5'], [-42, -31, 52, 63, 216, L0, 'b1b3ad'], [51, 77, 30, 46, 215.4, 209.3, '9a9d97'], [51, 63, 46, 57, 217, 209.3, 'aebcb9'], [51, 63, 57, 66, 216.2, 209.3, 'a8323a'], [63, 83, 53, 66, 215.9, 209.3, '9c9f99'], [51, 61, 20, 30, 215.2, 209.3, 'b9c6cb'],
  [61, 77, -9, 0, 221.3, 209.4, 'b6bbba'], [52, 61, -11, -1, 212.9, 209.4, 'a9bcc4'], [14, 34, 56, 83, 221, L0, 'd9dcda'], [34, 44, 56, 83, 217.4, L0, '86a67c'],
].map((k) => [...k.slice(0, 4), y(k[4]), y(k[5]), k[6]]);
const A1 = 38.5 * RAD, A2 = -15.5 * RAD;

/** stáčanie z cisterien: strecha na stĺpoch nad vlečkou, plošina s ramenami a váha v koľaji */
function stacanie(q) {
  const { b } = q, a = -14.5 * RAD, C = Math.cos(a), S = Math.sin(a), W = (t, s) => [-14.6 + t * C - s * S, -8.3 + t * S + s * C], P = (t, h, s) => { const [x, z] = W(t, s); return [x, h, z]; }, y0 = y(212), K = (t0, t1, h0, h1, s0, s1, c) => { const [x, z] = W((t0 + t1) / 2, (s0 + s1) / 2); b.box(x, (h0 + h1) / 2, z, t1 - t0, h1 - h0, s1 - s0, c, -a); };
  for (const t of [-8, -2.7, 2.7, 8]) for (const s of [-3.3, 4.4]) b.rod(P(t, -1.5, s), P(t, y0 + (s < 0 ? 6.5 : 5.3), s), 0.13, SI2, 6); for (const t of [-8, -2.7, 2.7, 8]) b.rod(P(t, y0 + 6.4, -3.3), P(t, y0 + 5.2, 4.4), 0.12, SI2, 5);
  const h0 = y0 + 6.7, h1 = y0 + 5.4; b.quad(P(-9, h1, 5), P(9, h1, 5), P(9, h0, -3.9), P(-9, h0, -3.9), MOD); b.quad(P(-9, h0 - 0.12, -3.9), P(9, h0 - 0.12, -3.9), P(9, h1 - 0.12, 5), P(-9, h1 - 0.12, 5), 0x9db3cf);
  K(-7.5, 7.5, y0 + 3.05, y0 + 3.2, 2.15, 3.6, TM); for (const t of [-7.3, -2.4, 2.4, 7.3]) for (const s of [2.3, 3.5]) b.rod(P(t, -1, s), P(t, y0 + 3.1, s), 0.07, TM, 4); for (const h of [3.7, 4.2]) b.rod(P(-7.5, y0 + h, 3.6), P(7.5, y0 + h, 3.6), 0.035, 0xd9b21f, 4); // obslužná plošina
  for (const t of [-5, 0, 5]) { b.rod(P(t, y0 + 0.4, 3.9), P(t, y0 + 4.7, 3.9), 0.09, RUR, 7); b.rod(P(t, y0 + 4.7, 3.9), P(t, y0 + 4.7, 2.3), 0.07, RUR, 6); b.rod(P(t, y0 + 4.7, 2.3), P(t, y0 + 3.5, 2.2), 0.06, 0x2c2f31, 6); } b.rod(P(-8, y0 + 0.5, 3.9), P(8, y0 + 0.5, 3.9), 0.13, RUR, 8);
  K(4.4, 8.4, -1.5, y0 + 2.9, 4.5, 8.4, 0xd3cdbd); K(4.2, 8.6, y0 + 2.9, y0 + 3.1, 4.3, 8.6, SI2); K(5.2, 7.6, y0 + 1.1, y0 + 2.2, 8.4, 8.46, OK); // domček čerpadiel a váhy
  most(q, -20, -3.5, -21, 8, y(217.2), 9); const p = P(0, y0 + 5, 0.5); q.svetla.push([p[0], p[1], p[2], 2.4, 0.4]);
}
export const ZLATOVCE_LIEHOVAR = {
  nazov: 'Liehovar a droždiareň Zlatovce', druh: 'továrenský areál', p: [Math.round(18.0322e7), Math.round(48.8999e7)], os: [Math.cos(A1), Math.sin(A1)], podlazia: 1, nm: L0, zem: 0, dominanta: 3500, stred: [0, 25],
  obrys: [[-92, 22], [-76, 18], [-62, 10], [-30, 4], [-26, -6], [-4, -16], [6, 1], [40, 0], [44, -25], [60, -25], [80, -12], [82, 8], [104, 12], [104, 42], [88, 58], [84, 68], [68, 72], [66, 99], [12, 99], [12, 86], [-28, 66], [-62, 66], [-64, 46], [-92, 44]],
  casti: [...LIEH.map((k) => k.slice(0, 4)), [84, 98, 15, 30], [61, 76, 15, 31], [43.5, 58, -24, -15], [14, 44, 88, 99], [51, 65, 88, 99]], stropy: [[-23, -6, -14, -3, y(217)]],
  povrch: [{ pts: [[-64, 44], [49, 45], [49, 86], [12, 88], [10, 62], [-28, 65], [-62, 65]], farba: '#a19d90', maska: '#000000' }, { pts: [[-2, -6], [28, -10], [60, -9], [80, 1], [78, 12], [48, 12], [30, 3], [0, 4]], farba: '#b3afa3', maska: '#000000' }],
  postav() {
    const q = novy(), { b } = q; for (const k of LIEH) hala(q, k, LIEH); stacanie(q);
    kv(b, -89, -84, y(225.9), y(228.4), 28, 40, 0xc9cbc6); kv(b, -10, -4, y(228.5), y(235), 9, 17, 0xcfc8b8); kv(b, 10, 18, y(228.5), y(231), 18, 25, 0xc9cbc6); kv(b, -89, -84, -3, y(222.9), 24, 27, 0xc9cbc6); // výťahové veže a strojovne
    sedlo(b, [14, 34, 56, 83], y(221), 0.3, 0xd9dcda, 0xd8d6cb); kv(b, 21, 27.5, y(221), y(226.6), 62, 76, 0xd8dbd8); kv(b, 20.8, 27.7, y(226.6), y(226.8), 61.8, 76.2, SI2); // veľká hala s vyvýšeným stredom
    nadrz(q, 91, 22, 7.4, y(227.2), 0xc9b7a8, 0xd5d2cb); valec(b, 91, 22, -2, y(219), 9, 9, SI2, 26); valec(b, 91, 22, y(218.9), y(219), 8.9, 8.9, TM, 26, true); nadrz(q, 69, 23, 6.6, y(219), HRD); for (const u of [18.5, 29, 39]) nadrz(q, u, 94, 4.6, y(220.1), HRD); nadrz(q, 57.5, 94, 6.4, y(219), HRD);
    kv(b, 44, 57.5, -2, y(216.2), -23.6, -15.4, 0xc9cbc6); sedlo(b, [44, 57.5, -23.6, -15.4], y(216.2), 2, 0xdcdedb, 0xc9cbc6); naStene(b, [44, 57.5, -23.6, -15.4], 3, 46, 50, 0, 4, SI2); naStene(b, [44, 57.5, -23.6, -15.4], 3, 52, 56, 2, 3.4, OK);
    most(q, 49, 16, 48.5, 66, y(218.8)); most(q, 48.5, 66, 54, 86, y(218.8)); most(q, 50, 14, 51, -14, y(216.6)); most(q, -51, 41.6, -51, 52, y(217), 9); most(q, -6, 42.5, -6, 55, y(217), 11); most(q, -6, 55.5, 13, 55.5, y(217), 9);
    for (const [u, v] of [[-30, 48], [0, 48], [40, 50], [30, -1], [70, 6], [6, 62], [-66, 45]]) { b.rod([u, -0.5, v], [u, 8.4, v], 0.08, SI2, 6); b.box(u, 8.45, v, 0.5, 0.14, 0.8, TM); q.lampy.push([u, 8.3, v]); } return q;
  },
};

const SKL = [[7, 69, -71, -50, 216.4, S0, '6f7b74'], [-16, 11, -28, -18.5, 214.9, S0, '3f6470'], [24, 32.5, -37, -28, 216.8, S0, 'b0593c'], [32.5, 121, -37.6, -25, 214.7, S0, 'c7cac6']].map((k) => [...k.slice(0, 4), ys(k[4]), ys(k[5]), k[6]]);
export const ZLATOVCE_SKLADY = {
  nazov: 'Sklady pri stanici Zlatovce', druh: 'sklady s rampou pri vlečke', p: [Math.round(18.025e7), Math.round(48.9022e7)], os: [Math.cos(A2), Math.sin(A2)], podlazia: 1, nm: S0, zem: 0, dominanta: 2600, stred: [50, -35],
  obrys: [[5, -73], [71, -73], [71, -44], [124, -43], [124, -10], [52, -5], [48, -16], [-18, -16], [-18, -30], [5, -44]], casti: [...SKL.map((k) => k.slice(0, 4)), [53, 64, -14.5, -7]], stropy: [[32.5, 121, -25, -21.5, ys(214.2)]],
  postav() {
    const q = novy(), { b } = q; for (const k of SKL) hala(q, k, SKL);
    kv(b, 32.6, 37.4, 0, ys(227), -31, -25.2, 0xd3cdbd); { const h = ys(227), v = ys(230), x = 35, z = -28.1, R = [[32.2, h, -31.4], [37.8, h, -31.4], [37.8, h, -24.8], [32.2, h, -24.8]]; for (let i = 0; i < 4; i++) b.tri(R[(i + 1) % 4], R[i], [x, v, z], 0xb0512f); } // veža s ihlanovou strechou
    for (const [i, u] of [[1, -28.1], [0, -28.1], [2, 35], [3, 35]]) for (const h of [8.6, 12]) naStene(b, [32.6, 37.4, -31, -25.2], i, u - 0.8, u + 0.8, h, h + 1.7, OK);
    kv(b, 33, 121, -1, 1.15, -25, -20.6, BET); kv(b, 33, 121, 1.15, 1.2, -25, -20.6, 0x9c988d); kv(b, 32.5, 121.5, ys(214.2), ys(214.4), -25, -20.4, SI); for (let u = 36; u < 121; u += 8) { b.rod([u, 1.1, -20.9], [u, ys(214.2), -20.9], 0.1, SI2, 5); if (u < 116) naStene(b, [32.5, 121, -37.6, -25], 3, u + 2, u + 5.4, 1.2, 4.1, u % 24 ? 0x6f8794 : 0x5d6a62, 0.1); } // krytá rampa pri južnej koľaji
    for (let u = 40; u < 118; u += 13) { kv(b, u, u + 1.2, 1.2, 2.3, -24, -22.8, 0xa98a5c); kv(b, u + 1.6, u + 2.8, 1.2, 1.9, -24, -22.8, 0xb9b4a6); q.svetla.push([u + 4, ys(214), -22.8, 0.8, 0.3]); } // palety na rampe
    kv(b, 53.5, 63.5, ys(215), ys(215.2), -14.5, -7, 0xdcdedb); for (const u of [54, 63]) for (const v of [-14, -7.5]) b.rod([u, -0.5, v], [u, ys(215), v], 0.12, SI2, 5); for (let i = 0; i < 4; i++) kv(b, 55 + i * 2.1, 56.7 + i * 2.1, 0, 1.4, -12.5, -9, [0xc7c4b9, 0xa9705a, 0xbdb9ad, 0xb9603c][i]); // prístrešok so stavebným materiálom
    for (const [u, v, c] of [[72, -12, 0xa9705a], [76, -12, 0xc7c4b9], [80, -12, 0xa9705a], [84, -12, 0xbdb9ad], [98, -11, 0xc9a06a], [102, -11, 0xc9a06a]]) { kv(b, u - 1.3, u + 1.3, 0, 0.15, v - 1, v + 1, 0x8a6b45); kv(b, u - 1.2, u + 1.2, 0.15, 1.35, v - 0.9, v + 0.9, c); }
    for (const [u, v] of [[-8, -34], [28, -14], [70, -8], [110, -9], [76, -47]]) { b.rod([u, -0.5, v], [u, 8.4, v], 0.08, SI2, 6); b.box(u, 8.45, v, 0.5, 0.14, 0.8, TM); q.lampy.push([u, 8.3, v]); } return q;
  },
};
