// Drobné stavby a objekty okolia stanice na presnom mieste (kľúč „veci“ v data/stanice): kvetináče, lavičky, lampy, prístrešky, stánky, tabule, múriky s plotom, zábradlie, rampy a vystavený rušeň.
// Záznam: { t: druh, p: [lon·1e7, lat·1e7], a: azimut dlhšej strany v stupňoch, l: dĺžka, w: šírka, h: výška, f: farba, r: farba strechy }. Čiarové druhy (murik, zabradlie) majú p = [[lon, lat], …].
import { textMat } from './world.js';
import * as THREE from 'three';

const BET = 0xa8a398, OCEL = 0x7b8285, KVETY = [0xd13f86, 0xe06aa4, 0xd8342c, 0xf0ede4, 0xe8b21e], PI = Math.PI;

/** domček so sedlovou strechou pozdĺž dlhšej strany */
function domcek(B, q) {
  const l = q.l, w = q.w, h = q.h, s = q.s ?? 1.4, f = q.f ?? 0xe8e5dc, r = q.r ?? 0x5a3f33, e = 0.35; B.box(0, h / 2 - 0.2, 0, l, h + 0.4, w, f).box(0, 0.15, 0, l + 0.06, 0.7, w + 0.06, 0x8a857a);
  for (const y of [-1, 1]) { const A = [-l / 2 - e, h - e * s / (w / 2), y * (w / 2 + e)], C = [l / 2 + e, A[1], A[2]], D = [l / 2 + e, h + s, 0], E = [-l / 2 - e, h + s, 0]; for (const d of [0, 0.09]) { const T = [A, C, D, E].map((p) => [p[0], p[1] + d, p[2]]); B.quad(...T, r); B.quad(...T.reverse(), r); } B.tri([y * l / 2, h, -w / 2], [y * l / 2, h, w / 2], [y * l / 2, h + s, 0], f); B.tri([y * l / 2, h, w / 2], [y * l / 2, h, -w / 2], [y * l / 2, h + s, 0], f); }
  const n = Math.max(1, Math.round(l / 3)); for (let i = 0; i < n; i++) for (const y of [-1, 1]) { const x = (i + 0.5) * l / n - l / 2; if (i === (n >> 1) && y > 0) B.box(x, 1.05, y * w / 2, 1, 2.1, 0.08, 0x5a4030); else B.box(x, 1.55, y * w / 2, 1.2, 1, 0.06, 0xf1efe8).box(x, 1.55, y * w / 2, 1.02, 0.84, 0.08, 0x33424a); }
}
/** úzkorozchodný rušeň U 37 na kamennom podstavci: predok smeruje na +x */
function rusen(B, q, G, m) {
  const C = 0x24262a, S = 0x2f3236, K = 0x6f6a60, y0 = 0.72, kruh = (x, r, z, c, d) => { const s = Math.sign(z); B.rod([x, y0 + 0.1 + r, z - s * d], [x, y0 + 0.1 + r, z], r, 0xd9d6cc, 18).rod([x, y0 + 0.1 + r, z], [x, y0 + 0.1 + r, z + s * 0.015], r * 0.86, C, 18).rod([x, y0 + 0.1 + r, z], [x, y0 + 0.1 + r, z + s * 0.05], r * 0.22, 0x9a9a94, 10); for (let i = 0; i < 4; i++) { const a = i * PI / 4; B.rod([x - Math.cos(a) * r * 0.86, y0 + 0.1 + r - Math.sin(a) * r * 0.86, z + s * 0.022], [x + Math.cos(a) * r * 0.86, y0 + 0.1 + r + Math.sin(a) * r * 0.86, z + s * 0.022], 0.022, 0xb9b6ac, 4); } };
  B.box(0, 0.2, 0, 10, 1, 3.7, K).box(0, 0.68, 0, 9.4, 0.08, 3.2, 0x5f6b3c); for (let i = 0; i < 34; i++) { const a = i * 0.618 % 1, b = i * 0.377 % 1; for (const s of [-1, 1]) B.box((a - 0.5) * 9.3, 0.08 + b * 0.5, s * 1.85, 0.5 + b * 0.4, 0.2, 0.06, [0x7d776c, 0x625d54, 0x8a8478][i % 3]); } B.box(1.2, 0.35, 1.89, 1.7, 0.36, 0.05, 0x2b2c2c);
  for (const z of [-0.4, 0.4]) B.box(0, y0 + 0.05, z, 8.6, 0.1, 0.06, 0x6a4a38); for (let i = 0; i < 12; i++) B.box(-4 + i * 0.73, y0 - 0.02, 0, 0.2, 0.08, 1.4, 0x4a3b30);
  for (const s of [-1, 1]) { for (const x of [1.75, 0.55, -0.4]) kruh(x, 0.4, s * 0.62, C, 0.1); kruh(-2, 0.25, s * 0.6, C, 0.1); B.rod([2.65, y0 + 0.6, s * 0.86], [1.9, y0 + 0.6, s * 0.86], 0.24, S, 12).rod([1.9, y0 + 0.5, s * 0.8], [-0.4, y0 + 0.42, s * 0.8], 0.035, 0x8f918e, 6).box(0.67, y0 + 0.42, s * 0.74, 2.4, 0.09, 0.04, 0x8f918e); } // spojnice a valce
  B.box(-0.2, y0 + 0.88, 0, 6.6, 0.16, 1.9, S); B.rod([-1, y0 + 1.62, 0], [3.25, y0 + 1.62, 0], 0.55, C, 18).rod([3.25, y0 + 1.62, 0], [3.32, y0 + 1.62, 0], 0.5, 0x3a3d41, 18).rod([3.32, y0 + 1.62, 0], [3.37, y0 + 1.62, 0], 0.08, 0x8f918e, 8);
  for (const s of [-1, 1]) B.box(1.05, y0 + 1.36, s * 0.82, 4.2, 0.82, 0.42, C).box(1.05, y0 + 1.79, s * 0.82, 4.24, 0.04, 0.46, S);
  B.rod([2.75, y0 + 2.1, 0], [2.75, y0 + 3.05, 0], 0.17, C, 14).rod([2.75, y0 + 3.05, 0], [2.75, y0 + 3.15, 0], 0.21, S, 14).rod([1.8, y0 + 2.05, 0], [1.8, y0 + 2.62, 0], 0.36, C, 16).rod([1.8, y0 + 2.62, 0], [1.8, y0 + 2.75, 0], 0.26, C, 16).rod([1.8, y0 + 2.75, 0], [1.8, y0 + 2.9, 0], 0.05, S, 8).box(0.5, y0 + 2.32, 0, 0.55, 0.46, 0.55, C);
  // búdka: spodok, stĺpiky, okná a mierne oblá strecha
  B.box(-2.25, y0 + 1.42, 0, 2.3, 1, 2.1, C); for (const x of [-3.36, -1.14]) for (const z of [-1, 1]) B.box(x, y0 + 2.3, z, 0.09, 0.9, 0.09, C); for (const s of [-1, 1]) B.box(-1.55, y0 + 2.3, s * 1.01, 0.75, 0.9, 0.06, C).box(-2.65, y0 + 2.28, s * 1, 1.35, 0.72, 0.03, 0x8d9896).box(-3.2, y0 + 2.3, s * 1.01, 0.25, 0.9, 0.06, C).rod([-1.35, y0 + 1, s * 1.08], [-1.35, y0 + 1.8, s * 1.08], 0.02, 0xa23128, 5).rod([-2.05, y0 + 1, s * 1.08], [-2.05, y0 + 1.8, s * 1.08], 0.02, 0xa23128, 5);
  B.box(-1.14, y0 + 2.3, 0, 0.05, 0.9, 1.9, C).box(-3.38, y0 + 2.3, 0, 0.05, 0.9, 1.9, C); for (const s of [-1, 1]) for (const x of [-1.1, -3.42]) B.box(x, y0 + 2.35, s * 0.6, 0.04, 0.5, 0.45, 0x8d9896); for (const [z, y, w, a] of [[0, 2.86, 1.3, 0], [0.88, 2.81, 0.62, 0.14], [-0.88, 2.81, 0.62, -0.14]]) B.sik(-2.25, y0 + y, z, 2.65, 0.06, w, S, a); B.box(-2.25, y0 + 2.94, 0, 0.7, 0.14, 0.6, S);
  B.box(3.05, y0 + 0.78, 0, 0.16, 0.34, 1.9, 0x3b2a26).box(-3.45, y0 + 0.78, 0, 0.16, 0.34, 1.9, 0x3b2a26); for (const x of [3.22, -3.6]) B.box(x, y0 + 0.72, 0, 0.24, 0.2, 0.3, S); for (const z of [-0.6, 0.6]) B.rod([3.02, y0 + 1.15, z], [3.2, y0 + 1.15, z], 0.12, 0xc9c6bb, 10);
  if (q.n) for (const s of [-1, 1]) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.2), textMat(q.n, { bg: '#a02a22', fg: '#f3efe4', w: 256, h: 80 })), [x, y, z] = B.W(-1.55, y0 + 1.5, s * 1.07); t.position.set(x, y, z); t.rotation.y = B.ry + (s > 0 ? 0 : PI); G.add(t); }
}

