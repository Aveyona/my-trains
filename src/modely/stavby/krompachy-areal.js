// Huta na meď Kovohuty Krompachy pri trati Žilina – Košice: šachtová a anódová pec, hala konvertorov, sklady šrotu, liatie anód, stará elektrolýza, vlečka a komín vysoký 202 m.
// Polohy, pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0, tools/krompachy-areal.py), farby striech z leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), vlečka z OpenStreetMap. Výšku komína uvádza aj štúdia závodu z roku 2023 (200 m).
// Odhad: farby a okná stien, brány, stojky mostov, výstražné pásy na komíne, čo je v ktorej hale. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { vystrazne } from '../../vystrazne.js';
import { P as MOSTY } from './udaje-krompachy.js';

const KX = 73150, KZ = 111200, RAD = Math.PI / 180, UH = 8.6, C0 = Math.cos(UH * RAD), S0 = Math.sin(UH * RAD), OK = 0x2d383e, SI = 0xb4babb, SI2 = 0x7f878a, TM = 0x43484b, BET = 0xaca89c, HRD = 0x7a4a38, RUR = 0xbfc4c4;
const P = (u, v) => [Math.round((20.8775 + (u * C0 - v * S0) / KX) * 1e7), Math.round((48.9222 - (u * S0 + v * C0) / KZ) * 1e7)];
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const valec = (b, x, z, y0, y1, r0, r1, c, n = 24, vrch = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !vrch), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
/** obdĺžnik na stene haly: i = 0 západ, 1 východ, 2 sever, 3 juh */
const naStene = (b, [x0, x1, z0, z1], i, a, c, y0, y1, col, d = 0.07) => { const x = i ? x1 + d : x0 - d, z = i === 2 ? z0 - d : z1 + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };

/** Hala [x0, x1, z0, z1, odkvap, hrebeň (0 = rovná strecha), zem, strecha, stena, čo]. Výšky sú v m nad 360 m n. m.
 *  čo: z = hrebeň naprieč (pozdĺž osi z), p = prístrešok nad koľajou bez stien, d = dom s oknami, s = svetlík na hrebeni, b = brána pre koľaj na západe, n = len rovný múr */
