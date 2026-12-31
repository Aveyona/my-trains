// Továrenský areál v Turanoch: bývalý drevársky závod Drevina (píla od roku 1887, dnešné haly prevažne z druhej polovice 20. storočia) a vedľa neho výroba betónových dielcov so skladom na dvore.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/turany-areal.py. Dva komíny (111 a 47 m) kreslí src/priemysel.js.
// Odhad: farby a okná stien, brány, členenie zrúcanej kotolne a nosníky haly bez strechy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { O } from './udaje-turany-areal.js';

const A = -19.1 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 72880, KZ = 111200, OK = 0x2c363b, SI = 0xb4b8b6, SI2 = 0x7f8685, BET = 0xb3aea2, HRD = 0x7a5140, TM = 0x3e4345;
const P = (u, v) => [Math.round((19.03343 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.10498 - (u * SA + v * CA) / KZ) * 1e7)];
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const STENY = [0xc9c4b6, 0xbdb7a8, 0xcfc9bb, 0xb7b5ab];
/** zvislý obdĺžnik na stene kvádra: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const naStene = (b, k, i, a, c, y0, y1, col, d = 0.06) => { const x = i ? k[1] + d : k[0] - d, z = i === 2 ? k[2] - d : k[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** odkiaľ je stena i voľná (vedľa nej môže stáť iný kváder) */
const kryje = (K, k, i) => { let y = k[5]; const L = i < 2 ? k[3] - k[2] : k[1] - k[0]; for (const q of K) { if (q === k) continue; const d = [Math.abs(q[1] - k[0]), Math.abs(q[0] - k[1]), Math.abs(q[3] - k[2]), Math.abs(q[2] - k[3])][i], s = i < 2 ? Math.min(q[3], k[3]) - Math.max(q[2], k[2]) : Math.min(q[1], k[1]) - Math.max(q[0], k[0]); if (d < 3 && s > L * 0.35) y = Math.max(y, q[4]); } return y; };