const DRUH = {
  /** kvetináč z vymývaného betónu; k = okrúhly */
  kvetinac(B, q, _, m, zima) { const l = q.l || 1.7, w = q.w || 0.85, h = q.h || 0.62; if (q.k) B.rod([0, -0.1, 0], [0, h, 0], l / 2, BET, 12).rod([0, h, 0], [0, h + 0.02, 0], l / 2 - 0.09, 0x3d2f22, 12); else B.box(0, h / 2 - 0.05, 0, l, h + 0.1, w, BET).box(0, h / 2, 0, l + 0.04, h * 0.3, w + 0.04, 0x978f80).box(0, h + 0.005, 0, l - 0.16, 0.03, w - 0.16, 0x3d2f22);
    const n = q.k ? 6 : Math.round(l * 5); for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const u = (m >>> i % 13 & 15) / 15, x = q.k ? Math.cos(i * 1.047) * l * 0.26 * (s > 0 ? 1 : 0.4) : (i + 0.5) / n * (l - 0.3) - l / 2 + 0.15, z = q.k ? Math.sin(i * 1.047) * l * 0.26 * (s > 0 ? 1 : 0.4) : s * w * 0.22; B.box(x, h + 0.1, z, 0.2, 0.18 + u * 0.1, 0.2, zima ? 0x4b5238 : 0x4a7030); if (!zima) B.box(x, h + 0.22 + u * 0.06, z, 0.17, 0.1, 0.17, KVETY[(m + (u > 0.6 ? 2 : i % 2)) % KVETY.length]); } return [l / 2, 1, 0.9]; },
  lavicka(B, q) { const l = q.l || 1.8; B.box(0, 0.46, 0, l, 0.06, 0.45, 0x7a5a3a).box(0, 0.8, -0.24, l, 0.34, 0.05, 0x7a5a3a); for (const s of [-1, 1]) B.box(s * (l / 2 - 0.2), 0.2, 0, 0.1, 0.5, 0.42, BET).box(s * (l / 2 - 0.2), 0.62, -0.26, 0.05, 0.7, 0.05, OCEL); return [l / 2, 1, 0.8]; },
  /** vysoká lampa s ramenom; o = ochranný rám so žlto-čiernym náterom */
  lampa(B, q, G, m, zima, L) { const h = q.h || 9; B.rod([0, -0.4, 0], [0, h - 0.9, 0], 0.085, 0xb4b6b2, 8); let p = [0, h - 0.9, 0]; for (let i = 1; i <= 6; i++) { const a = i / 6 * PI * 0.62, n = [0.75 * (1 - Math.cos(a)), h - 0.9 + 0.9 * Math.sin(a), 0]; B.rod(p, n, 0.045, 0xb4b6b2, 6); p = n; } B.rod([p[0] + 0.05, p[1] + 0.05, 0], [p[0] + 0.12, p[1] - 0.22, 0], 0.2, 0xd6d5cd, 10); L.push([...B.W(p[0] + 0.12, p[1] - 0.28, 0), B.W(0, 0, 0)[1]]);
    if (q.o) { for (const x of [-0.7, 0.7]) for (const z of [-0.7, 0.7]) for (let i = 0; i < 4; i++) B.box(x, 0.14 + i * 0.28, z, 0.1, 0.28, 0.1, i % 2 ? 0x1f2022 : 0xe0b81e); for (const s of [-0.7, 0.7]) B.box(0, 1.02, s, 1.4, 0.09, 0.07, 0xe0b81e).box(s, 1.02, 0, 0.07, 0.09, 1.4, 0xe0b81e); } return [0.4, h, q.o ? 1.1 : 0.35]; },
  /** prístrešok na zastávke: hnedočervený rám, oblúková strecha z priesvitných dosiek, lavičky */
  zastavka(B, q) { const l = q.l || 12, w = q.w || 2.7, c = q.f ?? 0x8a3a2a, n = Math.round(l / 2.4), P = (i) => { const a = -1 + i / 3; return [a * (w / 2 + 0.15), 2.35 + (1 - a * a) * 0.5]; }; for (let i = 0; i <= n; i++) { const x = i * l / n - l / 2; for (const z of [-w / 2, w / 2]) B.rod([x, -0.2, z], [x, 2.4, z], 0.045, c, 6); for (let k = 0; k < 6; k++) { const [a, b] = P(k), [e, f] = P(k + 1); B.rod([x, b - 0.03, a], [x, f - 0.03, e], 0.03, c, 5); } }
    for (let k = 0; k < 6; k++) { const [a, b] = P(k), [e, f] = P(k + 1), T = [[-l / 2 - 0.2, b, a], [l / 2 + 0.2, b, a], [l / 2 + 0.2, f, e], [-l / 2 - 0.2, f, e]]; B.quad(...T, 0x9a7a5c); B.quad(...T.reverse(), 0x8a6d54); } for (const z of [-w / 2, w / 2]) B.box(0, 2.36, z, l + 0.3, 0.08, 0.07, c); B.box(-l / 2, 1.2, 0, 0.06, 2, w - 0.1, 0xa5392b);
    for (let i = 0; i < n - 1; i++) B.box((i + 1) * l / n - l / 2, 0.45, -w / 2 + 0.45, l / n - 0.35, 0.06, 0.42, 0x8a6238).box((i + 1) * l / n - l / 2, 0.82, -w / 2 + 0.2, l / n - 0.35, 0.3, 0.05, 0x8a6238).box((i + 1) * l / n - l / 2, 0.2, -w / 2 + 0.45, 0.08, 0.46, 0.38, OCEL); return [l / 2, 3, l / 2]; },
  /** predajný stánok alebo automat; f = steny, r = strecha, b = biela spodná časť čela */
  stanok(B, q) { const { l, w, h } = q; B.box(0, h / 2, 0, l, h + 0.1, w, q.f ?? 0xb5281f).box(0, h + 0.08, 0, l + 0.25, 0.22, w + 0.25, q.r ?? q.f ?? 0xb5281f).box(0, 0.06, 0, l + 0.15, 0.22, w + 0.15, q.r ?? 0x6b6459); for (const s of [-1, 1]) B.box(-l * 0.18, h * 0.62, s * w / 2, l * 0.5, h * 0.34, 0.06, 0x3a464c).box(-l * 0.18, h * 0.24, s * w / 2, l * 0.5, h * 0.3, 0.06, q.b ?? 0xe9e7e0); return [l / 2, h, Math.max(l, w) / 2 + 0.2]; },
  domcek(B, q) { domcek(B, q); return [q.l / 2, q.h + 1.4, q.w / 2]; },
  /** veľká reklamná tabuľa na nohách, bez textu */
  tabula(B, q) { const { l, h } = q, y = q.y || 2; for (const x of [-l * 0.35, l * 0.35]) B.box(x, (y + h) / 2, -0.12, 0.14, y + h, 0.14, OCEL); B.box(0, y + h / 2, 0, l, h, 0.12, 0x5f6669).box(0, y + h / 2, 0.02, l - 0.2, h - 0.2, 0.12, q.f ?? 0x6fa7b8).box(0, y + h * 0.3, 0.03, l - 0.2, h * 0.22, 0.12, 0xd8cf9a); return [l / 2, y + h, 0.6]; },
  rampa(B, q) { B.box(0, q.h / 2 - 0.3, 0, q.l, q.h + 0.6, q.w, 0xa09c90).box(0, q.h, 0, q.l + 0.12, 0.12, q.w + 0.12, 0x8d897e); return [q.l / 2, q.h, q.w / 2]; },
  rusen(B, q, G, m) { rusen(B, q, G, m); return [5, 4, 3]; },
};
/** čiarové: L = body [x, y, z] miestne po krokoch */
const CIARA = {
  /** kamenné stĺpiky so špicatou hlavicou, nízky múrik a kovaná mreža */
  murik: { K: 2.6, stlp: (b, p, ry) => { b.box(p[0], p[1] + 0.75, p[2], 0.42, 1.9, 0.42, 0x8c867b, ry); let r = 0.52; for (let i = 0; i < 4; i++) { b.box(p[0], p[1] + 1.74 + i * 0.09, p[2], r, 0.09, r, 0x9b958a, ry); r -= 0.13; } }, pole: (b, p, n, ry, d) => { const c = [(p[0] + n[0]) / 2, (p[1] + n[1]) / 2, (p[2] + n[2]) / 2]; b.box(c[0], c[1] + 0.1, c[2], d, 0.75, 0.3, 0x8f897e, ry); for (const h of [0.62, 1.35]) b.rod([p[0], p[1] + h, p[2]], [n[0], n[1] + h, n[2]], 0.02, 0x2c2f30, 4); for (let i = 1; i < 12; i++) { const k = i / 12, q = p.map((v, j) => v + (n[j] - v) * k); b.rod([q[0], q[1] + 0.48, q[2]], [q[0], q[1] + (i % 2 ? 1.55 : 1.42), q[2]], 0.012, 0x2c2f30, 4); } } },
  zabradlie: { K: 2.2, stlp: (b, p, ry, f) => b.box(p[0], p[1] + 0.5, p[2], 0.08, 1.15, 0.08, f, ry), pole: (b, p, n, ry, d, f) => { for (const h of [0.2, 1.02]) b.rod([p[0], p[1] + h, p[2]], [n[0], n[1] + h, n[2]], 0.03, f, 5); for (let i = 1; i < 12; i++) { const k = i / 12, q = p.map((v, j) => v + (n[j] - v) * k); b.rod([q[0], q[1] + 0.2, q[2]], [q[0], q[1] + 1.02, q[2]], 0.012, f, 4); } } },
};
const VYBER = { kvetinac: 'kvetinac', lavicka: 'lavicka', zastavka: 'zastavka', zabradlie: 'zabradlie', murik: 'zabradlie' }; // druhy, ktoré pozná map editor

