// Pochôdzkar: človek, ktorý kráča popri koľaji a kontroluje ju. Pozerá koľajnice, kľakne si k spojke, meria a zapisuje. Pred vlakom ustúpi a zakýva.
// Kde a kedy ide, vychádza z miesta na mape a zo spoločného času (plan-aut.js), takže ho všetci hráči vidia na tom istom mieste.
import * as THREE from 'three';
import { Clen } from './clen.js';
import { nah, cislo } from './plan-aut.js';

const SLOT = 1500, SANCA = 0.1, USEK = 260, IDE = 17, KUK = 8, mat = new THREE.MeshLambertMaterial({ vertexColors: true }); // s; pravdepodobnosť na km koľaje; m; s chôdze; s kontroly
const vybava = (b) => { b.box(-0.23, 0.92, 0.03, 0.12, 0.26, 0.3, 0x4a3524).rod([-0.2, 1.02, 0.03], [0.13, 1.47, 0.01], 0.011, 0x4a3524, 5); }, kladivo = (b) => b.rod([0, -0.5, 0.04], [0, -1.18, -0.2], 0.015, 0xb58a55, 6).box(0, -1.2, -0.21, 0.05, 0.05, 0.18, 0x5c6267);

export class Pochodzkar {
  /** h = { S, scene, net, world, ces, center, cas(), hod(), prsi(), vlaky() → polohy vozidiel, huka() } */
  constructor(h) { this.h = h; this.m = null; this.T = 0; this.tH = 0; this.zle = new Set(); this.dob = new Map(); this.prve = 12; }
  reset() { if (this.m) this.m.c.zahod(); this.m = null; this.zle.clear(); this.dob.clear(); this.gen = -1; }
  /** kadiaľ na koľaji e ide v tomto čase: { s0, R, g } alebo null */
  usek(e, sl) {
    const { net, world, ces } = this.h, E = net.edges[e]; if (!E || E.len < 220) return null; const h = cislo(e, sl, 733); if (nah(h, 1) > (this.cast ?? Math.min(0.5, E.len / 1000 * SANCA))) return null;
    const R = Math.min(USEK, E.len - 120), s0 = 60 + nah(h, 2) * (E.len - 120 - R), v = (l, s) => (l || []).some((x) => s > x[0] - 25 && s < x[1] + 25); const pa = net.at(e, s0 + R / 2, {}), bl = (Q) => Q.filter((q) => Math.abs(q.x - pa.x) < 700 && Math.abs(q.z - pa.z) < 700), ST = bl(net.stations), PR = bl(world.crossings); let naj = null;
    for (const g of nah(h, 3) < 0.5 ? [1, -1] : [-1, 1]) { let n = 0; for (; n <= R; n += 10) { const s = s0 + n; if (v(E.tu, s) || v(E.br, s)) break; const p = net.at(e, s, {}), y = net.y(e, s); if (ST.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 260) || PR.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 12)) break; let ok = true; for (const o of [2.3, 3.7]) { const x = p.x - p.tz * o * g, z = p.z + p.tx * o * g; if (net.near(x, z, 6, e) < 2.2 || Math.abs(ces.zem(x, z, y - 0.4) - y + 0.5) > 1.6) ok = false; } if (!ok) break; } n -= 10; if (n >= 70 && (!naj || n > naj.R)) naj = { s0, R: n, g }; } return naj && { ...naj, h, e, sl };
  }
  /** poloha podľa spoločného času: [vzdialenosť po úseku, smer, čo robí] */
  kde(m) { const t = this.h.cas() + nah(m.h, 4) * 900, k = Math.floor(t / (IDE + KUK)), f = t - k * (IDE + KUK), d = (k * IDE + Math.min(f, IDE)) * 1.05, P = 2 * m.R, u = ((d % P) + P) % P; return [u < m.R ? u : P - u, u < m.R ? 1 : -1, f < IDE ? '' : ['klaci', 'meria', 'hlada', 'zapisuje', 'klaci'][nah(m.h, k, 5) * 5 | 0]]; }
  bod(m, u, o) { const { net } = this.h, a = net.at(m.e, m.s0 + u, {}); return [a.x - a.tz * o * m.g, a.z + a.tx * o * m.g, a]; }
  hladaj() {
    const { S, center, hod, prsi, cas, scene, ces, net } = this.h, H = hod(); if ((!S.run && !S.sleduj) || !net.raw || H < 6 || H > 18.7 || prsi()) return; const sl = Math.floor(cas() / SLOT); let n = 0; if (this.sl !== sl || this.gen !== net.gen || this.zle.size > 90000) { if (this.gen !== net.gen) this.prve = this.T + 12; this.sl = sl; this.dob.clear(); this.gen = net.gen; this.zle.clear(); }
    for (const E of net.list) { const e = E.i; if (E.len < 220 || this.zle.has(e)) continue; let m = this.dob.get(e); if (!m) { if (nah(cislo(e, sl, 733), 1) > (this.cast ?? Math.min(0.5, E.len / 1000 * SANCA))) { this.zle.add(e); continue; } const p = net.at(e, E.len / 2, {}); if (Math.hypot(p.x - center.x, p.z - center.z) > 1500 + E.len / 2) continue; if (++n > 1) break; m = this.usek(e, sl); if (!m) { this.zle.add(e); continue; } this.dob.set(e, m); }
      const [u] = this.kde(m), [x, z] = this.bod(m, u, 2.3), D = Math.hypot(x - center.x, z - center.z); if (D > 1300 || (D < 260 && this.T > this.prve)) continue; /* pred očami sa zjaví len hneď po načítaní miesta */
      const c = new Clen({ scene, ces }, mat, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0x2c3a52, latka: 1, uniforma: 0, vlasy: [0x3a2618, 0x9a958c, 0x1d1713][nah(m.h, 6) * 3 | 0] }, { doplnky: vybava, nastroj: kladivo }); c.na(x, z, net.y(m.e, m.s0 + u)); c.r = 1.05; this.m = { ...m, c, bok: 0, kl: new Map() }; return; }
  }
  /** blíži sa po trati vlak? stojace vozidlá sa nerátajú */
  vlak(m, dt) { const { c } = m; let n = null, D = 240; m.tP = (m.tP || 0) + dt; for (const [i, p] of this.h.vlaky().entries()) { const l = m.kl.get(i), v = l ? Math.hypot(p.x - l[0], p.z - l[1]) : 0; m.kl.set(i, [p.x, p.z]); const d = Math.hypot(p.x - c.x, p.z - c.z); if (v > 0.12 && v < 60 && d < D) { D = d; n = p; } } return n && { p: n, d: D }; }
  krok(dt) {
    this.T += dt; const m = this.m, { center, net, S } = this.h; if (!m) { if ((this.tH -= dt) <= 0) { this.tH = 1.1; this.hladaj(); } return; } const { c } = m, D = Math.hypot(c.x - center.x, c.z - center.z); if ((!S.run && !S.sleduj) || net.gen !== this.gen || D > 1700 || (D > 420 && (this.h.hod() > 19 || this.h.prsi() || Math.floor(this.h.cas() / SLOT) !== m.sl))) { c.zahod(); this.m = null; return; } c.g.visible = D < 700; if (D > 620) { const [u] = this.kde(m), [x, z] = this.bod(m, u, 2.3); c.x = x; c.z = z; return; }
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.25; m.v = this.vlak(m, 0.25); if (m.v) { m.stoj = this.T + 4; if (m.d1 !== undefined && m.v.d < 150 && this.h.huka()) m.mav = this.T + 4; m.d1 = m.v.d; if (m.v.d < 85 && !m.kyv) { m.kyv = 1; m.mav = this.T + 3.5; } } else m.kyv = 0; }
    const [u, sm, co] = this.kde(m), ust = m.stoj > this.T; if (ust && m.us === undefined) m.us = m.u ?? u; if (!ust) m.us = undefined; m.u = ust ? m.us : u; const [x, z, a] = this.bod(m, m.u, ust ? 3.6 : co ? 1.5 : 2.2), d = Math.hypot(x - c.x, z - c.z), [kx, kz] = this.bod(m, m.u, 0); c.zrus();
    if (d > 60) { c.x = x; c.z = z; } if (d > (c.sto ? 0.4 : 0.12)) { c.sto = 0; c.chod(x, z, ust ? 1.9 : Math.min(1.8, 1.05 + d * 0.25)); } else { c.sto = 1; const p = m.v && ust ? m.v.p : null, A = p ? Math.atan2(-(p.x - c.x), -(p.z - c.z)) : ust || co ? Math.atan2(-(kx - c.x), -(kz - c.z)) : Math.atan2(-a.tx * sm, -a.tz * sm); c.cakaj(1, ust ? (m.mav > this.T ? 'mava' : 'volny') : co || 'volny', A); } c.krok(dt, this.T);
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { vybava, kladivo };
