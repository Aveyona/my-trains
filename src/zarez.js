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
  const lo = new Float32Array(m * m).fill(-1e9), hi = new Float32Array(m * m).fill(1e9), bd = new Float32Array(m * m).fill(1e9), by = new Float32Array(m * m);
  for (const [ax, az, ay, bx, bz, yb, w] of S) {
    const FL = w + 0.7 + st * 0.6, D = FL + DOSAH, dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9, i0 = Math.max(0, Math.ceil((Math.min(ax, bx) - D - x0) / st)), i1 = Math.min(m - 1, Math.floor((Math.max(ax, bx) + D - x0) / st)), j0 = Math.max(0, Math.ceil((Math.min(az, bz) - D - z0) / st)), j1 = Math.min(m - 1, Math.floor((Math.max(az, bz) + D - z0) / st));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = x0 + i * st, z = z0 + j * st, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)), d = Math.hypot(ax + dx * k - x, az + dz * k - z); if (d > D) continue;
      const q = j * m + i, y = ay + (yb - ay) * k, r = d - FL, e = r <= 0 ? 0 : r * 0.95 + Math.max(0, r - DOSAH * 0.6) * 2; if (d - FL < bd[q]) { bd[q] = d - FL; by[q] = y; } if (y - e > lo[q]) lo[q] = y - e; if (y + e < hi[q]) hi[q] = y + e;
    }
  }
  for (let q = 0; q < g.length; q++) { if (bd[q] > 1e8) continue; if (bd[q] <= 0) g[q] = by[q]; else if (lo[q] > hi[q]) g[q] = (lo[q] + hi[q]) / 2; else g[q] = Math.max(lo[q], Math.min(hi[q], g[q])); }
}

/** podjazdy sa zarežú ešte raz po násypoch trate: vozovka ostane rovná, svah násypu sa skončí na jej kraji; pod koľajou mimo mosta sa nič nemení */
export function zarezPodjazdy(S, g, m, x0, z0, st, segs) {
  const P = S.filter((s) => s[7]); if (!P.length) return; const T = segs.filter((s) => !s[6]), bd = new Float32Array(m * m).fill(1e9), by = new Float32Array(m * m);
  for (const [ax, az, ay, bx, bz, yb, w] of P) { const FL = w + 0.7 + st * 0.6, D = FL + 9, dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-9; for (let j = Math.max(0, Math.ceil((Math.min(az, bz) - D - z0) / st)); j <= Math.min(m - 1, Math.floor((Math.max(az, bz) + D - z0) / st)); j++) for (let i = Math.max(0, Math.ceil((Math.min(ax, bx) - D - x0) / st)); i <= Math.min(m - 1, Math.floor((Math.max(ax, bx) + D - x0) / st)); i++) { const x = x0 + i * st, z = z0 + j * st, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2)), d = Math.hypot(ax + dx * k - x, az + dz * k - z) - FL, q = j * m + i; if (d < bd[q]) { bd[q] = d; by[q] = ay + (yb - ay) * k; } } }
  for (let q = 0; q < g.length; q++) { const r = bd[q]; if (r > 9) continue; if (r <= 0) { g[q] = by[q]; continue; } const h = by[q] + r * 1.15; if (g[q] <= h) continue; const x = x0 + (q % m) * st, z = z0 + Math.floor(q / m) * st; if (T.some((s) => { const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z) < 3.4; })) continue; g[q] = h; }
}
