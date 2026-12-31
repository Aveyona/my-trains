// Plán voľnej jazdy: cieľ, zastávky po ceste, časy a výhybky. Každý vlak, ktorý ide bez misie, má plán, aby o ňom vedel výpravca aj ostatní hráči.
// Cieľ vyberá hráč v zápisníku (src/zapisnik.js). Keď si nevyberie a pohne sa, plán mu pridelí hra.
import { cestaStanic, poriadok, ponuka } from './cestovny.js';
import { Online } from './online.js';
import { bezOsobnej } from './bez-osobnej.js';

const RYCHL = 18, OBL = 'cieleObl', NAP = 'cieleNap';

/** vzdialenosti všetkých staníc od uzla (stanica*2 + smer) bez obrátenia vlaku: Map stanica -> metre */
export function dosah(g, od) {
  const D = new Map([[od, 0]]), H = [[0, od]], hot = new Set(), o = new Map(), hore = (i) => { while (i) { const p = (i - 1) >> 1; if (H[p][0] <= H[i][0]) break; [H[p], H[i]] = [H[i], H[p]]; i = p; } }, dolu = () => { let i = 0; for (;;) { let m = i; for (const c of [i * 2 + 1, i * 2 + 2]) if (c < H.length && H[c][0] < H[m][0]) m = c; if (m === i) break; [H[m], H[i]] = [H[i], H[m]]; i = m; } };
  while (H.length) { const [d, k] = H[0], z = H.pop(); if (H.length) { H[0] = z; dolu(); } if (hot.has(k)) continue; hot.add(k); if (k !== od && !o.has(k >> 1)) o.set(k >> 1, d); for (const [n, l] of (g[k >> 1] || [[], []])[k & 1]) { const v = d + l; if (!hot.has(n) && !(D.get(n) <= v)) { D.set(n, v); H.push([v, n]); hore(H.length - 1); } } }
  return o;
}

/** stojí na výhybke key (hrana*2 + koniec) alebo tesne pri nej niektorý cudzí vlak? Vráti jeho teleso. */
export function naVyhybke(net, O, key, od = 12) {
  const konce = [[key >> 1, key & 1 ? 1 : 0]].concat((net.links.get(key) || []).map((n) => [n >> 1, n & 1 ? 1 : 0]));
  for (const o of O) { if (o.id === 'ja' || o.id === 'cesta') continue; for (const [e, kon] of konce) { const r = o.M.get(e), E = net.edges[e]; if (!r || !E) continue; if (kon ? r[1] > E.len - od : r[0] < od) return o; } } return null;
}

export class PlanJazdy {
  /** h = { S, net, I, center, store, esc, toast, celo, trasa, nastav, rusim, online, graf, druh, kon, smie, moze } */
  constructor(h) { this.h = h; this.P = null; this.v = 0; this.t = 0; this.stal = 0; this.cak = null; this.m = null; this.uz = { h, uzol: Online.prototype.uzol, uzolVpredu: Online.prototype.uzolVpredu }; }
  /** čas plánu: online skutočný, inak podľa hodín v hre, aby sedel s nimi a v pozastavenej hre nenabiehalo meškanie */
  now() { const h = this.h.hodiny(); if (h === null) { this.tN = 0; return Date.now(); } const D = new Date(), t0 = new Date(D.getFullYear(), D.getMonth(), D.getDate()).getTime() + h * 36e5; let t = t0; if (this.tN) while (t < this.tN - 432e5) t += 864e5; this.tN = t; return t; }
  get st() { return this.h.net.stations; }
  meno(i) { return this.st[i] ? this.st[i].name : ''; }
  /** graf staníc: prihlásený ho už má, hosťovi sa načíta */
  async graf() { const o = this.h.online(); if (o && o.mapaP) await o.mapaP; if (o && o.m) return (this.m = o.m); if (!this.mP) this.mP = this.h.mapa().then((m) => (this.m = m)).catch(() => { this.mP = null; return null; }); return this.mP; }
  uzol() { return this.m ? this.uz.uzolVpredu() : null; }
  /** voľná jazda: bez misie, pozerania a havárie */
  get volna() { return this.h.smie(); }

