// Strechy domov podľa pôdorysu: obdĺžnik má sedlo alebo valbu, dom v tvare L, T či U krídla s vlastným hrebeňom,
// skosený dom strechu sledujúcu jeho okraj. Domy odrezané okrajom mapovej dlaždice sa nahradia celými zo susednej.
import { NIZSIE, tvarDomu } from './okraj.js';
const plocha = (P) => { let s = 0; for (let i = 0, j = P.length - 1; i < P.length; j = i++) s += P[j][0] * P[i][1] - P[i][0] * P[j][1]; return s / 2; };
export const vnutri = (P, x, z) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };
const body = (g) => { const P = []; for (let i = 0; i + 3 < g.length; i += 2) P.push([g[i], g[i + 1]]); return P; };

/** orezanie mnohouholníka na obdĺžnik */
function orez(P, x0, z0, x1, z1) {
  for (const [k, h, s] of [[0, x0, 1], [0, x1, -1], [1, z0, 1], [1, z1, -1]]) { const o = []; for (let i = 0; i < P.length; i++) { const a = P[(i + P.length - 1) % P.length], b = P[i], da = (a[k] - h) * s, db = (b[k] - h) * s; if ((da < 0) !== (db < 0)) { const t = da / (da - db); o.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } if (db >= 0) o.push(b); } P = o; if (P.length < 3) return []; }
  return P;
}

/** mapa má miestami jeden dom dvakrát alebo dva domy cez seba: menší z nich, ktorý má viac než polovicu pôdorysu vo väčšom a nie je vyšší, sa vynechá; prístavba, ktorá do väčšieho domu len zasahuje, ostane a je o kúsok nižšia, aby sa strechy neprekrývali */
function bezDvojitych(L) {
  const S = L.slice().sort((a, b) => a.x0 - b.x0), zle = new Set(), v = (f, x, z) => f.r.filter((q) => vnutri(body(q), x, z)).length % 2 === 1, pl = (f) => f.ps || (f.ps = Math.abs(plocha(body(f.r[0]))));
  for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length && S[j].x0 < S[i].x1 - 0.5; j++) { let a = S[i], b = S[j]; if (a.z0 > b.z1 - 0.5 || b.z0 > a.z1 - 0.5) continue; if (pl(a) < pl(b)) [a, b] = [b, a]; if (zle.has(a) || zle.has(b) || b.h > a.h + 4) continue;
    let n = 0, m = 0; for (let k = 0; k < 49; k++) { const x = b.x0 + (b.x1 - b.x0) * ((k % 7) + 0.5) / 7, z = b.z0 + (b.z1 - b.z0) * ((k / 7 | 0) + 0.5) / 7; if (v(b, x, z)) { n++; if (v(a, x, z)) m++; } } const k = n && m / n; if (k > 0.1 && k <= 0.5 && pl(b) >= 15) { NIZSIE.add(tvarDomu(b.r[0])); const A = a.h || 5; if (Math.abs(A - (b.h || 5)) < 0.8) b.h = Math.max(2.4, A - 0.8); continue; } if (k > 0.5 || (pl(b) < 15 && body(b.r[0]).some(([x, z], i, P) => { const q = P[(i + 1) % P.length]; return [0.2, 0.5, 0.8].some((e) => v(a, x + (q[0] - x) * e, z + (q[1] - z) * e)); }))) zle.add(b); /* tenký kúsok mriežka nezachytí */ }
  return zle.size ? L.filter((f) => !zle.has(f)) : L;
}

