// Opraví koľaje vlakov z poriadku v staniciach: node tools/nastupistia-vlakov.mjs [--len-suhrn]
// 1. Vlak s cestujúcimi, ktorý zastavuje pri koľaji bez nástupišťa, dostane inú koľaj tej istej stanice s nástupišťom, ak na ňu vedú výhybky a nestojí tam práve iný vlak.
//    Vlaky s cestujúcimi stoja v každej svojej zastávke, aj keď má v poriadku jeden čas (casySkut v src/grafikon.js). Kde koľaj s nástupišťom obsadil nákladný vlak, ten dostane inú.
//    Žiadny vlak nesmie zo stanice odísť z inej koľaje, než na ktorú prišiel: v hre by poskočil. Keď sa nástupište nenájde, dostane aspoň súvislú cestu.
// 2. Dva vlaky, ktoré idú kus cesty spojené (v poriadku majú tie isté časy), by v hre stáli v sebe. V tie dni ide spolu len dlhší, kratší dostane zvyšok trasy.
// Mení assets/grafikon.json a assets/trate.json, spúšťa sa po grafikon.py, tatry-poriadok.py a mimoriadne.py. Pred ním aj po ňom spustiť node tools/zastavenia.mjs a zvýšiť VERZIA v src/zastavenie.js.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { kolajVlaku } from '../src/zastavenie.js';
const A = new URL('../assets/', import.meta.url), js = (f) => JSON.parse(readFileSync(new URL(f, A))), G = js('grafikon.json'), T = js('trate.json'), D = js('zastavenia.json'), ST = js('siet/index.json').st, KX = 73200, KY = 111200;
const E = []; for (const f of readdirSync(new URL('siet/', A))) if (f.endsWith('.json') && f !== 'index.json') { const d = js('siet/' + f); d.e.forEach((e, q) => { let l = 0; for (let k = 2; k < e.p.length; k += 2) l += Math.hypot(e.p[k] / 1e7 * KX, e.p[k + 1] / 1e7 * KY); E[d.g + q] = { l, m: e.m || 0, a: e.a || [], b: e.b || [], p: e.p }; }); }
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
const NAJKR = 24; // najkratšie nástupište, ktoré sa ráta; malé zastávky ho majú okolo 30 m
const NAST = new Map(), KOL = new Map(); for (const e in D.k) for (const q of D.k[e]) (KOL.get(q[0]) || KOL.set(q[0], []).get(q[0])).push([+e, q[1], false]);
 for (const e in D.k) for (const q of D.k[e]) if (q[2] && q[2][1] - q[2][0] >= NAJKR && Math.max(q[2][0], -q[2][1], 0) < 200) (NAST.get(q[0]) || NAST.set(q[0], []).get(q[0])).push([+e, q[1], Math.min(q[2][1], E[e].l - q[1]) - Math.max(q[2][0], -q[1]) >= NAJKR]); // tretie = nástupište je pri samej hrane, nie až za výhybkou
const OBS = new Map(), obsad = (s, e, n, i) => { const Z = G.tr[i][5], k = s + ',' + e; (OBS.get(k) || OBS.set(k, []).get(k)).push([Z[3 * n + 1], Z[3 * n + 2], i, n]); };
const koniec = (i, n) => { const u = T.u[T.t[i][n - 1]], v = T.u[T.t[i][n]]; return u ? u[u.length - 2] : v[2]; };
/** najlacnejšie cesty z hrany h; stare = hrany doterajšej cesty, po nej sa ide najradšej */
const cesty = (h, stare, lim) => { const C = new Map([[h, [0, 0, -1]]]), Q = [[0, h]]; while (Q.length) { let m = 0; for (let k = 1; k < Q.length; k++) if (Q[k][0] < Q[m][0]) m = k; const [c, x] = Q.splice(m, 1)[0], r = C.get(x); if (c > r[0]) continue; if (r[1] > lim) continue;
  for (const y of dalej(x)) { const l = E[y >> 1].l, w = c + l * (stare.has(y) ? 1 : E[y >> 1].m ? 1.3 : 1.6) + (stare.has(y) ? 0 : 15), o = C.get(y); if (!o || w < o[0]) { C.set(y, [w, r[1] + l, x]); Q.push([w, y]); } } } return C; };
const spat = (C, y) => { const o = []; for (let k = y; k !== -1; k = C.get(k)[2]) o.push(k); return o.reverse(); }, UI = new Map(T.u.map((u, j) => [JSON.stringify(u), j])), pridaj = (u) => { const k = JSON.stringify(u); if (!UI.has(k)) UI.set(k, T.u.push(u) - 1); return UI.get(k); };
const sled = (z, k, L) => [z, k, ...L.flatMap((h) => [h, Math.round(E[h >> 1].l)])], OKNO = 4000, SPOJ = new Map(), S = { stanicaBezNastupista: 0, bezNastupista: 0, skok: 0, opravene: 0, nakladne: 0 }, ost = new Map(), opr = new Map();

