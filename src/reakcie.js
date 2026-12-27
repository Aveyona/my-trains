// Ľudia vnímajú vlak: pred rýchlo prechádzajúcim ustúpia od hrany a otočia sa, pri húkaní sa obzrú, deti na nástupišti zamávajú.
// Keď sú závory dlho dole, šoféri prvých áut vystúpia a čakajú pri aute; len čo sa majú závory zdvihnúť, nasadnú.
import { nah, cislo } from './plan-aut.js';

const RYCHLY = 11, CAKA = 13, BIC = 16; // m/s; sekundy státia, kým šofér vystúpi
export class Reakcie {
  /** h = { ces, cars, domoch, land, net, vlak(x, z) → { x, z, d, v } | null, huka() → { x, z } | null } */
  constructor(h) { this.h = h; this.t = 0; this.V = new Map(); this.T = 0; }
  reset() { for (const [c] of this.V) c.vonku = 0; this.V.clear(); }
  krok(dt) { this.T += dt; const { ces } = this.h; if (ces.on === false) return; if ((this.t -= dt) <= 0) { this.t = 0.25; this.perony(); this.priecestia(); } for (const q of ces.L) if (q.ust > 0) this.ustup(q, dt); this.soferi(dt); }
  perony() {
    const { ces } = this.h, H = this.h.huka(); for (const q of ces.L) {
      if (q.stav !== 'stoji' || !q.p || q.hov > 0) { if (q.mav) this.mavaj(q, 0); continue; } const v = this.h.vlak(q.x, q.z), bl = v && v.d < 75 && v.v > RYCHLY, hl = H && Math.hypot(H.x - q.x, H.z - q.z) < 170;
      if (bl) { q.ca = Math.atan2(-(v.x - q.x), -(v.z - q.z)) + (nah(q.h, 61) - 0.5) * 0.5; q.t = Math.max(q.t, 1.2); if (!q.ust && v.d < 60 && !q.ustal) { const W = ces.os(q.p).W / 2 - 0.35, a = ces.miesto(q.p, q.u, Math.min(W, q.o + 0.3), {}), b = ces.miesto(q.p, q.u, Math.max(-W, q.o - 0.3), {}), k = Math.hypot(v.x - a.x, v.z - a.z) > Math.hypot(v.x - b.x, v.z - b.z) ? 1 : -1; /* preč od koľaje, po ktorej vlak ide */ if (this.h.net.near(q.x, q.z, 6) < 3.4) for (let s = 0.5 + nah(q.h, 62) * 0.7; s > 0.18; s -= 0.15) { const co = Math.max(-W, Math.min(W, q.o + k * s)), n = ces.miesto(q.p, q.u, co, {}); if (Math.abs(co - q.o) > 0.15 && this.h.net.near(n.x, n.z, 6) > 2.05) { q.uo = co; q.ust = 1.8; break; } } q.ustal = 1; } } else if (!v || v.d > 160) q.ustal = 0;
      if (hl && !bl && nah(q.h, 63) < 0.8) { q.ca = Math.atan2(-(H.x - q.x), -(H.z - q.z)); q.t = Math.max(q.t, 1.6); }
      const m = v && v.d < 80 && v.v > 2 && q.iv && q.iv[4] < 1 && !(q.fl & 2) && (q.typ || 0) % 10 === 0 && nah(q.h, 64) < 0.7 ? 1 : 0; if (m !== (q.mav || 0)) this.mavaj(q, m);
    }
  }
  mavaj(q, m) { q.mav = m; q.typ = m ? 10 : 0; q.dieta = true; q.iv = null; }
  /** krok dozadu od hrany nástupišťa */
  ustup(q, dt) { q.ust -= dt; if (q.stav !== 'stoji' || !q.p) { q.ust = 0; return; } const d = q.uo - q.o, s = Math.min(Math.abs(d), 0.75 * dt); if (s < 1e-4) { q.ust = 0; return; } q.o += Math.sign(d) * s; this.h.ces.miesto(q.p, q.u, q.o, q); q.w = Math.min(0.6, (q.w || 0) + dt * 4); q.f += dt * 3.6; }
  // ---------------------------------------------------------------- šoféri pri závorách
  priecestia() {
    const { cars } = this.h, S = cars.cars.filter((c) => c.x !== undefined && !c.dead && !c.zr && !c.maj && c.k !== BIC && c.k !== 11 && c.v < 0.05); for (const c of S) { if (c.stuck || this.V.has(c)) continue; const g = cars.groups.find((q) => q.closed && Math.hypot(q.x - c.x, q.z - c.z) < 26); if (!g) { c.stojZ = 0; continue; } c.stojZ = (c.stojZ || 0) + 0.25; if (c.stojZ < CAKA + nah(c.h || 1, 71) * 9 || this.V.size >= 4) continue; const h = cislo(c.h || 1, 72); if (nah(h, 1) > 0.45) { c.stojZ = -60; continue; } this.von(c, g, h); }
  }
  von(c, g, h) {
    const ca = Math.cos(c.a), sa = Math.sin(c.a), pol = this.h.cars.pol(c.k), P = (b, d) => [c.x + ca * b - sa * d, c.z - sa * b - ca * d], dv = P(-1.25, 0.35), st = P(-1.35 - nah(h, 2) * 0.3, Math.min(pol, 2.4) + nah(h, 3) * 0.5); if (this.h.net.near(...st, 5) < 4.2) return; /* pri koľajach nikto nevystupuje */
    const q = this.h.domoch.clovek(h, { x: dv[0], z: dv[1], y: c.y, a: c.a, typ: 0, r: 0, w: 0 }); c.vonku = 1; this.V.set(c, { c, g, q, dv, st, k: 0, od: this.T });
  }
  soferi(dt) {
    const V = []; for (const [c, s] of this.V) { const { q, g } = s; if (c.dead) { this.V.delete(c); continue; } const vlak = this.h.vlak(g.x, g.z), dnu = s.dnu || !g.closed || (this.T - s.od > 6 && vlak && vlak.d < 9) || this.T - s.od > 240; if (dnu) s.dnu = 1; const k0 = s.k; s.k = Math.max(0, Math.min(1, s.k + (dnu ? -dt / 1.4 : dt / 2.4))); if (dnu && s.k <= 0) { c.vonku = 0; c.stojZ = -60; this.V.delete(c); continue; }
      const x = s.dv[0] + (s.st[0] - s.dv[0]) * s.k, z = s.dv[1] + (s.st[1] - s.dv[1]) * s.k, ide = Math.abs(s.k - k0) > 1e-4; q.x = x; q.z = z; q.y = this.h.land.y(x, z, q.y) + 0.02; const a = ide ? Math.atan2(-(s.st[0] - s.dv[0]), -(s.st[1] - s.dv[1])) + (dnu ? Math.PI : 0) : vlak && vlak.d < 200 ? Math.atan2(-(vlak.x - x), -(vlak.z - z)) : Math.atan2(-(g.x - x), -(g.z - z)); let e = a - q.a; e = Math.atan2(Math.sin(e), Math.cos(e)); q.a += e * Math.min(1, dt * 6); q.w = ide ? 0.8 : 0; if (ide) q.f += dt * 6; V.push(q); }
    if (V.length) { const D = this.h.domoch; D.navyse = (D.navyse || []).concat(V); }
  }
}
