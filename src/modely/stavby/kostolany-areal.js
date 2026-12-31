// Stará stanica Kostoľany nad Hornádom: rad skladov a hál pri koľajach, šrotovisko, skládka dolomitu a nájazdová rampa, z ktorej sa sype do vozňov.
// Pôdorysy, výšky a sklony striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), farby striech z leteckej snímky z roku 2019 (© GKÚ Bratislava, NLC, CC BY 4.0), skládku vyrába tools/kostolany-areal.py.
// Prekládku dolomitu z rampy, navijak s lanom a výkoľajku opisuje vlaky.net (správa 5656, 2015). Odhad: steny, okná a brány, presné miesto rampy a navijaka, tvar kôp šrotu. V hre nie je logo firmy.
// Sklápač, lano a výkoľajku, ktoré sa hýbu, kreslí src/kostolany.js.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { SKLADKA } from './udaje-kostolany-areal.js';

const A = -30.5 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), LO0 = 21.2443, LA0 = 48.7934, KZ = 111200, KX = 111320 * Math.cos(LA0 * Math.PI / 180), NM = 226;
const OK = 0x2f3b40, TM = 0x43494b, OC = 0x7f878a, BET = 0xaba79c, HRD = 0x7a4b35, SI = 0xb7bcbd;
/** bod areálu (u na východ, v na juh od stredu, pozdĺž koľají) ako zemepisné súradnice × 1e7 */
export const kosGeo = (u, v) => [Math.round((LO0 + (u * CA - v * SA) / KX) * 1e7), Math.round((LA0 - (u * SA + v * CA) / KZ) * 1e7)];
export const KOS_OS = [CA, SA];
/** rampa: hrana pri koľaji, rozsah a výška vozovky; navijak na slepom konci koľaje */
export const RAMPA = { u: 52.5, v0: -268, v1: -238, y: 230.3, v: -253 };
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
/** obdĺžnik na stene haly: 'Z' západ, 'V' východ, 'S' sever, 'J' juh; a, c = rozsah pozdĺž steny */
export const naStene = (b, [x0, x1, z0, z1], s, a, c, y0, y1, col, d = 0.06) => { const x = s === 'V' ? x1 + d : x0 - d, z = s === 'S' ? z0 - d : z1 + d; if (s === 'Z') b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (s === 'V') b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (s === 'S') b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };

