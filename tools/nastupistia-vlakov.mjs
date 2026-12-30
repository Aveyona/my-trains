// Opraví koľaje vlakov z poriadku v staniciach: node tools/nastupistia-vlakov.mjs [--len-suhrn]
// 1. Vlak s cestujúcimi, ktorý zastavuje pri koľaji bez nástupišťa, dostane inú koľaj tej istej stanice s nástupišťom, ak na ňu vedú výhybky a nestojí tam práve iný vlak.
// 2. Dva vlaky, ktoré idú kus cesty spojené (v poriadku majú tie isté časy), by v hre stáli v sebe. V tie dni ide spolu len dlhší, kratší dostane zvyšok trasy.
// Mení assets/grafikon.json a assets/trate.json, spúšťa sa po grafikon.py, tatry-poriadok.py a mimoriadne.py. Pred ním aj po ňom spustiť node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { kolajVlaku } from '../src/zastavenie.js';
const A = new URL('../assets/', import.meta.url), js = (f) => JSON.parse(readFileSync(new URL(f, A))), G = js('grafikon.json'), T = js('trate.json'), D = js('zastavenia.json'), ST = js('siet/index.json').st, KX = 73200, KY = 111200;
const E = []; for (const f of readdirSync(new URL('siet/', A))) if (f.endsWith('.json') && f !== 'index.json') { const d = js('siet/' + f); d.e.forEach((e, q) => { let l = 0; for (let k = 2; k < e.p.length; k += 2) l += Math.hypot(e.p[k] / 1e7 * KX, e.p[k + 1] / 1e7 * KY); E[d.g + q] = { l, m: e.m || 0, a: e.a || [], b: e.b || [] }; }); }
const dalej = (h) => ((h & 1 ? E[h >> 1].a : E[h >> 1].b) || []).filter((k) => E[k >> 1]), H = (u) => u.filter((_, i) => i > 1 && !(i & 1)), cestujuci = (t) => !/^(Pn|Sl|Mn|Lv)/.test(t[0]), meno = (s) => ST[s][0];
const spolu = (a, b) => { const x = G.cal[a], y = G.cal[b]; for (let i = 0; i < x.length; i++) if (parseInt(x[i], 16) & parseInt(y[i], 16)) return true; return false; };

// ---------------------------------------------------------------- spojené vlaky
const M = new Map(), P = new Map(); G.tr.forEach((q, i) => { const s = q[5]; for (let k = 0; k + 5 < s.length; k += 3) { const c = [s[k], s[k + 2], s[k + 3], s[k + 4]].join(); (M.get(c) || M.set(c, []).get(c)).push(i); } });
for (const l of M.values()) for (let a = 0; a < l.length; a++) for (let b = a + 1; b < l.length; b++) if (spolu(G.tr[l[a]][2], G.tr[l[b]][2])) P.set(l[a] + ',' + l[b], (P.get(l[a] + ',' + l[b]) || 0) + 1);
const kal = (c) => { let i = G.cal.indexOf(c); if (i < 0) i = G.cal.push(c) - 1; return i; }, bity = (x, y, f) => kal([...x].map((c, i) => f(parseInt(c, 16), parseInt(y[i], 16)).toString(16)).join('')), nove = [];
for (const [k, n] of P) {
  if (n < 2) continue; let [a, b] = k.split(',').map(Number); if (G.tr[a][5].length > G.tr[b][5].length) [a, b] = [b, a]; const t = G.tr[a], s = t[5], B = new Set(); for (let i = 0; i < G.tr[b][5].length; i += 3) B.add(G.tr[b][5][i]);
  const I = []; for (let i = 0; i < s.length / 3; i++) I.push(B.has(s[3 * i])); const z = I.indexOf(true), d = I.lastIndexOf(true), kon = I.length - 1; if (z > 0 && d < kon) { console.log('nerozdelené', t[0]); continue; }
  const ca = G.cal[t[2]], cb = G.cal[G.tr[b][2]]; for (const [x, y] of [[0, z], [d, kon]]) if (y > x) { const c = s.slice(3 * x, 3 * y + 3); nove.push([[t[0], t[1], bity(ca, cb, (p, q) => p & q), x ? meno(s[3 * x]) : t[3], y < kon ? meno(s[3 * y]) : t[4], c], T.t[a].slice(x, y)]); }
  t[2] = bity(ca, cb, (p, q) => p & ~q); console.log(`${t[0]} ide v spoločné dni s ${G.tr[b][0]}, sám už len ${d < kon ? meno(s[3 * d]) + ' – ' + t[4] : t[3] + ' – ' + meno(s[3 * z])}`);
}
if (nove.length) { const m = G.mim ?? G.tr.length; G.tr.splice(m, 0, ...nove.map((q) => q[0])); T.t.splice(m, 0, ...nove.map((q) => q[1])); if (G.mim !== undefined) G.mim += nove.length; }

