// Cukrovar v Trenčianskej Teplej (prvá kampaň v októbri 1901): výrobná hala, extrakčná veža, vápenná pec, kotolňa s komínom 60 m, cukorné silo, veľká nádrž na šťavu, sklady cukru a krytá vykládka nad vlečkou.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky z roku 2017 (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/cukrovar-areal.py do udaje-cukrovar.js.
// Odhad: farby a okná stien, brány, pásy na komíne, vzhľad pece a veže zblízka, že nižšie kopy na dvore sú repa. Dve malé silá pri cukornom sile chýbajú, lebo v mape tadiaľ vedie koľaj. V hre nie je logo firmy.
import * as THREE from 'three';
import { NM, O } from './udaje-cukrovar.js';
import { kv, valec, naStene, kryje, hala, nadstavba, novy } from './svit-areal.js';
import { okna, nadrz, most, dopravnik, vetrak } from './mondi-areal.js';
import { dymKomina } from '../../dym.js';

const PI = Math.PI, A = -54.75 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 73119, KZ = 111200, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xc9c5b8, OK = 0x2b363d, CE = 0xa9402f, BI = 0xe6e3d9, STENA = [0xd9d2bf, 0xd3cfc4, 0xcfc4ac], HNEDA = 0x6b6a45;
const P = (u, v) => [Math.round((18.1180 + (u * CA - v * SA) / KX) * 1e7), Math.round((48.9410 - (u * SA + v * CA) / KZ) * 1e7)];
/** delenie na tri časti, aby sa vzdialené a neviditeľné nekreslili: hranice u */
const DIELY = [-240, -68, 58, 300];

