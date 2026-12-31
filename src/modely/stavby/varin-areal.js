// Vápenka Varín (závod z roku 1925 pri stanici): dvojšachtová plynová pec, dve odstavené šachtové pece, triediareň, pásové mosty nad skládkami, násypky nad vlečkou a lávka cez stanicu.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), vyrába ich tools/varin-areal.py do udaje-varin-areal.js.
// Odhad: farby a okná stien, brány, stojky mostov, vnútro oceľových konštrukcií, tvar hubíc a schody lávky. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { O } from './udaje-varin-areal.js';

const A = 20.8 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), KZ = 111200, KX = KZ * Math.cos(49.2008 * Math.PI / 180), NM = 352;
const OK = 0x2f3a3e, SI = 0xb9bcb8, SI2 = 0x7f8684, TM = 0x474d50, BET = 0xbdb8ac, PRACH = 0xe4dfd5, PAS = 0x34383a, ZLTA = 0xc9a53a, STENY = [0xd9d3c7, 0xcdc9bf, 0xd3cbbb, 0xc4c5bf];
const P = (u, v) => [Math.round((18.8472 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.2008 - (u * SA + v * CA) / KZ) * 1e7)];
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const valec = (b, x, z, y0, y1, r0, r1, c, n = 20, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
/** zvislý obdĺžnik na stene: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const naStene = (b, k, i, a, c, y0, y1, col, d = 0.06) => { const x = i ? k[1] + d : k[0] - d, z = i === 2 ? k[2] - d : k[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** vzdialenosť bodu od najbližšej koľaje, v osiach celého areálu */
const odKolaje = (u, v) => { let m = 1e9; for (const T of O.t) for (let i = 2; i < T.length; i += 2) { const a = T[i - 2], c = T[i - 1], x = T[i] - a, z = T[i + 1] - c, L = x * x + z * z || 1, t = Math.max(0, Math.min(1, ((u - a) * x + (v - c) * z) / L)); m = Math.min(m, Math.hypot(u - a - x * t, v - c - z * t)); } return m; };
/** je na tom mieste budova alebo koľaj, kde stojka nesmie stáť? */
const obsadene = (u, v) => odKolaje(u, v) < 3 || O.k.some((k) => u > k[0] - 0.3 && u < k[1] + 0.3 && v > k[2] - 0.3 && v < k[3] + 0.3);
/** voľné úseky [v0, v1] budovy medzi koľajami, ktoré idú popod ňu */
const medzi = (k) => { const o = []; let z = null; for (let v = k[2]; v <= k[3] + 0.01; v += 0.5) { let d = 1e9; for (let u = k[0]; u <= k[1]; u += 2) d = Math.min(d, odKolaje(u, v)); if (d > 2.7 && v < k[3]) z ??= v; else if (z !== null) { if (v - z >= 1) o.push([z, v]); z = null; } } return o; };
/** najvyššia susedná budova pri stene i, okná a brány sa pod ňou nekreslia */
const kryje = (k, i) => { let y = k[5]; const L = i < 2 ? k[3] - k[2] : k[1] - k[0]; for (const q of O.k) { if (q === k) continue; const d = [Math.abs(q[1] - k[0]), Math.abs(q[0] - k[1]), Math.abs(q[3] - k[2]), Math.abs(q[2] - k[3])][i], s = i < 2 ? Math.min(q[3], k[3]) - Math.max(q[2], k[2]) : Math.min(q[1], k[1]) - Math.max(q[0], k[0]); if (d < 3 && s > L * 0.35) y = Math.max(y, q[4]); } return y; };

/** budova z trapézového plechu so zaprášenými stenami */
function budova(q, k, X) {
  const { b, svetla } = q, [u0, u1, z0, z1, H, G, f, druh] = k, x0 = X(u0), x1 = X(u1), h = H - NM, g = G - NM, K = [x0, x1, z0, z1], w = x1 - x0, d = z1 - z0, S = Math.min(w, d), v = h - g, n = Math.abs(Math.round(u0 * 7 + z0 * 3)), s = parseInt(f, 16), c = STENY[n % 4]; let dole = g - 3;
  if (druh === 2) return konstrukcia(q, K, g, h, n);
  if (druh === 1) { // nad koľajou: plné časti len medzi koľajami, pod stropom plniace hubice
    dole = g + 6; for (const [a, e] of medzi(k)) kv(b, x0 + 0.2, x1 - 0.2, g - 3, dole, a, e, BET); kv(b, x0, x1, dole - 0.4, dole, z0, z1, SI2);
    for (const T of O.t) for (let i = 2; i < T.length; i += 2) { const m = (u0 + u1) / 2, a = T[i - 2], e = T[i]; if ((a - m) * (e - m) > 0 || a === e) continue; const z = T[i - 1] + (T[i + 1] - T[i - 1]) * (m - a) / (e - a); if (z > z0 + 0.8 && z < z1 - 0.8) for (const t of [-2.4, 2.4]) { valec(b, X(m) + t, z, dole - 0.9, dole, 0.22, 0.55, SI2, 10); valec(b, X(m) + t, z, dole - 1.05, dole - 0.9, 0.3, 0.3, PAS, 10, true); } }
  }
  const sedlo = !druh && w * d > 600, e = sedlo ? h - 0.9 : h, m = (z0 + z1) / 2; kv(b, x0, x1, dole, e - 0.05, z0, z1, c);
  if (sedlo) { const r = h + 0.9, o = 0.4; b.quad([x0 - o, e, z1 + o], [x1 + o, e, z1 + o], [x1 + o, r, m], [x0 - o, r, m], s); b.quad([x1 + o, e, z0 - o], [x0 - o, e, z0 - o], [x0 - o, r, m], [x1 + o, r, m], s); b.tri([x1, e - 0.05, z1], [x1, e - 0.05, z0], [x1, r - 0.1, m], c); b.tri([x0, e - 0.05, z0], [x0, e - 0.05, z1], [x0, r - 0.1, m], c); }
  else { kv(b, x0 - 0.12, x1 + 0.12, h - 0.06, h + 0.06, z0 - 0.12, z1 + 0.12, s); if (druh === 3 && S > 6) { for (const y of [0.6, 1.1]) for (const [p, r] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) b.rod([p[0], h + y, p[1]], [r[0], h + y, r[1]], 0.035, ZLTA, 4); if (n % 2) kv(b, x0 + w * 0.3, x0 + w * 0.3 + 2.4, h, h + 1.8, m - 1.2, m + 1.2, SI2); } }
  for (let i = 0; i < 4; i++) {
    const [a, z] = i < 2 ? [z0, z1] : [x0, x1], L = z - a, od = Math.max(kryje(k, i) - NM, druh === 1 ? dole : g); if (L < 5 || e - od < 2) continue;
    // rebrá plechu a prach stekajúci od strechy
    for (let t = a + 1.5; t < z - 0.5; t += L > 30 ? 3 : 2) naStene(b, K, i, t - 0.05, t + 0.05, od, e - 0.2, SI2, 0.03);
    for (let t = a + 1 + n % 3; t < z - 2; t += 5 + (n + i) % 4) naStene(b, K, i, t, t + 1.1, Math.max(od, e - 2 - (n + t * 3 | 0) % 5), e - 0.1, PRACH, 0.045);
    if (druh) { // technologická veža nemá poschodia ako bytovka: úzky pás okien schodiska na jednej strane, pás pod strechou a potrubie po stene
      if ((n + i) % 2 === 0) { const t = n % 3 ? a + 0.9 : z - 1.9; naStene(b, K, i, t, t + 1, Math.max(od, g + 4) + 0.8, e - 1.6, OK); for (let y = Math.max(od, g + 4) + 2.6; y < e - 2; y += 2.4) naStene(b, K, i, t, t + 1, y, y + 0.3, SI2, 0.08); }
      if ((n + i) % 3 === 0 && e - od > 6) naStene(b, K, i, a + L * 0.3, z - L * 0.12, e - 4.4, e - 3.5, OK);
      if ((n + i) % 4 === 1 && od < g + 1) { const x = a + L * 0.62, q0 = i < 2 ? [i ? x1 + 0.45 : x0 - 0.45, x] : [x, i === 2 ? z0 - 0.45 : z1 + 0.45]; b.rod([q0[0], dole > g ? dole : g, q0[1]], [q0[0], e + 1.2, q0[1]], 0.3, SI, 8); }
    }
    else if (v > 5) naStene(b, K, i, a + 0.8, z - 0.8, e - 1.8, e - 0.8, OK); else for (let t = a + 1.2; t < z - 1.6; t += 3.4) naStene(b, K, i, t, t + 1.4, g + 1.2, g + 2.5, OK);
    if (od < g + 0.5 && L > 9 && v > 4.5 && druh !== 1) { const t = a + L / 2 - 1.8; naStene(b, K, i, t, t + 3.6, g - 0.3, g + 4, 0x8b9490, 0.12); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + 4.6, (a + z) / 2, 0.4, 0.8] : [(a + z) / 2, g + 4.6, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
}
/** otvorená oceľová konštrukcia s plošinami, zásobníkmi a filtrami */
function konstrukcia({ b }, [x0, x1, z0, z1], g, h, n) {
  const w = x1 - x0, d = z1 - z0, i = Math.max(1, Math.round(w / 6)), j = Math.max(1, Math.round(d / 6)); for (let a = 0; a <= i; a++) for (let c = 0; c <= j; c++) b.box(x0 + w * a / i, (g - 1 + h) / 2, z0 + d * c / j, 0.28, h - g + 1, 0.28, SI2);
  for (let y = g + 5; y < h + 0.1; y += 5) { kv(b, x0, x1, y - 0.12, y, z0, z1, SI); for (const z of [z0, z1]) { b.rod([x0, y + 1, z], [x1, y + 1, z], 0.04, ZLTA, 4); b.rod([x0, y - 5, z], [x1, y, z], 0.08, SI2, 4); } for (const x of [x0, x1]) { b.rod([x, y + 1, z0], [x, y + 1, z1], 0.04, ZLTA, 4); b.rod([x, y - 5, z1], [x, y, z0], 0.08, SI2, 4); } }
  const r = Math.min(w, d) * 0.24, m = Math.max(1, Math.round(Math.max(w, d) / (r * 2.6))); for (let k = 0; k < m; k++) { const t = (k + 0.5) / m, x = w > d ? x0 + w * t : (x0 + x1) / 2 + (k % 2 ? r : -r) * 0.7, z = w > d ? (z0 + z1) / 2 : z0 + d * t, v = h - ((k + n) % 3) * 1.6; valec(b, x, z, g + 3, g + 5.5, 0.5, r, SI); valec(b, x, z, g + 5.5, v - 0.8, r, r, k % 2 ? PRACH : 0xd2d3cf); valec(b, x, z, v - 0.8, v, r, r * 0.3, SI, 20, true); b.rod([x, v - 0.2, z], [x, v + 1.4, z], 0.22, SI2, 6); }
}
/** pásový most na oceľových stojkách; y0, y1 = vrch na začiatku a na konci */
function most(q, k, X) {
  const { b } = q, [u0, v0, u1, v1, w, H0, H1, G0, G1, druh] = k, L = Math.hypot(u1 - u0, v1 - v0), a = (u1 - u0) / L, c = (v1 - v0) / L, vys = druh === 1 ? 1.5 : druh ? 3 : 3.2, B = (t, s, y) => { const f = t / L; return [X(u0) + a * t - c * s, H0 - NM + (H1 - H0) * f + y, v0 + c * t + a * s]; }, zem = (t) => G0 - NM + (G1 - G0) * t / L;
  const doska = (s0, s1, y0, y1, col) => { const V = (t, i) => B(t, i & 1 ? s1 : s0, i & 2 ? y1 : y0), p = [0, 1, 2, 3].map((i) => V(0, i)), r = [0, 1, 2, 3].map((i) => V(L, i)); b.quad(p[2], p[3], r[3], r[2], col); b.quad(p[1], p[0], r[0], r[1], col); b.quad(p[0], p[2], r[2], r[0], col); b.quad(p[3], p[1], r[1], r[3], col); b.quad(p[0], p[1], p[3], p[2], col); b.quad(r[1], r[0], r[2], r[3], col); };
  const s = w / 2;
  if (!druh) { doska(-s, s, -vys, -0.2, STENY[Math.abs(Math.round(u0 + v0)) % 4]); doska(-s - 0.15, s + 0.15, -0.2, 0, 0x9aa8a8); doska(-s + 0.3, s - 0.3, -vys - 0.5, -vys, SI2); for (let t = 3; t < L - 2; t += 6) for (const e of [-1, 1]) { const z = e * (s + 0.05), R = [B(t, z, -1.9), B(t + 1.6, z, -1.9), B(t + 1.6, z, -1), B(t, z, -1)]; if (e < 0) R.reverse(); b.quad(...R, OK); } }
  else {
    doska(-s, s, -vys - 0.25, -vys, druh === 2 ? BET : SI2); if (druh === 1) doska(-0.55, 0.55, -vys + 0.45, -vys + 0.55, PAS); else doska(-s - 0.2, s + 0.2, -0.12, 0, 0x8a5b4a);
    const n = Math.max(2, Math.round(L / 3)); for (const e of [-s, s]) { b.rod(B(0, e, -0.15), B(L, e, -0.15), 0.08, SI2, 4); b.rod(B(0, e, -vys + 1), B(L, e, -vys + 1), 0.045, druh === 2 ? SI2 : ZLTA, 4); for (let i = 0; i <= n; i++) { b.rod(B(L * i / n, e, -vys), B(L * i / n, e, -0.15), 0.06, SI2, 4); if (i < n) b.rod(B(L * (i + i % 2) / n, e, -vys), B(L * (i + 1 - i % 2) / n, e, -0.15), 0.05, SI2, 4); } }
  }
  // stojky, posunú sa, keď by stáli na koľaji alebo v budove
  const n = Math.max(1, Math.round(L / 15)); for (let i = 0; i <= n; i++) { for (const o of [0, 1.5, -1.5, 3, -3, 4.5, -4.5]) { const t = L * i / n + o; if (t < 0.3 || t > L - 0.3) continue; const f = t / L, N = [-1, 1].map((e) => [u0 + a * t - c * s * 1.25 * e, v0 + c * t + a * s * 1.25 * e]); if (N.some((p) => obsadene(...p))) continue; const g = zem(t) - 1.5, h = B(t, 0, -vys - 0.4)[1]; if (h - g < 3) break;
    const D = [-1, 1].map((e) => [B(t, e * s * 1.25, 0), B(t, e * s * 0.8, 0)]); for (const [d, v] of D) b.rod([d[0], g, d[2]], [v[0], h, v[2]], druh === 2 ? 0.28 : 0.2, druh === 2 ? BET : SI2, 6); for (let y = g + 5; y < h - 1; y += 4.5) { const m = (e, y2) => { const [d, v] = D[e], r = (y2 - g) / (h - g); return [d[0] + (v[0] - d[0]) * r, y2, d[2] + (v[2] - d[2]) * r]; }; b.rod(m(0, y), m(1, y), 0.09, SI2, 4); b.rod(m(0, y - 3.5), m(1, y), 0.07, SI2, 4); } break; } }
  if (druh === 2) for (const t of [0, L]) { const p = B(t, 0, 0), g = zem(t), h = p[1]; kv(b, p[0] - 2.6, p[0] + 2.6, g - 2, h + 0.3, p[2] - 2.6, p[2] + 2.6, 0xc9bfae); kv(b, p[0] - 2.9, p[0] + 2.9, h + 0.3, h + 0.5, p[2] - 2.9, p[2] + 2.9, 0x8a5b4a); const K = [p[0] - 2.6, p[0] + 2.6, p[2] - 2.6, p[2] + 2.6]; for (const i of [0, 1]) { naStene(b, K, i, p[2] - 0.8, p[2] + 0.8, g, g + 2.3, TM); for (let y = g + 3.4; y < h - 1; y += 3) naStene(b, K, i, p[2] - 1.6, p[2] + 1.6, y, y + 1.2, OK); } }
}
/** hlava pohonu nad mostom, na kraji dvoch mostov s trojnohou podperou */
function uzol({ b }, [u, v, H, G, smer], X) {
  const x = X(u), h = H - NM, g = G - NM; kv(b, x - 4.6, x + 4.6, h - 5.2, h - 0.1, v - 4.8, v + 4.8, STENY[0]); kv(b, x - 4.8, x + 4.8, h - 0.1, h + 0.1, v - 5, v + 5, 0xa9b0ae); for (const z of [v - 4.86, v + 4.86]) for (const t of [-3.4, 0.6]) { const R = [[x + t, h - 3, z], [x + t + 2.6, h - 3, z], [x + t + 2.6, h - 1.7, z], [x + t, h - 1.7, z]]; if (z < v) R.reverse(); b.quad(...R, OK); }
  if (smer) for (const t of [-5, 5]) b.rod([x + t, g - 1, v - smer * 9], [x, h - 4, v - smer * 18 + smer * 14], 0.2, SI2, 6).rod([x + t, g - 1, v + smer * 5], [x + t * 0.8, h - 5, v + smer * 4], 0.2, SI2, 6);
}
/** nízka skládka drveného kameňa */
function halda(b, [u, v, a, c, H, G], X, i) { const n = 14, g = G - NM - 0.4, h = Math.min(6.5, H - G) + 0.4, col = [0x99958b, 0x85847f, 0xa89d86][i % 3], K = (r, k) => { const t = k / n * Math.PI * 2, e = r * (1 + 0.13 * Math.sin(k * 2.4 + i)); return [X(u) + Math.cos(t) * a * e, r > 0.9 ? g : r > 0.5 ? g + h * 0.62 : g + h, v + Math.sin(t) * c * e]; }; for (const [r, s] of [[1, 0.55], [0.55, 0.16]]) for (let k = 0; k < n; k++) b.quad(K(r, k + 1), K(r, k), K(s, k), K(s, k + 1), col); for (let k = 0; k < n; k++) b.tri([X(u), g + h + 0.3, v], K(0.16, k + 1), K(0.16, k), col); }

const RUCNE = {
  1(q, X) { // tri pece: dve odstavené okrúhle šachty z päťdesiatych rokov a dvojšachtová plynová pec z roku 2005
    const { b } = q, y = (h) => h - NM; for (const u of [-107.3, -88]) { const x = X(u), z = -36; valec(b, x, z, y(350), y(384), 5.7, 5.2, 0xc8c1b4, 24); for (const h of [357, 363, 369, 375, 381]) valec(b, x, z, y(h), y(h + 0.45), 5.75, 5.7, SI2, 24, true); valec(b, x, z, y(384), y(387.2), 6.4, 6.4, SI, 24, true); valec(b, x, z, y(387.2), y(391.2), 3.6, 2.6, 0xa7a196, 20, true); valec(b, x, z, y(391.2), y(393.4), 1, 1, SI2, 12, true); for (const h of [388.2]) b.geo(new THREE.TorusGeometry(6.2, 0.05, 4, 24), ZLTA, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(x, y(h), z)); }
    kv(b, X(-102), X(-93.4), y(350), y(383.8), -40.5, -29, STENY[2]); kv(b, X(-102.4), X(-93), y(383.8), y(384), -40.9, -28.8, SI2); for (let h = 356; h < 382; h += 5) naStene(b, [X(-102), X(-93.4), -40.5, -29], 2, X(-100.6), X(-94.8), y(h), y(h + 1.6), OK); b.rod([X(-97.6), y(384), -36], [X(-97.6), y(388.4), -36], 0.5, SI2, 10);
    // nadstavba plynovej pece s odvodom spalín do filtra
    for (const u of [-102.6, -95.4]) { const x = X(u); valec(b, x, -3.6, y(392.7), y(395.6), 2.7, 2.7, SI, 20); valec(b, x, -3.6, y(395.6), y(396.8), 2.7, 0.9, SI2, 20, true); } kv(b, X(-104), X(-94), y(396.6), y(397.1), -5.6, -1.6, SI2); b.rod([X(-99), y(392.7), -7.4], [X(-99), y(399.7), -7.4], 0.55, 0xd2d3cf, 12); b.rod([X(-108.6), y(388), -3], [X(-108.6), y(362), -3], 0.6, SI, 10); b.rod([X(-108.6), y(388), -3], [X(-104), y(391), -3], 0.6, SI, 10); q.G.add(dymKomina(X(-99), y(399.8), -7.4, 1.2, 0.7, 8, 24));
    // filter a sýpky pri triedičke vápna
    for (const [u, v] of [[-134.5, 22.5], [-134.5, 29.5]]) { valec(b, X(u), v, y(357), y(371), 2.8, 2.8, 0xd8d6cf, 20); valec(b, X(u), v, y(371), y(372.4), 2.8, 0.5, SI, 20, true); valec(b, X(u), v, y(354.6), y(357), 0.5, 2.8, SI2, 20); for (const a of [-1, 1]) for (const c of [-1, 1]) b.box(X(u) + a * 2, y(353.8), v + c * 2, 0.3, 6.6, 0.3, SI2); }
  },
  2(q, X) { // štíhly komín a krytá skládka: strecha sa opiera až o zem
    const { b } = q, y = (h) => h - NM; valec(b, X(-19), 12, y(350), y(382), 0.95, 0.6, 0x9d7a66, 14); valec(b, X(-19), 12, y(381.9), y(382), 0.5, 0.5, TM, 12, true);
    const x0 = X(-32), x1 = X(30), S = [[111, 353], [125, 365.2], [131, 365.2], [140, 353]], c = [0x8e9b9b, 0x8e9b9b, 0x9aa5a3]; for (let i = 1; i < 4; i++) { const [a, h] = S[i - 1], [d, r] = S[i]; b.quad([x1, y(h), a], [x0, y(h), a], [x0, y(r), d], [x1, y(r), d], c[i - 1]); }
    for (const [x, o] of [[x0, 0], [x1, 1]]) { const p = S.map(([v, h]) => [x, y(h), v]); if (o) { b.quad(p[3], p[0], p[1], p[2], STENY[1]); } else b.quad(p[0], p[3], p[2], p[1], STENY[1]); naStene(b, [x0, x1, 0, 0], o, 121, 126, y(351), y(356.5), TM, 0.1); } for (let u = -25; u < 30; u += 7) kv(b, X(u), X(u + 1.6), y(357), y(360.2), 134.2, 138.2, SI);
  },
};
export const VARIN_AREAL = O.d.slice(1).map((c, i) => {
  const a = O.d[i], m = (a + c) / 2, X = (u) => u - m, tu = (u) => u >= a && u < c, V = (L, f) => L.filter((k) => tu(f(k))), K = V(O.k, (k) => (k[0] + k[1]) / 2), M = V(O.m, (k) => (k[0] + k[2]) / 2), k4 = (k) => [X(k[0]), X(k[1]), k[2], k[3]];
  return { nazov: 'Vápenka Varín ' + (i + 1), druh: 'vápenka', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: i === 1 ? 5000 : 3500, stred: [0, 60], obrys: [[X(a), -120], [X(c), -120], [X(c), 190], [X(a), 190]], skryte: V(O.s, (q) => q[0]).map((q) => [X(q[0]), q[1]]),
    casti: [...K.filter((k) => k[7] !== 1), ...(i === 1 ? [[-113, -82, -42, -30]] : i === 2 ? [[-32, 30, 112, 139]] : [])].map(k4), stropy: K.filter((k) => k[7] === 1).map((k) => [...k4(k), k[5] - NM + 5.6]),
    postav() { const q = { G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] }; for (const k of K) budova(q, k, X); for (const k of M) most(q, k, X); for (const k of V(O.u, (k) => k[0])) uzol(q, k, X); V(O.h, (k) => k[0]).forEach((k, j) => halda(q.b, k, X, i * 5 + j)); if (RUCNE[i]) RUCNE[i](q, X); return q; } };
});
