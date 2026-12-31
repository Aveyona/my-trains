// Závod na pneumatiky v Púchove (výroba od 1. mája 1950): lisovne, konfekcia, vysoké miešarne gumových zmesí so strechami tmavými od sadzí, výškový sklad, kotolňa s komínom, potrubné mosty a sklad pri vlečke.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/puchov-areal.py do udaje-puchov-areal.js.
// Odhad: farby a okná stien, brány, počet rúr na mostoch, spodok komína a svetlíky na veľkom sklade (ich rozostupy sú podľa snímky). V hre nie je názov ani logo firmy.
import { O } from './udaje-puchov-areal.js';
import { kv, valec, hala, nadstavba, novy } from './svit-areal.js';
import { okna, prejazd, polia, nadrz, most, vetrak } from './mondi-areal.js';

const A = -9 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 72969, KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5;
const P = (u, v) => [Math.round((18.3165 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.1025 - (u * SA + v * CA) / KZ) * 1e7)];

/** rozsah mnohouholníka na čiare v: dvojice [u0, u1] */
const naCiare = (B, v) => { const o = []; for (let i = 0; i < B.length; i++) { const [a, c] = B[i], [e, f] = B[(i + 1) % B.length]; if ((c > v) !== (f > v)) o.push(a + (e - a) * (v - c) / (f - c)); } o.sort((x, y) => x - y); const D = []; for (let i = 0; i + 1 < o.length; i += 2) D.push([o[i], o[i + 1]]); return D; };
/** mnohouholník ako pásy obdĺžnikov po 20 m: pre chodcov, stromy a domy z mapy */
const pasy = (B) => { const V = B.map((p) => p[1]), a = Math.min(...V), c = Math.max(...V), n = Math.max(1, Math.round((c - a) / 20)), o = []; for (let i = 0; i < n; i++) for (const [x, y] of naCiare(B, a + (c - a) * (i + 0.5) / n)) o.push([x, y, a + (c - a) * i / n, a + (c - a) * (i + 1) / n]); return o; };
/** hala so šikmými stenami: strecha po pásoch medzi rohmi, steny s oknami, na veľkej streche svetlíky */
function sikma(q, [h, g, f, B]) {
  const { b, svetla } = q, F = parseInt(f, 16), V = [...new Set(B.map((p) => p[1]))].sort((x, y) => x - y), plocha = B.reduce((s, p, i) => { const r = B[(i + 1) % B.length]; return s + p[0] * r[1] - r[0] * p[1]; }, 0) / 2, R = plocha > 0 ? B : [...B].reverse();
  for (let i = 0; i + 1 < V.length; i++) { const e = 0.001, x = naCiare(B, V[i] + e), y = naCiare(B, V[i + 1] - e); for (let k = 0; k < Math.min(x.length, y.length); k++) b.quad([y[k][0], h, V[i + 1]], [y[k][1], h, V[i + 1]], [x[k][1], h, V[i]], [x[k][0], h, V[i]], F); }
  for (let i = 0; i < R.length; i++) {
    const p = R[i], r = R[(i + 1) % R.length], L = Math.hypot(r[0] - p[0], r[1] - p[1]); if (L < 0.5) continue; const nx = (r[1] - p[1]) / L, nz = -(r[0] - p[0]) / L, a = (r[0] - p[0]) / L, c = (r[1] - p[1]) / L, S = (s, t, y0, y1, col, d) => b.quad([p[0] + a * t + nx * d, y0, p[1] + c * t + nz * d], [p[0] + a * s + nx * d, y0, p[1] + c * s + nz * d], [p[0] + a * s + nx * d, y1, p[1] + c * s + nz * d], [p[0] + a * t + nx * d, y1, p[1] + c * t + nz * d], col);
    S(0, L, g - 4, h + 0.35, 0xcdd0cd, 0); S(0, L, h - 0.4, h + 0.4, SI2, 0.08); if (L < 8) continue; S(0.8, L - 0.8, h - 2.2, h - 1.1, OK, 0.06); if (h - g > 8) S(0, L, g - 0.5, g + 1.2, BET, 0.05);
    if (L > 30) for (let s = 10; s < L - 9; s += h - g < 9 ? 11 : 22) { S(s, s + 4, g - 0.3, g + 4.4, SI2, 0.12); if (s % 44 < 22) svetla.push([p[0] + a * (s + 2) + nx * 0.4, g + 5, p[1] + c * (s + 2) + nz * 0.4, 0.8, 0.8]); }
  }
  if (plocha > 8000 || plocha < -8000) for (let v = V[0] + 9; v < V[V.length - 1] - 5; v += 17) for (const [x, y] of naCiare(B, v)) for (let u = Math.ceil((x + 6) / 27) * 27; u < y - 6; u += 27) kv(b, u - 1.1, u + 1.1, h, h + 0.7, v - 1.7, v + 1.7, 0xdfe5e6); // svetlíky
}
/** komín kotolne, 84 m: betónový driek na širšej päte, vedľa neho spalinovod */
function komin(q, x, z, g, vrch) { const { b } = q, H = vrch - g; valec(b, x, z, g - 2, g + 22, 5.2, 3.1, BET, 24); valec(b, x, z, g + 22, vrch, 3.1, 2.1, 0xc4c1b6, 24); valec(b, x, z, vrch, vrch + 0.05, 1.8, 1.8, TM, 20, true); for (const t of [0.5, 0.74, 0.96]) { const r = 3.1 - (t * H - 22) / (H - 22); valec(b, x, z, g + H * t, g + H * t + 0.25, r + 1, r + 1, SI2, 20, true); } b.rod([x + 3.6, g + 14, z + 1], [x + 10, g + 14, z + 14], 1.5, SI, 10); }