/** hala: H = [u0, u1, v0, v1], g = zem, e = odkvap, r = hrebeň alebo vyšší okraj (m n. m.), os = 'u' | 'v' hrebeň pozdĺž osi, 'V' sklon k východu dole, 'Zh' k západu; c = stena, s = strecha, ok = strany s oknami, br = brány [strana, stred, šírka, výška], stlpy = len prístrešok */
const HALY = [
  // sever: sklady pri ceste, plochá hala pri koľaji a tehlový dom
  { H: [-35, -10, -238, -222], g: 230.3, e: 236.4, r: 239.5, os: 'u', c: 0xcfc6b4, s: 0x8f7a72, ok: 'SJ', br: [['V', -230, 4, 4]] },
  { H: [-41, -35, -237, -229], g: 230.6, e: 238.4, r: 238.4, c: 0xc9bfae, s: 0x7d7a76, ok: 'ZS' },
  { H: [9, 23.2, -215, -181], g: 228.5, e: 233.4, r: 234.4, os: 'Vh', c: 0xc4c4bc, s: 0xc3c4b8, ok: 'Z', br: [['V', -207, 4, 3.8], ['V', -190, 4, 3.8]] },
  { H: [17.4, 21.8, -181, -162], g: 228, e: 233.6, r: 234, os: 'Vh', s: 0xb9bbb2, stlpy: 1 },
  { H: [-6, 17.4, -181, -174], g: 229.1, e: 233.6, r: 233.9, os: 'u', c: 0x9a978c, s: 0x4a7fa8, br: [['J', 0, 4.5, 3.6], ['J', 12, 4.5, 3.6]] },
  { H: [-36, -21, -213, -196], g: 230.2, e: 238.4, r: 241, os: 'u', c: 0xb0785c, s: 0x5e4a44, ok: 'ZV', br: [['Z', -205, 3, 3]] },
  { H: [-36, -21, -196, -179], g: 230.2, e: 238.2, r: 241.6, os: 'u', c: 0xb0785c, s: 0x55443f, ok: 'ZVJ' },
  // hala s tromi strechami pri šrotovisku
  { H: [-30, -5, -162, -149], g: 229.3, e: 233.3, r: 235.5, os: 'v', c: 0xbdb4a2, s: 0xa2705f, ok: 'S', br: [['Z', -155, 4, 3.6]] },
  { H: [-30, 3, -149, -139], g: 229, e: 235.6, r: 236.1, os: 'u', c: 0xc8c2b4, s: 0xb3b6b2, ok: 'Z' },
  { H: [3, 15, -149, -139], g: 228.7, e: 233.2, r: 233.7, os: 'u', c: 0xbfbab0, s: 0x9fb0b4, br: [['S', 9, 4, 3.6]] },
  { H: [-29, 15.5, -139, -120], g: 228.6, e: 233, r: 233.5, os: 'u', c: 0xc7bfb0, s: 0x9c5a50, ok: 'J', br: [['J', -18, 4.5, 3.6], ['J', 4, 4.5, 3.6], ['V', -130, 4, 3.4]] },
  // stred: tri veľké sklady čelom ku koľaji
  { H: [-27, 8.5, -98, -88.2], g: 228.1, e: 235.6, r: 236.3, os: 'u', c: 0xb9a99a, s: 0x7d5148, ok: 'S', br: [['V', -93, 4, 4]] },
  { H: [-26, 9.5, -88.2, -69], g: 227.9, e: 239.1, r: 240.9, os: 'u', c: 0xd0d2cc, s: 0xc2c8c4, ok: 'ZV', br: [['Z', -79, 5, 5], ['V', -79, 4.5, 4.5]] },
  { H: [-24, 3.5, -66, -52.5], g: 227.8, e: 234.5, r: 235.4, os: 'u', c: 0xc6b89c, s: 0x9a8a72, ok: 'S', br: [['Z', -59, 4.5, 4.2]] },
  { H: [-24, 3.5, -52.5, -39.5], g: 227.8, e: 233.8, r: 235.1, os: 'u', c: 0xc6b89c, s: 0x8a745c, ok: 'J', br: [['Z', -46, 4.5, 4.2]] },
  { H: [3.5, 7.8, -66, -39.5], g: 227.4, e: 232.4, r: 233.2, os: 'Zh', c: 0xb9ab95, s: 0x9d6e63, br: [['V', -59, 4, 3.4], ['V', -46, 4, 3.4]] },
  { H: [-44, -30.5, -28, 23], g: 227.8, e: 233.8, r: 235.1, os: 'v', c: 0xc9bea8, s: 0x7a6d62, ok: 'Z', br: [['V', -18, 4, 4], ['V', -2, 4, 4], ['V', 14, 4, 4]] },
  { H: [-14, 5, -17, -5], g: 227.5, e: 231, r: 231.4, os: 'Vh', c: 0xb7bbb8, s: 0xa3b2b8, br: [['Z', -11, 4, 3]] },
  { H: [-18, 2.4, -5, 15], g: 227.3, e: 234.4, r: 234.5, os: 'u', c: 0xd3cfc4, s: 0xcfccc2, ok: 'SJ', br: [['Z', 5, 4.5, 4.2]] },
  { H: [2.4, 3.9, -5, 15], g: 227, e: 232.6, r: 232.8, os: 'Zh', s: 0x9d6e63, stlpy: 1 },
  { H: [-17, 2.5, 15, 27], g: 227.2, e: 231, r: 231.4, os: 'Vh', c: 0xb7bbb8, s: 0xa3b2b8, br: [['Z', 21, 4, 3]] },
  // juh: dvomi halami prechádza koľaj (piaty údaj brány = otvorená, vidno do tmavej haly), sklad pri skládke, plochá budova na svahu
  { H: [-17, -4, 77, 100], g: 226.6, e: 230.6, r: 231.2, os: 'v', c: 0xaeb4b2, s: 0xaab4b6, br: [['Z', 84, 4, 3.3], ['Z', 94, 4, 3.3]] },
  { H: [-4, 4, 88, 105], g: 226.5, e: 232.2, r: 232.5, os: 'Vh', c: 0xb9bfbc, s: 0xb7c0c2, br: [['S', 1.2, 4.2, 4.6, 1], ['J', -0.2, 4.2, 4.6, 1]] },
  { H: [-25, -6, 117.5, 136.5], g: 226.3, e: 233.5, r: 234, os: 'v', c: 0xb3b5ae, s: 0x8d908c, br: [['J', -15, 5, 4.6], ['Z', 127, 5, 4.6]] },
  { H: [-6, 2.5, 118, 136.5], g: 226.2, e: 232.3, r: 232.7, os: 'Zh', c: 0xb9bcb5, s: 0xa4a8a4, br: [['S', -1.4, 4.2, 4.8, 1], ['J', -2.8, 4.2, 4.8, 1]] },
  { H: [-70, -54.5, 58, 87], g: 229.6, e: 235.2, r: 235.2, c: 0xbfb6a4, s: 0x4a4c4c, ok: 'VJ', br: [['V', 72, 3.4, 3.2]] },
];