// ---------------------------------------------------------------- koľaje bez nástupišťa
const NAST = new Map(); for (const e in D.k) for (const q of D.k[e]) if (q[2] && q[2][1] - q[2][0] >= 40 && Math.max(q[2][0], -q[2][1], 0) < 200) (NAST.get(q[0]) || NAST.set(q[0], []).get(q[0])).push([+e, q[1], Math.min(q[2][1], E[e].l - q[1]) - Math.max(q[2][0], -q[1]) >= 40]); // tretie = nástupište je pri samej hrane, nie až za výhybkou
const OBS = new Map(), obsad = (s, e, n, i) => { const Z = G.tr[i][5], k = s + ',' + e; (OBS.get(k) || OBS.set(k, []).get(k)).push([Z[3 * n + 1], Z[3 * n + 2], i]); }, volna = (s, e, n, i) => { const Z = G.tr[i][5]; return !(OBS.get(s + ',' + e) || []).some((q) => q[2] !== i && q[0] < Z[3 * n + 2] + 4 && q[1] + 4 > Z[3 * n + 1] && spolu(G.tr[q[2]][2], G.tr[i][2])); };
const koniec = (i, n) => { const u = T.u[T.t[i][n - 1]], v = T.u[T.t[i][n]]; return u ? u[u.length - 2] : v[2]; };
G.tr.forEach((t, i) => { for (let n = 0; n * 3 < t[5].length; n++) obsad(t[5][3 * n], koniec(i, n) >> 1, n, i); });
/** najlacnejšie cesty z hrany h; stare = hrany doterajšej cesty, po nej sa ide najradšej */
const cesty = (h, stare, lim) => { const C = new Map([[h, [0, 0, -1]]]), Q = [[0, h]]; while (Q.length) { let m = 0; for (let k = 1; k < Q.length; k++) if (Q[k][0] < Q[m][0]) m = k; const [c, x] = Q.splice(m, 1)[0], r = C.get(x); if (c > r[0]) continue; if (r[1] > lim) continue;
  for (const y of dalej(x)) { const l = E[y >> 1].l, w = c + l * (stare.has(y) ? 1 : E[y >> 1].m ? 1.3 : 1.6) + (stare.has(y) ? 0 : 15), o = C.get(y); if (!o || w < o[0]) { C.set(y, [w, r[1] + l, x]); Q.push([w, y]); } } } return C; };
const spat = (C, y) => { const o = []; for (let k = y; k !== -1; k = C.get(k)[2]) o.push(k); return o.reverse(); }, UI = new Map(T.u.map((u, j) => [JSON.stringify(u), j])), pridaj = (u) => { const k = JSON.stringify(u); if (!UI.has(k)) UI.set(k, T.u.push(u) - 1); return UI.get(k); };
const sled = (z, k, L) => [z, k, ...L.flatMap((h) => [h, Math.round(E[h >> 1].l)])], OKNO = 4000, SPOJ = new Map(), S = { bezNastupista: 0, skok: 0, opravene: 0 }, ost = new Map(), opr = new Map();
/** návrhy cesty cez koľaje s nástupišťom: [cena, hrana, nový príchod, nový odchod] */
const navrhy = (st, p, v) => {
  const kl = st + '|' + p + '|' + v; if (SPOJ.has(kl)) return SPOJ.get(kl); const o = []; SPOJ.set(kl, o); const u = T.u[p], w = T.u[v], X = u ? H(u) : [], Y = w ? H(w) : [];
  let a = X.length - 1, x = 0; while (a > 0 && x < OKNO) x += E[X[--a] >> 1].l; let b = 0; x = 0; while (b < Y.length - 1 && x < OKNO) x += E[Y[++b] >> 1].l; const stare = new Set([...X.slice(a), ...Y.slice(0, b + 1)]);
  const C = u && cesty(X[a], stare, OKNO + 3000), dl = (L) => L.reduce((q, k) => q + E[k >> 1].l, 0), raz = (L) => new Set(L.map((k) => k >> 1)).size === L.length, FF = new Map(), od = (g) => { if (!FF.has(g)) FF.set(g, cesty(g, stare, OKNO + 3000)); return FF.get(g); }, star = (u ? dl(X.slice(a)) : 0) + (w ? dl(Y.slice(0, b + 1)) : 0);
  for (const [e, s, pri] of NAST.get(st) || []) for (const h of [e * 2, e * 2 + 1]) for (const g of u && w ? [h, h ^ 1] : [h]) { // g = smer odchodu, h ^ 1 = vlak sa pri nástupišti otočí
    if (u && (!C.has(h) || (X.length > 1 && h === X[a]))) continue; const F = w && od(g); if (w && (!F.has(Y[b]) || (Y.length > 1 && g === Y[b]))) continue; const bod = Math.round(s / E[e].l * 1e4), P1 = u ? spat(C, h) : [], P2 = w ? spat(F, Y[b]) : [];
    const nov = dl(P1) + dl(P2); if (nov - star > 1500 || !raz(P1) || !raz(P2) || (g === h && u && w && !raz([...P1, ...P2.slice(1)]))) continue;
    o.push([(u ? C.get(h)[0] : 0) + (w ? F.get(Y[b])[0] : 0) + (g === h ? 0 : 3000) + (pri ? 0 : 5000), e, u && sled(u[0], bod, [...X.slice(0, a), ...P1]), w && sled(bod, w[1], [...P2, ...Y.slice(b + 1)]), pri]); }
  return o.sort((c, d) => c[0] - d[0]);
};
G.tr.forEach((t, i) => { if (!cestujuci(t)) return; const Z = t[5], R = T.t[i], kon = Z.length / 3 - 1; for (let n = 0; n <= kon; n++) {
  const st = Z[3 * n], e = koniec(i, n) >> 1, stoji = !n || n === kon || Z[3 * n + 2] > Z[3 * n + 1], q = n ? kolajVlaku(D, R[n - 1], R[n], e, st) : (D.k[e] || []).find((x) => x[0] === st); if (!stoji || !NAST.has(st)) continue; const uu = T.u[R[n - 1]], ww = n < kon && T.u[R[n]], skok = !!(uu && ww && uu[uu.length - 2] >> 1 !== ww[2] >> 1); if (q && q[2] && !skok) continue; S[skok ? 'skok' : 'bezNastupista']++; // skok = odchádza z inej koľaje, než na ktorú prišiel
  const r = navrhy(st, n ? R[n - 1] : -1, n < kon ? R[n] : -1).find((x) => (x[4] || skok) && volna(st, x[1], n, i)); const kde = (r ? opr : ost); kde.set(meno(st), (kde.get(meno(st)) || 0) + 1); if (!r) continue;
  if (n) R[n - 1] = pridaj(r[2]); if (n < kon) R[n] = pridaj(r[3]); obsad(st, r[1], n, i); S.opravene++; } });
