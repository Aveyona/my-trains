// Nákladné a servisné vlaky prejdú stanicami bez zbytočného státia: node tools/nakladne-prejazd.mjs [--len-suhrn]
// tools/naklad.py im dá zastávku skoro v každej stanici s vedľajšou koľajou a náhodné státie. Tento krok nechá vlakom číslo, náklad, začiatok aj cieľ, ale stoja, len keď
// musia pustiť iný vlak, a vtedy na vedľajšej koľaji, podľa možnosti bez nástupišťa a tam, kde nejazdia vlaky s cestujúcimi. Stanicou, v ktorej netreba stáť, idú po hlavnej koľaji.
// Vlaky s cestujúcimi sa nemenia. Mení assets/grafikon.json a assets/trate.json. Spúšťa sa po naklad.py a mimoriadne.py, po ňom node tools/nastupistia-vlakov.mjs (dopočíta koľajové úseky a čiary)
// a node tools/zastavenia.mjs, potom zvýšiť VERZIA v src/zastavenie.js. Časy sú v polminútach ako v grafikon.json.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { miestoZastavenia } from '../src/zastavenie.js';
const A = new URL('../assets/', import.meta.url), js = (f) => JSON.parse(readFileSync(new URL(f, A))), G = js('grafikon.json'), T = js('trate.json'), D = js('zastavenia.json'), ST = js('siet/index.json').st, KX = 73200, KY = 111200, DEN = 2880;
const VLAK = 285, DOSAH = 70000, SKOK = 12; // najdlhší nákladný vlak; najdlhší úsek bez zastavenia v metroch a v počte doterajších zastávok (kratšie úseky = vlak skôr pustí ten, čo mešká)
const E = []; for (const f of readdirSync(new URL('siet/', A))) if (f.endsWith('.json') && f !== 'index.json') { const d = js('siet/' + f); d.e.forEach((e, q) => { let l = 0; for (let k = 2; k < e.p.length; k += 2) l += Math.hypot(e.p[k] / 1e7 * KX, e.p[k + 1] / 1e7 * KY); E[d.g + q] = { l, m: e.m || 0, a: e.a || [], b: e.b || [] }; }); }
const dalej = (h) => ((h & 1 ? E[h >> 1].a : E[h >> 1].b) || []).filter((k) => E[k >> 1]), H = (u) => u.filter((_, i) => i > 1 && !(i & 1)), nakl = (t) => /^(Pn|Sl)/.test(t[0]), po = (h, z) => (h & 1 ? 1 - z / 1e4 : z / 1e4) * E[h >> 1].l; // metre od začiatku hrany v smere h
// koľajové úseky: hrany bez odbočenia patria k sebe, protiidúce vlaky na nich nesmú byť naraz
const O = []; const kor = (x) => { while (O[x] !== undefined && O[x] !== x) { if (O[O[x]] !== undefined) O[x] = O[O[x]]; x = O[x]; } return x; }, OR = new Map();
E.forEach((_, e) => { for (const h of [e * 2, e * 2 + 1]) { const n = dalej(h); if (n.length === 1 && dalej(n[0] ^ 1).length === 1) { const a = kor(e), b = kor(n[0] >> 1); if (a !== b) O[a] = b; } } });
const DL = new Map(); E.forEach((q, e) => DL.set(kor(e), (DL.get(kor(e)) || 0) + q.l));
{ const vid = new Set(); E.forEach((_, e) => { if (vid.has(e)) return; const S = [[e, 1]]; while (S.length) { const [x, d] = S.pop(); if (vid.has(x)) continue; vid.add(x); OR.set(x, d); for (const s of [0, 1]) { const n = dalej(x * 2 + s); if (n.length === 1 && dalej(n[0] ^ 1).length === 1 && !vid.has(n[0] >> 1)) S.push([n[0] >> 1, (n[0] & 1) === s ? d : -d]); } } }); }

/** sled: { h, x = metre od odchodu po začiatok hrany, dl, B = úseky [číslo, od, do, smer], S = hrany [e, od, do] } s podielmi 0 až 1 */
const popis = (L, z0, z1) => { const zac = po(L[0], z0), n = L.length - 1, S = []; let x = -zac; for (const h of L) { S.push([h >> 1, x, x + E[h >> 1].l, h]); x += E[h >> 1].l; } const dl = Math.max(1, S[n][1] + po(L[n], z1)), B = []; for (const q of S) { q[1] = Math.max(0, q[1]) / dl; q[2] = Math.min(dl, q[2]) / dl; if (q[2] <= q[1]) q[2] = q[1]; const c = kor(q[0]), sm = OR.get(q[0]) * (q[3] & 1 ? -1 : 1), l = B[B.length - 1]; if (l && l[0] === c) l[2] = q[2]; else if (DL.get(c) >= 250) B.push([c, q[1], q[2], sm]); } return { L, z0, z1, dl, B, S }; };
const PS = new Map(), sledU = (r) => { let p = PS.get(r); if (!p) { const u = T.u[r]; PS.set(r, p = popis(H(u), u[0], u[1])); } return p; };
/** hrany pod vlakom, ktorý stojí na konci sledu */
const pod = (p) => { const o = [p.L[p.L.length - 1] >> 1]; let x = po(p.L[p.L.length - 1], p.z1); for (let k = p.L.length - 2; k >= 0 && x < VLAK; k--) { o.push(p.L[k] >> 1); x += E[p.L[k] >> 1].l; } return o; };

