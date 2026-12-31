// Šrotovisko pri stanici Bytča: skladová hala, kancelárie, váha, boxy na triedený šrot, hromady, nožnice na šrot, kontajnery a múr pri vlečke. Vlečka je v zozname ŽSR z roku 2019.
// Polohy sú z leteckej snímky z roku 2018 (© GKÚ Bratislava, NLC, CC BY 4.0), výšky haly, kancelárií, múrov a hromád z laserového merania (© ÚGKK SR, CC BY 4.0). Meral ich tools/srotovisko-bytca.py.
// Odhad: okná, brány, vnútro nožníc, farby kontajnerov a výška najväčšej hromady (v čase laserového merania tam nebola). Bez nápisov a loga firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const KX = 72735, KZ = 111200, LO = 18.5503, LA = 49.2064, NM = 302, BET = 0xaaa79c, BET2 = 0x8f8d84, SI = 0xd9dcd6, SI2 = 0x8f989a, TM = 0x33383a, OK = 0x2d3a42, STR = 0xb5603f, OM = 0xd9cfb4, ZL = 0xdba520;
const KOV = [0x8d9496, 0x777e81, 0xa3a8a7, 0x646b6e, 0x8a7767, 0x5f6a75, 0x9aa09d], HRD = [0x7a4a33, 0x8d5638, 0x63402f, 0x5a5552, 0x94694c, 0x4d4a4a], FAR = [0x7b3a2c, 0x35506b, 0x8a6a3c, 0x4b5a4d, 0x92503a, 0x5c6266];
const nah = (a, b, c = 0) => { const x = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return x - Math.floor(x); };
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
/** osi pozdĺž úsečky a, c: V(t, s, y) = t metrov od a smerom k c, s metrov vpravo (na juh, keď sa ide na východ) */
const osi = (a, c) => { const L = Math.hypot(c[0] - a[0], c[1] - a[1]), x = (c[0] - a[0]) / L, z = (c[1] - a[1]) / L; return { L, ry: Math.atan2(-z, x), V: (t, s, y) => [a[0] + x * t - z * s, y, a[1] + z * t + x * s] }; };
const naBoxe = (b, o, t, s, y, w, h, d, c) => { const p = o.V(t, s, y); b.box(p[0], p[1], p[2], w, h, d, c, o.ry); };