  // ---------------------------------------------------------------- cesta
  /** cesta cez stanice W (poslednou končí) od uzla u; { p } alebo { zle: stanica, kam sa nedá } */
  cez(u, W) {
    let k = u.k, d = u.d, p = [{ k, d }]; for (const w of W) { if (k >> 1 === w && (p.length > 1 || u.d > 0)) continue; const c = cestaStanic(this.m.g, k, w); if (!c) return { zle: w }; for (const q of c.slice(1)) p.push({ k: q.k, d: d + q.d }); k = c[c.length - 1].k; d += c[c.length - 1].d; }
    return { p };
  }
  /** kde sú stanice: vpredu alebo za vlakom, v metroch */
  okolie() { const u = this.uzol(), o = u || this.vzadu(); if (!o) return null; const V = u ? dosah(this.m.g, u.k) : new Map(), Z = dosah(this.m.g, u ? u.k ^ 1 : o.k); return { u, daj: (i) => { if (u && u.d > 0 && i === u.st) return { d: u.d, z: 0 }; const a = V.has(i) ? V.get(i) + u.d : 1e12, b = Z.has(i) ? Math.max(0, Z.get(i) - (u ? u.d : 0)) : 1e12; return a >= 1e12 && b >= 1e12 ? null : a > b * 3 + 8000 ? { d: b, z: 1, okl: a < 1e12 ? a : 0 } : { d: a, z: 0 }; } }; }
  /** pred vlakom už nie je stanica (koniec trate): uzol z tej, v ktorej stojí alebo ktorá je najbližšie, opačným smerom */
  vzadu() { const { net, celo } = this.h, L = celo(1).l; for (const p of net.ahead({ e: L.e, s: L.s, d: -L.d }, 1, 30000)) { let b = null; for (const o of net.onEdge.get(p.e) || []) { const d = p.d0 + (o.s - p.from) * p.sign; if (d > -900 && (!b || d < b.d)) b = { st: o.st, k: this.uz.uzol(p.e, o.s, p.sign, o.st), d }; } if (b) return b; } return null; }
  /** nová jazda, starý plán už neplatí */
  novy() { this.P = null; this.T0 = null; this.cak = null; this.stal = 0; this.ponukol = 0; this.odmietol = 0; this.v++; }

  /** naplánuje cestu cez stanice W; vráti '' alebo dôvod, prečo to nejde */
  async nastav(W, auto = 0) {
    if (!await this.graf()) return 'Zoznam tratí sa nenačítal, skús to o chvíľu.'; if (!this.volna) return 'Trasa sa dá plánovať len vo voľnej jazde.'; W = W.filter((w, i) => w !== W[i - 1]); if (!W.length) return 'Vyber cieľovú stanicu.';
    const u = this.uzol(); if (!u) return 'Pred vlakom už nie je žiadna stanica. Prejdi na druhý koniec vlaku.'; if (W.length === 1 && u.d === 0 && W[0] === u.st) return 'V tejto stanici práve stojíš.';
    const c = this.cez(u, W); if (c.zle !== undefined) return `Do stanice ${this.meno(c.zle)} sa týmto smerom nedostaneš.`;
    const T = c.p.map((q) => q.k >> 1); this.novyP = { ciel: W[W.length - 1], cez: W.slice(0, -1), auto, p: c.p, stoji: u.d === 0 }; this.h.nastav(u.d === 0 ? T.slice(1) : T, auto); this.prevezmi(); this.odmietol = 0; if (!auto) this.zapamataj(W[W.length - 1]); return '';
  }
  /** pridá zastávku po ceste na správne miesto */
  pridaj(i) { const P = this.P; if (!P) return this.nastav([i]); const zv = this.zvysne(), poz = P.body.findIndex((b) => b.st === i); if (poz >= 0) { if (poz < P.i) return Promise.resolve('Táto stanica je už za tebou.'); const por = (w) => P.body.findIndex((b) => b.st === w); return this.nastav([...zv.cez, i].filter((w, k, a) => a.indexOf(w) === k && w !== P.ciel).sort((a, b) => por(a) - por(b)).concat(P.ciel)); }
    // mimo terajšej cesty: miesto, kde je obchádzka najkratšia
    const u = this.uzol(), Z = zv.cez.concat(P.ciel); let naj = null; if (u) for (let k = 0; k < Z.length; k++) { const W = Z.slice(0, k).concat(i, Z.slice(k)), c = this.cez(u, W); if (c.p) { const d = c.p[c.p.length - 1].d; if (!naj || d < naj.d) naj = { d, W }; } } if (!naj) return Promise.resolve(`Cez stanicu ${this.meno(i)} sa do cieľa bez obrátenia vlaku nedostaneš.`); return this.nastav(naj.W); }
  uber(i) { const z = this.zvysne(); return this.nastav(z.cez.filter((w) => w !== i).concat(this.P.ciel)); }
  /** zastávky, ktoré hráč ešte neprešiel */
  zvysne() { const P = this.P; return { cez: P.cez.filter((w) => P.body.findIndex((b) => b.st === w) >= P.i) }; }