export function hala(q, h) {
  const { b, svetla } = q, H = h.H, [x0, x1, z0, z1] = H, g = h.g, { e, r, c, s } = h, P = 0.35;
  if (h.stlpy) { const a = h.os === 'Vh' ? [e, r] : [r, e]; for (let z = z0 + 0.4; z <= z1; z += (z1 - z0 - 0.8) / Math.max(1, Math.round((z1 - z0) / 6))) for (const x of [x0 + 0.3, x1 - 0.3]) b.box(x, (g - 1 + e) / 2, z, 0.2, e - g + 1, 0.2, TM); b.quad([x0, a[0], z1], [x1, a[1], z1], [x1, a[1], z0], [x0, a[0], z0], s); b.quad([x0, a[0] - 0.12, z0], [x1, a[1] - 0.12, z0], [x1, a[1] - 0.12, z1], [x0, a[0] - 0.12, z1], OC); return; }
  kv(b, x0, x1, g - 3, e, z0, z1, c); kv(b, x0 - 0.06, x1 + 0.06, g - 3, g + 0.5, z0 - 0.06, z1 + 0.06, 0x8b877e);
  if (!h.os) { kv(b, x0 - 0.15, x1 + 0.15, e, e + 0.25, z0 - 0.15, z1 + 0.15, s); } else if (h.os === 'u' || h.os === 'v') { // sedlová strecha, štíty vo farbe steny
    const U = h.os === 'u', m = U ? (z0 + z1) / 2 : (x0 + x1) / 2, V = (t, w, y) => (U ? [t, y, w] : [w, y, t]), [a, d] = U ? [x0, x1] : [z0, z1], [p, k] = U ? [z0, z1] : [x0, x1], Q = (A1, B1, C1, D1, col) => (U ? b.quad(A1, B1, C1, D1, col) : b.quad(D1, C1, B1, A1, col)), dy = (r - e) / (k - p) * 2 * P;
    for (const [o, col] of [[0.12, s], [0, OC]]) { const F = o ? Q : (A1, B1, C1, D1, w) => Q(D1, C1, B1, A1, w); F(V(a - P, p - P, e - dy + o), V(a - P, m, r + o), V(d + P, m, r + o), V(d + P, p - P, e - dy + o), col); F(V(a - P, m, r + o), V(a - P, k + P, e - dy + o), V(d + P, k + P, e - dy + o), V(d + P, m, r + o), col); }
    for (const [t, z] of [[a, 0], [d, 1]]) { const T = [V(t, p, e), V(t, k, e), V(t, m, r)]; if (z !== (U ? 1 : 0)) T.reverse(); b.tri(...T, c); }
  } else { const [l, w] = h.os === 'Vh' ? [e, r] : [r, e]; b.quad([x0 - P, l + 0.12, z1 + P], [x1 + P, w + 0.12, z1 + P], [x1 + P, w + 0.12, z0 - P], [x0 - P, l + 0.12, z0 - P], s); b.quad([x0 - P, l, z0 - P], [x1 + P, w, z0 - P], [x1 + P, w, z1 + P], [x0 - P, l, z1 + P], OC); b.quad([x0, e, z1], [x1, e, z1], [x1, w, z1], [x0, l, z1], c); b.quad([x1, e, z0], [x0, e, z0], [x0, l, z0], [x1, w, z0], c); if (h.os === 'Vh') b.quad([x1, e, z1], [x1, e, z0], [x1, w, z0], [x1, w, z1], c); else b.quad([x0, e, z0], [x0, e, z1], [x0, l, z1], [x0, l, z0], c); }
  for (const t of h.ok || '') { const [a, d] = t === 'Z' || t === 'V' ? [z0, z1] : [x0, x1], n = Math.max(1, Math.round((d - a) / 5)), k = (d - a) / n, p = e - g > 7.5 ? 2 : 1; for (let i = 0; i < n; i++) for (let j = 0; j < p; j++) { const x = a + (i + 0.5) * k, y = p > 1 ? g + 1.4 + j * 3.4 : e - 1.9; if ((h.br || []).some((o) => o[0] === t && Math.abs(o[1] - x) < o[2] / 2 + 1.3 && y < g + o[3])) continue; naStene(b, H, t, x - 1.05, x + 1.05, y - 0.08, y + 1.28, SI, 0.05); naStene(b, H, t, x - 0.95, x + 0.95, y, y + 1.2, OK, 0.08); } }
  for (const [t, x, w, y, otv] of h.br || []) { naStene(b, H, t, x - w / 2 - 0.15, x + w / 2 + 0.15, g, g + y + 0.15, TM, 0.07); if (otv) naStene(b, H, t, x - w / 2, x + w / 2, g, g + y, 0x14181a, 0.1); else for (const o of [-1, 1]) naStene(b, H, t, x + (o < 0 ? -w / 2 : 0.03), x + (o < 0 ? -0.03 : w / 2), g + 0.05, g + y, 0x6f7f86, 0.1); const X = t === 'Z' ? x0 - 0.3 : t === 'V' ? x1 + 0.3 : x, Zz = t === 'S' ? z0 - 0.3 : t === 'J' ? z1 + 0.3 : x; svetla.push([X, g + y + 0.7, Zz, t === 'Z' || t === 'V' ? 0.3 : 0.7, t === 'Z' || t === 'V' ? 0.7 : 0.3]); b.box(X, g + y + 0.72, Zz, 0.4, 0.12, 0.4, TM); }
}
/** predvídateľná náhoda, aby kopy vyzerali vždy rovnako */
const kocka = (z) => () => ((z = (z * 1664525 + 1013904223) >>> 0) / 4294967296);
/** kopa kovového odpadu: nakopené plechy, rúry, profily a vraky pomaly hrdzavejúce na seba */
function srot(b, cu, cv, ru, rv, h, g, sem) { const r = kocka(sem), F = [HRD, 0x8a5a3e, 0x5c4034, 0x6c7175, 0x4d5560, 0x8f3b2c, 0x9aa0a2, 0x3e5a70], E = new THREE.Euler(), M = new THREE.Matrix4(), n = Math.round(ru * rv * h * 4); const K = 14, S = [cu, g + h * 0.7, cv]; for (let i = 0; i < K; i++) { const t = (j) => { const a = j / K * 6.2832, o = 0.85 + 0.2 * Math.sin(j * 5); return [cu + Math.cos(a) * ru * o, g - 0.2, cv + Math.sin(a) * rv * o]; }; b.tri(t(i + 1), t(i), S, i % 2 ? 0x54443a : 0x5f4a3d); }
  for (let i = 0; i < n; i++) { const a = r() * 6.2832, d = Math.sqrt(r()) * 0.95, y = g + h * (1 - d) * 0.85 + r() * 0.25, x = cu + Math.cos(a) * d * ru, z = cv + Math.sin(a) * d * rv, c = F[r() * F.length | 0]; E.set(r() * 1.2 - 0.6, r() * 3.14, r() * 1.2 - 0.6); M.makeRotationFromEuler(E).setPosition(x, y, z); b.geo(i % 4 ? new THREE.BoxGeometry(0.4 + r() * 1.6, 0.05 + r() * 0.3, 0.15 + r() * 0.8) : new THREE.CylinderGeometry(0.07, 0.07, 1 + r() * 2, 7).rotateZ(1.4), c, M); } }