// Vymenené poradie zastávok: v zdroji sú Matejovce nad Hornádom pred Markušovcami, v skutočnosti ležia až za nimi (od Spišskej Novej Vsi) a vlak by medzi nimi išiel tam a späť. Časy ostávajú, vymenia sa názvy a cesta sa rozdelí nanovo.
{ const cis = (m) => ST.findIndex((q) => q[0] === m), [TE, MA, MT] = ['Teplička nad Hornádom', 'Markušovce', 'Matejovce nad Hornádom'].map(cis); let n = 0;
  G.tr.forEach((t, i) => { const Z = t[5], R = T.t[i]; for (let k = 0; 3 * k + 9 < Z.length; k++) { const [a, b, c] = [0, 3, 6].map((q) => Z[3 * k + q]), tam = a === TE && b === MT && c === MA, spa = Z[3 * k + 3] === MA && c === MT && Z[3 * k + 9] === TE; if (!tam && !spa) continue;
    const u = T.u[R[k]], w = T.u[R[k + 2]], ciel = w[w.length - 2], C = cesty(u[2], new Set([...H(u), ...H(w)]), 20000); if (!C.has(ciel)) { console.log('poradie sa nedá opraviť', t[0]); continue; } const L = spat(C, ciel), nast = (s) => { for (let q = 0; q < L.length; q++) { const z = (D.k[L[q] >> 1] || []).find((x) => x[0] === s && x[2]); if (z) return [q, Math.round(z[1] / E[L[q] >> 1].l * 1e4)]; } return null; };
    const p = nast(c), r = nast(b); if (!p || !r || p[0] > r[0]) { console.log('poradie sa nedá opraviť', t[0]); continue; } Z[3 * k + 3] = c; Z[3 * k + 6] = b; R[k] = pridaj(sled(u[0], p[1], L.slice(0, p[0] + 1))); R[k + 1] = pridaj(sled(p[1], r[1], L.slice(p[0], r[0] + 1))); R[k + 2] = pridaj(sled(r[1], w[1], L.slice(r[0]))); n++; } });
  if (n) console.log('opravené poradie Markušovce, Matejovce nad Hornádom:', n, 'vlakov'); }
G.tr.forEach((t, i) => { for (let n = 0; n * 3 < t[5].length; n++) obsad(t[5][3 * n], koniec(i, n) >> 1, n, i); });