  /** plán podľa trasy v hre; tú môže nastaviť aj výpravca, mapa alebo ďalšia misia */
  prevezmi() {
    const T = this.h.trasa(); if (!T || T === this.T0) return; this.T0 = T; const n = this.novyP; this.novyP = null; let p, zac = 0; if (n) { p = n.p; zac = n.stoji ? 1 : 0; } else { p = []; let d = 0, z = this.h.S.stopped; if (z >= 0 && z !== T.st[0]) { p.push({ k: z * 2, d: 0 }); zac = 1; } T.st.forEach((s, i) => { const a = i ? T.st[i - 1] : zac ? z : -1; if (a >= 0) d += this.usek(a, s); else { const q = this.st[s]; d = Math.hypot(q.x - this.h.center.x, q.z - this.h.center.z); } p.push({ k: s * 2, d }); }); }
    const { S } = this.h, t = this.now(), body = poriadok(this.st, p, this.h.druh(), t + (zac ? 60000 : p[0].d / RYCHL * 1000), 1, this.h.vmax ? this.h.vmax() : 0).body; let posun = 0; const cez = n ? n.cez : []; body.forEach((b, i) => { b.pr += posun; b.od += posun; b.skut = 0; b.d = p[i].d; if (i && i < body.length - 1 && cez.includes(b.st)) { b.cez = 1; if (!b.zast) { b.zast = true; b.od += 120000; posun += 120000; } } }); if (!zac) body[0].stav = ''; void S;
    this.P = { ciel: T.st[T.st.length - 1], cez, auto: n ? n.auto : 0, body, zac, i: zac + T.i, od: t }; this.stal = 0; this.v++;
  }
  usek(a, b) { let d = 0; if (this.m && this.m.g[a]) for (const S of this.m.g[a]) for (const [n, l] of S) if (n >> 1 === b && (!d || l < d)) d = l; const p = this.st[a], q = this.st[b]; return d || Math.hypot(p.x - q.x, p.z - q.z) * 1.1; }

  /** meškanie v minútach oproti plánu (záporné = skôr) */
  meska() { const P = this.P; if (!P) return 0; const b = P.body[P.i], a = P.body[P.i - 1], t = this.now(); if (!b) return 0; if (a && this.h.S.stopped === a.st && this.h.S.v === 0) return Math.max(0, Math.round((t - a.od) / 60000)); const c = this.st[b.st], d = Math.hypot(c.x - this.h.center.x, c.z - this.h.center.z), L = a ? Math.max(1, b.d - a.d) : Math.max(1, b.d), f = Math.min(1, d / L), T0 = a ? a.od : P.od; return Math.round((t - (b.pr - (b.pr - T0) * f)) / 60000); }
  /** koľko metrov ostáva do cieľa */
  este() { const P = this.P; if (!P) return 0; const b = P.body[P.i], z = P.body[P.body.length - 1]; if (!b) return 0; const c = this.st[b.st]; return z.d - b.d + Math.hypot(c.x - this.h.center.x, c.z - this.h.center.z); }

