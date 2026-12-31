// Simulácia posunu vo dvojici v Map editore: rušeň sám chodí po koľajach stanice a plní kroky z assets/posun-dvaja.json. Cestu hľadá tá istá funkcia ako v hre (najdi).
import { Vlak } from './vlak.js';
import { Posun, najdi } from './posun.js';
import { rozlozenie } from './posun-dvaja.js';
import { naMiesto, kPahorku, dolu, kdeZastane } from './posun-ciele.js';
import { VAGONY } from './modely/vagony/index.js';

const NIC = { len: 0, bogie: 0, mass: 0, brake: 0, wheel: 0.5 }, RYCH = 4.2, PRIBLIZ = 1.2, dl = (V) => V.reduce((a, v) => a + ((VAGONY[v].roz || {}).len || 24.5), 0), RUS = '742';

export class PosunSim {
  /** h = { net, scene }, D = { S, K } zo súboru misie, st = stanica siete */
  constructor(h, D, st) { this.h = h; this.D = D; this.st = st; const N = (this.N = Object.create(h.net)); N.state = new Map(); this.G = []; this.zac(0); }
  vlakN(ids, p) { const V = new Vlak(this.h.scene, this.N); V.spolu = true; V.set(ids, NIC); V.zPolohy(p); return V; }
  zrus() { if (this.V) this.V.set([], NIC); for (const g of this.G) g.V.set([], NIC); this.V = null; this.G = []; }
  /** rozloží vozne ako po i krokoch a postaví rušeň */
  zac(i) {
    this.zrus(); const { N, D } = this, R = rozlozenie(D.S, D.K, i); this.i = i; this.w = this.di = this.v = 0; this.krk = null; this.cakaj = 0; this.zle = '';
    for (const [e, q] of R.kolaje) { const E = N.edges[e]; if (!E) { this.zle = 'Koľaje stanice sa ešte nenačítali.'; continue; } const d = (N.links.get(e * 2 + 1) || []).length ? 1 : -1; this.G.push({ e, voz: q.voz, p: q.p, V: this.vlakN(q.voz, { P: [[e, d]], e, s: E.len / 2 + d * dl(q.voz) / 2, d }) }); }
    // rušeň začína na niektorej voľnej koľaji stanice, z ktorej sa k prvému kroku dá prísť
    this.voz = R.vlak; const plne = new Set(R.kolaje.keys()), P = N.stations[this.st].on.map((o) => o.e); N.edges.forEach((E, e) => { if (E && E.len > 80 && E.len < 1500 && !P.includes(e)) { const p = N.at(e, E.len / 2), s = N.stations[this.st]; if (Math.hypot(p.x - s.x, p.z - s.z) < 900) P.push(e); } });
    this.V = this.vlakN(['R' + RUS, ...this.voz], { P: [[P[0], 1]], e: P[0], s: N.edges[P[0]].len / 2, d: 1 });
    for (const e of P) { if (plne.has(e)) continue; const E = N.edges[e]; if (!E || E.len < this.V.L + 10) continue; for (const d of [1, -1]) { this.V.zPolohy({ P: [[e, d]], e, s: d > 0 ? Math.min(E.len - 4, E.len / 2 + this.V.L / 2) : Math.max(4, E.len / 2 - this.V.L / 2), d }); this.orez(); if (this.hladaj()) { this.kresli(); return; } } } this.zle = this.zle || 'Cesta pre rušeň sa nenašla.';
  }
  orez() { const V = this.V; while (V.P.length > 1 && V.P[0] !== V.T.p) V.P.shift(); }
  /** ďalšia jazda k cieľu kroku */
  hladaj() {
    const { V, N, G } = this, k = this.D.K[this.i]; if (!k) return null; const vsetky = G.map((g) => ({ g, P: g.V.P })), spr = { vsetky, konce: (o) => [o.g.V.celo(1), o.g.V.celo(-1)] }, celo = (s) => { const c = V.celo(s); return { ...c, over: c.over + 0.6 }; }, P = { h: { net: N, spr } };
    const vl = { celo: { 1: celo(1), '-1': celo(-1) }, P: V.P, flip: 1, L: V.len, stoji: (sg) => { const c = V.celo(sg); return vsetky.some((o) => spr.konce(o).some((q) => q.l.e === c.l.e && (q.l.s - c.l.s) * c.l.d * sg > 0)); } }, o = k.a === 'vezmi' ? vsetky.find((q) => q.P.some((p) => p.e === k.e)) : null; if (k.a === 'vezmi' && !o) return null;
    const zak = new Set(); for (const q of vsetky) if (q !== o) for (const p of q.P) zak.add(p.e); const kv = o && Posun.prototype.kVoznom.call(P, o, vl, this.voz.length), c = kv ? (k.z === undefined ? kv : { ...kv, vstup: (nx, sg) => ((nx & 1) === k.z ? kv.vstup(nx, sg) : -1) }) : k.a === 'pusti' ? kPahorku(N, this.D.P, dl(this.voz.slice(this.voz.length - k.n)), vl) : k.hl ? naMiesto(N, k, vl) : Posun.prototype.naKolaj.call(P, k.e, dl(this.voz.slice(this.voz.length - k.n)), vl, zak), r = najdi(N, vl, c, zak); if (!r) return null; for (const [key, i] of r.sw) N.state.set(key, i); this.krk = { sg: r.sg, d: r.d, o, obrat: r.obrat }; return r;
  }
  /** pripojí vozne skupiny g na koniec vlaku */
  pripoj(g) {
    let V = this.V; const c = V.celo(-1).l, K = [g.V.celo(1).l, g.V.celo(-1).l], m = (a, b) => { const p = this.N.at(a.e, a.s), x = p.x, z = p.z, q = this.N.at(b.e, b.s); return Math.hypot(q.x - x, q.z - z); };
    if (!this.voz.length && Math.min(...K.map((q) => m(q, V.celo(1).l))) < Math.min(...K.map((q) => m(q, c)))) { V.obeh(); this.orez(); } const blizsie = m(K[0], V.celo(-1).l) <= m(K[1], V.celo(-1).l), nove = blizsie ? g.voz : g.voz.slice().reverse();
    this.voz = [...this.voz, ...nove]; const { H, T, P, L } = V; V.set(['R' + RUS, ...this.voz], NIC); V.P = P; V.H = H; V.T = T; V.vzad(V.L - L); this.orez(); g.V.set([], NIC); this.G = this.G.filter((q) => q !== g);
  }
  /** ako v hre klávesom V: rušeň prejde na druhý koniec vozňov */
  obehni() { const V = this.V, T = V.T, P = V.P.map((p) => [p.e, -p.d]).reverse(); this.voz.reverse(); V.set(['R' + RUS, ...this.voz], NIC); V.zPolohy({ P, e: T.e, s: T.s, d: -T.d }); this.orez(); this.kresli(); return true; }
  odpoj(n) {
    const V = this.V, a = V.voz[V.voz.length - n], l = V.at(a.D - a.z.len / 2), j = V.P.indexOf(l.p), P = V.P.slice(0, j + 1).map((p) => [p.e, p.d]), odd = this.voz.slice(this.voz.length - n), H = { P: V.P.map((p) => [p.e, p.d]), e: V.H.e, s: V.H.s, d: V.H.d };
    this.voz = this.voz.slice(0, this.voz.length - n); const g = { e: l.e, voz: odd, V: this.vlakN(odd, { P, e: l.e, s: l.s, d: l.d }) }; this.G.push(g); g.V.pose(0, 0, 0); V.set(['R' + RUS, ...this.voz], NIC); V.zPolohy(H); this.orez();
  }
  /** vozne spustené z pahorka sa v simulácii hneď postavia na svoju koľaj */
  zPahorka(k) { const { N } = this, g = this.G[this.G.length - 1], c = dolu(N, this.D.P, k.e), uz = this.G.filter((q) => q !== g && q.e === k.e).reduce((a, q) => a + dl(q.voz) + 3, 0); if (!c) return; const [e, d] = c.hrany[c.hrany.length - 1], m = kdeZastane(N, e, uz), E = N.edges[e]; g.e = e; g.voz.reverse(); g.V.set(g.voz, NIC); g.V.zPolohy({ P: [[e, d]], e, s: d > 0 ? m : E.len - m, d }); g.hot = 0; }
  /** vráti true, keď sa práve dokončil krok */
  krok(dt) {
    if (this.zle || !this.D.K[this.i]) return false; if (this.cakaj > 0) { this.cakaj -= dt; return false; } const q = this.krk; if (!q) { if (this.hladaj() || (this.voz.length && this.obehni() && this.hladaj())) this.cakaj = 0.8; else this.zle = 'Ďalšia cesta sa nenašla, skús Ďalší krok.'; return false; }
    const v = Math.max(0.35, Math.min(q.o && q.d < 25 && !q.obrat ? PRIBLIZ : RYCH, Math.sqrt(q.d * 0.9))), m = Math.min(q.d, v * dt), g = m ? Math.abs(this.V.move(q.sg * m)) : 0; this.di += g; this.w += q.sg * g / 0.5; this.v = v; q.d -= m; let hot = false;
    if (q.d <= 0.01) { this.v = 0; this.krk = null; if (q.obrat) this.cakaj = 1.5; else { const k = this.D.K[this.i]; if (k.a === 'vezmi') this.pripoj(q.o.g); else this.odpoj(k.n); if (k.a === 'pusti') this.zPahorka(k); this.i++; this.cakaj = 3; hot = true; } } else if (m && g < m * 0.5) { this.krk = null; this.zas = (this.zas || 0) + 1; if (this.zas > 5) this.zle = 'Rušeň narazil na koniec koľaje, skús Ďalší krok.'; }
    this.kresli(); return hot;
  }
  kresli() { this.V.pose(this.di, this.w, this.v); for (const g of this.G) if (!g.hot) { g.V.pose(0, 0, 0); if (g.p) for (const w of g.V.voz) Vlak.nalozVoz(w, 0); g.hot = 1; } }
  miesto() { const w = this.V.voz[0].G.position; return { x: w.x, y: w.y, z: w.z }; }
}
