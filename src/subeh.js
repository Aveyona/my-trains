// Mosty, po ktorých ide vlak aj cesta alebo chodník (cez Váh pri Púchove, služobné lávky): mapa má ich osi tak blízko, že by vozovka ležala na koľaji.
// Cesta sa na moste odsunie vedľa krajnej koľaje, na koncoch mosta sa plynule vráti do pôvodnej polohy.
import { ROADS } from './paint.js';

const KROK = 8, NAB = 14, kraj = (w) => (w >= 6.5 ? 0.9 : w >= 4 ? 0.45 : 0.15), hl = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

/** posunie koniec e čiary r o (dx, dz), posun sa do 40 m plynule stratí */
function prisun(r, e, dx, dz) {
  const P = []; for (let i = 0; i < r.length; i += 2) { if (i) { const x = r[i - 2], z = r[i - 1], n = Math.ceil(Math.hypot(r[i] - x, r[i + 1] - z) / KROK); for (let k = 1; k < n; k++) P.push([x + (r[i] - x) * k / n, z + (r[i + 1] - z) * k / n]); } P.push([r[i], r[i + 1]]); }
  if (e) P.reverse(); let l = 0; const L = P.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0), 0), D = Math.min(40, L); const Q = P.map((p, i) => { if (i) l += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]); const t = 1 - hl(l / Math.max(1, D)); return [p[0] + dx * t, p[1] + dz * t]; }); if (e) Q.reverse(); return new Float32Array(Q.flat());
}
/** a = útvary vrstvy transportation v dlaždici, vnutri(x, z) = bod je v dlaždici, nie v jej presahu */
export function odsunOdKolaji(a, vnutri) {
  const K = a.filter((f) => f.t === 2 && f.b === 'bridge' && f.c === 'rail'); if (!K.length) return;
  const M = a.filter((f) => f.t === 2 && f.b === 'bridge' && ROADS[f.c] && ROADS[f.c] < 8), konce = M.flatMap((f) => f.r.flatMap((r) => [[r[0], r[1], r], [r[r.length - 2], r[r.length - 1], r]]));
  for (const f of M) {
    const w = ROADS[f.c], W = w / 2 + kraj(w) + (w >= 4 ? 0.55 : 0.2), D = W + 2.1, L = K.filter((k) => (k.v || 0) >= (f.v || 0) && k.x1 > f.x0 - D && k.x0 < f.x1 + D && k.z1 > f.z0 - D && k.z0 < f.z1 + D); if (!L.length) continue;
    let zmena = false; const nove = f.r.map((r) => {
      const P = []; for (let i = 0; i < r.length; i += 2) { if (i) { const x = r[i - 2], z = r[i - 1], n = Math.ceil(Math.hypot(r[i] - x, r[i + 1] - z) / KROK); for (let k = 1; k < n; k++) P.push([x + (r[i] - x) * k / n, z + (r[i + 1] - z) * k / n]); } P.push([r[i], r[i + 1]]); }
      const S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const dl = S[S.length - 1];
      // koľaje v smere cesty: odstup od osi cesty so znamienkom
      const N = P.map((p, i) => { const q = P[Math.max(0, i - 1)], e = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(e[0] - q[0], e[1] - q[1]) || 1; return [-(e[1] - q[1]) / l, (e[0] - q[0]) / l]; });
      const O = P.map((p, i) => { const [nx, nz] = N[i], o = []; for (const k of L) for (const g of k.r) for (let j = 2; j < g.length; j += 2) { const dx = g[j] - g[j - 2], dz = g[j + 1] - g[j - 1], m = Math.hypot(dx, dz); if (m < 0.01 || Math.abs(dx * nx + dz * nz) > 0.26 * m) continue; const u = ((p[0] - g[j - 2]) * dx + (p[1] - g[j - 1]) * dz) / (m * m); if (u < -0.02 || u > 1.02) continue; const s = (g[j - 2] + dx * u - p[0]) * nx + (g[j - 1] + dz * u - p[1]) * nz; if (Math.abs(s) < 14) o.push(s); } return o; });
      const zle = O.filter((o) => o.some((s) => Math.abs(s) < D)).length; if (zle < 3 || zle < P.length * 0.4) return r; // cesta trať len križuje
      // strana, na ktorej treba menší posun na celom moste
      const po = (o, sg) => { if (!o.length) return 0; let v = 0; for (const s of [...o].sort((x, y) => (x - y) * sg)) if ((s - v) * sg < D && (v - s) * sg < D) v = s + sg * D; return v; };
      const A = O.map((o) => po(o, 1)), B = O.map((o) => po(o, -1)), q = (X) => X.reduce((m, v) => Math.max(m, Math.abs(v)), 0), U = q(A) <= q(B) ? A : B; if (q(U) > 12) return r;
      // koniec, na ktorý nadväzuje ďalší most, alebo koniec dlaždice sa do pôvodnej polohy nevracia
      const volny = (x, z) => vnutri(x, z) && !konce.some((k) => k[2] !== r && Math.hypot(k[0] - x, k[1] - z) < 0.6), a0 = volny(P[0][0], P[0][1]), a1 = volny(P[P.length - 1][0], P[P.length - 1][1]);
      zmena = true;
      // cesta, ktorá na most nadväzuje, sa prisunie k jeho novému koncu; bez nej sa k starému koncu vráti most
      const suv = (i) => { const X = P[i][0], Z = P[i][1]; if (!vnutri(X, Z) || Math.abs(U[i]) < 0.05) return false; const C = []; for (const c of a) if (c.t === 2 && c !== f && !c.b && ROADS[c.c]) c.r.forEach((g, j) => { for (const e of [0, 1]) if (Math.hypot(g[e ? g.length - 2 : 0] - X, g[e ? g.length - 1 : 1] - Z) < 0.6) C.push([c, j, e]); }); if (!C.length) return false; for (const [c, j, e] of C) { c.r[j] = prisun(c.r[j], e, N[i][0] * U[i], N[i][1] * U[i]); c.x0 -= 12; c.x1 += 12; c.z0 -= 12; c.z1 += 12; } return true; };
      const n1 = P.length - 1, z0 = a0 && !suv(0), z1 = a1 && !suv(n1); const o = new Float32Array(P.length * 2); P.forEach((p, i) => { const t = U[i] * (z0 ? hl(S[i] / NAB) : 1) * (z1 ? hl((dl - S[i]) / NAB) : 1); o[2 * i] = p[0] + N[i][0] * t; o[2 * i + 1] = p[1] + N[i][1] * t; }); return o;
    });
    if (zmena) { f.r = nove; f.x0 -= 12; f.x1 += 12; f.z0 -= 12; f.z1 += 12; }
  }
}