/** okná, stĺpy a brány na stene i od výšky od po výšku h */
function stena(q, k, i, od, g, h) {
  const { b, svetla } = q, [a, e] = i < 2 ? [k[2], k[3]] : [k[0], k[1]], L = e - a; if (L < 6 || h - od < 2.2) return; const m = Math.max(1, Math.round(L / 6)), kr = L / m, p = Math.max(1, Math.round((h - g) / 5.2)), vp = (h - g) / p;
  for (let j = 0; j < p; j++) { const y = g + j * vp + 1.4; if (y < od + 0.3) continue; for (let s = 0; s < m; s++) if ((s * 5 + j * 3 + m) % 11) naStene(b, k, i, a + s * kr + 0.7, a + (s + 1) * kr - 0.7, y, Math.max(y + 0.9, g + (j + 1) * vp - 1), OK); }
  for (let s = 1; s < m; s++) naStene(b, k, i, a + s * kr - 0.2, a + s * kr + 0.2, od, h - 0.3, BET, 0.1);
  if (od < g + 0.5 && L > 14 && h - g > 4.4) { for (let s = L / 3; s < L - 5; s += L > 60 ? 30 : L) naStene(b, k, i, a + s, a + s + 3.8, g - 0.3, g + 3.9, SI2, 0.13); svetla.push(i < 2 ? [i ? k[1] + 0.4 : k[0] - 0.4, g + 4.6, (a + e) / 2, 0.4, 0.8] : [(a + e) / 2, g + 4.6, i === 2 ? k[2] - 0.4 : k[3] + 0.4, 0.8, 0.4]); }
}
function hala(q, k, K) {
  const { b } = q, [x0, x1, z0, z1, h, g, f] = k, S = Math.min(x1 - x0, z1 - z0), c = STENY[Math.abs(x0 * 7 + z0 * 3 | 0) % 4]; kv(b, x0, x1, g - 3, h - 0.05, z0, z1, c); kv(b, x0 - 0.2, x1 + 0.2, h - 0.25, h + 0.1, z0 - 0.2, z1 + 0.2, parseInt(f, 16));
  if (S >= 5 && h - g > 3) for (let i = 0; i < 4; i++) stena(q, k, i, kryje(K, k, i), g, h);
}
/** hala so sedlovou strechou; X = hrebeň ide na východ, inak na juh */
function sedlo(q, k, K) {
  const { b } = q, [x0, x1, z0, z1, y0, y1, g, f, X] = k, r = parseInt(f, 16), c = STENY[Math.abs(x0 * 3 + z0 | 0) % 4], [a, e, s0, s1] = X ? [x0, x1, z0, z1] : [z0, z1, x0, x1], m = (s0 + s1) / 2, V = (t, s, y) => X ? [t, y, s] : [s, y, t], Q = (A1, B1, C1, D1, col) => X ? b.quad(A1, B1, C1, D1, col) : b.quad(D1, C1, B1, A1, col);
  kv(b, x0, x1, g - 3, y0, z0, z1, c); const o = 0.4, d = (y1 - y0) / (m - s0) * o;
  Q(V(a - o, m, y1), V(a - o, s1 + o, y0 - d), V(e + o, s1 + o, y0 - d), V(e + o, m, y1), r); Q(V(e + o, m, y1), V(e + o, s0 - o, y0 - d), V(a - o, s0 - o, y0 - d), V(a - o, m, y1), r);
  for (const [t, z] of [[a, 0], [e, 1]]) { const T = [V(t, s0, y0), V(t, s1, y0), V(t, m, y1)]; if (z === (X ? 1 : 0)) T.reverse(); b.tri(...T, c); }
  const w = [x0, x1, z0, z1, y0, g]; for (let i = 0; i < 4; i++) stena(q, w, i, kryje(K, w, i), g, y0);
}
/** svetlík so sklom na oboch stranách alebo strojovňa */
function nadstavba(b, [x0, x1, z0, z1, h, d]) {
  const w = x1 - x0, l = z1 - z0; if (Math.max(w, l) > 3 * Math.min(w, l)) { const X = w > l; kv(b, x0, x1, d, h - 0.1, z0, z1, 0x71848a); kv(b, x0 - 0.15, x1 + 0.15, h - 0.1, h + 0.08, z0 - 0.15, z1 + 0.15, SI2); const [a, e] = X ? [x0, x1] : [z0, z1]; for (let t = a; t <= e; t += 6) X ? kv(b, t - 0.1, t + 0.1, d, h - 0.1, z0 - 0.08, z1 + 0.08, SI) : kv(b, x0 - 0.08, x1 + 0.08, d, h - 0.1, t - 0.1, t + 0.1, SI);
  } else { kv(b, x0, x1, d, h, z0, z1, SI); kv(b, x0 - 0.12, x1 + 0.12, h, h + 0.12, z0 - 0.12, z1 + 0.12, SI2); }
}
/** hromada betónových dielcov: rady nosníkov na podložkách */
function dielce(b, [x0, x1, z0, z1, h, g]) {
  const X = x1 - x0 > z1 - z0, [a, e, s0, s1] = X ? [x0, x1, z0, z1] : [z0, z1, x0, x1], n = Math.min(5, Math.max(1, Math.round((s1 - s0) / 1.7))), kr = (s1 - s0) / n; for (let i = 0; i < n; i++) { const p = s0 + i * kr + 0.15, r = p + kr - 0.45, u = (i * 7 + (a | 0)) % 3 * 0.35, y = h - (i * 5 + (e | 0) & 1) * 0.3; X ? kv(b, a + u, e - u, g + 0.15, y, p, r, i % 2 ? BET : 0xc4c0b5) : kv(b, p, r, g + 0.15, y, a + u, e - u, i % 2 ? BET : 0xc4c0b5); }
}
/** zrúcaná kotolňa: obvodové múry s prázdnymi oknami, bez strechy, vnútri priečky a vysoká stredná stena */
function kotolna(q, X, y) {
  const { b } = q, g = y(400.1), x0 = X(22), x1 = X(60), C = 0xa59b8c, C2 = 0x8c8173, mur = (a, e, z0, z1, h) => { kv(b, a, e, g - 2, h, z0, z1, C); kv(b, a - 0.1, e + 0.1, h, h + 0.15, z0 - 0.1, z1 + 0.1, C2); };
  for (const [z0, z1, h] of [[152, 182, y(417.4)], [182, 200, y(411.2)]]) {
    mur(x0, x0 + 0.5, z0, z1, h); mur(x1 - 0.5, x1, z0, z1, h - (z0 > 160 ? 0 : 1.5)); mur(x0, x1, z0, z0 + 0.5, h); mur(x0, x1, z1 - 0.5, z1, h - 1); const k = [x0, x1, z0, z1];
    for (let i = 0; i < 4; i++) { const [a, e] = i < 2 ? [z0, z1] : [x0, x1], m = Math.round((e - a) / 6), s = (e - a) / m; for (let j = 0; j < (h - g) / 5.4 - 0.4; j++) for (let t = 0; t < m; t++) naStene(b, k, i, a + t * s + 1, a + (t + 1) * s - 1, g + 1.5 + j * 5.4, g + 4.9 + j * 5.4, 0x1d2122); }
    for (let t = x0 + 7; t < x1 - 3; t += 7.6) kv(b, t, t + 0.4, g - 1, h - 1.2, z0, z1, C2); kv(b, x0 + 0.5, x1 - 0.5, g + 5, g + 5.3, z0 + 0.5, z1 - 0.5, TM);
  }
  mur(x0, x1 + 5, 166.5, 171, y(421));
}
/** hala, z ktorej po rokoch ostali stĺpy a strešné nosníky */
function kostra(q, X, y) {
  const { b } = q, g = y(400.1), x0 = X(37.5), x1 = X(60.5), S = [210, 221.5, 233, 244.5, 255.5], H = [y(411), y(418), y(422.4), y(418), y(411)], n = 6;
  for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n; for (let j = 0; j < 5; j++) { if (j !== 1 && j !== 3) b.box(x, (g - 1 + H[j]) / 2, S[j], 0.5, H[j] - g + 1, 0.5, BET); if (j) b.rod([x, H[j - 1], S[j - 1]], [x, H[j], S[j]], 0.24, HRD, 5); if (j) b.rod([x, Math.min(H[j - 1], y(411)), S[j - 1]], [x, y(411), S[j]], 0.14, HRD, 4); if (j === 2) b.rod([x, y(411), S[j]], [x, H[j], S[j]], 0.14, HRD, 4); } }
  for (let j = 0; j < 5; j++) b.rod([x0, H[j], S[j]], [x1, H[j], S[j]], 0.18, HRD, 5); for (const z of [215.5, 227, 239, 250]) { const t = z < 233 ? (z - 210) / 23 : (255.5 - z) / 22.5, h = y(411) + t * 11.4 + (t > 0.3 && t < 0.7 ? 1.2 : 0.5); b.rod([x0, h, z], [x1 - (z % 2 ? 0 : 6), h, z], 0.12, HRD, 4); }
  kv(b, x0, x1, g - 1, g + 2.4, 209.8, 210.2, 0xa59b8c); kv(b, x0, x1, g - 1, g + 1.6, 255.4, 255.8, 0xa59b8c);
}
export const TURANY_AREAL = O.map((D, i) => {
  const [a, c] = D.u, m = (a + c) / 2, X = (u) => u - m, dm = (k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10], K = D.k.map((k) => [...dm(k), k[6]]), E = D.e.map((k) => [...dm(k), k[6] / 10, k[7], k[8]]), B = D.b.map(dm), W = [...K, ...E.map((k) => [...k.slice(0, 5), k[6]])], Y = i === 2 ? [[X(22), X(60), 152, 200], [X(37), X(61), 209, 256]] : [];
  return { nazov: 'Areál Turany ' + (i + 1), druh: 'továrenský areál', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: i === 2 || i === 3 ? 3500 : 2600, stred: [0, 0], obrys: [[X(a), -270], [X(c), -270], [X(c), 260], [X(a), 260]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: [...K, ...E, ...B, ...Y].map((k) => k.slice(0, 4)),
    postav() { const q = novy(); for (const k of K) hala(q, k, W); for (const k of E) sedlo(q, k, W); for (const k of D.n) nadstavba(q.b, dm(k)); for (const k of B) dielce(q.b, k); if (i === 2) { const y = (h) => h - D.nm; kotolna(q, X, y); kostra(q, X, y); } return q; } };
});
