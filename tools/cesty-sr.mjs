// Hlavné cesty Slovenska z OpenStreetMap (dlaždice OpenFreeMap, schéma OpenMapTiles) a stanovištia taxíkov pri staniciach.
//   node tools/cesty-sr.mjs [priečinok na stiahnuté dlaždice]   (prvý raz asi dve minúty, potom číta z priečinka)
// Vyrobí:
//   assets/cesty-sr.json   sieť na jazdenie a hľadanie trasy (src/auto.js), hra ju načíta až po nasadnutí do auta; potom spustiť tools/cesty-kusky.mjs, hra číta až jeho súbory (assets/cesty)
//     { v, zdroj, T: [triedy], N: [lon, lat, …] uzly ×1e5 rozdielovo, E: [[uzol a, uzol b, trieda, jednosmerná 0|1, tunel 0|1, číslo cesty (index do R, -1), [dlon, dlat, …] body medzi uzlami ×1e5 rozdielovo od a]], R: ["D1", "18", …] }
//   assets/auto-stanice.json  { "Názov stanice": { t: [lon, lat] stanovište taxíkov do 260 m, p: [lon, lat, …] najviac tri parkoviská do 220 m } }
import fs from 'node:fs';
import path from 'node:path';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';

const DIR = process.argv[2] || '/tmp/cesty-sr', KOREN = path.resolve(import.meta.dirname, '..'), ZDROJ = '© OpenStreetMap contributors, ODbL'; fs.mkdirSync(DIR, { recursive: true });
const TR = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], VZ = (a, b) => Math.hypot((a[0] - b[0]) * 73.2, (a[1] - b[1]) * 111.2) * 1000;
const tx = (lo, z) => (lo + 180) / 360 * 2 ** z, ty = (la, z) => (1 - Math.asinh(Math.tan(la * Math.PI / 180)) / Math.PI) / 2 * 2 ** z, lon = (x, z) => x / 2 ** z * 360 - 180, lat = (y, z) => Math.atan(Math.sinh(Math.PI * (1 - 2 * y / 2 ** z))) * 180 / Math.PI;
const sr = JSON.parse(fs.readFileSync(KOREN + '/assets/siet/index.json', 'utf8')), zoz = sr.st;
let url = ''; const adresa = async () => url || (url = (await (await fetch('https://tiles.openfreemap.org/planet')).json()).tiles[0]);
async function dlaz(z, x, y) {
  const f = `${DIR}/${z}-${x}-${y}.pbf`; if (!fs.existsSync(f)) { const u = (await adresa()).replace('{z}', z).replace('{x}', x).replace('{y}', y); for (let i = 0; ; i++) { try { const r = await fetch(u); if (!r.ok && r.status !== 404) throw new Error(r.status); fs.writeFileSync(f, r.ok ? Buffer.from(await r.arrayBuffer()) : ''); break; } catch (e) { if (i > 4) throw e; await new Promise((q) => setTimeout(q, 1500 * (i + 1))); } } }
  const b = fs.readFileSync(f); return b.length ? new VectorTile(new Pbf(b)) : null;
}
async function naraz(L, n, f) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < L.length) await f(L[i++]); })); }

// ---------------------------------------------------------------- hranica: obrys z mapy (OSM boundary, admin_level 2) je po častiach, stačí pás okolo staníc a ciest
const st = zoz.map((q) => ({ n: q[0], lo: q[1] / 1e7, la: q[2] / 1e7 }));
const Z = 12, D = []; for (let x = Math.floor(tx(16.83, Z)); x <= Math.floor(tx(22.57, Z)); x++) for (let y = Math.floor(ty(49.62, Z)); y <= Math.floor(ty(47.73, Z)); y++) if (st.some((s) => VZ([s.lo, s.la], [lon(x + 0.5, Z), lat(y + 0.5, Z)]) < 26000)) D.push([x, y]);
console.log('staníc', st.length, 'dlaždíc', D.length);

