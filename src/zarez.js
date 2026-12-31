// Cesty zarezané do svahu: vozovka je naprieč vodorovná, na hornej strane zárez, na dolnej násyp.
// Výška cesty je priemer terénu okolo osi, pri trati prispôsobený jej násypu alebo zárezu tak, aby celá šírka cesty ostala vodorovná.
// Závisí len od miesta, preto na seba nadväzujú štvorce, dlaždice aj križovatky.
import { ROADS, sirka } from './paint.js';
import { GROUND_Y } from './nature.js';
import { pokracuj } from './podjazdy.js';

const KROK = 8, DOSAH = 15;
const autom = (f) => f.t === 2 && !f.b && !f.pe && ROADS[f.c] >= 4;

/** pri trati: svah násypu či zárezu sa začína pri štrku (4,7 m) a končí na kraji cesty, nie pod ňou */
function priTrati(segs, x, z, h, w) {
  const R = w + 2.2; let lo = -1e9, hi = 1e9, bd = 1e9, by = 0;
  for (const s of segs) { if (s[6]) continue; const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z); if (d > 34) continue; const y = s[4] + (s[5] - s[4]) * k + GROUND_Y, e = Math.max(0, d - 4.7 - R) / 1.75; if (y - e > lo) lo = y - e; if (y + e < hi) hi = y + e; if (d < bd) { bd = d; by = y; } }
  const v = lo > hi ? (bd < 4.7 + R ? by : (lo + hi) / 2) : h < lo ? lo : h > hi ? hi : h;
  return v + (h - v) * doStratena(bd, 18, 34); // na kraji dosahu trate plynule prejde do terénu, inak má cesta v prudkom svahu schod
}
export const doStratena = (d, a, b) => { const t = Math.max(0, Math.min(1, (d - a) / (b - a))); return t * t * (3 - 2 * t); };

/** podjazdy: miesta, kde cesta ide popod železničný most; [x, z, os cesty s vzdialenosťou, 0, výška pred, výška za, dĺžka, zníženie] */
function podjazdy(land, tiles, ox, oz, C) {
  const M = 100, D = land.segs(ox - M, oz - M, ox + C + M, oz + C + M).filter((s) => s[6] === 1), U = []; if (!D.length) return U;
  const pr = (x, z) => { const g = land.demGrid(x - 12, z - 12, 8, 4); let s = 0; for (const v of g) s += v; return s / g.length; };
  for (const t of tiles) for (const f of t.transportation || []) { const uzka = !autom(f), W = ROADS[f.c]; if (uzka && (f.t !== 2 || f.b || !(W >= 1.6))) continue; const L = f.c === 'motorway' || f.c === 'trunk' ? 95 : W < 4 ? 45 : 65;
    for (const r of f.r) for (let i = 2; i < r.length; i += 2) { const x0 = r[i - 2], z0 = r[i - 1], dx = r[i] - x0, dz = r[i + 1] - z0, l = Math.hypot(dx, dz) || 1; for (const s of D) { const ex = s[2] - s[0], ez = s[3] - s[1], q = dx * ez - dz * ex; if (Math.abs(q) < 1e-6) continue; const k = ((s[0] - x0) * ez - (s[1] - z0) * ex) / q, u = ((s[0] - x0) * dz - (s[1] - z0) * dx) / q; if (k < 0 || k > 1 || u < 0 || u > 1) continue;
      const x = x0 + dx * k, z = z0 + dz * k, hor = s[4] + (s[5] - s[4]) * u - 1.75 - (W >= 6.5 ? 4.6 : W >= 4 ? 3.9 : W > 2 ? 3.3 : 2.5); if (uzka && !f.podj && land.demGrid(x, z, 1, 2)[0] < hor + 0.6) continue; /* chodník a poľná cesta, kde je pod mostom miesta dosť, idú po teréne */ const V = [[x, z, 0]]; // os cesty od mosta na obe strany; za koncom čiary pokračuje rovno
      for (const g of [-1, 1]) { let px = x, pz = z, tx = dx / l * g, tz = dz / l * g, D0 = 0, n = g > 0 ? i : i - 2, q = r, h = g; const bol = [r]; while (D0 < L) { let c = 1e9; if (n < 0 || n >= q.length) { const e = bol.length < 9 ? pokracuj(tiles, px, pz, tx, tz, bol) : null; if (e) { q = e[0]; h = e[2]; n = e[1] + 2 * h; bol.push(q); } } if (n >= 0 && n < q.length) { c = Math.hypot(q[n] - px, q[n + 1] - pz); if (c > 0.01) { tx = (q[n] - px) / c; tz = (q[n + 1] - pz) / c; } } const q2 = Math.min(6, c, L - D0); px += tx * q2; pz += tz * q2; D0 += q2; if (q2 === c || c < 0.01) n += 2 * h; if (q2 > 0.01) V.push([px, pz, g * D0]); } }
      const E0 = V.reduce((p, v) => (v[2] < p[2] ? v : p)), E1 = V.reduce((p, v) => (v[2] > p[2] ? v : p)), a = pr(E0[0], E0[1]), b = pr(E1[0], E1[1]); U.push([x, z, V, 0, a, b, L, Math.max(0, Math.min(3.5, (a + b) / 2 - hor))]); } } }
  return U;
}
/** výška cesty v podjazde a jej váha: plynulá spojnica výšok pred mostom a za ním, násyp trate ju nedvíha */
function vPodjazde(U, x, z) {
  let W = 0, s = 0, h = 0; for (const [ux, uz, V, , a, b, L, zn] of U) { if (Math.abs(x - ux) > L || Math.abs(z - uz) > L) continue; let q = 1e9, p = 0; for (const v of V) { const e = Math.hypot(v[0] - x, v[1] - z); if (e < q) { q = e; p = v[2]; } } const d = Math.abs(p); if (d >= L || q > 5 + d * 0.05) continue; const m = (e0, e1) => { const t = Math.max(0, Math.min(1, (d - e0) / (e1 - e0))); return 1 - t * t * (3 - 2 * t); }, w = m(L * 0.6, L), v = w * w * (1 - q / (8 + d * 0.1)); h += (a + (b - a) * (p + L) / (2 * L) - zn * m(8, L * 0.9)) * v; s += v; if (w > W) W = w; }
  return s > 0 ? [h / s, W] : null;
}

