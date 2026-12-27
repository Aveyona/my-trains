// Odtiahnutie pokazeného vlaku: po koľaji príde druhý rušeň, posunovač ho zavesí a vlak sa pomaly pohne. Potom hra prejde do depa.
import * as THREE from 'three';
import { Clen } from './clen.js';

const PRICHOD = 15, ZAVES = 6.5, TAH = 8, mat = new THREE.MeshLambertMaterial({ vertexColors: true });
export class Odtah {
  /** h = { scene, ces, net, S, snd, celo(smer) → čelo vlaku, rusen() → model rušňa, hotovo() } */
  constructor(h) { this.h = h; this.f = ''; }
  get ide() { return !!this.f; }
  dlzka(sg) { let n = 0; for (const q of this.h.net.ahead(this.h.celo(sg).l, sg, 240)) n = q.d0 + q.len; return n; }
  /** false = na koľaji nie je pre rušeň miesto */
  start() {
    const { net, scene } = this.h, m = this.h.rusen(), len = m.spec.len, a = this.dlzka(1), b = this.dlzka(-1), sg = a > len + 45 || a >= b ? 1 : -1, voz = Math.max(a, b); void net; if (voz < len + 25) return false; this.sg = sg; this.D = Math.min(170, (sg > 0 ? a : b) - len - 4); const L = (this.L = m.exterier()); this.spec = m.spec; for (const o of [L.body, L.head, ...L.bogies]) scene.add(o); if (L.lamps) L.lamps.forEach((l, i) => { l.white.visible = i === 0; l.red.visible = false; });
    this.w = 0; this.t = 0; this.f = 'ide'; this.d = this.D; this.v = 0; this.poloz(); return true;
  }
  bod(d) { const P = this.P, q = P.find((x) => d >= x.d0 && d < x.d0 + x.len) || P[P.length - 1]; if (!q) return null; const s = q.from + q.sign * (Math.min(d, q.d0 + q.len) - q.d0), a = this.h.net.at(q.e, s, {}); a.y = this.h.net.y(q.e, s); return a; }
  /** rušeň stojí čelom k vlaku vo vzdialenosti d od spriahadla */
  poloz() {
    const L = this.L, l = this.spec.len, bg = this.spec.bogie; this.P = this.h.net.ahead(this.h.celo(this.sg).l, this.sg, this.d + l + 6); const p = this.bod(this.d + l / 2 - bg), q = this.bod(this.d + l / 2 + bg); if (!p || !q) return; const yaw = Math.atan2(-(p.x - q.x), -(p.z - q.z)), pi = Math.atan2(p.y - q.y, 2 * bg); for (const o of [L.body, L.head]) { o.position.set((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); o.rotation.set(pi, yaw, 0, 'YXZ'); }
    [p, q].forEach((c, i) => { const B = L.bogies[i]; if (!B) return; B.position.set(c.x, c.y, c.z); B.rotation.set(pi, yaw, 0, 'YXZ'); for (const k of B.userData.wheels || []) k.rotation.x = -this.w; });
  }
  posunovac() {
    const a = this.bod(0.1), b = this.bod(3), l = Math.hypot(b.x - a.x, b.z - a.z) || 1, tx = (b.x - a.x) / l, tz = (b.z - a.z) / l, k = (s) => this.h.net.near(a.x - tz * 4.5 * s, a.z + tx * 4.5 * s, 9), s = k(1) >= k(-1) ? 1 : -1, W = (u, o) => [a.x + tx * u - tz * o * s, a.z + tz * u + tx * o * s]; const y = a.y - 0.25, c = (this.c = new Clen({ scene: this.h.scene, ces: { zem: () => y } }, mat, { hore: 0xe0701c, dole: 0x26364e, ciapka: 0xe0701c, uniforma: 0 }, { doplnky: (q) => { for (const h of [1.02, 1.24]) q.box(0, h, 0, 0.355, 0.045, 0.262, 0xe6ee4a); } }));
    c.na(...W(5, 2.3), y); c.y = y; const [X, Z] = W(0, 1.15), [mx, mz] = W(0, 0), ot = Math.atan2(-(mx - X), -(mz - Z)); c.chod(X, Z, 2.2).cakaj(2.6, 'klaci', ot).chod(...W(0, 2.6), 1.6).cakaj(99, 'mava', ot);
  }
  krok(dt) {
    if (!this.f) return; const { S, snd } = this.h; this.t += dt; if (this.c) this.c.krok(dt, this.t);
    if (this.f === 'ide') { S.v = 0; const k = Math.min(1, this.t / PRICHOD), d = 0.12 + (this.D - 0.12) * (1 - k) ** 1.7; this.w += (this.d - d) / (this.spec.wheel || 0.5); this.d = d; if (k >= 1) { this.f = 'zaves'; this.t = 0; this.poloz(); snd.hit(0.3, 75); this.posunovac(); } }
    else if (this.f === 'zaves') { S.v = 0; if (this.t > ZAVES) { this.f = 'tah'; this.t = 0; snd.hit(0.2, 110); snd.puff(0.15, 1.2); } }
    else { this.v = Math.min(2.6, this.v + dt * 0.45); S.emerg = false; S.brake = 0; S.power = 0; S.v = this.sg * this.v; this.w -= this.v * dt / (this.spec.wheel || 0.5); if (this.t > TAH) return this.koniec(); }
    this.poloz();
  }
  koniec() { this.reset(); this.h.S.v = 0; this.h.hotovo(); }
  reset() { if (this.c) { this.c.zahod(); this.c = null; } if (this.L) { const L = this.L; this.h.scene.remove(L.body, L.head, ...L.bogies); this.L = null; } this.f = ''; }
}