/** betónový múr pozdĺž koľaje z panelov */
export function mur(b, P, h, g) { for (let i = 1; i < P.length; i++) { const [a, c] = P[i - 1], [d, e] = P[i], L = Math.hypot(d - a, e - c), n = Math.max(1, Math.round(L / 3)), ry = Math.atan2(d - a, e - c); for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, x = a + (d - a) * t, z = c + (e - c) * t; b.box(x, g + h / 2 - 0.4, z, 0.16, h + 0.8, L / n - 0.04, k % 3 ? BET : 0x9d998e, ry); } } }
/** skládka dolomitu podľa laserového merania */
function skladka(b, y0) { const { u, v, k, h } = SKLADKA, F = [0xc9c3b4, 0xbdb7a8, 0xd2ccbd, 0xb4ae9f], Y = (i, j) => y0 + (h[j][i] < 0 ? -0.9 : h[j][i] / 10), X = (i) => u + i * k, Zz = (j) => v + j * k; for (let j = 0; j < h.length - 1; j++) for (let i = 0; i < h[0].length - 1; i++) { const q = [h[j][i], h[j][i + 1], h[j + 1][i], h[j + 1][i + 1]]; if (Math.max(...q) < 0) continue; const f = F[(i * 7 + j * 3 + (i * j) % 5) % 4]; b.tri([X(i), Y(i, j), Zz(j)], [X(i), Y(i, j + 1), Zz(j + 1)], [X(i + 1), Y(i + 1, j), Zz(j)], f); b.tri([X(i + 1), Y(i + 1, j), Zz(j)], [X(i), Y(i, j + 1), Zz(j + 1)], [X(i + 1), Y(i + 1, j + 1), Zz(j + 1)], F[(i * 3 + j * 5) % 4]); } }