/** úseky ciest v štvorci s okrajom: [x0, z0, y0, x1, z1, y1, polovica šírky]; o.sklon = najväčší rozdiel výšok medzi okrajmi vozovky */
export function useky(land, tiles, ox, oz, C) {
  const o = []; o.sklon = 0; const R = DOSAH + 6, vn = (x, z) => x > ox - R && x < ox + C + R && z > oz - R && z < oz + C + R;
  const T = land.segs(ox - 67, oz - 67, ox + C + 67, oz + C + 67), VA = [1, 3, 4, 3, 1]; // váhy priemeru, dosah 16 m
  const U = podjazdy(land, tiles, ox, oz, C);
  const vys = (p, w) => { if (p[2] === null) { const g = land.demGrid(p[0] - 16, p[1] - 16, 8, 5); let s = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) s += g[j * 5 + i] * VA[i] * VA[j]; p[2] = priTrati(T, p[0], p[1], s / 144, w); p[3] = 0; if (U.length) { const v = vPodjazde(U, p[0], p[1]); if (v) { p[2] += (v[0] - p[2]) * v[1]; p[3] = v[1]; } } } return p[2]; };
  for (const t of tiles) for (const f of t.transportation || []) {
    const uzka = !autom(f); if ((uzka && !(U.length && f.t === 2 && !f.b && ROADS[f.c] >= 1.6)) || f.x1 < ox - R || f.x0 > ox + C + R || f.z1 < oz - R || f.z0 > oz + C + R) continue; const w = sirka(f) / 2;
    if (!f.os) f.os = f.r.map((r) => { const P = [[r[0], r[1], null]]; for (let i = 2; i < r.length; i += 2) { const dx = r[i] - r[i - 2], dz = r[i + 1] - r[i - 1], n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / KROK)); for (let k = 1; k <= n; k++) P.push([r[i - 2] + dx * k / n, r[i - 1] + dz * k / n, null]); } return P; });
    for (const P of f.os) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (!vn(a[0], a[1]) && !vn(b[0], b[1])) continue; if (uzka) { vys(a, w); vys(b, w); if (!(a[3] > 0.02 || b[3] > 0.02)) continue; } o.push([a[0], a[1], vys(a, w), b[0], b[1], vys(b, w), w, a[3] > 0.02 || b[3] > 0.02]);
      if (o.sklon < 0.3) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l * w, nz = (b[0] - a[0]) / l * w; o.sklon = Math.max(o.sklon, Math.abs(land.demGrid(a[0] + nx, a[1] + nz, 1, 2)[0] - land.demGrid(a[0] - nx, a[1] - nz, 1, 2)[0])); } }
  }
  return o;
}

