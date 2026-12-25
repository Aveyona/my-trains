// Cesty zarezané do svahu: vozovka je naprieč vodorovná, na hornej strane zárez, na dolnej násyp.
// Výška cesty je priemer terénu okolo osi, pri trati prispôsobený jej násypu alebo zárezu tak, aby celá šírka cesty ostala vodorovná.
// Závisí len od miesta, preto na seba nadväzujú štvorce, dlaždice aj križovatky.
import { ROADS, sirka } from './paint.js';
import { GROUND_Y } from './nature.js';

const KROK = 8, DOSAH = 15;
const autom = (f) => f.t === 2 && !f.b && !f.pe && ROADS[f.c] >= 4;

/** pri trati: svah násypu či zárezu sa začína pri štrku (4,7 m) a končí na kraji cesty, nie pod ňou */
function priTrati(segs, x, z, h, w) {
  const R = w + 2.2; let lo = -1e9, hi = 1e9, bd = 1e9, by = 0;
  for (const s of segs) { if (s[6]) continue; const dx = s[2] - s[0], dz = s[3] - s[1], k = Math.max(0, Math.min(1, ((x - s[0]) * dx + (z - s[1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(s[0] + dx * k - x, s[1] + dz * k - z); if (d > 32) continue; const y = s[4] + (s[5] - s[4]) * k + GROUND_Y, e = Math.max(0, d - 4.7 - R) / 1.75; if (y - e > lo) lo = y - e; if (y + e < hi) hi = y + e; if (d < bd) { bd = d; by = y; } }
  return lo > hi ? (bd < 4.7 + R ? by : (lo + hi) / 2) : h < lo ? lo : h > hi ? hi : h;
}

/** úseky ciest v štvorci s okrajom: [x0, z0, y0, x1, z1, y1, polovica šírky]; o.sklon = najväčší rozdiel výšok medzi okrajmi vozovky */
export function useky(land, tiles, ox, oz, C) {
  const o = []; o.sklon = 0; const R = DOSAH + 6, vn = (x, z) => x > ox - R && x < ox + C + R && z > oz - R && z < oz + C + R;
  const T = land.segs(ox - 45, oz - 45, ox + C + 45, oz + C + 45), VA = [1, 3, 4, 3, 1]; // váhy priemeru, dosah 16 m
  const vys = (p, w) => { if (p[2] === null) { const g = land.demGrid(p[0] - 16, p[1] - 16, 8, 5); let s = 0; for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) s += g[j * 5 + i] * VA[i] * VA[j]; p[2] = priTrati(T, p[0], p[1], s / 144, w); } return p[2]; };
  for (const t of tiles) for (const f of t.transportation || []) {
    if (!autom(f) || f.x1 < ox - R || f.x0 > ox + C + R || f.z1 < oz - R || f.z0 > oz + C + R) continue; const w = sirka(f) / 2;
    if (!f.os) f.os = f.r.map((r) => { const P = [[r[0], r[1], null]]; for (let i = 2; i < r.length; i += 2) { const dx = r[i] - r[i - 2], dz = r[i + 1] - r[i - 1], n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / KROK)); for (let k = 1; k <= n; k++) P.push([r[i - 2] + dx * k / n, r[i - 1] + dz * k / n, null]); } return P; });
    for (const P of f.os) for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; if (!vn(a[0], a[1]) && !vn(b[0], b[1])) continue; o.push([a[0], a[1], vys(a, w), b[0], b[1], vys(b, w), w]);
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