// ---------------------------------------------------------------- čiary: rez presne na hrane dlaždice, aby sa susedné spojili
const L = []; const rez = (P, E) => { // časti čiary vnútri štvorca 0…E
  const o = []; let c = null; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dx = b.x - a.x, dy = b.y - a.y; let t0 = 0, t1 = 1, ok = true; for (const [p, q] of [[-dx, a.x], [dx, E - a.x], [-dy, a.y], [dy, E - a.y]]) { if (!p) { if (q < 0) ok = false; continue; } const r = q / p; if (p < 0) t0 = Math.max(t0, r); else t1 = Math.min(t1, r); } if (!ok || t0 >= t1) { c = null; continue; } const A = [a.x + dx * t0, a.y + dy * t0], B = [a.x + dx * t1, a.y + dy * t1]; if (!c || t0 > 0) o.push(c = [A]); c.push(B); if (t1 < 1) c = null; } return o; };
let n = 0; await naraz(D, 10, async ([x, y]) => {
  const t = await dlaz(Z, x, y), l = t && t.layers.transportation; if (++n % 200 === 0) console.log(n); if (!l) return; const E = l.extent, M = [], nl = t.layers.transportation_name;
  if (nl) for (let i = 0; i < nl.length; i++) { const f = nl.feature(i), p = f.properties; if (!p.ref || !TR.includes(p.class)) continue; for (const g of f.loadGeometry()) M.push([p.class, String(p.ref).split(';')[0].trim(), g]); }
  const cislo = (c, P) => { const m = P[P.length >> 1]; let b = '', d = 25; for (const [k, r, g] of M) if (k === c) for (let i = 1; i < g.length; i++) { const a = g[i - 1], q = g[i], dx = q.x - a.x, dy = q.y - a.y, u = Math.max(0, Math.min(1, ((m[0] - a.x) * dx + (m[1] - a.y) * dy) / (dx * dx + dy * dy || 1))), e = Math.hypot(a.x + dx * u - m[0], a.y + dy * u - m[1]); if (e < d) { d = e; b = r; } } return b; };
  for (let i = 0; i < l.length; i++) { const f = l.feature(i), p = f.properties, k = TR.indexOf(p.class); if (k < 0 || f.type !== 2 || p.access === 'no') continue; for (const g of f.loadGeometry()) for (const P of rez(g, E)) { if (P.length < 2) continue; let o = Math.sign(p.oneway || 0); if (o < 0) { P.reverse(); o = 1; } L.push({ k, o, t: p.brunnel === 'tunnel' ? 1 : 0, r: p.ramp ? '' : cislo(p.class, P), ra: p.ramp ? 1 : 0, P: P.map(([a, b]) => [lon(x + a / E, Z), lat(y + b / E, Z)]) }); } }
});
console.log('čiar', L.length);

// ---------------------------------------------------------------- odbočky: mapa v tomto priblížení vynecháva body, koniec cesty preto často leží na inej ceste bez spoločného bodu; tam sa bod doplní
{
  const G = new Map(), kr = 0.002, bu = (a, b) => Math.floor(a / kr) + ',' + Math.floor(b / kr); L.forEach((l, li) => { for (let i = 1; i < l.P.length; i++) { const a = l.P[i - 1], b = l.P[i], n = Math.ceil(Math.max(Math.abs(a[0] - b[0]), Math.abs(a[1] - b[1])) / kr) + 1; const bol = new Set(); for (let q = 0; q <= n; q++) { const k = bu(a[0] + (b[0] - a[0]) * q / n, a[1] + (b[1] - a[1]) * q / n); if (bol.has(k)) continue; bol.add(k); if (!G.has(k)) G.set(k, []); G.get(k).push([li, i]); } } });
  const V = new Map(); let d = 0, z = 0; L.forEach((l, li) => { for (const p of [l.P[0], l.P[l.P.length - 1]]) { const bol = new Set(), a = Math.floor(p[0] / kr), b = Math.floor(p[1] / kr); let n0 = null, D = 9; for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) for (const [m, n] of G.get(i + ',' + j) || []) { if (m === li || bol.has(m + ':' + n)) continue; bol.add(m + ':' + n); const A = L[m].P[n - 1], B = L[m].P[n], x = (B[0] - A[0]) * 73200, y = (B[1] - A[1]) * 111200, u = (p[0] - A[0]) * 73200, v = (p[1] - A[1]) * 111200, t = Math.max(0, Math.min(1, (u * x + v * y) / (x * x + y * y || 1))), e = Math.hypot(u - x * t, v - y * t); if (e < D) { D = e; n0 = { m, n, t, A, B }; } }
    if (!n0) continue; const { m, n, t, A, B } = n0, W = VZ(A, p) < VZ(B, p) ? A : B; if (VZ(W, p) < 6) { if (W[0] !== p[0] || W[1] !== p[1]) { p[0] = W[0]; p[1] = W[1]; z++; } } else { const k = m + ':' + n; if (!V.has(k)) V.set(k, []); V.get(k).push([t, p]); } } });
  for (const [k, Q] of [...V].sort((a, b) => b[0].split(':')[1] - a[0].split(':')[1])) { const [m, n] = k.split(':').map(Number); Q.sort((a, b) => a[0] - b[0]); const o = []; for (const [, p] of Q) if (!o.length || VZ(o[o.length - 1], p) > 1) o.push([...p]); L[m].P.splice(n, 0, ...o); d += o.length; } console.log('doplnených odbočiek', d, 'posunutých koncov', z);
}