/** návrhy cesty cez koľaje s nástupišťom, so vsetky cez každú koľaj stanice: [cena, hrana, nový príchod, nový odchod] */
const navrhy = (st, p, v, vsetky = false) => {
  const kl = st + '|' + p + '|' + v + '|' + vsetky; if (SPOJ.has(kl)) return SPOJ.get(kl); const o = []; SPOJ.set(kl, o); const u = T.u[p], w = T.u[v], X = u ? H(u) : [], Y = w ? H(w) : [];
  let a = X.length - 1, x = 0; while (a > 0 && x < OKNO) x += E[X[--a] >> 1].l; let b = 0; x = 0; while (b < Y.length - 1 && x < OKNO) x += E[Y[++b] >> 1].l; const stare = new Set([...X.slice(a), ...Y.slice(0, b + 1)]);
  const C = u && cesty(X[a], stare, OKNO + 3000), dl = (L) => L.reduce((q, k) => q + E[k >> 1].l, 0), raz = (L) => new Set(L.map((k) => k >> 1)).size === L.length, FF = new Map(), od = (g) => { if (!FF.has(g)) FF.set(g, cesty(g, stare, OKNO + 3000)); return FF.get(g); }, kus = (h, z, od) => (od === !(h & 1) ? 1 - z / 1e4 : z / 1e4) * E[h >> 1].l, star = (u ? dl(X.slice(a, -1)) + kus(X[X.length - 1], u[1], false) : 0) + (w ? dl(Y.slice(1, b + 1)) + kus(Y[0], w[0], true) : 0);
  for (const [e, s, pri] of (vsetky ? KOL : NAST).get(st) || []) for (const h of [e * 2, e * 2 + 1]) for (const g of u && w ? [h, h ^ 1] : [h]) { // g = smer odchodu, h ^ 1 = vlak sa pri nástupišti otočí
    if (u && (!C.has(h) || (X.length > 1 && h === X[a]))) continue; const F = w && od(g); if (w && (!F.has(Y[b]) || (Y.length > 1 && g === Y[b]))) continue; const bod = Math.round(s / E[e].l * 1e4), P1 = u ? spat(C, h) : [], P2 = w ? spat(F, Y[b]) : [];
    const nov = (u ? dl(P1.slice(0, -1)) + kus(h, bod, false) : 0) + (w ? dl(P2.slice(1)) + kus(g, bod, true) : 0); if (nov - star > 1500 || !raz(P1) || !raz(P2) || (g === h && u && w && !raz([...P1, ...P2.slice(1)]))) continue;
    o.push([(u ? C.get(h)[0] : 0) + (w ? F.get(Y[b])[0] : 0) + (g === h ? 0 : 3000) + (pri ? 0 : 5000), e, u && sled(u[0], bod, [...X.slice(0, a), ...P1]), w && sled(bod, w[1], [...P2, ...Y.slice(b + 1)]), pri]); }
  return o.sort((c, d) => c[0] - d[0]);
};
const vedie = (i, n) => { const Z = G.tr[i][5], R = T.t[i], kon = Z.length / 3 - 1; return [Z[3 * n], n ? R[n - 1] : -1, n < kon ? R[n] : -1]; }, zmen = (i, n, r) => { const R = T.t[i]; if (r[2]) R[n - 1] = pridaj(r[2]); if (r[3]) R[n] = pridaj(r[3]); obsad(G.tr[i][5][3 * n], r[1], n, i); };
/** kto stojí na koľaji e, keď tam má byť vlak i */
const brania = (s, e, n, i) => { const Z = G.tr[i][5]; return (OBS.get(s + ',' + e) || []).filter((q) => q[2] !== i && koniec(q[2], q[3]) >> 1 === e && q[0] < Z[3 * n + 2] + 4 && q[1] + 4 > Z[3 * n + 1] && spolu(G.tr[q[2]][2], G.tr[i][2])); };
/** nákladný vlak odíde z koľaje s nástupišťom na inú voľnú koľaj; vráti true, keď je koľaj potom voľná */
const uvolni = (s, e, n, i) => { const B = brania(s, e, n, i), M = []; if (!B.length) return true; for (const q of B) { if (cestujuci(G.tr[q[2]])) return false; const r = navrhy(...vedie(q[2], q[3]), true).find((x) => x[1] !== e && !brania(s, x[1], q[3], q[2]).length); if (!r) return false; M.push([q[2], q[3], r]); }
  if (new Set(M.map((q) => q[2][1])).size !== M.length) return false; for (const q of M) { zmen(...q); S.nakladne++; } return true; };
/** z tejto koľaje sa ďalej dostať nedá, ani cez iné: príchod sa požičia od vlaku, ktorý z predošlej stanice prišiel správne; predošlú stanicu potom opraví ďalší prechod */
const pozicaj = (i, n) => { const Z = G.tr[i][5], R = T.t[i], e = T.u[R[n]][2], z = T.u[R[n]][0]; if (!n || n * 3 + 3 >= Z.length) return false; const V = new Map(); G.tr.forEach((t, j) => { for (let k = 0; 3 * k + 3 < t[5].length; k++) { const a = t[5][3 * k], b = t[5][3 * k + 3], rov = a === Z[3 * n - 3] && b === Z[3 * n]; if (!rov && !(b === Z[3 * n - 3] && a === Z[3 * n])) continue; let u = T.u[T.t[j][k]]; if (!rov) u = [u[1], u[0], ...H(u).reverse().flatMap((h) => [h ^ 1, Math.round(E[h >> 1].l)])]; // protiidúci vlak tou istou cestou späť
    if (u[1] === z && u[u.length - 2] === e) { const q = pridaj(u); V.set(q, (V.get(q) || 0) + 1); } } });
  for (const [x] of [...V].sort((a, b) => b[1] - a[1])) { if (n > 1 && !navrhy(Z[3 * n - 3], R[n - 2], x, !cestujuci(G.tr[i])).length) continue; R[n - 1] = x; obsad(Z[3 * n], e >> 1, n, i); obsad(Z[3 * n - 3], T.u[x][2] >> 1, n - 1, i); return true; } return false; };
