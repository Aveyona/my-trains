// Dielne a sklady pre železnicu pri Hornáde v Košiciach (ulica Rampová): dvadsaťdeväť hál, priečna trojposchodová budova so 22 m vežou, pred ktorou sa končí koľaj, dielňa s komínom a haly so svetlíkom.
// Polohy, pôdorysy, výšky, sklon a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/rampova-areal.py do udaje-rampova-areal.js.
// Odhad: farby stien, okná a brány. Bez názvov firiem.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { O } from './udaje-rampova-areal.js';

const OK = 0x2f3a40, SI = 0x858d90, TM = 0x474d50, OMIETKA = 0xb9b09c, TEHLA = 0x8a5a48, SOKEL = 0x7b7a74, PLECH = [0xc7cac6, 0xd6d2c6, 0xbcc3c5];
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
/** zvislý obdĺžnik na stene: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const naStene = (b, [x0, x1, z0, z1], i, a, c, y0, y1, col, d = 0.06) => { const x = i ? x1 + d : x0 - d, z = i === 2 ? z0 - d : z1 + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** výška, od ktorej je stena i voľná (vedľa stojí iná hala) */
const kryje = (K, k, i) => { let y = -9; const L = i < 2 ? k[3] - k[2] : k[1] - k[0]; for (const q of K) { if (q === k) continue; const d = [Math.abs(q[1] - k[0]), Math.abs(q[0] - k[1]), Math.abs(q[3] - k[2]), Math.abs(q[2] - k[3])][i], s = i < 2 ? Math.min(q[3], k[3]) - Math.max(q[2], k[2]) : Math.min(q[1], k[1]) - Math.max(q[0], k[0]); if (d < 2.5 && s > L * 0.35) y = Math.max(y, Math.min(q[4], q[6])); } return y; };