/** domy z dlaždíc bez dvojníkov: ts = [{ x, y, data }], T = mapové dlaždice; vráti [{ f, g, rez }], rez = dom rozdelený hranicou dlaždíc */
export function domyBezRezov(ts, T, Z, extra) {
  for (const t of ts) { if (t.data.dz) continue; const X0 = T.mx(t.x, Z), X1 = T.mx(t.x + 1, Z), Z0 = T.mz(t.y, Z), Z1 = T.mz(t.y + 1, Z), L = bezDvojitych((t.data.building || []).filter((f) => f.t === 3 && f.r[0].length > 7)), m = [1e9, -1e9, 1e9, -1e9]; for (const f of L) { m[0] = Math.min(m[0], f.x0); m[1] = Math.max(m[1], f.x1); m[2] = Math.min(m[2], f.z0); m[3] = Math.max(m[3], f.z1); }
    t.data.dz = { X0, X1, Z0, Z1, L: L.map((f) => ({ f, r: (m[0] < X0 - 0.5 && f.x0 < m[0] + 0.3) || (m[1] > X1 + 0.5 && f.x1 > m[1] - 0.3) || (m[2] < Z0 - 0.5 && f.z0 < m[2] + 0.3) || (m[3] > Z1 + 0.5 && f.z1 > m[3] - 0.3) })) }; }
  const BD = (extra && extra.bezDomov) || [], o = []; for (const t of ts) { const D = t.data.dz; for (const h of D.L) { const f = h.f; if (BD.length && BD.some(([x, z, r]) => Math.hypot((f.x0 + f.x1) / 2 - x, (f.z0 + f.z1) / 2 - z) < r)) continue; /* prístrešky a stánky, ktoré má okolie stanice ako vlastné objekty */ if (!h.r) { o.push({ f, g: f.r[0], rez: false }); continue; }
    if (h.o === undefined) { const P = orez(body(f.r[0]), D.X0, D.Z0, D.X1, D.Z1); h.o = Math.abs(plocha(P)) > 4 ? P : null; } if (!h.o) continue; // kúsok patrí celý susedovi
    const c = h.o.reduce((a, p) => [a[0] + p[0] / h.o.length, a[1] + p[1] / h.o.length], [0, 0]), q = h.o.find((p) => Math.abs(p[0] - D.X0) < 0.01 || Math.abs(p[0] - D.X1) < 0.01 || Math.abs(p[1] - D.Z0) < 0.01 || Math.abs(p[1] - D.Z1) < 0.01) || c, tx = q[0] + (c[0] - q[0]) * 0.05, tz = q[1] + (c[1] - q[1]) * 0.05;
    if (ts.some((s) => s !== t && s.data.dz.L.some((k) => !k.r && tx > k.f.x0 && tx < k.f.x1 && tz > k.f.z0 && tz < k.f.z1 && vnutri(body(k.f.r[0]), tx, tz)))) continue; // celý dom je v susednej dlaždici
    const g = h.o.concat([h.o[0]]).flat(), xs = h.o.map((p) => p[0]), zs = h.o.map((p) => p[1]); h.v = h.v || { f: { ...f, r: [g], x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) }, g, rez: true }; o.push(h.v); } }
  if (extra) for (const f of extra.building || []) if (f.t === 3) o.push({ f, g: f.r[0], rez: false });
  return o;
}

/** tvar strechy: { druh: 'obdlznik' | 'kridla' | 'okraj' | 'plocha', ux, uz, ... } */
export function tvarStrechy(g, n) {
  const P = []; for (let i = 0; i < n; i++) P.push([g[2 * i], g[2 * i + 1]]); const ar = Math.abs(plocha(P)); let naj = null;
  for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l < 1.5) continue; const ux = (b[0] - a[0]) / l, uz = (b[1] - a[1]) / l; let a0 = 1e9, a1 = -1e9, c0 = 1e9, c1 = -1e9; for (const p of P) { const u = p[0] * ux + p[1] * uz, c = -p[0] * uz + p[1] * ux; a0 = Math.min(a0, u); a1 = Math.max(a1, u); c0 = Math.min(c0, c); c1 = Math.max(c1, c); } const S = (a1 - a0) * (c1 - c0); if (!naj || S < naj.S - 0.01) naj = { S, ux, uz, a0, a1, c0, c1 }; }
  if (!naj) return { druh: 'plocha' }; if (ar / naj.S > 0.93) return { druh: 'obdlznik', ...naj };
  const { ux, uz } = naj, R = P.map((p) => [p[0] * ux + p[1] * uz, -p[0] * uz + p[1] * ux]), osi = (k) => { const v = R.map((p) => p[k]).sort((a, b) => a - b), o = []; for (const x of v) if (!o.length || x - o[o.length - 1] > 0.7) o.push(x); return o; }, A = osi(0), C = osi(1), na = A.length - 1, nc = C.length - 1;
  if (na > 0 && nc > 0 && na * nc <= 144) { // rozklad na obdĺžniky od najväčšieho
    const M = []; for (let i = 0; i < na; i++) { M.push([]); for (let j = 0; j < nc; j++) M[i].push(vnutri(R, (A[i] + A[i + 1]) / 2, (C[j] + C[j + 1]) / 2) ? 1 : 0); } const K = []; let sum = 0;
    for (let q = 0; q < 6; q++) { let b = null; for (let i = 0; i < na; i++) for (let j = 0; j < nc; j++) { let mj = nc; for (let k = i; k < na && M[k][j]; k++) { let e = j; while (e < mj && M[k][e]) e++; mj = e; if (mj <= j) break; const S = (A[k + 1] - A[i]) * (C[mj] - C[j]); if (!b || S > b.S) b = { S, i, j, k: k + 1, e: mj }; } } if (!b || b.S < ar * 0.03) break; for (let i = b.i; i < b.k; i++) for (let j = b.j; j < b.e; j++) M[i][j] = 0; K.push([A[b.i], A[b.k], C[b.j], C[b.e]]); sum += b.S; }
    if (K.length && sum / ar > 0.9 && sum / ar < 1.07) return { druh: K.length > 1 ? 'kridla' : 'obdlznik', ux, uz, a0: K[0][0], a1: K[0][1], c0: K[0][2], c1: K[0][3], K };
  }
  let plus = 0, minus = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], c = P[(i + 2) % n], q = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0]), l = Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.hypot(c[0] - b[0], c[1] - b[1]) || 1; if (q / l > 0.05) plus++; else if (q / l < -0.05) minus++; }
  return plus && minus ? { druh: 'plocha' } : { druh: 'okraj', ...naj };
}