/** betónový múr z dielcov medzi bodmi; y0 = zem */
function mur(b, P, h, c = BET, y0 = 0) {
  for (let i = 1; i < P.length; i++) { const o = osi(P[i - 1], P[i]); naBoxe(b, o, o.L / 2, 0, (h + y0 - 1) / 2, o.L + 0.3, h - y0 + 1, 0.36, c); for (let t = 1.2; t < o.L; t += 2.4) for (const s of [-0.19, 0.19]) naBoxe(b, o, t, s, (h + y0) / 2, 0.05, h - y0, 0.02, BET2); }
}
/** hala alebo dom so sedlovou strechou: os hrebeňa ide z a do c, w = polovica šírky, e = odkvap, r = hrebeň */
function sedlo(q, a, c, w, e, r, stena, strecha, okna, val = 0) {
  const { b, svetla } = q, o = osi(a, c), { V, L } = o, z = 0.5; naBoxe(b, o, L / 2, 0, (e - 1.5) / 2, L, e + 1.5, 2 * w, stena);
  for (const t of [0, L]) { const Q = [V(t, -w, e), V(t, w, e), V(t, 0, r)]; if (val) { const y = e - z * (r - e) / w, k = t ? L + z : -z, R = [V(k, -w - z, y), V(k, w + z, y), V(t ? L + z - val : val - z, 0, r + 0.06)]; if (!t) b.tri(R[0], R[1], R[2], strecha); else b.tri(R[1], R[0], R[2], strecha); } else if (!t) b.tri(Q[0], Q[1], Q[2], stena); else b.tri(Q[1], Q[0], Q[2], stena); }
  for (const s of [-1, 1]) { const y = e - z * (r - e) / w, A = V(-z, s * (w + z), y), B = V(L + z, s * (w + z), y), C = V(L + z - val, 0, r + 0.06), D = V(val - z, 0, r + 0.06), d = (p) => [p[0], p[1] - 0.16, p[2]]; if (s > 0) { b.quad(A, B, C, D, strecha); b.quad(d(D), d(C), d(B), d(A), SI2); b.quad(d(A), d(B), B, A, SI2); } else { b.quad(D, C, B, A, strecha); b.quad(d(A), d(B), d(C), d(D), SI2); b.quad(A, B, d(B), d(A), SI2); } }
  if (okna) for (const s of [-1, 1]) for (const y of [1.6, 4.8]) for (let t = 2; t < L - 1.5; t += 3.1) { naBoxe(b, o, t, s * (w + 0.02), y + 0.65, 1.5, 1.4, 0.1, SI); naBoxe(b, o, t, s * (w + 0.05), y + 0.65, 1.3, 1.2, 0.1, OK); }
  else { for (const s of [-1, 1]) { for (let t = 0; t <= L; t += L / 10) naBoxe(b, o, t, s * (w + 0.06), e / 2, 0.24, e, 0.12, SI2); naBoxe(b, o, L / 2, s * (w + 0.05), e - 1.1, L - 1, 1.0, 0.06, 0x9fb0b2); } }
  return { o, svet: (t, s, y) => { const p = V(t, s, y); svetla.push([p[0], p[1], p[2], 0.6, 0.6]); } };
}
/** hromada: nerovný povrch z plechu a železa a z neho trčiace kusy; ku = polomery, y = výška */
function kopa(b, u, v, ru, rv, h, F, n, ry = 0) {
  const N = 18, K = 5, P = [], c = Math.cos(ry), s = Math.sin(ry); for (let j = 0; j <= K; j++) { const q = []; for (let i = 0; i < N; i++) { const a = i / N * 6.2832, e = (1 - j / K) * (1 + (nah(i, j, n) - 0.5) * 0.3), x = Math.cos(a) * ru * e, z = Math.sin(a) * rv * e; q.push([u + x * c - z * s, -0.4 + (h + 0.4) * Math.pow(j / K, 0.72) + (j && j < K ? (nah(j, i, n) - 0.5) * 0.5 : 0), v + x * s + z * c]); } P.push(q); }
  for (let j = 0; j < K; j++) for (let i = 0; i < N; i++) { const l = (i + 1) % N, f = (k) => F[Math.floor(nah(i, j, n + k) * F.length)]; b.tri(P[j][i], P[j + 1][i], P[j + 1][l], f(1)); b.tri(P[j][i], P[j + 1][l], P[j][l], f(2)); }
  const M = Math.min(150, Math.round(ru * rv * 1.1) + 14); for (let i = 0; i < M; i++) { const a = nah(i, 1, n) * 6.2832, r = Math.sqrt(nah(i, 2, n)) * 0.94, x = Math.cos(a) * ru * r, z = Math.sin(a) * rv * r, y = h * Math.pow(1 - r, 0.72), l = 0.5 + nah(i, 3, n) * 1.4; b.box(u + x * c - z * s, y + 0.05, v + x * s + z * c, l, 0.08 + nah(i, 4, n) * 0.4, 0.3 + nah(i, 5, n) * 0.9, F[Math.floor(nah(i, 6, n) * F.length)], nah(i, 7, n) * 3.1, (nah(i, 8, n) - 0.5) * 1.1); }
}
/** otvorený vaňový kontajner na šrot */
function vana(b, u, v, ry, L, h, c, plna, i) {
  const o = osi([u - Math.cos(ry) * L / 2, v + Math.sin(ry) * L / 2], [u + Math.cos(ry) * L / 2, v - Math.sin(ry) * L / 2]); naBoxe(b, o, L / 2, 0, 0.22, L, 0.16, 2.3, TM); for (const s of [-1.12, 1.12]) { naBoxe(b, o, L / 2, s, h / 2 + 0.25, L, h, 0.08, c); for (let t = 0.5; t < L; t += 1) naBoxe(b, o, t, s * 1.05, h / 2 + 0.25, 0.1, h, 0.08, c); } for (const t of [0.04, L - 0.04]) naBoxe(b, o, t, 0, h / 2 + 0.25, 0.08, h, 2.3, c); if (plna) naBoxe(b, o, L / 2, 0, h - 0.2, L - 0.2, 0.3, 2.1, (nah(i, 5) > 0.5 ? HRD : KOV)[i % 6]);
}
/** pásový bager s magnetom: stojí pri hromade, rameno je zdvihnuté; a = kam pozerá */
function magnet(b, u, v, a) {
  const x = Math.cos(a), z = -Math.sin(a), V = (d, s, y) => [u + x * d + z * s, y, v + z * d - x * s]; for (const s of [-1.15, 1.15]) { const p = V(0, s, 0.45); b.box(p[0], p[1], p[2], 4.2, 0.9, 0.6, TM, a); }
  { const p = V(-0.4, 0, 1.75); b.box(p[0], p[1], p[2], 3.6, 1.3, 2.6, ZL, a); const k = V(0.9, 0.75, 2.6); b.box(k[0], k[1], k[2], 1.7, 1.7, 1.05, OK, a); const t = V(0.9, 0.75, 3.5); b.box(t[0], t[1], t[2], 1.8, 0.1, 1.15, ZL, a); }
  b.rod(V(0.8, -0.3, 2.1), V(4.6, -0.3, 6.9), 0.26, ZL, 4).rod(V(4.6, -0.3, 6.9), V(8.2, -0.3, 5.2), 0.2, ZL, 4).rod(V(8.2, -0.3, 5.2), V(8.2, -0.3, 3.4), 0.03, TM, 4).rod(V(8.2, -0.3, 3.0), V(8.2, -0.3, 3.4), 0.75, 0x2f4f78, 14); for (let i = 0; i < 5; i++) { const p = V(8.2 + (nah(i, 3) - 0.5) * 1.1, -0.3 + (nah(i, 4) - 0.5) * 1.1, 2.85 - nah(i, 5) * 0.35); b.box(p[0], p[1], p[2], 0.9, 0.12, 0.35, HRD[i], i, 0.5); }
}