// ---------------------------------------------------------------- uzly: spoločné vrcholy; na hranách dlaždíc sa spoja body do 6 m
const kl = (p) => Math.round(p[0] * 1e5 / 2) + ',' + Math.round(p[1] * 1e5 / 2), U = []; const mr = new Map(), najdi = (p) => { const a = Math.round(p[0] * 1e4), b = Math.round(p[1] * 1e4); let m = 6, o = -1; for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) for (const q of mr.get(i + ',' + j) || []) { const d = VZ(U[q], p); if (d < m) { m = d; o = q; } } if (o < 0) { o = U.length; U.push(p); const k = a + ',' + b; if (!mr.has(k)) mr.set(k, []); mr.get(k).push(o); } return o; };
const poc = new Map(); for (const l of L) l.P.forEach((p, i) => { const k = kl(p); poc.set(k, (poc.get(k) || 0) + (i === 0 || i === l.P.length - 1 ? 5 : 1)); });
let H = []; for (const l of L) { let a = 0; for (let i = 1; i < l.P.length; i++) { if (i < l.P.length - 1 && poc.get(kl(l.P[i])) < 2) continue; const Q = l.P.slice(a, i + 1), u = najdi(Q[0]), v = najdi(Q[Q.length - 1]); a = i; if (u !== v || Q.length > 3) H.push({ u, v, k: l.k, o: l.o, t: l.t, r: l.r, ra: l.ra, P: Q }); } }
// čo sa stretáva v dvojici rovnakých ciest, sa spojí do jednej
const st2 = U.map(() => []); H.forEach((h) => { st2[h.u].push(h); st2[h.v].push(h); });
for (let i = 0; i < U.length; i++) { const S = st2[i]; if (S.length !== 2 || S[0] === S[1]) continue; let [a, b] = S; if (a.k !== b.k || a.o !== b.o || a.t !== b.t || a.ra !== b.ra || (a.r !== b.r && a.r && b.r)) continue; if (a.v !== i) { if (a.o) [a, b] = [b, a]; else { a.P.reverse(); [a.u, a.v] = [a.v, a.u]; } } if (a.v !== i) continue; if (b.u !== i) { if (b.o) continue; b.P.reverse(); [b.u, b.v] = [b.v, b.u]; } a.P.push(...b.P.slice(1)); a.r = a.r || b.r; a.v = b.v; b.zle = 1; const w = st2[b.v]; w[w.indexOf(b)] = a; S.length = 0; }
H = H.filter((h) => !h.zle);
const dp = (P, tol) => { if (P.length < 3) return P; let m = 0, k = 0; const a = P[0], b = P[P.length - 1], dx = (b[0] - a[0]) * 73.2, dy = (b[1] - a[1]) * 111.2, w = dx * dx + dy * dy || 1e-12; for (let i = 1; i < P.length - 1; i++) { const x = (P[i][0] - a[0]) * 73.2, y = (P[i][1] - a[1]) * 111.2, t = Math.max(0, Math.min(1, (x * dx + y * dy) / w)), d = Math.hypot(x - dx * t, y - dy * t) * 1000; if (d > m) { m = d; k = i; } } return m <= tol ? [a, b] : [...dp(P.slice(0, k + 1), tol).slice(0, -1), ...dp(P.slice(k), tol)]; };
const dlzka = (P) => P.reduce((s, p, i) => s + (i ? VZ(P[i - 1], p) : 0), 0);

