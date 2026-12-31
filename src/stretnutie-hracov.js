// Dvaja hráči proti sebe na jednej koľaji. Hra nájde, kde sa dá vyhnúť (stanica alebo výhybňa s dvomi koľajami), určí každému jeho koľaj, a keď sa už stretli na trati, povie jednému, kam má ustúpiť.
// Rozhodnutie je u oboch rovnaké: posiela sa s polohou vlaku (d.vy) a platí to s vyšším poradím, pri rovnakom poradí od hráča s nižším číslom. Server premávky na to netreba.
const OKRAJ = 8, PRED = 15, CAKA = 120, ODTIAH = 300, SPAT = 8000, DOHLAD = 9000, OBLUK = 2500;
const kon = (e, s) => e * 2 + (s > 0 ? 1 : 0), kluc = kon;

/** koniec vlaku dlhého dl metrov podľa čela a hrán pod ním */
function koniec(net, d, dl) { const P = d.P || []; let i = P.length - 1; while (i >= 0 && P[i][0] !== d.e) i--; if (i < 0 || P.some(([e]) => !net.edges[e])) return null; const od = ([e, q], s) => (q > 0 ? s : net.edges[e].len - s); let x = od(P[i], d.s) - dl; while (x < 0 && i > 0) x += net.edges[P[--i][0]].len; x = Math.max(0, x); return { te: P[i][0], ts: P[i][1] > 0 ? x : net.edges[P[i][0]].len - x }; }

/** vlak v smere, ktorým ide za svojím cieľom, aj keď práve cúva: K = hrany pod ním od konca k čelu, F = hrany pred ním; d = poloha z poza() v online.js, dl = dĺžka vlaku pre prípad, že koniec vlaku v polohe chýba alebo nesedí s koľajami */
export function vlakZ(net, d, F, dl = 60) {
  if (!(d.P || []).some(([e]) => e === d.te)) { d = { ...d, ...koniec(net, d, dl) }; }
  const f = d.f < 0 ? -1 : 1; let K = (d.P || []).map(([e, q]) => [e, q * f]); if (f < 0) K.reverse(); const [ce, cs, ke, ks] = f > 0 ? [d.e, d.s, d.te, d.ts] : [d.te, d.ts, d.e, d.s];
  let j = K.length - 1; while (j >= 0 && K[j][0] !== ce) j--; let i = j; while (i > 0 && K[i][0] !== ke) i--; if (j < 0 || i < 0 || K[i][0] !== ke) return null; K = K.slice(i, j + 1); if (K.some(([e]) => !net.edges[e])) return null;
  if (!F) F = (d.cs || 1) === f && (d.c || []).length ? d.c.map(([e, q]) => [e, q * f]) : vpred(net, { e: ce, s: cs, d: K[K.length - 1][1] });
  const od = ([e, q], s) => (q > 0 ? s : net.edges[e].len - s); let L = od(K[K.length - 1], cs) - od(K[0], ks); for (let k = 0; k < K.length - 1; k++) L += net.edges[K[k][0]].len; return { K, F, s: cs, L: Math.max(5, L), v: d.v * f };
}
export const vpred = (net, l) => net.ahead(l, 1, DOHLAD).slice(1).map((p) => [p.e, p.sign]);