// ---------------------------------------------------------------- kto je kedy na koľaji
const RES = new Map(), PREJ = new Map(), STOJ = new Map(), vloz = (M, k, q) => { let l = M.get(k); if (!l) M.set(k, l = []); for (const p of [-DEN, 0, DEN]) { const n = [q[0] + p, q[1] + p, q[2]]; let a = 0, b = l.length; while (a < b) { const s = (a + b) >> 1; if (l[s][0] < n[0]) a = s + 1; else b = s; } l.splice(a, 0, n); } };
const od = (l, x) => { let a = 0, b = l.length; while (a < b) { const s = (a + b) >> 1; if (l[s][0] < x) a = s + 1; else b = s; } return a; };
const ide = (p, a, b) => { const d = b - a; for (const [c, x, y, s] of p.B) vloz(RES, c, [a + d * x, a + d * y, s]); for (const [e, x, y] of p.S) if (y > x) vloz(PREJ, e, [a + d * x, a + d * y, 0]); }, stoji = (L, a, b) => { for (const e of L) vloz(STOJ, e, [a, b, 0]); };
/** najskorší odchod od t, pri ktorom je cesta voľná; null, keď nie je do max */
const volno = (p, t, d, max) => { const t0 = t; for (let n = 0; n < 500; n++) { let zm = 0;
  for (const [c, f, g, sm] of p.B) { const l = RES.get(c); if (!l) continue; const a = t + d * f, b = t + d * g; for (let k = od(l, a - 130); k < l.length && l[k][0] <= b + 6; k++) { const [x, y, s] = l[k]; let z = 0; if (s === sm) { if (Math.abs(a - x) < 5 || (a - x) * (b - y) < 0 || Math.abs(b - y) < 5) z = Math.max(x + 5 - a, y + 5 - b); } else if (a < y + 3 && b > x - 3) z = y + 3 - a; if (z > 0) { zm = z; break; } } if (zm) break; }
  if (!zm) for (const [e, f, g] of p.S) { const l = STOJ.get(e); if (!l) continue; const a = t + d * f - 2, b = t + d * g + 2; for (let k = od(l, a - 200); k < l.length && l[k][0] < b; k++) if (l[k][1] > a) { zm = l[k][1] - a + 0.5; break; } if (zm) break; }
  if (!zm) return Math.ceil(t) === t ? t : (t = Math.ceil(t), volno(p, t, d, max - (t - t0))); t += zm; if (t - t0 > max) return null; } return null; };
/** smie vlak stáť na hranách L od a do b */
const mozeStat = (L, a, b) => L.every((e) => [STOJ, PREJ].every((M) => { const l = M.get(e); if (!l) return true; for (let k = od(l, a - 200); k < l.length && l[k][0] < b + 3; k++) if (l[k][1] > a - 3) return false; return true; }));

// ---------------------------------------------------------------- vlaky s cestujúcimi ostávajú
const POC = new Map(), OS = new Map(); G.tr.forEach((t, i) => { for (const r of T.t[i]) for (const h of H(T.u[r])) { POC.set(h, (POC.get(h) || 0) + 1); if (!nakl(t)) OS.set(h >> 1, (OS.get(h >> 1) || 0) + 1); } });
G.tr.forEach((t, i) => { if (nakl(t)) return; const Z = t[5]; T.t[i].forEach((r, k) => { const p = sledU(r); ide(p, Z[3 * k + 2], Z[3 * k + 4]); stoji(pod(p), Z[3 * k + 4] - 1, Z[3 * k + 5] + 1); if (!k) stoji([p.L[0] >> 1], Z[2] - 8, Z[2]); }); });