/** hala so sedlovou strechou; k = [x0, x1, z0, z1, odkvap, hrebeň, 1 = hrebeň pozdĺž x, farba]; bez = strany bez steny (strecha nad koľajou) */
function sedlo(q, k, K, stlpy) {
  const { b, svetla } = q, [x0, x1, z0, z1, e, h, os, f] = k, R = parseInt(f, 16), c = STENA[Math.abs(x0 * 3 + z0 | 0) % 3], pr = 0.35, T = 0.18;
  const V = os ? (t, s, y) => [t, y, s] : (t, s, y) => [s, y, t], [a, d] = os ? [x0, x1] : [z0, z1], [m0, m1] = os ? [z0, z1] : [x0, x1], m = (m0 + m1) / 2, Q = (p, r, s, t, col) => os ? b.quad(p, r, s, t, col) : b.quad(t, s, r, p, col);
  const o0 = m0 - pr, o1 = m1 + pr, eo = e - pr * (h - e) / (m1 - m0) * 2; Q(V(a - pr, o1, eo), V(d + pr, o1, eo), V(d + pr, m, h), V(a - pr, m, h), R); Q(V(d + pr, o0, eo), V(a - pr, o0, eo), V(a - pr, m, h), V(d + pr, m, h), R); // strecha zhora
  Q(V(a - pr, m, h - T), V(d + pr, m, h - T), V(d + pr, o1, eo - T), V(a - pr, o1, eo - T), SI2); Q(V(d + pr, m, h - T), V(a - pr, m, h - T), V(a - pr, o0, eo - T), V(d + pr, o0, eo - T), SI2); // a zdola
  if (stlpy) { for (const [x, z] of stlpy) b.box(x, (e - 0.3) / 2 - 0.5, z, 0.32, e + 0.7, 0.32, TM); kv(b, x0, x1, -2, e - 0.1, z1 - 0.25, z1, STENA[0]); for (const y of [e - 0.35]) for (let x = x0 + 0.3; x < x1; x += 6) b.box(x, y, (z0 + z1) / 2, 0.22, 0.4, z1 - z0, TM); return; }
  kv(b, x0, x1, -4, e, z0, z1, c); for (const [t, s] of [[a, 1], [d, 0]]) { const w = [V(t, m0, e), V(t, m1, e), V(t, m, h - T)]; if (!!s !== !!os) w.reverse(); b.tri(...w, c); }
  const kk = [x0, x1, z0, z1, e, 0]; for (let i = 0; i < 4; i++) { const [l, r] = i < 2 ? [z0, z1] : [x0, x1], L = r - l, od = kryje(K, kk, i); if (L < 6 || e - od < 2.6) continue; const n = Math.max(1, Math.round(L / 5.5)), kr = L / n, p = Math.max(1, Math.round(e / 5.5)), vp = e / p; for (let j = 0; j < p; j++) { const y = j * vp + 1.4; if (y < od + 0.4) continue; for (let s = 0; s < n; s++) naStene(b, kk, i, l + s * kr + kr * 0.26, l + (s + 1) * kr - kr * 0.26, y, y + vp - 2.3, OK); }
    if (od < 0.5 && L > 14) { naStene(b, kk, i, l + L / 2 - 2, l + L / 2 + 2, 0, 4.2, SI2, 0.1); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, 5, (z0 + z1) / 2, 0.4, 0.8] : [(x0 + x1) / 2, 5, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); } }
}
const prstence = (b, x, z, r, od, po, krok, c = TM) => { for (let y = od; y < po; y += krok) valec(b, x, z, y, y + 0.16, r, r, c, 20, true); };
const RUCNE = {
  /** cukorné silo: hladký betónový valec, dopravník na streche je medzi nadstavbami */
  s({ b }, x, z, r, h) { valec(b, x, z, -3, h, r, r, 0xc4ccd0, 44); valec(b, x, z, h - 0.6, h + 0.25, r + 0.15, r + 0.15, SI2, 44, true); valec(b, x, z, h + 0.2, h + 0.9, r, 1, 0x8b979e, 44, true); for (let i = 0; i < 22; i++) { const a = i / 22 * 2 * PI; b.box(x + Math.cos(a) * (r + 0.05), h / 2, z + Math.sin(a) * (r + 0.05), 0.16, h, 0.16, 0xb0b9be); } b.rod([x + r + 0.4, 0, z], [x + r + 0.4, h + 1, z], 0.14, TM, 4); },
  /** extrakčná veža (34 m, priemer 7,9 m): nerezový valec s plošinami na nízkom podstavci */
  e({ b, lampy }, x, z, r, h) { kv(b, x - r - 1.4, x + r + 1.4, -2, 5, z - r - 1.4, z + r + 1.4, BET); valec(b, x, z, 5, h - 1, r, r, 0xc9cfcf, 28); valec(b, x, z, h - 1, h + 0.6, r, r * 0.3, SI, 28, true); prstence(b, x, z, r + 1.3, 9, h - 2, 5.2); for (let i = 0; i < 6; i++) { const a = i / 6 * 2 * PI + 0.3; b.rod([x + Math.cos(a) * (r + 1.2), 5, z + Math.sin(a) * (r + 1.2)], [x + Math.cos(a) * (r + 1.2), h - 3, z + Math.sin(a) * (r + 1.2)], 0.12, SI2, 5); } for (const y of [14.4, 24.8]) lampy.push([x + r + 1.5, y + 2, z]); },
  /** vápenná pec: plechový plášť s výstužami, hore zavážanie vápenca */
  p({ b, lampy }, x, z, r, h, v) { valec(b, x, z, -2, 6, r * 0.75, r * 0.9, BET, 24); valec(b, x, z, 6, h - 4, r * 0.9, r * 0.9, 0xa89a88, 24); valec(b, x, z, h - 4, h, r * 0.9, r * 0.6, 0x8d857a, 24, true); prstence(b, x, z, r, 8, h - 3, 6.4); kv(b, x - 2.4, x + 2.4, h - 1, v, z - 2.4, z + 2.4, SI); for (const s of [-1, 1]) for (const t of [-1, 1]) b.rod([x + s * r * 0.8, 0, z + t * r * 0.8], [x + s * r * 0.8, h - 2, z + t * r * 0.8], 0.16, SI2, 5); lampy.push([x, v + 0.8, z]); },
  /** veľká usadzovacia nádrž takmer pri zemi so šikmým otočným mostom */
  b({ b }, x, z, r, h) { valec(b, x, z, -2, h, r, r, BET, 48); valec(b, x, z, h - 0.45, h + 0.02, r - 0.6, r - 0.6, HNEDA, 48, true); const a = 0.55, c = Math.cos(a), s = Math.sin(a); for (const t of [-0.7, 0.7]) b.rod([x - s * t, h + 1.2, z + c * t], [x + c * r - s * t, h + 1.2, z + s * r + c * t], 0.09, SI2, 5); for (let i = 0; i <= 8; i++) b.rod([x + c * r * i / 8 - s * 0.7, h + 0.3, z + s * r * i / 8 + c * 0.7], [x + c * r * i / 8 + s * 0.7, h + 1.2, z + s * r * i / 8 - c * 0.7], 0.05, SI2, 4); valec(b, x, z, h - 0.4, h + 1.6, 1.3, 1.3, SI, 14, true); },
};
/** komín kotolne 60 m: dole tehlový, hore červeno-biele výstražné pásy */
function komin(q, x, z) { const { b } = q, H = 59.9, R = (y) => 3.5 - 1.15 * y / H; let y = -3; for (const [t, c] of [[36, 0xb98d78], [42, BI], [48, CE], [54, BI], [H, CE]]) { valec(b, x, z, y, t, R(Math.max(0, y)), R(t), c, 26); y = t; } valec(b, x, z, H - 0.1, H, R(H) - 0.4, R(H) - 0.4, 0x24211f, 26, true); prstence(b, x, z, R(40) + 0.9, 41.8, 60, 17.5); for (const s of [-1, 1]) q.svetla.push([x + s * (R(H) + 0.1), 58.5, z, 0.3, 0.3]); q.G.add(dymKomina(x, H, z, 3.2, 1.7, 16, 60)); }
/** práčka a triedenie repy: stroje na oceľovej plošine, z nej ide repa pásom do výroby */
function pracka(q, x0, x1) { const { b, lampy } = q; for (let x = x0 + 1; x < x1; x += 7.5) for (const z of [15.4, 23.4]) b.box(x, 2.6, z, 0.34, 6.8, 0.34, SI2); kv(b, x0, x1, 5.8, 6, 15, 24, 0x7c8a85); for (const z of [15.1, 23.9]) for (const y of [6.6, 7.1]) b.rod([x0, y, z], [x1, y, z], 0.04, 0xd2b23a, 4); for (let i = 0; i < 5; i++) { const x = x0 + 7 + i * 11.5; if (i % 2) b.rod([x - 3, 3.2, 21.6], [x + 3.4, 3.2, 21.6], 1.4, 0xd5d8d4, 16); else kv(b, x - 2.6, x + 2.6, 0, 4.6, 19.6, 23, 0x8fa8a0); lampy.push([x, 5.4, 24.4]); } kv(b, x0 + 24, x0 + 31, 6, 9.4, 20.2, 23.8, 0xc9cfcb); }
/** kopa z mriežky po 4 m: v vápenec, r repa */
function kopa(b, [x, z, n, m, t, H]) { const F = t === 'v' ? [0xd3d0c5, 0xcfccc1, 0xd7d4c9] : [0xa68c63, 0xa0875f, 0xac9268], y = (i, j) => H[j * (n + 1) + i] / 10; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { if (Math.max(y(i, j), y(i + 1, j), y(i, j + 1), y(i + 1, j + 1)) < 0.4) continue; const B = (p, r) => [x + (i + p) * 4, y(i + p, j + r) - 0.12, z + (j + r) * 4], c = F[(i * 7 + j * 5) % 3]; b.tri(B(0, 1), B(1, 1), B(1, 0), c); b.tri(B(0, 1), B(1, 0), B(0, 0), c); } }