const DOPLNKY = [
  (q) => { // sever: rampa pri koľaji, navijak na jej konci, šrotovisko
    const { b, lampy } = q, R = RAMPA, y = R.y; kv(b, R.u, R.u + 7.5, 226, y, R.v0, R.v1, 0xa39d90); kv(b, R.u + 0.05, R.u + 7.45, y - 0.02, y + 0.02, R.v0 + 0.05, R.v1 - 0.05, 0x8d8a82); kv(b, R.u - 0.08, R.u + 0.35, y - 0.35, y + 0.28, R.v0, R.v1, BET); // zvýšená hrana, o ktorú sa oprú kolesá sklápača
    b.quad([R.u, y, R.v1], [R.u, 229.2, R.v1 + 34], [R.u + 6.5, 229.2, R.v1 + 34], [R.u + 6.5, y, R.v1], 0x96928a); b.quad([R.u, y, R.v1], [R.u, 226, R.v1], [R.u, 226, R.v1 + 34], [R.u, 229.2, R.v1 + 34], 0xa39d90); b.quad([R.u + 6.5, 229.2, R.v1 + 34], [R.u + 6.5, 226, R.v1 + 34], [R.u + 6.5, 226, R.v1], [R.u + 6.5, y, R.v1], 0xa39d90);
    for (let z = R.v0 + 1; z < R.v1; z += 4) kv(b, R.u - 0.12, R.u, 227.5, y - 0.3, z, z + 0.35, 0x8d897e); for (const z of [R.v0 + 1, R.v1 - 1]) { b.rod([R.u + 7, y, z], [R.u + 7, y + 6, z], 0.07, OC, 7); b.box(R.u + 6.6, y + 6, z, 0.9, 0.12, 0.25, TM); lampy.push([R.u + 6.4, y + 5.9, z]); }
    kv(b, 47.9, 51.6, 227.8, 229.2, -321.6, -319.4, BET); for (const x of [48.7, 50.8]) kv(b, x - 0.1, x + 0.1, 229.2, 230.5, -321.2, -319.8, 0xc78b1e); b.rod([48.8, 230, -320.5], [50.7, 230, -320.5], 0.42, 0x6b6f70, 16); b.rod([48.85, 230, -320.5], [48.95, 230, -320.5], 0.62, TM, 16); b.rod([50.55, 230, -320.5], [50.65, 230, -320.5], 0.62, TM, 16); kv(b, 51, 51.8, 229.2, 230.2, -321.2, -319.9, 0x3f6e55); // navijak: bubon s lanom a motor
    kv(b, 52.4, 54.6, 228.8, 231.3, -323.5, -320.5, 0x8fa08e); kv(b, 52.2, 54.8, 231.3, 231.45, -323.7, -320.3, TM); naStene(b, [52.4, 54.6, -323.5, -320.5], 'J', 52.7, 54.2, 229.8, 230.8, OK); // búdka obsluhy
    srot(b, 12, -167, 6, 4.5, 2.6, 228.6, 11); srot(b, 1, -168, 4.5, 3.6, 1.9, 228.9, 23); srot(b, -14, -169, 5, 3.4, 1.6, 229.2, 5); srot(b, 11, -156, 5.5, 4.5, 2.2, 228.5, 77); srot(b, -26, -170, 3, 3, 1.2, 229.4, 41); for (const [u, v, c] of [[18.2, -154, 0x3e5a70], [2, -158.5, 0x8f3b2c]]) { kv(b, u - 1.2, u + 1.2, 228.4, 230.3, v - 3, v + 3, c); for (let i = -2; i < 3; i++) kv(b, u - 1.28, u + 1.28, 228.5, 230.2, v + i * 1.4 - 0.06, v + i * 1.4 + 0.06, TM); }
    mur(b, [[26.6, -238], [25.6, -216]], 2, 228.6);
  },
  (q) => { mur(q.b, [[17.8, -149], [15.2, -112], [11, -98]], 1.8, 227.9); mur(q.b, [[7.6, -39], [6, -20]], 1.4, 227.1); },
  (q) => { // juh: skládka dolomitu, múr pri koľaji, nádrž a stavebné bunky
    const { b, lampy } = q; skladka(b, 226); mur(b, [[2.6, 28], [0.9, 60], [-0.4, 76]], 1.2, 226.6); mur(b, [[3.3, 106], [2.7, 138], [0.8, 152], [-1.4, 172], [-6, 200], [-11.6, 224]], 1.2, 226); b.rod([-4.4, 227.8, 107.4], [-4.4, 227.8, 116.6], 1.25, 0x2f66b5, 20); for (const z of [109, 115]) kv(b, -5.4, -3.4, 226, 226.9, z - 0.2, z + 0.2, BET);
    for (const [u, v, c] of [[-27, 92, 0xc8cbc6], [-31.5, 64, 0xd7d5cb], [-31.5, 70.5, 0xc2b9a8]]) { kv(b, u - 1.25, u + 1.25, 226.8, 229.3, v - 3, v + 3, c); kv(b, u - 1.32, u + 1.32, 229.3, 229.42, v - 3.07, v + 3.07, OC); naStene(b, [u - 1.25, u + 1.25, v - 3, v + 3], 'V', v - 1.6, v, 227.7, 228.8, OK); naStene(b, [u - 1.25, u + 1.25, v - 3, v + 3], 'V', v + 0.6, v + 1.5, 226.9, 229, 0x6f7f86); }
    for (const [u, v] of [[-22, 60], [-26, 145], [-12, 200]]) { b.rod([u, 225.5, v], [u, 234, v], 0.09, OC, 7); b.box(u + 0.5, 234, v, 1.2, 0.12, 0.28, TM); lampy.push([u + 0.9, 233.9, v]); }
  },
];
const DLAZBA = '#a29d92', PRACH = '#bdb7aa', M0 = '#000000';
/** spevnené plochy bez stromov: [obdĺžnik, farba]; zeleň medzi domom a halou na severe ostáva */
const PLOCHY = [
  [[[-41, 27, -243, -214], DLAZBA], [[-39.5, -20, -214, -178], DLAZBA], [[-39, 26, -181, -118], '#8f887b'], [[51.5, 61, -272, -200], '#918d83'], [[8, 27, -216, -180], DLAZBA]],
  [[[-38, 14, -120, -38], DLAZBA], [[-46, 8, -38, 30], DLAZBA]],
  [[[-44, 2, 29, 120], DLAZBA], [[-49, 2, 118, 150], PRACH], [[-49, -1, 150, 200], PRACH], [[-46, -5, 200, 234], PRACH]],
];
const HRANICE = [[-1000, -170 + 50], [-120, 28], [28, 1000]];
/** tri časti areálu, aby sa z diaľky kreslila len tá, ktorú vidno */
export const KOSTOLANY_AREAL = HRANICE.map(([a, c], i) => {
  const S = [-190, -45, 130][i], L = HALY.filter((h) => { const m = (h.H[2] + h.H[3]) / 2; return m >= a && m < c; }).map((h) => ({ ...h, H: [h.H[0], h.H[1], h.H[2] - S, h.H[3] - S], br: (h.br || []).map((q) => (q[0] === 'Z' || q[0] === 'V' ? [q[0], q[1] - S, ...q.slice(2)] : q)) })), v0 = [-325, -120, 28][i] - S, v1 = [-118, 30, 236][i] - S, o = ([u0, u1, a0, a1]) => [[u0, a0 - S], [u1, a0 - S], [u1, a1 - S], [u0, a1 - S]];
  return { nazov: 'Stará stanica Kostoľany ' + (i + 1), druh: 'nákladná stanica', p: kosGeo(0, S), os: KOS_OS, podlazia: 1, nm: NM, zem: 0, dominanta: 2500, stred: [0, 0], obrys: [[-45, v0], [28, v0], [28, v1], [-45, v1]], skryte: L.map((h) => [(h.H[0] + h.H[1]) / 2, (h.H[2] + h.H[3]) / 2]),
    casti: L.filter((h) => !h.stlpy).map((h) => h.H), uzemia: PLOCHY[i].map((q) => o(q[0])), povrch: PLOCHY[i].map((q) => ({ pts: o(q[0]), farba: q[1], maska: M0 })), plochy: i ? [] : [[RAMPA.u, RAMPA.u + 7.5, RAMPA.v0 - S, RAMPA.v1 - S, RAMPA.y - NM]],
    postav() { const G = new THREE.Group(), b = new Builder(), q = { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] }; for (const h of L) hala(q, { ...h, g: h.g - NM, e: h.e - NM, r: h.r - NM }); // doplnky sú v osiach celého areálu a v metroch nad morom, preto sa po postavení posunú
      const d = { b: new Builder(), lampy: [] }; DOPLNKY[i](d); for (let k = 0; k < d.b.p.length; k += 3) { d.b.p[k + 1] -= NM; d.b.p[k + 2] -= S; } b.p.push(...d.b.p); b.n.push(...d.b.n); b.c.push(...d.b.c); for (const [u, h, v] of d.lampy) q.lampy.push([u, h - NM, v - S]); return q; } };
});
