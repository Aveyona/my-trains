// Odpojenie a pripojenie súpravy počas jazdy: vozne ostanú stáť na koľaji, rušeň odíde a môže sa po ne vrátiť z oboch strán.
import { Vlak } from './vlak.js';

const DOSAH = 6; // najviac koľko metrov od vozňov sa dá spriahnuť
const obrat = (l) => ({ e: l.e, s: l.s, d: -l.d });

export class Spriahlo {
  /** h = { S, net, scene, vlak, celo, locs, spec(), toast, snd, povol() → text dôvodu alebo '' , hotovo(pripojene) } */
  constructor(h) { this.h = h; this.o = null; this.t = 0; this.gen = 0; }
  get odpojene() { return !!this.o; }
  get ids() { return this.o ? this.o.voz.map((v) => v.t.m.id) : []; }
  /** popis tlačidla */
  get popis() { return this.o ? 'Pripojiť vozne' : 'Odpojiť vozne'; }
  novy() { const o = new Vlak(this.h.scene, this.h.net); o.spolu = true; this.gen = this.h.net.gen; return o; }
  /** zruší odstavené vozne (nová jazda, opustenie vlaku) */
  zrus() { if (!this.o) return; const o = this.o; this.o = null; for (const v of o.voz) { this.h.scene.remove(v.G, ...v.B); } }
  prepni() { const { S, toast, vlak } = this.h; if (Math.abs(S.v) > 0.05) return toast('Vozne sa dajú odpojiť a pripojiť, až keď vlak stojí.'); if (vlak.car) return toast('Najprv sa vráť do rušňa (K).'); const n = this.h.povol(); if (n) return toast(n); return this.o ? this.pripoj() : this.odpoj(); }
  odpoj() {
    const { vlak, S, snd, toast } = this.h; if (!vlak.voz.length) return toast('Rušeň ide bez vozňov, nie je čo odpojiť.');
    const o = this.novy(); Object.assign(o, { loko: vlak.loko, voz: vlak.voz, P: vlak.P.map((p) => ({ ...p })), H: obrat(obrat(vlak.H)), T: obrat(obrat(vlak.T)) }); o.prepocitaj(); this.o = o;
    vlak.voz = []; vlak.ids = null; vlak.prepocitaj(); vlak.T = vlak.at(vlak.L); while (vlak.P.length > 1 && vlak.P[0] !== vlak.T.p) vlak.P.shift(); for (const g of vlak.spr) if (g.parent) g.parent.remove(g);
    S.power = 0; S.brake = Math.max(4, S.brake); o.pose(0, 0, 0); this.h.locs(); snd.hit(0.5, 90); snd.puff(0.3, 1.2); this.h.hotovo(false); toast('Vozne sú odpojené a zabrzdené. Späť ich pripojíš klávesom <b>G</b>, keď prídeš k nim.');
  }
  /** konce odstavenej súpravy: p = strana, kde bol rušeň, z = koniec vlaku; l = krajný podvozok */
  konce() { const o = this.o, a = o.voz[0], b = o.voz[o.voz.length - 1], k = o.loko.bogie; return [{ k: 'p', l: o.at(k + a.D - a.z.bogie), over: a.z.len / 2 - a.z.bogie, G: a.G }, { k: 'z', l: o.at(k + b.D + b.z.bogie), over: b.z.len / 2 - b.z.bogie, G: b.G }]; }
  /** najbližší koniec vozňov po koľaji pred čelom vlaku v smere sg; vráti { m: medzera, k } alebo null */
  pred(sg, max = 90) {
    if (!this.o) return null; const { net, celo } = this.h, c = celo(sg), P = net.ahead(c.l, sg, max); let n = null;
    for (const q of this.konce()) for (const p of P) { if (p.e !== q.l.e) continue; const d = (q.l.s - p.from) * p.sign; if (d < -0.01 || d > p.len + 0.01) continue; const m = p.d0 + d - c.over - q.over; if (!n || m < n.m) n = { m, k: q.k }; break; } return n;
  }
  /** koľko metrov je voľných po odstavené vozne; počíta sa len blízko nich */
  volno(sg, x, z) { if (!this.o) return 1e9; const V = this.o.voz; if (![V[0], V[V.length - 1]].some((v) => Math.hypot(v.G.position.x - x, v.G.position.z - z) < 90)) return 1e9; const n = this.pred(sg); return n && n.m > -8 ? Math.max(0, n.m) : 1e9; }
  pripoj() {
    const { vlak, S, toast, snd } = this.h, o = this.o; let n = null, sg = 1; for (const s of [-1, 1]) { const q = this.pred(s, 400); if (q && q.m > -8 && (!n || q.m < n.m)) { n = q; sg = s; } }
    if (!n) return toast('Vozne nie sú na tvojej koľaji. Prestav výhybky a príď k nim.'); if (n.m > DOSAH) return toast(`Vozne sú ďaleko, ešte <b>${Math.round(n.m)} m</b>. Príď k nim bližšie než na ${DOSAH} metrov.`);
    void sg; const V = o.voz, a = V[0], b = V[V.length - 1], k = o.loko.bogie, N = o.at(k + a.D - a.z.bogie), Z = o.at(k + b.D + b.z.bogie), dl = b.D + b.z.bogie - a.D + a.z.bogie; let P = o.P.slice(o.P.indexOf(Z.p), o.P.indexOf(N.p) + 1).map((p) => ({ e: p.e, d: p.d })), H = { e: N.e, s: N.s, d: N.d }, T = { e: Z.e, s: Z.s, d: Z.d };
    if (n.k === 'z') { P = P.reverse().map((p) => ({ e: p.e, d: -p.d })); [H, T] = [obrat(T), obrat(H)]; V.reverse(); }
    this.o = null; vlak.loko = this.h.spec(); vlak.voz = V; vlak.ids = null; vlak.P = P; vlak.H = H; vlak.T = T; vlak.prepocitaj(); vlak.vpred(vlak.L - dl); Object.assign(S, { flip: 1, rev: 1, power: 0, brake: Math.max(4, S.brake), wheel: 0, sit: S.sit < 0 ? S.sit : 0 });
    this.h.locs(); snd.hit(0.8, 80); snd.puff(0.25, 0.9); this.h.hotovo(true); toast('Vozne sú pripojené. Skús brzdu a môžeš ísť, vpred je smer od vozňov.');
  }
  /** odstavené vozne v scéne; dt = sekundy */
  krok(dt, cam) { if (!this.o) return; if (this.gen !== this.h.net.gen) return this.zrus(); this.o.blizko(cam); this.t += dt; if (this.t > 1) { this.t = 0; this.o.pose(0, 0, 0); } }
  uloz() { const o = this.o; return o ? { voz: this.ids, P: o.P.map((p) => [p.e, p.d]), e: o.H.e, s: +o.H.s.toFixed(2), d: o.H.d } : null; }
  obnov(j) { this.zrus(); const { net } = this.h; if (!j || !j.voz || !j.voz.length || j.P.some((p) => !net.edges[p[0]]) || !net.edges[j.e]) return; const o = this.novy(); o.set(j.voz, this.h.spec()); o.zPolohy(j); this.o = o; o.pose(0, 0, 0); }
}