// ---------------------------------------------------------------- najväčší súvislý celok
const su = U.map(() => []); H.forEach((h) => { su[h.u].push(h.v); su[h.v].push(h.u); }); const ko = new Int32Array(U.length).fill(-1); let naj = -1, nn = 0; for (let i = 0; i < U.length; i++) if (ko[i] < 0 && su[i].length) { const F = [i]; ko[i] = i; let m = 0; while (F.length) { m++; for (const w of su[F.pop()]) if (ko[w] < 0) { ko[w] = i; F.push(w); } } if (m > nn) { nn = m; naj = i; } }
const mimo = H.filter((h) => ko[h.u] !== naj); console.log('mimo celku km', Math.round(mimo.reduce((a, h) => a + dlzka(h.P), 0) / 1000)); H = H.filter((h) => ko[h.u] === naj);

const cis = new Map(), N = [], R = [], ir = new Map(), i5 = (v) => Math.round(v * 1e5); let px = 0, py = 0; const uz = (i) => { if (!cis.has(i)) { cis.set(i, cis.size); const a = i5(U[i][0]), b = i5(U[i][1]); N.push(a - px, b - py); px = a; py = b; } return cis.get(i); };
const E = H.map((h) => { const Q = dp([U[h.u], ...h.P.slice(1, -1), U[h.v]], 7), d = []; let x = i5(U[h.u][0]), y = i5(U[h.u][1]); for (const p of Q.slice(1, -1)) { const a = i5(p[0]), b = i5(p[1]); d.push(a - x, b - y); x = a; y = b; } if (h.r && !ir.has(h.r)) { ir.set(h.r, R.length); R.push(h.r); } return [uz(h.u), uz(h.v), h.k, h.o, h.t, h.r ? ir.get(h.r) : -1, d]; });
fs.writeFileSync(KOREN + '/assets/cesty-sr.json', JSON.stringify({ v: 1, zdroj: ZDROJ, T: TR, N, R, E }));
const km = TR.map((t, k) => t + ' ' + Math.round(H.filter((h) => h.k === k).reduce((a, h) => a + dlzka(h.P), 0) / 1000)); console.log('uzlov', cis.size, 'úsekov', E.length, 'km', km.join(', '));

// ---------------------------------------------------------------- taxíky: body z mapy pri staniciach (stanovište alebo parkovisko s názvom TAXI)
const T = {}, W = new Map(); for (const s of st) for (const [a, b] of [[0, 0], [260, 0], [-260, 0], [0, 260], [0, -260]]) { const x = Math.floor(tx(s.lo + a / 73200, 14)), y = Math.floor(ty(s.la + b / 111200, 14)), k = x + ',' + y; if (!W.has(k)) W.set(k, { x, y, S: new Set() }); W.get(k).S.add(s); }
console.log('dlaždíc pri staniciach', W.size); n = 0; await naraz([...W.values()], 10, async ({ x, y, S }) => { const t = await dlaz(14, x, y), l = t && t.layers.poi; if (++n % 400 === 0) console.log(n); if (!l) return; for (let i = 0; i < l.length; i++) { const f = l.feature(i), p = f.properties; const ta = p.subclass === 'taxi' || (p.class === 'parking' && /^taxi\b/i.test(p.name || '')); if (!ta && p.subclass !== 'parking') continue; const q = f.loadGeometry()[0][0], P = [lon(x + q.x / l.extent, 14), lat(y + q.y / l.extent, 14)]; for (const s of S) { const d = VZ(P, [s.lo, s.la]); if (ta ? d > 260 : d > 220) continue; const o = T[s.n] || (T[s.n] = { p: [] }), b = [+P[0].toFixed(6), +P[1].toFixed(6), d]; if (!ta) { if (!o.p.some((e) => e[0] === b[0] && e[1] === b[1])) o.p.push(b); } else if (!o.t || d < o.t[2]) o.t = b; } } });
for (const k in T) { const o = T[k]; if (o.t) o.t.length = 2; o.p = o.p.sort((a, b) => a[2] - b[2]).slice(0, 3).flatMap((q) => q.slice(0, 2)); if (!o.p.length) delete o.p; } fs.writeFileSync(KOREN + '/assets/auto-stanice.json', JSON.stringify(Object.fromEntries(Object.entries(T).sort()))); console.log('taxi', Object.values(T).filter((o) => o.t).length, 'parkovisko', Object.values(T).filter((o) => o.p).length); for (const f of ['cesty-sr', 'auto-stanice']) console.log(f, Math.round(fs.statSync(`${KOREN}/assets/${f}.json`).size / 1024) + ' kB');