export const CUKROVAR = DIELY.slice(0, 3).map((a, i) => {
  const c = DIELY[i + 1], m = (a + c) / 2, X = (u) => u - m, moje = (u) => u >= a && u < c, D = (k, s) => O[k].filter((q) => moje(s(q))), st = (q) => (q[0] + q[1]) / 2, y = (h) => h / 10;
  const K = D('k', st).map((q) => [X(q[0]), X(q[1]), q[2], q[3], y(q[4]), 0, q[6]]), E = D('e', st).map((q) => [X(q[0]), X(q[1]), q[2], q[3], y(q[4]), y(q[5]), q[6], q[7]]), R = D('r', st), VSE = [...K, ...E.map((q) => [q[0], q[1], q[2], q[3], q[4], 0])], C = D('c', (q) => q[0]);
  return { nazov: 'Cukrovar Trenčianska Teplá ' + (i + 1), druh: 'cukrovar', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: 5000, stred: [0, 0], obrys: [[X(a), -5], [X(c), -5], [X(c), 256], [X(a), 256]], skryte: O.s.filter((q) => moje(q[0]) || !i && q[0] < a || i === 2 && q[0] >= c).map((q) => [X(q[0]), q[1]]),
    casti: [...VSE.map((k) => k.slice(0, 4)), ...C.map((k) => [X(k[0]) - k[2] * 0.9, X(k[0]) + k[2] * 0.9, k[1] - k[2] * 0.9, k[1] + k[2] * 0.9]), ...(i === 2 ? [[X(59), X(65), 164, 170]] : [])], stropy: R.map((q) => [X(q[0]), X(q[1]), q[2], q[3], y(q[4])]),
    postav() {
      const q = novy(), { b } = q; for (const k of K) { hala(q, k, VSE); okna(q, k, VSE, 0); } for (const k of E) sedlo(q, k, VSE);
      for (const r of R) { const s = r[9].map(([u, v]) => [X(u), v]), k = [X(r[0]), X(r[1]), r[2], r[3], y(r[4]), y(r[5])]; if (r[6]) sedlo(q, [...k, 1, r[8]], VSE, s); else { kv(b, k[0], k[1], k[4], k[4] + 0.35, k[2], k[3], parseInt(r[8], 16)); for (const [x, z] of s) b.box(x, k[4] / 2 - 0.5, z, 0.32, k[4] + 1, 0.32, TM); } }
      for (const k of C) { const r = RUCNE[k[5]]; if (r) r(q, X(k[0]), k[1], k[2], y(k[3]), y(k[4])); else { nadrz(q, [X(k[0]), k[1], k[2], y(k[3]), 0, k[5]]); if (k[5] === 'z' && k[4] > k[3] + 8) valec(b, X(k[0]), k[1], y(k[3]) - Math.min(1, k[2] * 0.12), y(k[4]), k[2] + 0.02, 0.8, k[2] > 20 ? 0xdcdedb : 0xbcc6cb, 40, true); } }
      for (const k of D('n', st)) nadstavba(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5])]); for (const k of D('f', st)) vetrak(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), 0, k[6], k[7]]);
      D('p', (p) => (p[0] + p[2]) / 2).forEach((k, n) => most(q, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), 0, k[6]], n)); for (const k of D('d', (p) => (p[0] + p[2]) / 2)) dopravnik(b, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), y(k[5]), k[6], k[7], k[8]]);
      for (const k of D('h', (p) => p[0] + 20)) kopa(b, [X(k[0]), ...k.slice(1)]); if (i === 1) pracka(q, X(24), X(57)); if (i === 2) { pracka(q, X(58), X(86)); komin(q, X(62), 167); } return q; } };
});