const vyp = (m) => [...m].sort((a, b) => b[1] - a[1]).map((q) => q.join(' ')).join(', '); console.log(S, '\nopravené:', vyp(opr), '\nostáva:', vyp(ost));

// ---------------------------------------------------------------- koľajové úseky (rovnaký výpočet ako v grafikon.py): na jednokoľajke ich nesmú naraz použiť protiidúce vlaky
const usekyKolaji = () => {
  const O = new Map(), kor = (x) => { if (!O.has(x)) O.set(x, x); while (O.get(x) !== x) { O.set(x, O.get(O.get(x))); x = O.get(x); } return x; };
  for (const u of T.u) { const h = H(u); for (let k = 0; k + 1 < h.length; k++) { const a = h[k], b = h[k + 1]; if (dalej(a).length === 1 && dalej(b ^ 1).length === 1) O.set(kor(a >> 1), kor(b >> 1)); } }
  const DL = new Map(); for (const e of new Set(T.u.flatMap((u) => H(u).map((h) => h >> 1)))) DL.set(kor(e), (DL.get(kor(e)) || 0) + E[e].l); const C = new Map(), SM = new Map();
  return T.u.map((u) => { const h = H(u), L = u.filter((_, i) => i > 1 && i & 1), n = h.length - 1, zac = (h[0] & 1 ? 1 - u[0] / 1e4 : u[0] / 1e4) * L[0], kon = L.reduce((a, b) => a + b, 0) - (h[n] & 1 ? u[1] / 1e4 : 1 - u[1] / 1e4) * L[n], o = []; let x = 0;
    h.forEach((k, j) => { const a = Math.max(0, x - zac), b = Math.min(kon, x + L[j]) - zac, e = k >> 1, r = kor(e); x += L[j]; if (DL.get(r) < 250 || b <= a) return; if (!C.has(r)) C.set(r, C.size); const c = C.get(r), d = k & 1 ? 0 : 1, l = o[o.length - 1]; if (l && l[0] === c) { l[2] = b; if (!SM.has(e)) SM.set(e, l[3] ? d : 1 - d); return; } if (!SM.has(e)) SM.set(e, d); o.push([c, a, b, SM.get(e) === d ? 1 : 0]); });
    const m = Math.max(1, kon - zac); return o.flatMap((q) => [q[0] * 2 + q[3], Math.round(q[1] / m * 1000), Math.round(q[2] / m * 1000)]); });
};
const R1 = usekyKolaji(), mapa = new Map(); let ine = 0; T.r.forEach((r, j) => { const n = R1[j]; if (n.length !== r.length) return ine++; for (let k = 0; k < r.length; k += 3) { const a = mapa.get(r[k] >> 1); if (a === undefined) mapa.set(r[k] >> 1, n[k] >> 1); else if (a !== n[k] >> 1) return ine++; } }); console.log('sledy', T.r.length, '›', T.u.length, '| doterajšie s inými úsekmi', ine); T.r = R1;
if (!process.argv.includes('--len-suhrn')) for (const [f, d] of [['grafikon.json', G], ['trate.json', T]]) writeFileSync(new URL(f, A), JSON.stringify(d));