  // ---------------------------------------------------------------- výber cieľa
  oblubene() { return (this.h.store.get(OBL, []) || []).filter((i) => this.st[i]); }
  naposledy() { return (this.h.store.get(NAP, []) || []).filter((i) => this.st[i]); }
  hviezda(i) { const o = this.oblubene(); this.h.store.set(OBL, o.includes(i) ? o.filter((q) => q !== i) : [i, ...o].slice(0, 20)); }
  zapamataj(i) { this.h.store.set(NAP, [i, ...this.naposledy().filter((q) => q !== i)].slice(0, 6)); }
  /** blízke ciele (skutočné stanice, nie zastávky) a vzdialenejšie mestá; len tie, kam rušeň dôjde */
  ponuky() {
    const O = this.okolie(); if (!O) return { O: null, bl: [], dal: [] }; const bl = this.st.map((s, i) => ({ i, s })).filter(({ s }) => !s.halt && !/^(výhybňa|odbočka|odb\.|nákl)/i.test(s.name) && !(bezOsobnej(s) && ['Os', 'R'].includes(this.h.druh()))).map(({ i }) => ({ i, ...(O.daj(i) || { d: 1e12 }) })).filter((q) => !q.z && q.d > 2500 && q.d < 80000).sort((a, b) => a.d - b.d).slice(0, 5).filter((q) => this.dojde(q.i));
    const dal = O.u ? ponuka(this.m.g, this.st, O.u.st, O.u.k & 1).filter((q) => !bl.some((b) => b.i === q.ciel) && this.h.moze(q.p)).map((q) => ({ i: q.ciel, d: q.d + O.u.d, z: 0 })) : []; return { O, bl, dal };
  }
  /** má rušeň po celej ceste svoj trolej */
  dojde(i) { const u = this.uzol(), c = u && cestaStanic(this.m.g, u.k, i); return !!c && this.h.moze(c); }
  /** záloha: hráč si cieľ nevybral, plán mu dá hra (stredne ďaleké mesto, inak najbližšia stanica) */
  async sama() { if (this.robi || !await this.graf() || !this.volna || this.P) return; this.robi = 1; try { const { bl, dal } = this.ponuky(), q = dal[0] || bl[bl.length - 1], z = q || (() => { const u = this.uzol(); if (!u) return null; const D = [...dosah(this.m.g, u.k)].sort((a, b) => b[1] - a[1]).find(([, d]) => d < 60000); return D ? { i: D[0] } : u.d > 300 ? { i: u.st } : null; })(); if (!z) { this.bezC = 1; return; } if (!await this.nastav([z.i], 1)) this.h.toast(`Plán jazdy: <b>${this.h.esc(this.meno(z.i))}</b>. Iný cieľ si vyberieš v zápisníku na pulte.`); else this.bezC = 1; } finally { this.robi = 0; } }

  // ---------------------------------------------------------------- krok hry
  krok(dt) {
    if ((this.t += dt) < 0.5) return; const k = this.t; this.t = 0; if (!this.volna) { this.stal = 0; return; } const T = this.h.trasa(), P = this.P, { S } = this.h;
    if (T && T !== this.T0) { this.prevezmi(); return; }
    if (T && P) { const i = P.zac + T.i; if (i !== P.i) { for (let q = P.i; q < i && q < P.body.length; q++) if (!P.body[q].skut) P.body[q].skut = this.now(); P.i = i; this.v++; } const b = P.body[P.i], a = P.body[P.i - 1]; if (S.v === 0 && b && S.stopped === b.st && !b.skut) { b.skut = this.now(); this.v++; } void a; return; }
    if (!T && this.T0) { const Z = this.T0; this.T0 = null; this.stal = 0; this.ponukol = 0; this.bezC = 0; this.v++; const ciel = P && P.ciel; this.P = null; this.cak = null; if (Z.i < Z.st.length && ciel !== undefined && !this.odmietol) { this.odmietol = 1; this.nastav([ciel], P.auto).then((z) => { if (z) this.h.kon(''); }); return; } this.h.kon(Z.i >= Z.st.length ? this.meno(ciel) : ''); return; }
    if (T) return; this.stal += k; if (!this.ponukol && this.stal > 1.2 && this.h.pokoj()) { this.ponukol = 1; this.graf().then((m) => { if (m && this.volna && !this.P) this.h.ponukni(); }); }
    if (this.bezC && this.stal < 60) return; if (this.stal > 180 || (Math.abs(S.v) > 1.5 && this.stal > 6) || (this.ponukol && this.zavrel)) { this.zavrel = 0; if (this.bezC) { this.bezC = 0; this.stal = 7; } this.sama(); }
  }