/** trať od konca vlaku A cez obe čelá po koniec vlaku B, v smere vlaku A; null = nejdú proti sebe */
export function retaz(net, A, B) {
  const Q = [...B.K, ...B.F], M = new Map(); Q.forEach(([e, s], j) => { if (!M.has(kluc(e, s))) M.set(kluc(e, s), j); }); const cb = B.K.length - 1, H = A.K.slice(), W = [A.K[A.K.length - 1], ...A.F]; let ok = false;
  for (let i = 0; i < W.length; i++) { const [e, s] = W[i]; if (!net.edges[e]) return null; if (i) H.push(W[i]); const j = M.get(kluc(e, -s)); if (j === undefined) continue; if (j < cb) return null; if (!i && j === cb && (B.s - A.s) * s <= 0) return null; for (let k = j - 1; k >= 0; k--) H.push([Q[k][0], -Q[k][1]]); ok = true; break; }
  if (!ok || H.some(([e]) => !net.edges[e])) return null;
  // za oboma vlakmi ďalej, kam až by mohli cúvať
  const za = (e, s) => { const o = [], vid = new Set(H.map((q) => q[0])); let d = 0; while (d < SPAT && o.length < 60) { const l = (net.links.get(kluc(e, s)) || []).filter((n) => net.edges[n >> 1] && !vid.has(n >> 1)); if (!l.length) break; const n = l.reduce((a, b) => (net.edges[b >> 1].main > net.edges[a >> 1].main ? b : a)); e = n >> 1; s = n & 1 ? -1 : 1; vid.add(e); o.push([e, s]); d += net.edges[e].len; } return o; };
  const zA = za(H[0][0], -H[0][1]).map(([e, s]) => [e, -s]).reverse(), nA = A.K.length - 1, z = H[H.length - 1], zB = za(z[0], z[1]), hb = H.length - 1 - cb; let x = -zA.reduce((a, [e]) => a + net.edges[e].len, 0); const C = [...zA, ...H, ...zB].map(([e, s]) => { const l = net.edges[e].len, q = { e, s, a: x, b: x + l }; x += l; return q; });
  const dvoj = net.smer && C.slice(zA.length + nA, zA.length + hb + 1).some((q) => net.smer.has(q.e) && net.edges[q.e].len > 900); if (dvoj) return null; // medzi čelami je dvojkoľajná trať, tam má každý smer svoju koľaj
  const kde = (q, s) => q.a + (q.s > 0 ? s : net.edges[q.e].len - s); return { C, xa: kde(C[zA.length + nA], A.s), xb: kde(C[zA.length + hb], B.s) };
}

/** miesta s dvomi koľajami na trati C: { a, b = začiatok a koniec, T: [hrany na trati, hrany vedľa], L: [dĺžky] } */
export function vyhybne(net, C) {
  const M = new Map(C.map((q, i) => [kluc(q.e, q.s), i])), O = [], dl = (T) => T.reduce((a, [e]) => a + net.edges[e].len, 0), el = (T) => T.every(([e]) => net.edges[e].el);
  C.forEach((q, i) => {
    const l = net.links.get(kluc(q.e, q.s)) || []; if (l.length < 2 || i + 2 >= C.length) return; let naj = null;
    const hladaj = (n, T, d) => { const e = n >> 1, s = n & 1 ? -1 : 1, E = net.edges[e]; if (!E || T.length > 7 || d > OBLUK || T.some((t) => t[0] === e)) return; const j = M.get(kluc(e, s)); if (j !== undefined) { if (j > i + 1 && (!naj || d < naj.d)) naj = { j, d, T }; return; } if (M.has(kluc(e, -s))) return; for (const m of net.links.get(kluc(e, s)) || []) hladaj(m, [...T, [e, s]], d + E.len); };
    for (const n of l) if (n >> 1 !== C[i + 1].e) hladaj(n, [], 0); if (!naj || !naj.T.length) return; const T = [C.slice(i + 1, naj.j).map((c) => [c.e, c.s]), naj.T]; if (el(T[0]) && !el(T[1])) return; O.push({ i, j: naj.j, a: q.b, b: C[naj.j].a, T, L: T.map(dl) });
  }); return O;
}
const nad = (V, T) => V.K.some(([e]) => T.some((t) => t[0] === e)), dlha = (net, T) => T.reduce((a, b) => (net.edges[b[0]].len > net.edges[a[0]].len ? b : a))[0];