/** spevnené plochy závodu, mapa má pod halami trávu */ const DVOR = [[-262, -150], [-240, -262], [-150, -262], [-148, -300], [440, -300], [440, -92], [352, -20], [345, 132], [292, 215], [190, 432], [140, 524], [2, 524], [-52, 420], [-92, 352], [-92, 280], [-168, 276], [-262, 182], [-276, 24], [-284, -80]];
/** časť mnohouholníka medzi u = a a u = c */
const orez = (B, a, c) => { for (const [h, s] of [[a, 1], [c, -1]]) { const o = []; for (let i = 0; i < B.length; i++) { const p = B[i], r = B[(i + 1) % B.length], x = (p[0] - h) * s >= 0, y = (r[0] - h) * s >= 0; if (x) o.push(p); if (x !== y) o.push([h, p[1] + (r[1] - p[1]) * (h - p[0]) / (r[0] - p[0])]); } B = o; } return B; };

export const PUCHOV_AREAL = O.map((D, i) => {
  const [a, c] = D.u, m = (a + c) / 2, X = (u) => u - m, y = (h) => h / 10, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5]), k[6], k[7], k[8]]), SK = D.m.map((k) => [y(k[0]), y(k[1]), k[2], k[3].map(([u, v]) => [X(u), v])]), dvor = orez(DVOR, a, c).map(([u, v]) => [X(u), v]);
  return { nazov: 'Závod Púchov ' + (i + 1), druh: 'závod na pneumatiky', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: 5000, stred: [0, 0], obrys: [[X(a), -500], [X(c), -500], [X(c), 525], [X(a), 525]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: [...K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), ...SK.flatMap((k) => pasy(k[3])), ...D.c.map((k) => [X(k[0]) - k[2] * 0.9, X(k[0]) + k[2] * 0.9, k[1] - k[2] * 0.9, k[1] + k[2] * 0.9]), ...D.f.map((k) => [X(k[0]), X(k[1]), k[2], k[3]])], stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[7] === 2 ? k[5] + 6.4 : k[4]]),
    uzemia: [dvor], povrch: [{ pts: dvor, farba: '#85827a', maska: '#000000' }],
    postav() {
      const q = novy(), { b } = q; for (const k of K) if (k[7] === 2) prejazd(b, k); else { hala(q, k, K); if (!k[7]) okna(q, k, K, 0); if (k[8]) polia(b, k); } for (const k of SK) sikma(q, k);
      for (const k of D.n) nadstavba(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5])]); for (const k of D.c) nadrz(q, [X(k[0]), k[1], k[2], y(k[3]), y(k[4]), k[5]]); D.p.forEach((k, n) => most(q, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), y(k[5]), k[6]], n)); for (const k of D.f) vetrak(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5]), k[6], k[7]]);
      if (a <= -20 && c > -20) komin(q, X(-20), -62, 259.6 - D.nm, 343.3 - D.nm);
      return q; } };
});