  // ---------------------------------------------------------------- výhybky
  /** sieť, v ktorej sa výhybka prestaví, len keď nikomu neprekáža; inak sa zapíše, na čo vlak čaká */
  siet(telesa) {
    const net = this.h.net, N = Object.create(net), self = this; this.cak = null; N.state = { get: (k) => net.state.get(k), has: (k) => net.state.has(k), set(k, i) { if ((net.state.get(k) || 0) === i) return this; const d = self.preco(k, i, telesa); if (d) { if (!self.cak) self.cak = { key: k, ...d }; } else net.state.set(k, i); return this; } }; return N;
  }
  /** prečo sa výhybka teraz prestaviť nesmie; null = smie */
  preco(k, i, telesa) {
    const { net, I } = this.h, l = net.links.get(k); if (!l || !l[i]) return null; const o = this.h.online(), K = o && o.kol, e = l[i] >> 1, na = () => { const p = (I.path || []).find((q) => q.key === k); return p ? p.d0 + p.len : -1; };
    const v = naVyhybke(net, telesa, k); if (v) return { d: na(), t: `na výhybke je ${v.cislo ? 'vlak ' + v.cislo : 'iný vlak'}` };
    if (K && K.jazdim()) { const kto = K.drzi(k, e); if (kto) return { d: na(), t: `cestu má postavenú ${kto}` }; if (K.vyh.has(k) && K.vyh.get(k) !== e && (o.dispecer || (o.vyp && o.vyp.length))) return { d: na(), t: 'výhybku postavil výpravca inak', vyp: 1 }; }
    return null;
  }
  /** na čo vlak čaká, jednou vetou; prázdne = cesta je voľná */
  caka() { const o = this.h.online(), b = o && o.kol && o.kol.jazdim() && o.kol.blok; if (b) return b.kto < 0 ? 'Výpravca ťa drží, čakaj na povolenie.' : `Cestu pred tebou má ${b.vlak || o.kol.kto(b.kto)}. Prestaví sa sama, keď prejde.`; const c = this.cak; if (!c || c.d < 0) return ''; return c.vyp ? `O ${this.h.dist(c.d)} výhybku postavil výpravca inak. Ideš jeho cestou, trasa sa potom doplní.` : `O ${this.h.dist(c.d)} ${c.t}. Výhybka sa prestaví sama, keď sa uvoľní.`; }

  // ---------------------------------------------------------------- pre ostatných a po obnovení stránky
  /** plán pre výpravcu a mapu: [stanica, čas príchodu v minútach od 1970, 1 = zastaví], od najbližšej stanice */
  von() { const P = this.P; if (!P || !this.volna) return null; const m = Math.max(0, this.meska()) * 60000 + Date.now() - this.now(), Z = P.body.slice(P.i), n = Z.length; return Z.filter((b, i) => n <= 24 || i < 6 || b.zast && (b.cez || i === n - 1 || i % Math.ceil(n / 16) === 0)).slice(0, 23).concat(n > 24 ? [Z[n - 1]] : []).filter((b, i, a) => a.indexOf(b) === i).map((b) => [b.st, Math.round((b.pr + m) / 60000), b.zast ? 1 : 0]); }
  uloz() { return this.P ? { ...this.P } : null; }
  obnov(P) { const T = this.h.trasa(); if (!P || !T || !Array.isArray(P.body) || P.ciel !== T.st[T.st.length - 1]) return; const d = this.now() - (P.cas ?? this.now()); P.body.forEach((b) => { if (!b.skut) { b.pr += d; b.od += d; } }); this.P = P; this.T0 = T; this.ponukol = 1; this.v++; }
}

/** plán vlaku iného hráča pre mapu a pult výpravcu */
export const planHtml = (d, meno, e, hm) => { const L = Array.isArray(d.pl) ? d.pl : []; if (!L.length) return ''; const z = L[L.length - 1], zs = L.slice(0, -1).filter((q) => q[2]).slice(0, 4); return `<div class="mt-plh"><b>Plán jazdy: ${e(meno(z[0]))}</b> príchod o ${hm(z[1] * 60000)}${zs.length ? `<small>${zs.map((q) => `${e(meno(q[0]))} ${hm(q[1] * 60000)}`).join(', ')}</small>` : ''}</div>`; };
