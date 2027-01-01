// Pocit z letu: nárazy vetra, vstup do stúpavého prúdu, dosadnutie a drkotanie po tráve rozhýbu model aj pohľad pilota. Dráhu letu nemení, tú ráta src/lietanie.js, preto sa pristáva stále rovnako.
// Pružiny sú rovnaké ako pri kývaní kabíny vlaku (src/jazda.js). Nastavenie Kývanie pohľadu zmierňuje len pohľad, krídlo sa hýbe vždy.
const med = (x, a, b) => Math.max(a, Math.min(b, x)), pruz = (T, zl) => ({ x: 0, v: 0, w: 6.283 / T, z: zl });

export class LetPocit {
  /** h = { kyv() sila kývania pohľadu 0 až 1, up(x, y, z) stúpanie vzduchu v m/s, motor } */
  constructor(h) { this.h = h; this.P = { r: pruz(2.6, 0.3), p: pruz(2.1, 0.32), a: pruz(3.4, 0.3), y: pruz(0.9, 0.35), d: pruz(0.28, 0.3) }; this.sk = 0; this.hr = 0; this.uP = null; this.t = this.tr = 0; this.I = 0; this.fi = this.ri = 0; this.let = null; this.c = 0;
    /** pre model: posun y, náklony p, a, r v rad, zaťaženie krídla n, hrazda fi a ri, pretiahnutie mu 0 až 1; n = 1 je pokojný let */
    this.o = { y: 0, p: 0, a: 0, r: 0, n: 1, fi: 0, ri: 0, mu: 0 }; this.hlava = { x: 0, y: 0, z: 0, p: 0, r: 0 }; }
  /** T = poloha letu, f a r = ovládanie, H = výška nad zemou, w = vietor [x, z] v m/s */
  krok(dt, T, f, r, H, w) {
    if (!(dt > 0)) return; const P = this.P, l = !!T.let, W = w ? Math.hypot(w[0], w[1]) : 0, R = () => Math.random() * 2 - 1, mot = this.h.motor ? 0.75 : 1; this.c += dt; if (this.let !== null && l !== this.let) { if (!l) { P.y.v -= 0.5; P.p.v -= 0.35; P.d.v -= 0.12; } else { P.p.v += 0.16; P.r.v += R() * 0.25; } } this.let = l;
    this.fi += (med(f || 0, -1, 1) - this.fi) * Math.min(1, dt * 4); this.ri += (med(r || 0, -1, 1) - this.ri) * Math.min(1, dt * 4);
    if (l) {
      if ((this.t -= dt) <= 0) { this.t = 0.2; const s = Math.sin(T.a), k = Math.cos(T.a), d = 14, L = this.h.up(T.x - k * d, T.y, T.z + s * d), Q = this.h.up(T.x + k * d, T.y, T.z - s * d), u = (L + Q) / 2; this.hr = (L - Q) * 0.3; if (this.uP !== null) { const du = u - this.uP; P.y.v += med(du, -1, 1) * 0.9; P.p.v += med(du, -1, 1) * 0.22; } this.uP = u; }
      const zem = H < 70 ? (1 - H / 70) * Math.min(1, W / 6) : 0; const tb = med(((this.tb || 0) - 0.15) / 0.85, 0, 1); /* do 0,15 nič, potom jemné až výrazné trasenie */ if (tb > 0 && (this.tt = (this.tt || 0) - dt) <= 0) { this.tt = 0.07 + Math.random() * 0.12; P.d.v += R() * 0.16 * tb; P.r.v += R() * 0.1 * tb; }
      this.I += (med(0.3 + W * 0.05 + Math.abs(this.uP || 0) * 0.3 + zem * 0.7 + tb * 1.3, 0.3, 2.4) - this.I) * Math.min(1, dt); const I = this.I * mot;
      if ((this.tr -= dt) <= 0) { this.tr = 0.25 + Math.random() * 1.6 / (0.5 + I); const q = I * (0.35 + Math.random() * 0.65); P.r.v += R() * 0.2 * q; P.p.v += R() * 0.11 * q; P.a.v += R() * 0.06 * q; P.y.v += R() * 0.5 * q; if (Math.random() < 0.25) P.d.v += R() * 0.09 * q; }
    } else { this.I *= 1 - Math.min(1, dt * 2); this.uP = null; this.hr = 0; const v = T.v || 0; if (v > 0.5 && (this.tr -= dt) <= 0) { this.tr = this.h.motor ? 0.9 / (v + 2) : 1.6 / (v + 2); const q = this.h.motor ? Math.min(1, v / 9) : 0.35; P.d.v += R() * 0.34 * q; P.r.v += R() * 0.09 * q; P.p.v += R() * 0.05 * q; } }
    // pretiahnuté krídlo (hrazda odtlačená) letí s nosom hore, mäkne a chveje sa; vo veľkej rýchlosti drobne vibruje
    const pd = l ? T.pad || 0 : 0, mu = !l || H <= 4 ? 0 : T.pt !== undefined ? Math.max(med((T.pt - 0.3) / 0.5, 0, 1), pd) /* let ráta pretiahnutie sám (src/lietanie.js) */ : med((-this.fi - 0.45) / 0.45, 0, 1), ry = l ? med((this.fi - 0.55) / 0.45, 0, 1) : 0; this.mu = mu; if (pd && !this.pd) { P.p.v -= 0.7; P.y.v -= 1.2; P.r.v += R() * 0.5; } this.pd = pd; /* krídlo prepadlo: nos ide prudko dolu */ if (mu > 0 && (this.tm = (this.tm || 0) - dt) <= 0) { this.tm = 0.18 + Math.random() * 0.3; P.p.v += R() * 0.16 * mu * (1 + pd); P.r.v += R() * 0.12 * mu * (1 + 2 * pd); P.d.v += R() * 0.1 * mu * (1 + pd); } if (ry > 0 && (this.tv = (this.tv || 0) - dt) <= 0) { this.tv = 0.06 + Math.random() * 0.08; P.d.v += R() * 0.07 * ry; }
    this.sk += (med(this.hr, -0.13, 0.13) - this.sk) * Math.min(1, dt * 1.5); const ciel = { r: this.sk, p: mu * 0.06 * (1 - pd), a: l ? -this.ri * 0.03 : 0, y: 0, d: 0 }; // krídlo, pod ktorým vzduch viac stúpa, sa nadvihne; pri náklone nos chvíľu zaostáva
    const n = Math.ceil(dt / 0.02), d = dt / n; for (const k in P) { const p = P[k]; for (let i = 0; i < n; i++) { p.v += (p.w * p.w * (ciel[k] - p.x) - 2 * p.z * p.w * p.v) * d; p.x += p.v * d; } } P.r.x = med(P.r.x, -0.3, 0.3); P.p.x = med(P.p.x, -0.2, 0.2); P.y.x = med(P.y.x, -0.45, 0.45); P.d.x = med(P.d.x, -0.04, 0.04);
    const o = this.o; o.y = l ? P.y.x + P.d.x : Math.max(0, P.d.x * 0.6); o.p = P.p.x; o.a = P.a.x; o.r = P.r.x; o.n = l ? med(1 / Math.cos(T.r || 0) + P.y.v * 0.55 + P.d.v * 0.8, 0.2, 2.4) : 0; o.fi = this.fi; o.ri = this.ri; o.mu = mu; o.pad = pd;
    const k = +this.h.kyv() || 0, q = this.hlava; q.x = (this.ri * 0.1 + P.r.x * 0.12) * k; q.y = (P.d.x + P.y.x * 0.1) * k; q.z = P.p.x * 0.15 * k; q.p = (P.d.x * 0.35 - P.p.x * 0.4) * k; q.r = P.r.x * 0.2 * k; q.k = k;
  }
}