/** poloha vlaku voči výhybni v; ja = 1 vlak A (ide dopredu), -1 vlak B; T = 0 alebo 1 jeho koľaj. d = koľko metrov má ísť na svoje miesto, záporné = cúvať; vnutri = stojí celý na svojej koľaji */
export function voci(net, R, v, V, ja, T) {
  const x = ja > 0 ? R.xa : -R.xb, a = ja > 0 ? v.a : -v.b, b = ja > 0 ? v.b : -v.a, vojde = v.L[T] >= V.L + OKRAJ + 2, zla = nad(V, v.T[1 - T]), von = x > b - 3, ciel = vojde && !zla ? b - Math.max(OKRAJ, Math.min(25, v.L[T] - V.L - 4)) : a - PRED; // kde je dosť miesta, zastaví ďalej od výhybky
  return { x, a, b, vojde, zla, ciel, d: ciel - x, von: von || zla || (!vojde && x > a), vnutri: vojde && !zla && x - V.L >= a - 1 && x <= b - 3 };
}
/** vyberie výhybňu a koľaje; nehybny = [A, B] vlak, ktorý sa nepohne; obs(e) = na koľaji stojí tretí vlak, prvy = A má nižšie číslo hráča (pri voľných oboch koľajach dostane tú s nižším číslom). Vráti { v, t = koľaj vlaku A, u: 0 | 1 = ustúpi A | -1 = ustúpi B } alebo null */
export function vyber(net, R, VY, A, B, nehybny, obs, prvy) {
  let naj = null; const volno = (v, V, ja, q) => { const [od, po] = ja > 0 ? [q.ciel - V.L, q.x - V.L] : [-(q.x - V.L), -(q.ciel - V.L)], P = new Set(V.K.map((k) => k[0])); return !R.C.some((c) => c.b > od && c.a < po && !P.has(c.e) && obs(c.e)); };
  for (const v of VY) { if (v.T.some((T) => T.some(([e]) => obs(e)))) continue; const oa = nad(A, v.T[0]), ob = nad(B, v.T[0]); for (const t of oa && ob ? [0, 1] : oa || ob || nad(A, v.T[1]) || nad(B, v.T[1]) ? [ob || nad(A, v.T[1]) ? 1 : 0] : [0, 1]) {
    const a = voci(net, R, v, A, 1, t), b = voci(net, R, v, B, -1, 1 - t); if (!a.vojde && !b.vojde) continue; if (a.von && b.von) continue; if ((nehybny[0] && !a.vnutri) || (nehybny[1] && !b.vnutri)) continue;
    const u = a.von ? 1 : b.von ? -1 : 0; if (u && !volno(v, u > 0 ? A : B, u, u > 0 ? a : b)) continue; const c = (u ? 1e6 + Math.abs(u > 0 ? a.d : b.d) : Math.max(a.vnutri ? 0 : a.d, b.vnutri ? 0 : b.d)) + ((Math.min(...v.T[t].map((q) => q[0])) < Math.min(...v.T[1 - t].map((q) => q[0]))) === prvy ? 0 : 1); if (!naj || c < naj.c - 0.5) naj = { c, v, t, u };
  } } return naj;
}