/** zareže úseky do mriežky výšok g (m × m bodov, krok st, prvý bod x0, z0) */
export function zarez(S, g, m, x0, z0, st) {
  const lo = new Float32Array(m * m).fill(-1e9), hi = new Float32Array(m * m).fill(1e9), bd = new Float32Array(m * m).fill(1e9), by = new Float32Array(m * m), sv = new Float32Array(m * m), sy = new Float32Array(m * m);
  for (const [ax, az, ay, bx, bz, yb, w] of S) {
    const FL = w + 0.7 + st * 0.6, D = FL + DOSAH, dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9, i0 = Math.max(0, Math.ceil((Math.min(ax, bx) - D - x0) / st)), i1 = Math.min(m - 1, Math.floor((Math.max(ax, bx) + D - x0) / st)), j0 = Math.max(0, Math.ceil((Math.min(az, bz) - D - z0) / st)), j1 = Math.min(m - 1, Math.floor((Math.max(az, bz) + D - z0) / st));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = x0 + i * st, z = z0 + j * st, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)), d = Math.hypot(ax + dx * k - x, az + dz * k - z); if (d > D) continue;
      const q = j * m + i, y = ay + (yb - ay) * k, r = d - FL, e = r <= 0 ? 0 : r * 0.95 + Math.max(0, r - DOSAH * 0.6) * 2; if (d - FL < bd[q]) { bd[q] = d - FL; by[q] = y; } if (r <= 0) { const v = 1 / (Math.max(0, d - w) + 0.05) ** 2; sv[q] += v; sy[q] += v * y; } if (y - e > lo[q]) lo[q] = y - e; if (y + e < hi[q]) hi[q] = y + e;
    }
  }
  for (let q = 0; q < g.length; q++) { if (bd[q] > 1e8) continue; if (bd[q] <= 0) { const y = sy[q] / sv[q]; g[q] = Math.abs(y - by[q]) < 0.6 ? y : by[q]; } /* medzi dvomi pásmi diaľnice prechádza výška plynule, inak by sa striedala po bodoch siete a okraj by bol vlnitý */ else if (lo[q] > hi[q]) g[q] = (lo[q] + hi[q]) / 2; else g[q] = Math.max(lo[q], Math.min(hi[q], g[q])); }
}

/** podjazdy sa zarežú ešte raz po násypoch trate: vozovka ostane rovná, svah násypu sa skončí na jej kraji; pod koľajou mimo mosta sa nič nemení */
export function zarezPodjazdy(S, g, m, x0, z0, st, segs) {
  const P = S.filter((s) => s[7]); if (!P.length) return; const T = segs.filter((s) => !s[6]), bd = new Float32Array(m * m).fill(1e9), by = new Float32Array(m * m);
  for (const [ax, az, ay, bx, bz, yb, w] of P) { const FL = w + 0.7 + st * 0.6, D = FL + 9, dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9; for (let j = Math.max(0, Math.ceil((Math.min(az, bz) - D - z0) / st)); j <= Math.min(m - 1, Math.floor((Math.max(az, bz) + D - z0) / st)); j++) for (let i = Math.max(0, Math.ceil((Math.min(ax, bx) - D - x0) / st)); i <= Math.min(m - 1, Math.floor((Math.max(ax, bx) + D - x0) / st)); i++) { const x = x0 + i * st, z = z0 + j * st, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)), d = Math.hypot(ax + dx * k - x, az + dz * k - z) - FL, q = j * m + i; if (d < bd[q]) { bd[q] = d; by[q] = ay + (yb - ay) * k; } } }
  for (let q = 0; q < g.length; q++) { const r = bd[q]; if (r > 9) continue; if (r <= 0) { g[q] = by[q]; continue; } const h = by[q] + r * 1.15; if (g[q] <= h) continue; const x = x0 + (q % m) * st, z = z0 + Math.floor(q / m) * st; if (T.some((s) => { const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z) < 3.4; })) continue; g[q] = h; }
}

/** Nájazdy na úrovňové priecestia: cesta stúpa ku koľaji rovnomerne, zárez alebo násyp trate v nej neurobia schod.
 *  Vráti strany nájazdov [os cesty s vzdialenosťou od koľaje, výška vozovky v každom bode, dĺžka, polovica šírky]. Výška závisí len od mapy, preto na seba štvorce nadväzujú. */