function hala(q, k) {
  const { b, svetla } = q, [x0, x1, z0, z1, e, r, g, st, mur, co = ''] = k, y0 = e, zv = co.includes('z'), w = x1 - x0, l = z1 - z0, R = r || e + 0.3, p = 0.35;
  if (co.includes('p')) { kv(b, x0, x1, e - 0.5, e, z0, z1, st); for (const [x, z] of k[10]) b.box(x, (g - 1 + e) / 2, z, 0.4, e - g + 1, 0.4, TM); return; }
  kv(b, x0, x1, g - 5, y0, z0, z1, mur);
  if (!r) { kv(b, x0 + 0.3, x1 - 0.3, e - 0.1, e + 0.05, z0 + 0.3, z1 - 0.3, st); for (const [a, c, d, f] of [[x0, x1, z0, z0 + 0.3], [x0, x1, z1 - 0.3, z1], [x0, x0 + 0.3, z0, z1], [x1 - 0.3, x1, z0, z1]]) kv(b, a, c, e - 0.05, e + 0.35, d, f, SI2); }
  else { // sedlo: plochy aj s malým presahom, na čelách trojuholníky
    const m = zv ? (x0 + x1) / 2 : (z0 + z1) / 2, V = zv ? (t, s, y) => [s, y, t] : (t, s, y) => [t, y, s], [a0, a1, s0, s1] = zv ? [z0, z1, x0, x1] : [x0, x1, z0, z1], Q = (A, B, C, D, c) => zv ? b.quad(D, C, B, A, c) : b.quad(A, B, C, D, c), sk = (R - e) / ((s1 - s0) / 2), dl = e - sk * p;
    Q(V(a0 - p, s1 + p, dl), V(a1 + p, s1 + p, dl), V(a1 + p, m, R), V(a0 - p, m, R), st); Q(V(a1 + p, s0 - p, dl), V(a0 - p, s0 - p, dl), V(a0 - p, m, R), V(a1 + p, m, R), st);
    for (const [t, f] of [[a0, 1], [a1, 0]]) { const T = [V(t, s0, e), V(t, s1, e), V(t, m, R - 0.05)]; if (f === (zv ? 1 : 0)) T.reverse(); b.tri(...T, mur); }
    if (co.includes('s')) { const d = Math.min(3.2, (s1 - s0) / 6), t0 = a0 + 4, t1 = a1 - 4, [A, B, C, D] = zv ? [m - d, m + d, t0, t1] : [t0, t1, m - d, m + d]; kv(b, A, B, R - 1, R + 0.9, C, D, SI2); kv(b, A - 0.3, B + 0.3, R + 0.9, R + 1.1, C - 0.3, D + 0.3, st); }
  }
  const v = e - g; if (co.includes('n') || v < 3.2 || Math.min(w, l) < 5) return; const K = [x0, x1, z0, z1];
  for (let i = 0; i < 4; i++) {
    const [a, c] = i < 2 ? [z0, z1] : [x0, x1], L = c - a; if (L < 6) continue;
    if (co.includes('d')) { const pp = Math.max(1, Math.round(v / 3.8)), n = Math.max(2, Math.round(L / 3.6)), kr = L / n; for (let j = 0; j < pp; j++) for (let s = 0; s < n; s++) naStene(b, K, i, a + (s + 0.28) * kr, a + (s + 0.72) * kr, g + j * v / pp + 1.1, g + j * v / pp + 2.8, OK); continue; }
    naStene(b, K, i, a + 1, c - 1, e - 2.4, e - 1.1, OK); if (v > 11) naStene(b, K, i, a + 1, c - 1, g + v * 0.45, g + v * 0.45 + 1.6, OK);
    for (let s = a + 6; s < c - 1; s += 6) naStene(b, K, i, s - 0.18, s + 0.18, g, e - 0.2, SI2, 0.12);
    if (L > 14) { for (let s = L > 60 ? 18 : L / 2 - 2.2; s < L - 6; s += 40) naStene(b, K, i, a + s, a + s + 4.4, g - 0.4, g + 4.8, i === 0 && co.includes('b') ? TM : 0x5d6a70, 0.16); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + 5.6, (z0 + z1) / 2, 0.4, 0.8] : [(x0 + x1) / 2, g + 5.6, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
}
/** potrubný most: tri rúry, priečniky a stojky (stojky nestoja na koľaji, vyberá ich nástroj) */
function most(b, [x0, z0, x1, z1, h, s]) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L; for (const [o, r, col] of [[-1, 0.42, HRD], [0, 0.3, RUR], [0.95, 0.42, RUR]]) b.rod([x0 - c * o, h - 0.4, z0 + a * o], [x1 - c * o, h - 0.4, z1 + a * o], r, col, 8);
  for (const [x, z, g] of s) { for (const o of [-1.4, 1.4]) b.rod([x - c * o, Math.min(g, h - 3) - 1.5, z + a * o], [x - c * o, h - 0.8, z + a * o], 0.16, SI2, 5); b.rod([x + c * 1.7, h - 0.9, z - a * 1.7], [x - c * 1.7, h - 0.9, z + a * 1.7], 0.16, SI2, 5); }
}
const BI = 0xd9dbd7, SED = 0x8d9190, SV = 0xa7aaa5, HN = 0xa08b72, MUR = 0xb9b2a4, MU2 = 0xa59f93, TEH = 0x9d5b48, CRV = 0xb0483f, ZLT = 0xcfc3a3;
/** stavby po častiach: stred [u, v], otočenie voči areálu, haly, domy z mapy, ktoré skryť */
const CASTI = [
  { n: 'pece', s: [180, -90], a: 0, K: [
    [85.5, 121.8, -172, -153, 17.4, 0, 9, SV, MUR], [122, 160.5, -172, -154.5, 22, 0, 9, 0x6f7678, MU2], [161, 188, -171.5, -162.8, 16.6, 0, 10.4, HN, MU2],
    [25.5, 38.5, -139.5, -101.2, 13.4, 14.4, 9, CRV, BI, 'z'], [25, 42, -101, -89.5, 16, 0, 9, SED, MUR],
    [122.5, 177, -120, -105.2, 20.5, 0, 9.3, 0x7d8384, MU2], [177, 243, -120, -105.2, 22, 0, 9.3, HN, MU2], [243, 251, -120, -105.2, 14.5, 0, 8.6, HN, MU2, 'n'], [122.5, 233.5, -105.2, -80.3, 22, 22.9, 9.3, 0x74797a, MU2],
    [122.5, 233.5, -80.3, -68, 18.6, 0, 8.4, 0x9a7a55, TM, 'p', [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [123 + i * 15.7, -68.4])], [98, 122.5, -103.5, -80.3, 15, 16.1, 9.5, HN, MUR],
    [68.5, 219.5, -58.5, -32.5, 28, 28.9, 8.6, BI, 0xc6c9c5, 'b'], [100, 219.5, -62.5, -58.5, 22.5, 0, 8.6, SED, SI2, 'n'], [52.5, 73.5, 0, 7.5, 14, 0, 10.5, SED, MUR]], X: [[60, 4], [180, -45], [180, -95], [110, -92], [104, -163], [141, -163], [32, -120], [30, -70]] },
  { n: 'anódy', s: [345, -40], a: 0, dom: 1, K: [
    [236.5, 272.5, -51, -32, 19.4, 24.6, 8.2, HN, MU2, 's'], [297.5, 316, -51.5, -32, 23.2, 27.2, 8.4, SED, MU2], [316, 350, -56, -32.8, 18.4, 25, 8.5, 0x7d8384, MU2, 's'], [350, 454.5, -57.8, -32.5, 28.5, 29.7, 8.3, 0xd3cdbf, 0xbdb9ae], [361, 424, -72.5, -57.8, 28, 0, 8.1, SV, SI],
    [311, 354.5, -96, -80.8, 26.9, 0, 8, 0x8a5f4a, 0x93806f], [302, 311, -96, -80.8, 19, 0, 8, HN, MU2, 'n'], [300, 326.5, -0.5, 15, 14.2, 0, 8.4, SV, MUR], [330, 350, 5, 17, 17.2, 0, 10.5, SED, MUR]], X: [[254, -41], [230, -42], [308, -42], [340, -44], [402, -45], [393, -66], [329, -88], [313, 7], [340, 11], [266, -66], [205, 8]] },
  { n: 'sklad šrotu', s: [195, 8], a: 0, K: [[99, 291.5, -1, 17.5, 20.8, 24.9, 9.5, 0x85898a, 0x9ba0a0]], X: [[150, 8], [250, 8]] },
  { n: 'správa', s: [-32.5, -22], a: -4.5, K: [[-36, 37.5, -8.5, 7.5, 20, 22.8, 10, 0xb5695a, ZLT, 'd'], [-8.5, 9.5, -12, 20, 20.6, 25, 10, 0xb5695a, ZLT, 'zd']], X: [[0, 0], [0, 14], [25, 0]] },
  { n: 'dom', s: [-143, -6.5], a: -4, K: [[-18.5, -1.5, -7, 7.2, 18, 22.9, 11.3, CRV, 0xd8cdb6, 'zd'], [-1.5, 18, -7, 7.2, 18, 22.9, 11.3, CRV, 0xd8cdb6, 'zd']], X: [[-8, 0], [8, 0]] },
  { n: 'stará elektrolýza', s: [-81, -173.5], a: -4.5, K: [[-61.5, 61, -13.2, 13, 17.8, 18.5, 3.4, 0x8b8f8d, 0xa9a08f], [-57, 24, -23, -13.2, 12.6, 0, 3.8, SED, 0xa9a08f, 'n']], X: [[0, 0], [-40, -18], [10, -18], [60, 0], [-55, 10]] },
  { n: 'biela hala', s: [-159.5, -156.5], a: -4.5, K: [[-12.5, 12, -41, 40.5, 13, 15.8, 2.6, BI, 0xc9ccca, 'z']], X: [[0, 0], [0, 25], [0, -25], [-16, 0]] },
  { n: 'západná budova', s: [-132, -74.5], a: -3.5, K: [[-33, 33, -9.5, 9.3, 17.8, 0, 4.2, SED, MUR, 'd']], X: [[0, 0], [25, 0]] },
  { n: 'sklad 1', s: [68, -96], a: -57, K: [[-15.5, 15, -6, 6, 13.4, 15.5, 9, 0xa88f6b, SI]], X: [[0, 0]] },
  { n: 'sklad 2', s: [103, -131], a: -40, K: [[-13, 14, -5, 5, 14, 15.1, 9, 0xa88f6b, SI]], X: [[0, 0]] },
  { n: 'východné haly', s: [387, -155], a: -20, K: [
    [-28.5, -5, -19.8, 19, 13.7, 17.2, 7.8, HN, BI, 'z'], [-5, 8, -19.8, 19, 14, 16.8, 7.8, 0x747c80, BI, 'z'], [8, 27.5, -19.8, 19, 14.1, 15.5, 7.6, 0x8a9296, BI, 'z'], [-28.5, 27.5, 19, 31.5, 21.4, 0, 7.6, 0x747c80, SI]], X: [[0, 0], [10, 25], [-20, 0], [20, -10]] },
  { n: 'severné haly', s: [363, -179], a: -20, K: [[-51, 56, -11.8, 11, 15.6, 17.1, 7.7, 0x9da3a3, BI]], X: [[0, 0], [40, 0], [-35, 0]] },
  { n: 'hala pri vlečke', s: [350, -140], a: -20, K: [[-4.5, 11.5, -21, 2, 17.3, 18.6, 8.2, 0xb3a283, BI, 'z'], [-4.5, 11.5, 2, 17, 17.6, 0, 8.2, 0xb3a283, TM, 'p', [[11, 9.5], [11, 16.5]]]], X: [[3, 0], [3, -15], [3, 12]] },
];
/** komín z leteckého merania: pri zemi polomer 6,9 m, vo výške 190 m 3,7 m, vrch 570 m n. m. */
function komin(q, x, z, y) {
  const { b, G } = q, g = y(367), T = y(570), H = T - g, r = (t) => (t < 0.3 ? 6.9 - t * 3.6 : 5.82 - (t - 0.3) * 3.1), C = (a, c, col) => valec(b, x, z, g + H * a, g + H * c, r(a), r(c), col); C(0, 0.3, BET); C(0.3, 0.72, BET); for (let i = 0; i < 7; i++) C(0.72 + i * 0.04, 0.76 + i * 0.04, i % 2 ? 0xd8d5cb : 0xa8463c);
  for (const t of [0.48, 0.72, 0.97]) { valec(b, x, z, g + H * t, g + H * t + 0.35, r(t) + 1.2, r(t) + 1.2, SI2, 24, true); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, X = x + Math.cos(a) * (r(t) + 1.1), Z = z + Math.sin(a) * (r(t) + 1.1); b.rod([X, g + H * t, Z], [X, g + H * t + 1.3, Z], 0.05, TM, 4); } }
  valec(b, x, z, T - 0.4, T, r(1) - 0.5, r(1) - 0.5, TM, 24, true); b.rod([x + 6.3, g, z + 3], [x + r(1) + 0.2, T, z + 0.6], 0.14, TM, 4); q.svetla.push([x - 7.4, g + 5, z, 0.4, 0.8]);
  const L = []; for (const [t, bl] of [[0.485, 0], [0.725, 0], [0.99, 1]]) for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; L.push([x + Math.cos(a) * (r(t) + 1), g + H * t + 1.6, z + Math.sin(a) * (r(t) + 1), bl]); } G.add(vystrazne(L)); G.add(dymKomina(x, T - 44, z, 3, 3.4, 24, 70));
}
/** kopy medeného šrotu na dvore a hotové anódy pri hale */
function dvor(q, X, V, y) {
  const { b } = q; for (const [u, v, r, h, c] of [[96, -20, 7, 3.2, 0x8a6a4c], [112, -17, 8, 3.6, 0x9a7350], [131, -20, 8, 3, 0x7f6a55], [150, -17, 7, 3.4, 0xa07a55], [172, -12, 6.5, 3.6, 0x8d7258], [195, -12, 6, 3, 0x9c7c60], [214, -12, 6.5, 3.3, 0x8a6a4c]]) b.geo(new THREE.ConeGeometry(r, h * 1.35, 9, 2), c, new THREE.Matrix4().makeRotationY(u).setPosition(X(u), y(369.8) + h / 2 - 0.4, V(v)));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) { const h = 0.9 + (i * 7 + j * 3) % 2 * 0.5; kv(b, X(254 + i * 3), X(256.2 + i * 3), y(368.2), y(368.4) + h, V(-116 + j * 4), V(-113.8 + j * 4), 0xb06a45); }
}
export const KROMPACHY_AREAL = CASTI.map((D) => {
  const [us, vs] = D.s, hl = !D.a, A = (UH + D.a) * RAD, NM = 368, K = D.K.map((k) => { const q = [...k]; if (hl) { q[0] -= us; q[1] -= us; q[2] -= vs; q[3] -= vs; if (q[10]) q[10] = q[10].map(([x, z]) => [x - us, z - vs]); } for (const i of [4, 5, 6]) if (q[i]) q[i] += 360 - NM; return q; });
  const x0 = Math.min(...K.map((k) => k[0])), x1 = Math.max(...K.map((k) => k[1])), z0 = Math.min(...K.map((k) => k[2])), z1 = Math.max(...K.map((k) => k[3])), pr = (k) => (k[9] || '').includes('p');
  return { nazov: 'Kovohuty Krompachy, ' + D.n, druh: 'továrenský areál', p: P(us, vs), os: [Math.cos(A), Math.sin(A)], podlazia: 1, nm: NM, zem: 0, dominanta: D.dom ? 9000 : 3000, stred: [0, 0], obrys: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], skryte: D.X.map(([x, z]) => hl ? [x - us, z - vs] : [x, z]),
    casti: K.filter((k) => !pr(k)).map((k) => k.slice(0, 4)).concat(D.dom ? [[266.4 - us - 6.5, 266.4 - us + 6.5, -66.9 - vs - 6.5, -66.9 - vs + 6.5]] : []), stropy: K.filter(pr).map((k) => k.slice(0, 5)),
    postav() { const q = novy(), y = (h) => h - NM; for (const k of K) hala(q, k); if (D.dom) komin(q, 266.4 - us, -66.9 - vs, y);
      if (D.n === 'pece') dvor(q, (u) => u - us, (v) => v - vs, y); if (hl) for (const m of MOSTY) if (((m[0] + m[2]) / 2 > 262) === !!D.dom && D.n !== 'sklad šrotu') most(q.b, [m[0] - us, m[1] - vs, m[2] - us, m[3] - vs, m[4] + 360 - NM, m[5].map((s) => [s[0] - us, s[1] - vs, s[2] + 360 - NM])]); return q; } };
});