// ---------------------------------------------------------------- miesta na čakanie a cesty medzi nimi
const KOL = new Map(); for (const e in D.k) for (const q of D.k[e]) (KOL.get(q[0]) || KOL.set(q[0], []).get(q[0])).push([+e, q]);
/** koľaj e v stanici: čím menej, tým lepšia na čakanie; hlavná koľaj sa nepoužije */
const trest = (st, h) => { const e = h >> 1, x = (KOL.get(st) || []).find((q) => q[0] === e); if (E[e].m) return 900; return (x && x[1][2] ? 25 : 0) + Math.min(40, (OS.get(e) || 0)) + (x && miestoZastavenia(x[1], h & 1 ? -1 : 1, VLAK, true).volny ? 0 : 60); };
const MI = new Map(), miesta = (st, h0, z0) => { const kl = st + '|' + h0 + '|' + z0; if (MI.has(kl)) return MI.get(kl); const o = [[h0, z0, trest(st, h0)]]; for (const [e, q] of KOL.get(st) || []) if (!E[e].m && e !== h0 >> 1) for (const h of [e * 2, e * 2 + 1]) o.push([h, Math.round(q[1] / E[e].l * 1e4), trest(st, h)]); o.sort((a, b) => a[2] - b[2]); MI.set(kl, o); return o; };
const vaha = (h) => (E[h >> 1].m ? 1 : 1.6) * ((POC.get(h) || 0) >= (POC.get(h ^ 1) || 0) && POC.has(h) ? 1 : 1.35); // na dvojkoľajke po tej istej strane ako ostatné vlaky
const CE = new Map(), cesty = (h) => { let C = CE.get(h); if (C) return C; C = new Map([[h, [0, 0, -1]]]); const Q = [[0, h]], hot = new Set(); while (Q.length) { const [c, x] = Q[0], w = Q.pop(); if (Q.length) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= Q.length) break; if (k + 1 < Q.length && Q[k + 1][0] < Q[k][0]) k++; if (Q[k][0] >= w[0]) break; Q[i] = Q[k]; i = k; } Q[i] = w; } if (hot.has(x)) continue; hot.add(x); const r = C.get(x); if (r[1] > DOSAH + 4000) continue;
  for (const y of dalej(x)) { const l = E[y >> 1].l, n = c + l * vaha(y), s = C.get(y); if (s && s[0] <= n) continue; C.set(y, [n, r[1] + l, x]); let i = Q.length; Q.push([n, y]); while (i) { const p = (i - 1) >> 1; if (Q[p][0] <= n) break; Q[i] = Q[p]; i = p; } Q[i] = [n, y]; } } if (CE.size > 1500) CE.clear(); CE.set(h, C); return C; };
const LE = new Map(), noha = (h, z, k, y, lim) => { const kl = h + ',' + z + ',' + k + ',' + y; let p = LE.get(kl); if (p === undefined) { p = null; const C = h !== k && cesty(h); if (C && C.has(k)) { const L = []; for (let x = k; x !== -1; x = C.get(x)[2]) L.push(x); L.reverse(); if (new Set(L.map((x) => x >> 1)).size === L.length) { p = popis(L, z, y); p.pod = pod(p); } } LE.set(kl, p); } return p && p.dl <= lim ? p : null; };