/** okraj plochy: koľaje vlečky ostávajú mimo neho */
const OBRYS = [[-168, 14], [-124, -10], [-121, -21], [-80, -35], [-75, -27], [-50, -36], [-51, -45], [-15, -56], [8, -62.5], [46, -66], [92, -72], [104, -72], [109, -70], [80, -50], [64, -39], [37, -17], [0, 19], [-10, 32], [-44, 77], [-67, 96], [-90, 113], [-106, 113], [-124, 75], [-147, 52]];
const HNEDE = [[-15, -54], [8, -60], [92, -70], [104, -69], [62, -39], [36, -18], [0, 17], [-9, 28], [-32, 4], [-12, -14]];
/** pevné prekážky pre chôdzu, stromy a autá: [u0, u1, v0, v1] */
const CASTI = [[-60, -12, 14, 34], [-76, -30, 34, 62], [-118, -98, 76, 108], [-46, -16, -52, -39], [-120, -82, -24, 0], [10, 44, -63, -45], [36, 48, -39, -25], [0, 26, -31, -6]];

export const srotoviskoBytca = {
  nazov: 'Šrotovisko Bytča', druh: 'šrotovisko', p: [Math.round(LO * 1e7), Math.round(LA * 1e7)], os: [1, 0], podlazia: 1, nm: NM, zem: 0, oblast: 1, stred: [-30, 0], obrys: OBRYS, casti: CASTI,
  povrch: [{ pts: OBRYS, farba: '#77736b', maska: '#000000' }, { pts: HNEDE, farba: '#8b7361', maska: '#000000' }],
  postav() {
    const q = novy(), { b } = q;
    // skladová hala s bielou strechou, 59 × 33 m, odkvap 7,5 m a hrebeň 13 m; na juhozápade nízka prístavba s červenou strechou
    { const { o, svet } = sedlo(q, [-65, 58.5], [-22, 17.6], 16.2, 7.6, 13, 0xcfd3cd, 0xe6e8e2); for (const t of [12, 34]) { naBoxe(b, o, t, -16.3, 2.6, 5.2, 5.2, 0.16, 0x6d7a80); svet(t, -16.8, 6.1); } naBoxe(b, o, o.L + 0.1, 0, 2.8, 0.16, 5.6, 6, 0x6d7a80); svet(o.L + 0.6, 0, 6.4); }
    { const o = osi([-69.5, 75.5], [-58.5, 65.2]); naBoxe(b, o, o.L / 2, 4.2, 1.8, o.L, 6, 8.4, BET2); naBoxe(b, o, o.L / 2, 4.2, 4.9, o.L + 0.4, 0.16, 8.8, 0xa65a45); }
    // kancelárie s červenou valbovou strechou
    { const { svet } = sedlo(q, [-115.4, 74.4], [-99, 109], 6.9, 7, 8.7, OM, STR, 1, 7); svet(18, -7.3, 3.2); }
    // cestná váha s búdkou
    { const o = osi([-90, 58.8], [-82.8, 84.2]); naBoxe(b, o, o.L / 2, 0, 0.12, 18, 0.5, 3.2, SI2); for (const s of [-1.6, 1.6]) naBoxe(b, o, o.L / 2, s, 0.5, 18, 0.3, 0.12, ZL); naBoxe(b, o, o.L / 2, -3.6, 1.5, 6, 3, 2.4, 0x5b89a3); naBoxe(b, o, o.L / 2, -3.6, 3.05, 6.4, 0.14, 2.8, SI); naBoxe(b, o, o.L / 2, -2.36, 1.9, 4.4, 1, 0.08, OK); for (const t of [2.4, o.L - 2.4]) for (const s of [-2.3, 2.3]) naBoxe(b, o, t, s, 1.7, 0.3, 2.6, 0.3, ZL); /* stĺpy merania žiarenia pri vjazde na váhu */ }
    // boxy na triedený šrot: vyšší pri vlečke (múry 3,3 m) a širší na západe (2,6 m, zem je tam o 0,8 m vyššie)
    mur(b, [[-48, -42.5], [-15.8, -51.4], [-11.8, -40]], 3.4); mur(b, [[-48, -42.5], [-46.5, -36]], 3.4); for (const [a, c] of [[[-41, -44.4], [-36.6, -28.5]], [[-36.8, -45.6], [-34.6, -37]], [[-28.2, -48], [-24.6, -34]]]) mur(b, [a, c], 2.7);
    mur(b, [[-117.3, 1.6], [-121.6, -13.8], [-86, -29.2], [-80.5, -16]], 3.1); mur(b, [[-105, -21], [-102, -11]], 2.4);
    [[-43.5, -39, 2.4, 3.4, 1.7, KOV], [-33, -38, 3.6, 5, 2.4, HRD], [-20.5, -43.5, 4, 3.6, 1.2, HRD], [-114, -8.5, 5, 4, 2, HRD], [-96, -17.5, 7, 4.4, 2.3, HRD], [-86, -18, 2.6, 3.4, 1.4, KOV], [-103, -6, 2.6, 2.2, 1.3, KOV]].forEach(([u, v, a, c, h, F], i) => kopa(b, u, v, a, c, h, F, i + 20, 0.4));
    // múr pri južnej vetve vlečky a oplotenie na západe
    mur(b, [[-2, 20.5], [25, -6], [36.5, -16.2], [63, -38.6], [79, -49.6], [100, -64.5], [108.5, -69.5]], 2.6); mur(b, [[108.5, -69.5], [105, -73.5], [90, -72]], 2.4);
    for (const [P, h] of [[[[-167, 15], [-147, 53], [-125, 77]], 2], [[[-44, 78.5], [-67, 97.5], [-90, 114.5]], 2.2]]) mur(b, P, h, SI2);
    // nízky múr s farebnými kovmi oproti hale
    mur(b, [[-102.8, 21.4], [-46.4, -1.8]], 2.1); for (let i = 0; i < 6; i++) { const o = osi([-102.8, 21.4], [-46.4, -1.8]), p = o.V(5 + i * 9, 3.4, 0); kopa(b, p[0], p[2], 3.6, 2.2, 1.5, KOV, i + 40, -0.4); }
    { const o = osi([-102.8, 21.4], [-46.4, -1.8]); for (let i = 0; i < 12; i++) { if (i === 5 || i === 9) continue; const p = o.V(3 + i * 4.3, -4.3, 0); vana(b, p[0], p[2], o.ry + Math.PI / 2 + (nah(i, 2) - 0.5) * 0.12, 5.6, 1.3 + nah(i, 1) * 0.9, FAR[i % 6], nah(i, 3) > 0.35, i); } }
    for (let i = 0; i < 6; i++) { const o = osi([-23, 5.5], [-3.6, 25]), p = o.V(2 + i * 3.6, 0, 0); vana(b, p[0], p[2], o.ry + Math.PI / 2, 7, 2.2, 0x3b4043, i % 3, i); }
    // hydraulické nožnice na šrot: lôžko 28 m, strihacia hlava, strojovňa a rampa
    { const o = osi([1, -33], [27.5, -6.5]); naBoxe(b, o, 14, 0, 1.1, 27, 1.6, 2.6, 0x4a5b66); for (const s of [-1.35, 1.35]) naBoxe(b, o, 11, s, 2.1, 20, 1, 0.16, ZL); naBoxe(b, o, 24, 0, 2.9, 3.4, 5.4, 3.6, 0x2f5a7d); naBoxe(b, o, 24, 0, 5.75, 3.8, 0.3, 4, ZL); for (const s of [-0.8, 0.8]) b.rod(o.V(24, s, 5.8), o.V(24, s, 7.1), 0.3, SI2, 10); naBoxe(b, o, 13, 6.4, 1.7, 9, 3.4, 4, 0x6f8fa0); naBoxe(b, o, 13, 6.4, 3.5, 9.4, 0.16, 4.4, SI); naBoxe(b, o, 21, 5.2, 4, 2.4, 2.2, 2, OK); naBoxe(b, o, 21, 5.2, 1.5, 0.5, 3, 0.5, TM); }
    kopa(b, 42, -33, 7, 6, 7.2, KOV, 1); kopa(b, 23, -26, 8, 6.4, 4.2, KOV, 2, 0.5); kopa(b, 4, -11, 7, 5, 3, KOV, 3, 0.8); kopa(b, 74, -56, 3.6, 3, 2.4, KOV, 4); kopa(b, 88, -63, 4.6, 3.6, 2.2, KOV, 5);
    kopa(b, 26, -54, 17, 8.6, 4.6, KOV, 7, -0.12); // najväčšia hromada plechov pri vlečke, výška je odhad
    kopa(b, -135, 24, 10, 7, 2.2, HRD, 8, 0.3);
    magnet(b, 52, -51, 2.7); magnet(b, -111, 22, 2.5); magnet(b, -31, -27, 1.9);
    for (const [u, v] of [[66.5, -54.5], [-55, -26], [-93, 34], [-12, 36]]) { b.rod([u, -0.5, v], [u, 10.5, v], 0.14, SI2, 8).box(u, 10.5, v, 1.7, 0.16, 0.5, SI2); q.lampy.push([u, 10.3, v]); q.svetla.push([u, 10.4, v, 1.4, 0.4]); }
    return q;
  },
};