/** H = { b, G, ox, oz, Y(x, z), NIE, xy(p), je, zima }; vráti prekážky pre chodcov [{ x, z, r }] a lampy [x, y, z, zem] v miestnych súradniciach */
export function veci(Z, H) {
  const { b, G, ox, oz, Y, NIE, xy, je, zima } = H, prek = [], L = [];
  for (const q of Z) {
    const C = CIARA[q.t]; if (C) { const P = q.p.map(xy), S = []; for (let i = 1; i < P.length; i++) { const [a, c] = P[i - 1], d = [P[i][0] - a, P[i][1] - c], n = Math.max(1, Math.round(Math.hypot(...d) / C.K)); for (let k = i > 1 ? 1 : 0; k <= n; k++) { const x = a + d[0] * k / n, z = c + d[1] * k / n; S.push([x - ox, Y(x, z), z - oz]); } }
      for (let i = 0; i < S.length; i++) { const p = S[i], n = S[i + 1], k = n || S[i - 1], ry = -Math.atan2(k[2] - p[2], k[0] - p[0]); if (p[1] === NIE || !je(VYBER[q.t], p[0] + ox, p[1], p[2] + oz, 0.8, 1.2)) continue; C.stlp(b, p, ry, q.f ?? 0x1f55b5); prek.push({ x: p[0] + ox, z: p[2] + oz, r: 0.5 }); if (n && n[1] !== NIE) C.pole(b, p, n, ry, Math.hypot(n[0] - p[0], n[2] - p[2]), q.f ?? 0x1f55b5); } continue; }
    const D = DRUH[q.t]; if (!D) continue; const [x, z] = xy(q.p), y = Y(x, z); if (y === NIE) continue; const ry = PI / 2 - (q.a || 0) * PI / 180, c = Math.cos(ry), s = Math.sin(ry), W = (u, h, v) => [x - ox + u * c + v * s, y + h, z - oz - u * s + v * c];
    if (VYBER[q.t] && !je(VYBER[q.t], x, y, z, 1, 1.2)) continue;
    const B = { W, ry, box(u, h, v, l, H2, w, f) { b.box(...W(u, h, v), l, H2, w, f, ry); return B; }, sik(u, h, v, l, H2, w, f, a) { b.box(...W(u, h, v), l, H2, w, f, ry, a); return B; }, rod(p, r, R, f, n) { b.rod(W(...p), W(...r), R, f, n); return B; }, quad(p, r, t, o, f) { b.quad(W(...p), W(...r), W(...t), W(...o), f); return B; }, tri(p, r, t, f) { b.tri(W(...p), W(...r), W(...t), f); return B; } };
    const [l, , r] = D(B, q, G, Math.abs(q.p[0] * 7 + q.p[1] * 13) % 100003, zima, L), n = Math.max(1, Math.ceil(l / Math.max(0.5, r))); if (q.t === 'zastavka') continue; for (let i = 0; i < n; i++) { const [X, , V] = W(((i + 0.5) / n * 2 - 1) * l, 0, 0); prek.push({ x: X + ox, z: V + oz, r }); }
  }
  return { prek, L };
}
