// Pripraví assets/zastavenia.json (kde má vlak v stanici stáť, popis v src/zastavenie.js): node tools/zastavenia.mjs [--len-suhrn]
// Pre každú staničnú koľaj prejde sieť na obe strany, nájde výhybky po námedzník, nástupište a hlavné návestidlá. Vypíše, koľko vlakov teraz a po novom prekáža na výhybkách.
// Spustiť znova po každej zmene assets/siet alebo assets/trate.json.
import { readFileSync, writeFileSync } from 'node:fs';
import { build } from 'esbuild';
import path from 'node:path';
const R = path.resolve(import.meta.dirname, '..'), js = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8'));
const mod = async (f) => { const o = await build({ entryPoints: [path.join(R, f)], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' }); return import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64')); };
const { Net } = await mod('src/net.js'), { miestoZastavenia } = await mod('src/zastavenie.js'), { doplnOdhad } = await mod('src/navestidla-odhad.js');
const idx = js('assets/siet/index.json'), net = new Net(idx, '', ''), KON = 800, NAM = 3.6, r1 = (x) => Math.round(x * 10) / 10;
net.setOrigin({ lat: 487000000, lon: 194000000 }); net.pridajTocne = () => {}; const PL = [], NAV = new Map();
const ODH = js('assets/navestidla-odhad.json');
for (const [nm] of idx.c) { const d = doplnOdhad(js(`assets/siet/${nm}.json`), ODH); net.add(d); PL.push(...d.pl); for (const q of d.sg) if (q[3] === 'm' && !q[4]) { if (!NAV.has(q[0])) NAV.set(q[0], []); NAV.get(q[0]).push([q[1] / 1e5, q[2]]); } }
const E = net.edges, dl = (e) => E[e].c[E[e].n - 1], sus = (k) => (net.links.get(k) || []).filter((q) => E[q >> 1]);
/** bod na hrane e vo vzdialenosti m od konca k (0 začiatok, 1 koniec) */
const od = (e, k, m) => { const L = dl(e), p = net.at(e, net.zc(e, k ? L - m : m), {}); return [p.x, p.z]; };
/** ako ďaleko od výhybky na konci a (k = hrana*2+koniec) je koľaj a po námedzník s koľajou b */
const namedznik = (a, b) => { const La = dl(a >> 1), Lb = dl(b >> 1), M = Math.min(La, 120), S = []; for (let m = 0; m <= Math.min(Lb, 125); m += 3) S.push(od(b >> 1, b & 1, m)); for (let m = 6; m < M; m += 3) { const p = od(a >> 1, a & 1, m); if (Math.min(...S.map((q) => Math.hypot(q[0] - p[0], q[1] - p[1]))) >= NAM) return m; } return M; };
/** z konca k ďalej čo najrovnejšie; vráti koniec susednej hrany, do ktorého sa vojde */
const rovno = (k) => { const L = sus(k); if (L.length < 2) return L[0]; const smer = (q) => { const a = od(q >> 1, q & 1, 0), b = od(q >> 1, q & 1, Math.min(15, dl(q >> 1))); return Math.atan2(b[1] - a[1], b[0] - a[0]); }, u = smer(k) + Math.PI; return L.map((q) => [Math.abs(Math.atan2(Math.sin(smer(q) - u), Math.cos(smer(q) - u))), q]).sort((a, b) => a[0] - b[0])[0][1]; };
const spoj = (B) => { const o = []; for (const q of B.sort((a, b) => a[0] - b[0])) { const l = o[o.length - 1]; if (l && q[0] - l[1] < 4) l[1] = Math.max(l[1], q[1]); else o.push([...q]); } return o; };
/** cesta od bodu s na hrane e: K = [[hrana, smer, kde začína]], dalej(koniec) = ďalšia hrana */
export function okolie(e, s, dalej) {
  const K = [[e, 1, -s]], B = [], N = [[], []];
  for (const sm of [1, -1]) { let k = e * 2 + (sm > 0 ? 1 : 0), x = sm > 0 ? dl(e) - s : s; for (let n = 0; n < 60 && x < KON; n++) {
    const q = dalej(k); if (q === undefined) { B.push(sm > 0 ? [x - 5, x + 900] : [-x - 900, 5 - x]); break; } // koniec koľaje
    const inde = sus(k).filter((c) => c !== q), sem = sus(q).filter((c) => c !== k); let za = 0, pred = 0; for (const c of inde) za = Math.max(za, namedznik(q, c)); for (const c of sem) pred = Math.max(pred, namedznik(k, c)); if (za || pred) B.push(sm > 0 ? [x - pred, x + za] : [-x - za, pred - x]);
    const f = q >> 1, L = dl(f), dir = (q & 1 ? -1 : 1) * sm; K.push([f, dir, sm > 0 ? x : -x - L]); x += L; k = q ^ 1; } }
  for (const [f, dir, a] of K) for (const [t, w] of NAV.get(f) || []) { const m = net.zc && t * dl(f), x = a + (dir > 0 ? m : dl(f) - m); if (Math.abs(x) < KON) N[w * dir > 0 ? 0 : 1].push(Math.round(x)); }
  return { K, B: spoj(B), N: N.map((q) => q.sort((a, b) => a - b)) };
}
// nástupištia podľa štvorcov 200 m
const PG = new Map(); for (const p of PL) { const q = net.pts(p.p); for (let i = 0; i + 3 < q.length; i += 2) for (const [a, b] of [[q[i], q[i + 2]], [q[i + 1], q[i + 3]]]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(L / 4)); for (let t = 0; t <= n; t++) { const x = a[0] + (b[0] - a[0]) * t / n, z = a[1] + (b[1] - a[1]) * t / n, k = Math.floor(x / 10) + ',' + Math.floor(z / 10); if (!PG.has(k)) PG.set(k, []); PG.get(k).push([x, z]); } } }
const priNast = (x, z) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const q of PG.get((Math.floor(x / 10) + a) + ',' + (Math.floor(z / 10) + b)) || []) if (Math.hypot(q[0] - x, q[1] - z) < 3.4) return true; return false; };
const nastupiste = (K) => { const X = []; for (const [f, dir, a] of K) for (let m = 0; m < dl(f); m += 4) { const x = a + (dir > 0 ? m : dl(f) - m); if (Math.abs(x) < 450) X.push([x, priNast(...od(f, 0, m))]); } X.sort((a, b) => a[0] - b[0]); const o = []; let l = null; for (const [x, j] of X) { if (!j) continue; if (l && x - l[1] < 14) l[1] = x; else o.push(l = [x, x]); } return o.filter((q) => q[1] - q[0] > 20).sort((a, b) => Math.max(a[0], -a[1], 0) - Math.max(b[0], -b[1], 0) || (b[1] - b[0]) - (a[1] - a[0]))[0] || null; };
const zaznam = (st, e, s, dalej) => { const o = okolie(e, s, dalej), P = nastupiste(o.K); return [st, r1(s), P ? P.map(Math.round) : 0, o.B.flatMap((q) => q.map(Math.round)), ...o.N]; };
const Z = {}; let n = 0; for (const [st, S] of net.stations.entries()) for (const q of S.on) { const s = q.s / E[q.e].len * dl(q.e); (Z[q.e] || (Z[q.e] = [])).push(zaznam(st, q.e, s, rovno)); n++; }
// porovnanie s vlakmi z poriadku po ich skutočnej ceste
const T = js('assets/trate.json'), G = js('assets/grafikon.json').tr, V = {}; const sled = (u) => { const o = []; for (let k = 2; k < u.length; k += 2) o.push(u[k]); return o; };
T.t.forEach((R0, i) => { for (let j = 0; j < R0.length; j++) { const kl = R0[j] + ',' + (R0[j + 1] ?? ''); (V[kl] || (V[kl] = { a: R0[j], b: R0[j + 1], st: G[i][5][3 * (j + 1)], n: 0 })).n++; } });
const TR = {}, bezN = new Map(), S = { zastaveni: 0, terazPrekaza: 0, poNovomPrekaza: 0, bezNastupista: 0, terazMimoNastupista: 0, poNovomMimoNastupista: 0 }, zle = []; for (const v of Object.values(V)) {
  const a = T.u[v.a], w = sled(a), z = w[w.length - 1], e = z >> 1, d = z & 1 ? -1 : 1, s = a[1] / 1e4 * dl(e), nx = v.b === undefined ? [] : sled(T.u[v.b]), M = new Map(), cely = nx[0] === z ? [...w, ...nx.slice(1)] : w; // k = hrana*2+opačne
  for (let i = 0; i + 1 < cely.length; i++) { const p = cely[i], q = cely[i + 1], von = (p >> 1) * 2 + (p & 1 ? 0 : 1), dnu = (q >> 1) * 2 + (q & 1 ? 1 : 0); M.set(von, dnu); M.set(dnu, von); } const skut = zaznam(v.st, e, s, (k) => M.get(k) ?? rovno(k)), q = (Z[e] || []).find((x) => x[0] === v.st);
  const prek = (h, L) => { for (let i = 0; i < skut[3].length; i += 2) { const [x, y] = d > 0 ? [skut[3][i], skut[3][i + 1]] : [-skut[3][i + 1], -skut[3][i]]; if (Math.min(h, y) - Math.max(h - L, x) > 1) return true; } return false; };
  const vyb = [60, 130, 200].some((L) => !q || prek(miestoZastavenia(q, d, L).celo + (q[1] - s) * d, L)) || (skut[2] && !(q && q[2])); if (vyb) TR[v.a + ',' + (v.b ?? '')] = skut; const R1 = vyb ? skut : q, mimo = (h, L) => { if (!skut[2]) return false; const [x, y] = d > 0 ? skut[2] : [-skut[2][1], -skut[2][0]]; return Math.max(0, Math.min(h, y) - Math.max(h - L, x)) < Math.min(L, y - x) - 8; };
  if (!skut[2]) bezN.set(idx.st[v.st][0], (bezN.get(idx.st[v.st][0]) || 0) + v.n);
  for (const L of [60, 130]) { S.zastaveni += v.n; if (!skut[2]) S.bezNastupista += v.n; if (prek(L / 2, L)) S.terazPrekaza += v.n; if (mimo(L / 2, L)) S.terazMimoNastupista += v.n; const o = miestoZastavenia(R1, d, L), h = o.celo + (R1[1] - s) * d; if (mimo(h, L)) S.poNovomMimoNastupista += v.n; if (prek(h, L)) { S.poNovomPrekaza += v.n; zle.push([v.n, idx.st[v.st]?.[0], L, e, d, o, JSON.stringify(skut)]); } }
}
console.log('staničných koľají', n, 'bez nástupišťa', Object.values(Z).flat().filter((q) => !q[2]).length, S); zle.sort((a, b) => b[0] - a[0]).slice(0, 14).forEach((q) => console.log(JSON.stringify(q).slice(0, 420)));
console.log('výnimiek podľa cesty', Object.keys(TR).length, '| vlaky na koľaji bez nástupišťa:', [...bezN].sort((a, b) => b[1] - a[1]).slice(0, 25).map((q) => q.join(' ')).join(', ')); // tabule Miesto zastavenia: pri koľajach s nástupišťom pre vlaky do 60, 130 a 200 m; rovnaké miesta sa spoja
const TAB = {}, TG = new Map(); let tab = 0; const uzJe = (e, m, d, v) => { const p = net.at(e, net.zc(e, m), {}), a = Math.floor(p.x / 40), b = Math.floor(p.z / 40); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of TG.get((a + i) + ',' + (b + j)) || []) { const x = p.x - q[0], z = p.z - q[1]; if ((q[2] * p.tx + q[3] * p.tz) * d > 0.9 && Math.abs(x * p.tz - z * p.tx) < 1.5 && Math.abs(x * p.tx + z * p.tz) < (v === q[4] ? 35 : 8)) return true; } const k = a + ',' + b; if (!TG.has(k)) TG.set(k, []); TG.get(k).push([p.x, p.z, p.tx * d, p.tz * d, v]); return false; }; for (const [st, S0] of net.stations.entries()) for (const { e } of S0.on) { const q = Z[e].find((x) => x[0] === st); if (!q || !q[2]) continue; const K = okolie(e, q[1], rovno).K; for (const d of [1, -1]) {
  const W = []; for (const L of [60, 130, 200]) { if (W.length && L > q[2][1] - q[2][0] + 30) break; const o = miestoZastavenia(q, d, L); if (!o.volny || !o.nast) continue; const l = W[W.length - 1]; if (l && Math.abs(l[0] - o.celo) < 10) W[W.length - 1] = [o.celo, L]; else W.push([o.celo, L]); }
  for (const [h, L] of W) { const x = h * d, k = K.find(([f, , a]) => x >= a && x <= a + dl(f)); if (!k) continue; const m = k[1] > 0 ? x - k[2] : dl(k[0]) - (x - k[2]); const v = W.length > 1 ? L : 0; if (uzJe(k[0], m, d * k[1], v)) continue; (TAB[k[0]] || (TAB[k[0]] = [])).push([r1(m), d * k[1], v]); tab++; } } }
console.log('tabúľ', tab);
if (!process.argv.includes('--len-suhrn')) { const t = JSON.stringify({ v: idx.uprava || '', k: Z, t: TR, m: TAB }); writeFileSync(path.join(R, 'assets/zastavenia.json'), t); console.log('zapísané', Math.round(t.length / 1024), 'kB'); }
if (process.env.STANICE) for (const n of process.env.STANICE.split(',')) { const i = idx.st.findIndex((s) => s[0] === n), L = Object.entries(Z).flatMap(([e, l]) => l.filter((q) => q[0] === i).map((q) => [e, q[2]])); console.log(n, 'koľají', L.length, 's nástupišťom', L.filter((q) => q[1]).map((q) => q[0] + ':' + q[1]).join(' '), '| nástupíšť v mape', PL.filter((p) => p.s === i).length, '| koľaje vlakov', JSON.stringify(Object.values(V).filter((v) => v.st === i).reduce((o, v) => { const w = sled(T.u[v.a]), e = w[w.length - 1] >> 1; o[e] = (o[e] || 0) + v.n; return o; }, {}))); }
