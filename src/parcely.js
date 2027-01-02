// Skutočné polia: hranice, plodina a smer riadkov podľa evidencie Hranice užívania (assets/parcely, vytvára tools/parcely.py).
// Kde údaje sú, nahrádzajú ornú pôdu z OpenStreetMap; tá ostáva len za hranicou štátu.
import { ZP } from './polia.js';
import { vnutri } from './world.js';
import ZOZNAM from './parcely-zoznam.json';
export const VER = 2; const MA = new Set(ZOZNAM);

/** načíta dlaždicu a prevedie ju na útvary v metroch hry */
export async function nacitajParcely(base, T, x, y) {
  if (!MA.has(x + '_' + y)) throw new Error('404'); const r = await fetch(`${base}${x}_${y}.json?v=${VER}`); if (!r.ok) throw new Error('HTTP ' + r.status); const d = await r.json(), X = (v) => (v / 1e5 - T.lon0) * T.kx, Z = (v) => (T.lat0 - v / 1e5) * T.ky; let [u, w] = d.o; const F = [];
  for (const [id, pl, an, ...R] of d.p) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const rs = R.map((a) => { const o = new Float32Array(a.length + 2); for (let i = 0; i < a.length; i += 2) { u += a[i]; w += a[i + 1]; const q = o[i] = X(u), s = o[i + 1] = Z(w); if (q < x0) x0 = q; if (q > x1) x1 = q; if (s < z0) z0 = s; if (s > z1) z1 = s; } o[a.length] = o[0]; o[a.length + 1] = o[1]; return o; });
    F.push({ t: 3, c: 'farmland', id, pl, an: an * Math.PI / 180, r: rs, x0, x1, z0, z1 });
  }
  return { F, C: d.c.map((a) => { const P = []; for (let i = 0; i < a.length; i += 2) P.push([X(a[i]), Z(a[i + 1])]); return P; }) };
}
/** polia v obdĺžniku; null = nič tu nevieme. o(f) = platí pole z mapy? */
export function polia(T, x0, z0, x1, z1) {
  const L = []; for (let a = Math.floor(T.tx(x0, ZP)); a <= Math.floor(T.tx(x1, ZP)); a++) for (let b = Math.floor(T.ty(z0, ZP)); b <= Math.floor(T.ty(z1, ZP)); b++) L.push(T.par(ZP, a, b));
  const M = L.filter((t) => t.ok === 1), S = new Set(), F = []; for (const t of M) for (const f of t.data.F) if (f.x1 > x0 && f.x0 < x1 && f.z1 > z0 && f.z0 < z1 && !S.has(f.id)) { S.add(f.id); F.push(f); }
  const k = new Map(M.map((t) => [t.x + '_' + t.y, t.data.C]));
  return { caka: L.some((t) => !t.ok), F, je: M.length > 0, osm: (f, x = (Math.max(f.x0, x0) + Math.min(f.x1, x1)) / 2, z = (Math.max(f.z0, z0) + Math.min(f.z1, z1)) / 2) => { const C = k.get(Math.floor(T.tx(x, ZP)) + '_' + Math.floor(T.ty(z, ZP))); return !C || C.some((P) => vnutri(P, x, z)); } };
}