const PRECHODY = 3; for (let pr = 1; pr <= PRECHODY; pr++) { S.stanicaBezNastupista = S.bezNastupista = S.skok = 0; ost.clear();
G.tr.forEach((t, i) => { const ces = cestujuci(t), Z = t[5], R = T.t[i], kon = Z.length / 3 - 1; for (let n = 0; n <= kon; n++) {
  const st = Z[3 * n], e = koniec(i, n) >> 1, q = n ? kolajVlaku(D, R[n - 1], R[n], e, st) : (D.k[e] || []).find((x) => x[0] === st), uu = T.u[R[n - 1]], ww = n < kon && T.u[R[n]], skok = !!(uu && ww && uu[uu.length - 2] >> 1 !== ww[2] >> 1), chyba = ces && !(q && q[2]); if (!skok && (!chyba || !NAST.has(st))) { if (chyba) S.stanicaBezNastupista++; continue; } S[skok ? 'skok' : 'bezNastupista']++; // skok = odchádza z inej koľaje, než na ktorú prišiel
  const v = vedie(i, n), N = ces ? navrhy(...v).filter((x) => x[4] || skok) : [], r = N.find((x) => !brania(st, x[1], n, i).length) || N.find((x) => uvolni(st, x[1], n, i)) || (skok && (navrhy(...v, true).find((x) => !brania(st, x[1], n, i).length) || N[0] || navrhy(...v, true)[0])); if (!r && skok && pozicaj(i, n)) { S.opravene++; opr.set(meno(st), (opr.get(meno(st)) || 0) + 1); continue; } const kde = (r ? opr : ost); kde.set(meno(st), (kde.get(meno(st)) || 0) + 1); if (!r) { if (pr === PRECHODY && process.argv.includes('--podrobne')) console.log('ostáva', meno(st), t[0], skok ? 'skok' : 'bez nástupišťa', 'návrhov', N.length, N.slice(0, 2).map((x) => brania(st, x[1], n, i).map((y) => G.tr[y[2]][0]).join('+')).join(' | ')); continue; }
  zmen(i, n, r); S.opravene++; } });
console.log('prechod', pr, JSON.stringify(S)); }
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
// čiara trate na mape pre dvojice staníc, ktoré vznikli zmenou poradia: [prírastky v 1e-4°], zlomy do 60 m ako v grafikon.py
const ciara = (u) => { const h = H(u), n = h.length - 1, P = []; h.forEach((k, j) => { const p = E[k >> 1].p, B = [], L = [0]; let x = 0, y = 0; for (let q = 0; q < p.length; q += 2) { x += p[q]; y += p[q + 1]; B.push([x / 1e7, y / 1e7]); if (q) L.push(L[L.length - 1] + Math.hypot(p[q] / 1e7 * KX, p[q + 1] / 1e7 * KY)); } const l = L[L.length - 1], bod = (z) => { const s = z / 1e4 * l; let q = 1; while (q < L.length - 1 && L[q] < s) q++; const f = (s - L[q - 1]) / Math.max(0.01, L[q] - L[q - 1]); return [B[q - 1][0] + (B[q][0] - B[q - 1][0]) * f, B[q - 1][1] + (B[q][1] - B[q - 1][1]) * f]; };
    let a = k & 1 ? 1e4 : 0, b = 1e4 - a; if (!j) a = u[0]; if (j === n) b = u[1]; const lo = Math.min(a, b) / 1e4 * l, hi = Math.max(a, b) / 1e4 * l, S = B.filter((_, q) => L[q] > lo && L[q] < hi); if (a > b) S.reverse(); P.push(bod(a), ...S, bod(b)); });
  const dp = (a, b) => { const ax = P[a][0] * KX, ay = P[a][1] * KY, dx = P[b][0] * KX - ax, dy = P[b][1] * KY - ay, l = Math.hypot(dx, dy) || 1; let m = 0, k = 0; for (let i = a + 1; i < b; i++) { const q = Math.abs((P[i][0] * KX - ax) * dy - (P[i][1] * KY - ay) * dx) / l; if (q > m) { m = q; k = i; } } return m > 60 ? [...dp(a, k), ...dp(k, b).slice(1)] : [P[a], P[b]]; };
  const o = []; let a = 0, b = 0; for (const [x, y] of dp(0, P.length - 1)) { const p = Math.round(x * 1e4), q = Math.round(y * 1e4); o.push(p - a, q - b); a = p; b = q; } return o; };
G.tr.forEach((t, i) => { for (let k = 0; 3 * k + 3 < t[5].length; k++) { const kl = t[5][3 * k] + '-' + t[5][3 * k + 3]; if (!G.g[kl]) { G.g[kl] = ciara(T.u[T.t[i][k]]); console.log('čiara', meno(t[5][3 * k]), '–', meno(t[5][3 * k + 3])); } } });
if (!process.argv.includes('--len-suhrn')) for (const [f, d] of [['grafikon.json', G], ['trate.json', T]]) writeFileSync(new URL(f, A), JSON.stringify(d));