const SKLON = 0.12, DO = 44, KRK = 2;
export function* najazdyPriecesti(land, tiles, ox, oz, C) {
  let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.5; // po kúskoch, aby obraz nestál
  const M = DO + 10, D = land.segs(ox - M, oz - M, ox + C + M, oz + C + M).filter((s) => !s[6]), O = new Map(), F = []; if (!D.length) return [];
  for (const t of tiles) for (const f of t.transportation || []) if (f.t === 2 && !f.b && !f.pe && ROADS[f.c] >= 2.5 && f.x1 > ox - M && f.x0 < ox + C + M && f.z1 > oz - M && f.z0 < oz + C + M) F.push(f);
  for (const f of F) for (const r of f.r) for (let i = 2; i < r.length; i += 2) {
    if (dost()) { yield; t0 = performance.now(); }
    const x0 = r[i - 2], z0 = r[i - 1], dx = r[i] - x0, dz = r[i + 1] - z0, l = Math.hypot(dx, dz); if (l < 0.01) continue; const ax = Math.min(x0, r[i]), bx = Math.max(x0, r[i]), az = Math.min(z0, r[i + 1]), bz = Math.max(z0, r[i + 1]); if (bx < ox - M || ax > ox + C + M || bz < oz - M || az > oz + C + M) continue;
    for (const s of D) {
      if (Math.max(s[0], s[2]) < ax || Math.min(s[0], s[2]) > bx || Math.max(s[1], s[3]) < az || Math.min(s[1], s[3]) > bz) continue;
      const ex = s[2] - s[0], ez = s[3] - s[1], q = dx * ez - dz * ex, sin = Math.abs(q) / (l * Math.hypot(ex, ez) || 1e-9); if (sin < 0.26) continue; const k = ((s[0] - x0) * ez - (s[1] - z0) * ex) / q, u = ((s[0] - x0) * dz - (s[1] - z0) * dx) / q; if (k < 0 || k > 1 || u < 0 || u > 1) continue;
      const x = x0 + dx * k, z = z0 + dz * k, y = s[4] + (s[5] - s[4]) * u;
      for (const g of [-1, 1]) {
        const V = [[x, z, 0]], bol = [r]; let px = x, pz = z, tx = dx / l * g, tz = dz / l * g, d0 = 0, n = g > 0 ? i : i - 2, c1 = r, h = g;
        for (let p = 0; d0 < DO && p < 400; p++) { if (n < 0 || n >= c1.length) { const e = bol.length < 7 ? pokracuj(tiles, px, pz, tx, tz, bol) : null; if (!e) break; c1 = e[0]; h = e[2]; n = e[1] + 2 * h; bol.push(c1); continue; } const c = Math.hypot(c1[n] - px, c1[n + 1] - pz); if (c > 0.01) { tx = (c1[n] - px) / c; tz = (c1[n + 1] - pz) / c; const e = Math.min(KRK - (d0 % KRK) || KRK, c, DO - d0); px += tx * e; pz += tz * e; d0 += e; V.push([px, pz, d0]); if (e < c - 1e-6) continue; } n += 2 * h; }
        const kl = Math.round(x) + ',' + Math.round(z) + ',' + Math.round(Math.atan2(dz * g, dx * g) * 2), st = O.get(kl); if (!st || st[2] < d0) O.set(kl, [V, bol, d0, y, sin, sirka(f) / 2]); // tá istá cesta je v susedných dlaždiciach dvakrát
      }
    }
  }
  const o = []; for (const [V0, bol, d0, y, sin, w] of O.values()) {
    if (!V0.some((p) => p[0] > ox - 14 && p[0] < ox + C + 14 && p[1] > oz - 14 && p[1] < oz + C + 14)) continue;
    if (dost()) { yield; t0 = performance.now(); } let L = d0; // po križovatku s inou hlavnejšou cestou, tá si svoju výšku nechá
    for (const a of F) { if (!autom(a) || a.x0 > V0[0][0] + DO || a.x1 < V0[0][0] - DO || a.z0 > V0[0][1] + DO || a.z1 < V0[0][1] - DO) continue; for (const c of a.r) { if (bol.includes(c)) continue; for (let j = 2; j < c.length; j += 2) { const X = c[j] - c[j - 2], Z = c[j + 1] - c[j - 1], l2 = X * X + Z * Z || 1e-9; if (Math.min(c[j - 2], c[j]) > V0[0][0] + DO || Math.max(c[j - 2], c[j]) < V0[0][0] - DO || Math.min(c[j - 1], c[j + 1]) > V0[0][1] + DO || Math.max(c[j - 1], c[j + 1]) < V0[0][1] - DO) continue; for (const p of V0) { if (p[2] < 4 || p[2] >= L) continue; const K = Math.max(0, Math.min(1, ((p[0] - c[j - 2]) * X + (p[1] - c[j - 1]) * Z) / l2)); if (Math.hypot(c[j - 2] + X * K - p[0], c[j - 1] + Z * K - p[1]) < 1.5) L = p[2]; } } } }
    const V = V0.filter((p) => p[2] <= L + 0.01), n = V.length, A = 2.4 / sin; if (L < A + 4) continue;
    const T = []; for (const p of V) { T.push(p[2] <= A ? y - 0.06 : land.mosty ? land.mosty.ter(p[0], p[1]) : land.demGrid(p[0], p[1], 1, 2)[0]); if (dost()) { yield; t0 = performance.now(); } } const G = Math.max(SKLON, Math.abs(T[n - 1] - T[0]) / (L - A) * 1.05), H = []; if (G > 0.35) continue; // prudký svah z mapy výšok sa rovnomerným nájazdom nevyrieši
    for (let a = 0; a < n; a++) { if (V[a][2] <= A) { H.push(y - 0.06); continue; } let hi = -1e9, lo = 1e9; for (let b = 0; b < n; b++) { const e = G * Math.abs(V[a][2] - V[b][2]); if (T[b] - e > hi) hi = T[b] - e; if (T[b] + e < lo) lo = T[b] + e; } let v = (hi + lo) / 2; const e0 = G * (V[a][2] - A), e1 = G * (L - V[a][2]); v = Math.max(T[0] - e0, Math.min(T[0] + e0, v)); H.push(Math.max(T[n - 1] - e1, Math.min(T[n - 1] + e1, v))); }
    o.push([V, H, L, w]);
  }
  return o;
}
/** zapíše nájazdy do mriežky výšok; pod koľajou, na moste a pri budove sa nič nemení (stop) */
export function* zarezPriecesti(S, g, m, x0, z0, st, segs, stop) {
  if (!S.length) return; let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.5; const n = m * m, sh = new Float32Array(n), sv = new Float32Array(n), R = new Float32Array(n).fill(1e9); let je = false;
  for (const [V, H, L, w] of S) { const FL = w + 0.7 + st * 0.6, D = FL + 9, B = new Map(); for (let v = 1; v < V.length; v++) {
    if (dost()) { yield; t0 = performance.now(); }
    const [ax, az, pa] = V[v - 1], [bx, bz, pb] = V[v], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9; for (let j = Math.max(0, Math.ceil((Math.min(az, bz) - D - z0) / st)); j <= Math.min(m - 1, Math.floor((Math.max(az, bz) + D - z0) / st)); j++) for (let i = Math.max(0, Math.ceil((Math.min(ax, bx) - D - x0) / st)); i <= Math.min(m - 1, Math.floor((Math.max(ax, bx) + D - x0) / st)); i++) {
      const x = x0 + i * st, z = z0 + j * st, k = ((x - ax) * dx + (z - az) * dz) / l2; if ((v === 1 && k < 0) || (v === V.length - 1 && k > 1)) continue; const K = Math.max(0, Math.min(1, k)), d = Math.hypot(ax + dx * K - x, az + dz * K - z), q = j * m + i, b = B.get(q); if (d > D || (b && b[0] <= d)) continue; const p = pa + (pb - pa) * K; B.set(q, [d, H[v - 1] + (H[v] - H[v - 1]) * K, p, 1 - doStratena(p, L - Math.min(8, L * 0.4), L)]);
    } }
    for (const [q, [d, h, p, f]] of B) { const r = Math.max(0, d - FL), W = 1 / (1 + p) / (1 + r * r), e = r * 0.9 + Math.max(0, r - 5) * 1.5, t = Math.max(h - e, Math.min(h + e, g[q])); sh[q] += W; sv[q] += W * (g[q] + (t - g[q]) * f); if (r < R[q]) R[q] = r; je = true; } }
  if (!je) return; const T = segs.filter((s) => s[6] !== 2);
  for (let q = 0; q < n; q++) { if (!sh[q]) continue; const v = sv[q] / sh[q]; if (Math.abs(v - g[q]) < 0.01) continue; if (dost()) { yield; t0 = performance.now(); } const x = x0 + (q % m) * st, z = z0 + Math.floor(q / m) * st; if (T.some((s) => { if (Math.min(s[0], s[2]) > x + 5 || Math.max(s[0], s[2]) < x - 5 || Math.min(s[1], s[3]) > z + 5 || Math.max(s[1], s[3]) < z - 5) return false; const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z) < 4; }) || stop(x, z)) continue; g[q] = v; }
}
