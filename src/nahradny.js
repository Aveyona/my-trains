// Náhradný vlak: keď sa vlak s cestujúcimi na trati nedá opraviť, príde po koľaji motorový vozeň, hasič ľudí prevedie popri trati,
// po jednom nastúpia a vozeň s nimi odíde. Až potom ide po pokazený vlak odťahový rušeň.
import { Odtah } from './odtah.js';

const PRICHOD = 20, MEDZERA = 9, BOK = 2.4;
export class Nahradny extends Odtah {
  /** h ako Odtah, navyše ev = Zasah s vyvedenými cestujúcimi, rusen() → model motorového vozňa, vyprazdni(podiel) = ubudnú ľudia vo vlaku */
  start() {
    const { net, scene, ces, ev } = this.h, m = this.h.rusen(), len = m.spec.len, a = this.dlzka(1), dd = ev && ev.d; if (!m.spec.osob || !ev || !ev.ev || !dd || !dd.w || !dd.w.G || a < len + MEDZERA + 40) return false; this.sg = 1; this.spec = m.spec; this.D = Math.min(230, a - len - 8);
    this.pred = net.ahead(this.h.celo(1).l, 1, MEDZERA + len + 12); this.vzad = net.ahead(this.h.celo(1).l, -1, 90); const q = ev.pri(dd, 0), k = ev.pri(dd, 1); let n = 1e9; this.u0 = -20; for (let u = 0; u > -88; u -= 0.5) { const p = this.os(u), l = Math.hypot(p.x - q[0], p.z - q[1]); if (l < n) { n = l; this.u0 = u; } }
    { const p = this.os(this.u0), o = this.os(this.u0 + 1); this.str = (o.x - p.x) * (k[1] - q[1]) - (o.z - p.z) * (k[0] - q[0]) > 0 ? 1 : -1; } // na ktorej strane koľaje ľudia stoja
    for (let u = this.u0; u < MEDZERA + 5; u += 4) { const p = this.os(u), w = this.B(u); if (Math.abs(ces.zem(w[0], w[1], p.y - 0.4) - p.y) > 2) return false; } // na moste a strmom násype sa popri vlaku ísť nedá
    const L = (this.L = m.exterier()); for (const o of [L.body, L.head, ...L.bogies]) scene.add(o); this.svetla(0); this.w = 0; this.t = 0; this.v = 0; this.f = 'ide'; this.d = this.D; this.n = this.nn = ev.ev.length; this.dnu = 0; this.poloz(); return true;
  }
  svetla(von) { const l = this.L.lamps; if (l) l.forEach((q, i) => { q.white.visible = i === (von ? 1 : 0); q.red.visible = i !== (von ? 1 : 0); }); }
  /** os koľaje u metrov pred čelom vlaku, záporné = popri vlaku */
  os(u) { const P = this.P; this.P = u < 0 ? this.vzad : this.pred; const r = this.bod(Math.abs(u)); this.P = P; return r; }
  B(u, o = BOK) { const p = this.os(u), q = this.os(u + 0.8), l = Math.hypot(q.x - p.x, q.z - p.z) || 1; return [p.x - (q.z - p.z) / l * o * this.str, p.z + (q.x - p.x) / l * o * this.str]; }
  /** dvere motorového vozňa najbližšie k pokazenému vlaku */
  dvereVozna() { const o = this.spec.osob, G = this.L.body, w = this.B(MEDZERA + 3); G.updateMatrixWorld(true); const z = Math.min(...o.dvere), v = (s) => { const p = G.localToWorld(G.position.clone().set(s * 2, 0, z)); return Math.hypot(p.x - w[0], p.z - w[1]); }; return { w: { G }, s: v(1) < v(-1) ? 1 : -1, z, sch: o.sirka || 1.45, F: o.F || 1.2 }; }
  prestup() {
    const { ev, snd } = this.h, d = this.dv = this.dvereVozna(), C = ev.ev, [x, z] = ev.pri(d, 0.85), k = MEDZERA + Math.abs(-this.spec.len / 2 - d.z), cesta = (c, r) => { for (let u = this.u0 + 3; u < k - 2; u += 7) c.chod(...this.B(u), r); }; snd.beep(880, 0.25, 0.03);
    const H = ev.C[0]; H.zrus(); cesta(H, 1.7); { const v = ev.pri(d, 1.15, 1.9); H.chod(...v, 1.5).cakaj(9999, 'mava', ev.otoc(v, ev.pri(d, 0))); }
    // kto stojí bližšie k náhradnému vlaku, ide prvý
    [...C].sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).forEach((c, i) => { c.zrus().cakaj(2 + i * 1.9); cesta(c, 1.35); c.chod(x, z, 1.2).dvere(d, 1).robi(() => { c.g.visible = false; c.hotovy = true; this.dnu++; this.h.vyprazdni(this.dnu / this.n); }); });
  }
  /** nastúpení cestujúci už nepatria k zásahu */
  uprac() { const { ev } = this.h; if (!ev.ev || !this.dnu) return; for (const c of ev.ev) if (c.hotovy) c.zahod(); ev.L = ev.L.filter((c) => !c.hotovy || !ev.ev.includes(c)); ev.ev = ev.ev.filter((c) => !c.hotovy); }
  krok(dt) {
    if (!this.f) return; const { S, ev } = this.h; this.t += dt; if (this.f !== 'odchod') { S.v = 0; S.power = 0; }
    if (this.f === 'ide') { const k = Math.min(1, this.t / PRICHOD), d = MEDZERA + (this.D - MEDZERA) * (1 - k) ** 1.7; this.w += (this.d - d) / (this.spec.wheel || 0.5); this.d = d; if (k >= 1 && (ev.ev.every((c) => c.U.length <= 1) || this.t > 70)) { this.f = 'prestup'; this.t = 0; this.poloz(); this.prestup(); } }
    else if (this.f === 'prestup') { if (this.h.ces.dvereV) this.h.ces.dvereV.stanica(this.dv); if (this.dnu >= this.n || this.t > 130) { this.f = 'zavri'; this.t = 0; this.h.nastupili(); ev.odidi(false); } return; }
    else if (this.f === 'zavri') { if (this.t > 3) { this.f = 'odchod'; this.svetla(1); this.h.snd.beep(740, 0.3, 0.03); } return; }
    else { this.v = Math.min(14, this.v + dt * 0.8); this.d += this.v * dt; this.w -= this.v * dt / (this.spec.wheel || 0.5); if (this.d >= this.D) return this.koniec(); }
    this.poloz();
  }
  koniec() { this.h.vyprazdni(1); if (this.h.ev.G) this.h.ev.odidi(false); this.reset(); this.h.hotovo(); }
  reset() { if (this.f) this.uprac(); super.reset(); }
}