export class StretnutieHracov {
  /** h = { S, net, online, ai, vlak, celo, toast, esc, vynechaj() } */
  constructor(h) { Object.assign(this, { h, t: 0 }); this.reset(); }
  reset() { this.rada = null; this.s = 0; this.z = null; this.ok = 0; this.od = 0; this.spat = 0; this.pohyb = null; this.ohl = ''; this.nejde = 0; this.d = 0; if (this.h) this.h.net.vyhni = null; }
  /** údaj pre druhého hráča: [s kým, poradie, kto ustúpi, koľaj hráča s nižším číslom, koľaj druhého, chce odísť] */
  von() { const g = this.chce() ? 1 : 0, z = this.z; return z ? [z.s, z.n, z.u, z.t1, z.t2, g] : g ? null : [0, 0, 0, 0, 0, 0]; }
  /** ide, alebo už má čas odchodu */
  chce() { const { S, online: o } = this.h, c = o.cp, p = c && c.body[c.i - 1]; if (o.h && o.h.spol && o.h.spol.pomocCaka) return false; /* vlak čaká na pomocníka pri výhybke */ return !(p && !p.povol && S.stopped === p.st && Date.now() < p.od); }
  bezi() { const { S, net, online: o, ai } = this.h; return S.run && !S.sleduj && !S.havaria && !S.cest && !S.start && o.rezim === 'online' && !(o.cp && o.cp.zav) && !ai.volno && !net.podz && !this.h.vynechaj(); }
  krok(now) {
    if (now - this.t < 700) return; const dt = Math.min(5, (now - this.t) / 1000); this.t = now; if (!this.bezi()) { if (this.s || this.rada) this.reset(); return; }
    const { net, online: o } = this.h, d = o.poza(), A = d && vlakZ(net, d, vpred(net, this.h.celo(1).l)); if (!A) return; let N = null;
    for (const q of o.hraci) { if (q.id === o.cfg.id || q.rezim !== 'online' || !q.d || q.d.zav || q.d.nar || o.vek(q) > 25 || !(q.d.P || []).length || !net.edges[q.d.e]) continue; const g = o.duchovia && o.duchovia.get(q.id), B = vlakZ(net, q.d, null, (g && g.V && g.V.L) || 60), R = B && retaz(net, A, B); if (R && (!N || R.xb - R.xa < N.R.xb - N.R.xa)) N = { q, B, R }; }
    if (!N || (this.s && N.q.id !== this.s)) { if (this.s && now - this.ok > (N ? 0 : 3500)) this.koniec(); else if (this.s && !N) return; if (!N) return; }
    this.ok = now; if (!this.s) { this.s = N.q.id; this.od = now; } this.riesi(now, dt, A, N);
  }
  koniec() { const bol = this.rada && (this.rada.stoj || this.rada.spat), t = this.spat; this.reset(); this.vratka = t; if (bol) this.h.toast('Trať pred tebou je voľná, môžeš ísť.', 'ok'); }
  riesi(now, dt, A, { q, B, R }) {
    const { net, online: o, ai } = this.h, ja = o.cfg.id, prvy = ja < q.id, VY = vyhybne(net, R.C), p = Array.isArray(q.d.vy) ? q.d.vy : null, cudzi = 'h' + q.id;
    const obs = (e) => (ai.O || []).some((x) => x.id !== 'ja' && x.id !== cudzi && x.M && Math.abs(x.v || 0) < 0.3 && x.M.has(e)), g = [this.chce(), !p || !!p[5]];
    const najdi = (z) => { const m = prvy ? z.t1 : z.t2, i = prvy ? z.t2 : z.t1, ma = (T, e) => T.some((t) => t[0] === e); for (const v of VY) for (const t of [0, 1]) if (ma(v.T[t], m) && ma(v.T[1 - t], i)) return { v, t }; return null; };
    const urob = (neh) => { const w = vyber(net, R, VY, A, B, neh, obs, prvy); if (!w) return false; const m = dlha(net, w.v.T[w.t]), i = dlha(net, w.v.T[1 - w.t]); this.z = { s: q.id, n: Math.max(this.z ? this.z.n : 0, p && p[0] === ja ? p[1] : 0) + 1, u: w.u > 0 ? ja : w.u < 0 ? q.id : 0, t1: prvy ? m : i, t2: prvy ? i : m }; this.g = g.join(); this.pohyb = null; return true; };
    if (p && p[0] === ja && p[1] > 0 && (!this.z || p[1] > this.z.n || (p[1] === this.z.n && !prvy))) { const z = { s: q.id, n: p[1], u: p[2], t1: p[3], t2: p[4] }; if (najdi(z) && (!this.z || ['n', 'u', 't1', 't2'].some((k) => z[k] !== this.z[k]))) { this.z = z; this.g = g.join(); this.pohyb = null; } }
    if (!this.z && (prvy || now - this.od > 8000) && !urob([!g[0], !g[1]])) urob([false, false]);
    let w = this.z && najdi(this.z); if (this.z && !w) { this.strat = (this.strat || 0) + dt; if (this.strat > (prvy ? 4 : 9)) { this.strat = 0; if (urob([false, false])) w = najdi(this.z); } } else this.strat = 0;
    const kto = o.kol.kto(q.id); this.d = R.xb - R.xa; this.ide = false; if (!w) { net.vyhni = null; this.rada = this.z || VY.length ? this.rada : null; this.bez = !this.z; return; } this.bez = false;
    const a = voci(net, R, w.v, A, 1, w.t), b = voci(net, R, w.v, B, -1, 1 - w.t), st = this.nazov(w.v), kam = st ? 'do stanice ' + st : 'na výhybňu', vie = 'Čakanie sa ti nepočíta ako meškanie.';
    // obaja čakajú vo svojej stanici a jednému sa medzitým zmenil čas odchodu: rozhodne sa znova
    if (prvy && this.g !== g.join()) { this.g = g.join(); if (Math.abs(A.v) < 0.1 && Math.abs(B.v) < 0.1 && this.z.u === 0 && (a.vnutri || b.vnutri)) { urob([!g[0], !g[1]]); return this.riesi(now, 0, A, { q, B, R }); } }
    net.vyhni = new Set(w.v.T[1 - w.t].map((t) => t[0])); this.vyhybky(R, w.v, w.t, a, A);
    // kto má ísť a nejde
    const jaMam = a.von || (!a.vnutri && !b.von), onMa = b.von || (!b.vnutri && !a.von), x = [a.x, b.x], P = this.pohyb; if (!P || Math.abs(P.x[0] - x[0]) > 10) this.pohyb = { x: [x[0], P ? P.x[1] : x[1]], t: [now, P ? P.t[1] : now] }; if (Math.abs(this.pohyb.x[1] - x[1]) > 10) { this.pohyb.x[1] = x[1]; this.pohyb.t[1] = now; }
    const lim = (prvy ? CAKA : CAKA + 30) * 1000, stal = [jaMam && now - this.pohyb.t[0] > lim, onMa && now - this.pohyb.t[1] > lim]; if (stal[0] !== stal[1] && urob(stal)) return this.riesi(now, 0, A, { q, B, R });
    let r = null; const bolSpat = this.rada && this.rada.spat;
    if (a.von || (bolSpat && a.x > (a.vojde ? a.b - OKRAJ : a.ciel))) r = { spat: 1, n: st || 'výhybňa', st: !!st, d: Math.max(0, -a.d), p: `Oproti je ${kto} a na trati sa nemáte kde vyhnúť. Ustupuješ ty${st ? ', stanica ' + st + ' je za tebou' : ''}. Meškanie sa ti nepočíta.` };
    else if (b.von) r = this.d < 1250 || (Math.abs(A.v) < 0.1 && a.vnutri) || o.zakaz() ? { stoj: `${kto} cúva ${kam} a uvoľní ti trať. ${vie}` } : null;
    else if (b.vnutri || (!a.vojde && b.vojde && b.vnutri)) this.ide = true;
    else if ((a.vnutri && Math.abs(A.v) < 0.05) || a.d < 10) r = { stoj: `${st ? 'V stanici ' + st : 'Na výhybni'} sa vyhnete: ${kto} prejde okolo teba po druhej koľaji. ${vie}` };
    else { this.ide = true; if (a.d < 1200) r = { n: st || 'výhybňa', st: !!st, d: a.d, p: `Tu sa vyhneš s vlakom ${kto}. Počkaj, kým prejde.` }; }
    if (r && r.stoj && onMa && now - this.pohyb.t[1] > CAKA * 1000) { r.stoj += ' Keď sa jeho vlak dlho nepohne, hra ho z trate odtiahne.'; if (now - this.pohyb.t[1] > ODTIAH * 1000) this.odtiahni(q, now); }
    this.miesto = a.d; this.moja = w.v.T[w.t]; this.jeho = net.vyhni; this.rada = r; const t = r ? (r.spat ? 's' : r.stoj ? 'c' : '') + (this.z.u || '') : ''; if (r && (r.spat || r.stoj) && t !== this.ohl) { const e = this.h.esc; this.h.toast(r.spat ? `Oproti ide <b>${e(kto)}</b>. Ustúp <b>${e(kam)}</b>, je to ${Math.max(10, Math.round(r.d / 10) * 10)} m dozadu.` : e(r.stoj)); } if (t) this.ohl = t; if (r && r.spat) this.cuvam(A, kam, kto);
  }
  /** ustupovanie zo stanice, kde odchod ešte nebol povolený, nie je odchod bez povolenia; stanica pred vlakom sa cúvaním neráta ako vynechaná */
  cuvam(A, kam, kto) { const { S, online: o } = this.h, c = o.cp, p = c && c.body[c.i - 1]; o.minS = o.minD = undefined; if (p && !p.povol && S.stopped === p.st) { p.povol = 1; o.radio(o.dispecer ? o.dispecer.meno : 'Výpravca', `Vlak ${c.cislo}, vráťte sa ${kam}. Uvoľníte trať, ide po nej ${kto}.`); } }
  /** výhybky na moju koľaj, pred vlakom aj za ním */
  vyhybky(R, v, t, a, A) {
    const { net, online: o } = this.h, H = [...R.C.slice(0, v.i + 1).map((c) => [c.e, c.s]), ...v.T[t], ...R.C.slice(v.j).map((c) => [c.e, c.s])], pod = new Set(A.K.map((k) => k[0])), daj = (k, e) => { const l = net.links.get(k) || [], j = l.findIndex((n) => n >> 1 === e); if (l.length > 1 && j >= 0 && (net.state.get(k) || 0) !== j && !o.kol.drzi(k, e)) net.state.set(k, j); };
    const i0 = H.findIndex((h) => pod.has(h[0])), i1 = H.findLastIndex((h) => pod.has(h[0])); if (i0 < 0) return; if (a.von) for (let i = i0; i > 0; i--) daj(kluc(H[i][0], -H[i][1]), H[i - 1][0]); else for (let i = i1; i < Math.min(H.length - 1, v.i + v.T[t].length + 1); i++) daj(kluc(H[i][0], H[i][1]), H[i + 1][0]);
  }
  nazov(v) { const { net } = this.h, E = new Set([...v.T[0], ...v.T[1]].map((t) => t[0])), i = net.stations.findIndex((s) => s.on.some((x) => E.has(x.e))); return i < 0 ? '' : net.stations[i].name; }
  /** vlak, pri ktorom nikto nie je a stojí v ceste: uvoľní trať rovnako ako na začiatku misie, misia mu ostane */
  odtiahni(q, now) { const { online: o } = this.h; if (now - (this.nejde || -9e9) < 45000) return; this.nejde = now; o.api({ akcia: 'stanuvolni', hrac: q.id }).then(() => { o.hraci = o.hraci.filter((x) => x.id !== q.id); o.odtH = { id: q.id, t: performance.now() }; }).catch(() => { /* vo vlaku je vodič alebo sa práve pohol */ }); }
  /** pred odchodom: kto na trati oproti prekáža, '' = smie ísť, null = nie je s kým sa vyhýbať */
  odchod() { if (!this.s) return null; const r = this.rada, q = this.h.online.hraci.find((x) => x.id === this.s), m = (q && q.d.vlak) || 'iný vlak'; if (!this.z) return this.bez && this.t - this.od > 9000 ? null : m; return r && (r.stoj || r.spat) ? m : ''; }
  /** vlak pred čelom pre návod a výpravcu: kým mám kam vojsť skôr, ako sa stretneme, nie je to dôvod stáť */
  pred(p) { return p && this.ide && p.id === 'h' + this.s && this.miesto + 40 < p.d ? null : p; }
  /** milisekundy, ktoré sa hráčovi nerátajú ako meškanie; k = hra už tento čas odpočítala inak */
  cas(dt, k) { const { S } = this.h, r = this.rada, z = this.vratka || 0; this.vratka = 0; if (!r || !(r.stoj || r.spat)) return z; if (r.spat && Math.abs(S.v) > 0.05) this.spat += dt * 1000; /* späť na to isté miesto pôjde rovnako dlho */ return z + (!k && (r.spat || Math.abs(S.v) < 0.05) ? dt * 1000 : 0); }
}