// ---------------------------------------------------------------- nový rozvrh
const UI = new Map(T.u.map((u, j) => [JSON.stringify(u), j])), pridaj = (p) => { const u = [p.z0, p.z1, ...p.L.flatMap((h) => [h, Math.round(E[h >> 1].l)])], k = JSON.stringify(u); if (!UI.has(k)) UI.set(k, T.u.push(u) - 1); return UI.get(k); };
const N = G.tr.map((t, i) => i).filter((i) => nakl(G.tr[i])), S = { vlakov: N.length, zastavok: [0, 0], minut: [0, 0], naNastupisti: [0, 0], naHlavnej: [0, 0], cesta: [0, 0], posunutyOdchod: 0, povodne: 0 }, ost = [];
const zapocitaj = (w, Z, R) => { const n = Z.length / 3 - 1; for (let k = 0; k <= n; k++) { const u = k ? T.u[R[k - 1]] : T.u[R[0]], h = k ? u[u.length - 2] : u[2]; if (E[h >> 1].m) S.naHlavnej[w]++; if (!k || k === n) continue; S.zastavok[w]++; S.minut[w] += (Z[3 * k + 2] - Z[3 * k + 1]) / 2; if ((KOL.get(Z[3 * k]) || []).some((q) => q[0] === h >> 1 && q[1][2])) S.naNastupisti[w]++; } S.cesta[w] += (Z[3 * n + 1] - Z[2]) / 2; };
const hladaj = (i, posuny, dosah) => {
  const Z = G.tr[i][5], R = T.t[i], n = Z.length / 3 - 1, P = R.map(sledU), X = [0]; let jazda = 0; P.forEach((p, k) => { X.push(X[k] + p.dl); jazda += Math.max(2, Z[3 * k + 4] - Z[3 * k + 2] - 2); }); const v = X[n] / jazda; // metre za polminútu
  const M = []; for (let k = 0; k <= n; k++) { const h = k ? P[k - 1].L[P[k - 1].L.length - 1] : P[0].L[0]; M.push(miesta(Z[3 * k], h, k ? P[k - 1].z1 : P[0].z0).filter((q) => q[2] < 900 || k === 0 || k === n).slice(0, k && k < n ? 20 : 40)); } const pevne = P.map((p, k) => k > 0 && p.L[0] >> 1 === P[k - 1].L.at(-1) >> 1 && p.L[0] !== P[k - 1].L.at(-1)); // úvrať
  const F = M.map((l) => l.map(() => [])), pr = (f, q) => { if (f.some((x) => x.c <= q.c && x.t <= q.t)) return; f.push(q); f.sort((a, b) => a.c - b.c); if (f.length > 150) f.length = 150; };
  M[0].forEach((m, a) => { for (const p of posuny) F[0][a].push({ t: Z[2] + p, c: Math.abs(p) * 0.25 + m[2], z: null }); });
  for (let j = 0; j < n; j++) M[j].forEach((m, a) => { for (const f of F[j][a]) for (let k = j + 1; k <= Math.min(n, j + SKOK); k++) { const lim = Math.max(3000, (X[k] - X[j]) * 1.12 + 1500); if (X[k] - X[j] > dosah && k > j + 1) break; M[k].forEach((q, b) => {
    const p = noha(pevne[j] ? m[0] ^ 1 : m[0], m[1], q[0], q[1], lim); if (!p) return; const d = Math.max(4, Math.round(p.dl / v) + 2), s = f.t + (j ? 2 : 0), o = volno(p, s, d, 260); if (o === null || o - Z[2] > 2 * DEN || (j === 0 && (o >= DEN || !mozeStat([m[0] >> 1], o - 8, o)))) return; const w = o - f.t; if (j && !mozeStat(f.p.pod, f.t, o)) return; if (!mozeStat(p.pod, o + d, o + d + (k < n ? 2 : 6))) return;
    pr(F[k][b], { t: o + d, c: f.c + d + (j ? w * 2 + (m[2] > 60 ? w : 0) : w * 0.25) + (k < n ? 12 + q[2] * 0.5 : q[2]), z: f, p, o, st: Z[3 * k] }); }); } });
  let naj = null; for (const l of F[n]) for (const q of l) if (!naj || q.c < naj.c) naj = q; if (!naj) return null; const o = []; for (let q = naj; q.z; q = q.z) o.unshift(q); return o;
};
for (const i of N) zapocitaj(0, G.tr[i][5], T.t[i]);
const cas = Date.now(); N.forEach((i, x) => {
  const Z = G.tr[i][5], R = T.t[i], dop = [0, 20, 40, 70, 100, 140, 180, 240].filter((q) => Z[2] + q < DEN - 20), dl = [...Array(47)].map((_, k) => (Z[2] + 60 * (k + 1)) % (DEN - 40) - Z[2]); const r = hladaj(i, dop, DOSAH) || hladaj(i, dl, DOSAH);
  if (!r) { S.povodne++; ost.push(G.tr[i][0]); R.forEach((u, k) => { ide(sledU(u), Z[3 * k + 2], Z[3 * k + 4]); stoji(pod(sledU(u)), Z[3 * k + 4], Z[3 * k + 5]); }); zapocitaj(1, Z, R); return; }
  if (Math.abs(r[0].o - Z[2]) > 240) S.posunutyOdchod++; const z = [Z[0], r[0].o, r[0].o]; r.forEach((q, k) => { ide(q.p, q.o, q.t); const kon = k === r.length - 1, o = kon ? q.t : r[k + 1].o; stoji(q.p.pod, q.t, kon ? o + 6 : o); z.push(q.st, q.t, o); }); stoji([r[0].p.L[0] >> 1], r[0].o - 8, r[0].o); G.tr[i][5] = z; T.t[i] = r.map((q) => pridaj(q.p)); zapocitaj(1, z, T.t[i]); if (process.stdout.isTTY || x % 100 === 99) console.log(x + 1, Math.round((Date.now() - cas) / 1000) + ' s', JSON.stringify(S)); });
console.log(S, ost.length ? 'bez zmeny: ' + ost.join(', ') : '');
// sledy, po ktorých už nikto nejde, von (koľajové úseky r dopočíta nastupistia-vlakov.mjs)
const POU = [...new Set(T.t.flat())].sort((a, b) => a - b), MP = new Map(POU.map((u, k) => [u, k])); T.u = POU.map((u) => T.u[u]); T.r = POU.map((u) => T.r[u] || []); T.t = T.t.map((l) => l.map((u) => MP.get(u)));
if (!process.argv.includes('--len-suhrn')) for (const [f, d] of [['grafikon.json', G], ['trate.json', T]]) writeFileSync(new URL(f, A), JSON.stringify(d));