/** hala so sedlovou, pultovou alebo rovnou strechou; stena = farba stien, okna = 1 radom okien ako v dielni, inak pás pod strechou */
function hala(q, k, K, stena, okna) {
  const { b, svetla } = q, [x0, x1, z0, z1, e1, r, e2, g, f1, f2, os] = k, c1 = parseInt(f1, 16), c2 = parseInt(f2, 16), e = Math.min(e1, e2), pr = 0.35, rovna = r - e < 0.3 && Math.abs(e1 - e2) < 0.3;
  kv(b, x0, x1, g - 3, e - 0.02, z0, z1, stena);
  if (rovna) { kv(b, x0 - 0.12, x1 + 0.12, e - 0.35, e + 0.12, z0 - 0.12, z1 + 0.12, SI); kv(b, x0 + 0.2, x1 - 0.2, e + 0.1, e + 0.16, z0 + 0.2, z1 - 0.2, c1); }
  else { // hrebeň pozdĺž osi: V(pozdĺž, naprieč, výška)
    const [a, c, s0, s1] = os ? [z0, z1, x0, x1] : [x0, x1, z0, z1], m = (s0 + s1) / 2, V = os ? (t, s, y) => [s, y, t] : (t, s, y) => [t, y, s], Q = (A, B, C, D, col) => (os ? b.quad(D, C, B, A, col) : b.quad(A, B, C, D, col)), sk1 = (r - e1) / (m - s0) * pr, sk2 = (r - e2) / (s1 - m) * pr;
    for (const [d, t] of [[0.14, 0], [0, 1]]) { const F = (A, B, C, D, col) => (t ? Q(D, C, B, A, SI) : Q(A, B, C, D, col)); F(V(a - pr, s0 - pr, e1 - sk1 + d), V(a - pr, m, r + d), V(c + pr, m, r + d), V(c + pr, s0 - pr, e1 - sk1 + d), c1); F(V(a - pr, m, r + d), V(a - pr, s1 + pr, e2 - sk2 + d), V(c + pr, s1 + pr, e2 - sk2 + d), V(c + pr, m, r + d), c2); }
    for (const [t, s] of [[a, 1], [c, 0]]) { const P = [V(t, s0, e - 0.02), V(t, s1, e - 0.02), V(t, s1, e2), V(t, m, r), V(t, s0, e1)]; for (let i = 1; i < 4; i++) { const T = [P[0], P[i], P[i + 1]]; if (s === os) T.reverse(); b.tri(...T, stena); } }
    if (e1 - e > 0.1) Q(V(a, s0, e), V(a, s0, e1), V(c, s0, e1), V(c, s0, e), stena); if (e2 - e > 0.1) Q(V(c, s1, e), V(c, s1, e2), V(a, s1, e2), V(a, s1, e), stena);
  }
  const w = [x0, x1, z0, z1], v = e - g; if (v < 2.6) return;
  for (let i = 0; i < 4; i++) {
    const [a, c] = i < 2 ? [z0, z1] : [x0, x1], L = c - a, od = kryje(K, k, i), celo = i < 2 ? !os : !!os; if (L < 4 || e - od < 2) continue; naStene(b, w, i, a, c, g - 0.4, g + 0.5, SOKEL, 0.05); const vol = od < g + 0.5, brana = vol && (celo ? L > 9 : L > 40), H = Math.min(4.4, v - 0.7), B = []; if (brana) for (let s = celo ? L / 2 : L / 5; s < L - 4; s += celo ? L : 24) B.push(a + s);
    for (const s of B) { naStene(b, w, i, s - 2.1, s + 2.1, g - 0.3, g + H, TM, 0.09); naStene(b, w, i, s - 0.05, s + 0.05, g, g + H, SI, 0.12); }
    if (okna) { const n = Math.max(1, Math.round(L / 4.2)), kr = L / n, y0 = g + 1.3; for (let j = 0; j < n; j++) { const s = a + (j + 0.5) * kr; if (y0 < od || B.some((x) => Math.abs(x - s) < 3.2)) continue; naStene(b, w, i, s - 1.05, s + 1.05, y0, Math.min(e - 0.5, y0 + 1.9), OK); naStene(b, w, i, s - 0.04, s + 0.04, y0, Math.min(e - 0.5, y0 + 1.9), 0xd8d8d2, 0.08); if (v > 7.5) naStene(b, w, i, s - 1.05, s + 1.05, y0 + 3.6, y0 + 5.4, OK); } }
    else if (v > 4) { const y = Math.max(od + 0.3, e - 1.7); if (e - y > 0.9) naStene(b, w, i, a + 0.7, c - 0.7, y, e - 0.55, OK); for (let s = a + 6; s < c - 1; s += 6) naStene(b, w, i, s - 0.12, s + 0.12, Math.max(g, od), e - 0.1, SI, 0.1); }
    for (const s of B.slice(0, 1)) svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + H + 0.6, s, 0.3, 0.7] : [s, g + H + 0.6, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.7, 0.3]);
  }
}
/** oblúkový svetlík na streche pozdĺž v */
function svetlik(b, x, z0, z1, w, y, h) { const n = 6, X = (i) => x - Math.cos(i / n * Math.PI) * w, Y = (i) => y + Math.sin(i / n * Math.PI) * h; for (let i = 0; i < n; i++) b.quad([X(i), Y(i), z1], [X(i + 1), Y(i + 1), z1], [X(i + 1), Y(i + 1), z0], [X(i), Y(i), z0], 0xe4e1d6); for (const [z, s] of [[z0, 0], [z1, 1]]) for (let i = 1; i < n - 1; i++) { const T = [[X(0), Y(0), z], [X(i + 1), Y(i + 1), z], [X(i), Y(i), z]]; if (!s) T.reverse(); b.tri(...T, SI); } }
/** priečna budova: tri rady okien a na jej západnej časti veža s plochou strechou (namerané 12,5 a 22 m) */
function vysoka(q, k) {
  const { b, svetla } = q, [x0, x1, z0, z1, e1, r, e2, g] = k, e = Math.min(e1, e2), v0 = -72, v1 = -63.8, vr = 22, w = [x0, x1, z0, z1], T = [v0, v1, z0 - 0.3, z1 + 0.2];
  kv(b, x0, v0, g - 3, e, z0, z1, OMIETKA); kv(b, v1, x1, g - 3, e, z0, z1, OMIETKA); const m = (z0 + z1) / 2;
  for (const [a, c] of [[x0 - 0.3, v0], [v1, x1 + 0.3]]) { b.quad([a, e - 0.05, z0 - 0.4], [a, r + 0.1, m], [c, r + 0.1, m], [c, e - 0.05, z0 - 0.4], 0x6b7072); b.quad([a, r + 0.1, m], [a, e - 0.05, z1 + 0.4], [c, e - 0.05, z1 + 0.4], [c, r + 0.1, m], 0x7c8080); }
  b.tri([x1, e, z1], [x1, e, z0], [x1, r, m], OMIETKA); b.tri([x0, e, z0], [x0, e, z1], [x0, r, m], OMIETKA);
  kv(b, ...T.slice(0, 2), g - 3, vr, ...T.slice(2), OMIETKA); kv(b, v0 - 0.25, v1 + 0.25, vr - 0.1, vr + 0.25, T[2] - 0.25, T[3] + 0.25, 0x5e6467); kv(b, v1 - 2.4, v1 + 0.1, vr, vr + 3, -86, -83, TEHLA); b.rod([v1 - 0.6, vr + 3, -84.5], [v1 - 0.6, vr + 7, -84.5], 0.06, TM, 4); // výstup na strechu a anténa
  const okno = (W, i, s, y, a = 0.8, h = 1.7) => { naStene(b, W, i, s - a, s + a, y, y + h, OK); naStene(b, W, i, s - 0.04, s + 0.04, y, y + h, 0xd8d8d2, 0.08); };
  for (let p = 0; p < 3; p++) for (const i of [2, 3]) for (const s of [x0 + 2, x0 + 4.6, v1 + 2, v1 + 4.8, v1 + 7.6, v1 + 10]) if (s < x1 - 0.9) { const y = g + 1.4 + p * 3.7; if (y > 5.6) okno(w, i, s, y); }
  for (let p = 0; p < 3; p++) for (const s of [m - 3.2, m, m + 3.2]) { okno(w, 1, s, g + 1.4 + p * 3.7); if (g + 1.4 + p * 3.7 > 5) okno(w, 0, s, g + 1.4 + p * 3.7); }
  for (let y = 14; y < 20; y += 3.4) { for (const i of [2, 3]) for (const s of [v0 + 2.2, v1 - 2.2]) okno(T, i, s, y, 0.7, 1.5); for (const i of [0, 1]) for (const s of [m - 2.6, m + 2.6]) okno(T, i, s, y, 0.7, 1.5); }
  naStene(b, T, 3, v0 + 2, v1 - 2, g - 0.2, g + 4.2, TM, 0.1); svetla.push([(v0 + v1) / 2, g + 4.9, T[3] + 0.4, 0.8, 0.3]); // vráta oproti koncu koľaje
}
export const RAMPOVA_AREAL = O.map((D, n) => {
  const K = D.k.map((k) => [...k.slice(0, 4), ...k.slice(4, 8).map((x) => x / 10), ...k.slice(8)]), U = K.flatMap((k) => k.slice(0, 2)), V = K.flatMap((k) => k.slice(2, 4)), a = Math.min(...U) - 1, c = Math.max(...U) + 1, d = Math.min(...V) - 1, e = Math.max(...V) + 1;
  return { nazov: 'Rampová Košice, ' + D.n, druh: 'dielne a sklady', p: D.p, os: D.os, podlazia: 1, nm: D.nm, zem: 0, dominanta: n ? 1500 : 2500, stred: [(a + c) / 2, (d + e) / 2], obrys: [[a, d], [c, d], [c, e], [a, e]], skryte: K.map((k) => [(k[0] + k[1]) / 2, (k[2] + k[3]) / 2]), casti: K.map((k) => k.slice(0, 4)),
    postav() {
      const q = novy(); K.forEach((k, i) => { if (i === D.v) return vysoka(q, k); const [x0, , z0] = k, modra = (parseInt(k[8], 16) & 255) > (parseInt(k[8], 16) >> 16) + 50, stara = n === 0 && x0 < -50 && z0 < -40; hala(q, k, K, stara ? OMIETKA : modra ? 0xd5d8d8 : PLECH[(Math.abs(x0 * 7 + z0 * 3) | 0) % 3], stara); });
      if (n === 0) { svetlik(q.b, 14.4, 30, 90, 1.7, 9, 0.95); svetlik(q.b, -48.4, 46, 74, 1.2, 9.9, 0.7); kv(q.b, -58.9, -57.5, 0, 12, -46.8, -45.4, TEHLA); } // dva svetlíky a komín dielne
      return q;
    } };
});
