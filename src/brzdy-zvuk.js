// Zvuk bŕzd po celom vlaku. Odbrzdenie ide potrubím od rušňa dozadu, každý vozeň vypustí vzduch z valca sám a zo svojho miesta.
// Staré vozne a rušne majú klátiky (klepnú o koleso, pred zastavením pískajú), nové kotúče (krátke syknutie, takmer nepískajú). Rozdelenie podľa radu je odhad.
// Vzor: nahrávky na freesound.org 322886, 199535 (písanie okolo 4,7 kHz, silnie až do zastavenia) a 231711 (syknutie pri odbrzdení). Nahrávky v hre nie sú.
import { novaBdelost } from './hlasy.js';
import { kotuce } from './vozne.js';
const R = Math.random, VLNA = 180, NAJVIAC = 14; // m/s, počet vozidiel
export class BrzdyZvuk {
  /** r = Ruch (snd, S, vlak, smer(), puk()) */
  constructor(r) { this.r = r; this.H = []; this.t = 0; this.V = []; this.W = null; this.b = 0; }
  /** vozidlá od rušňa: d = vzdialenosť za čelom, st = staré brzdy, p = tlak vo valci, z = tlak, od ktorého sa vypúšťa */
  vozidla() {
    const { vlak, S } = this.r.h, W = vlak.voz; if (this.W === W && this.V.length === Math.min(NAJVIAC, W.length + 1) && this.id === this.r.h.snd.hid) return; this.W = W; this.id = this.r.h.snd.hid; const n = S.cyl;
    this.V = [{ d: 0, st: !novaBdelost(String(this.id)), p: n, z: n }, ...W.slice(0, NAJVIAC - 1).map((w) => ({ d: w.D || 0, w, st: !(w.t && kotuce(w.t.m)), nakl: !!(w.t && w.t.m.nakl), p: n, z: n }))]; this.H = [[this.t, n]];
  }
  /** [sila, smer]: ako počuť vozidlo i z miesta hráča */
  kde(q, i) {
    const { h } = this.r, car = h.vlak.car || 0; if (h.dnu()) return [i === car ? 0.7 : Math.abs(i - car) === 1 ? 0.16 : 0, i > car ? 0.5 : i < car ? -0.5 : 0];
    const s = this.r.smer(q.w ? q.w.G.position : h.center); return [1 / (1 + (s[1] / 13) ** 1.5), s[0]];
  }
  krok(dt) {
    const { S, snd } = this.r.h, T = snd.tech; this.t += dt; this.vozidla(); const H = this.H, c = S.cyl; if (Math.abs(H[H.length - 1][1] - c) > 0.02) H.push([this.t, c]); while (H.length > 1 && H[1][0] < this.t - 4) H.shift();
    let i = H.length - 1, naj = 0; const zv = T && T.ok;
    for (const [k, q] of this.V.entries()) {
      const kedy = this.t - q.d / VLNA; while (i > 0 && H[i][0] > kedy) i--; const p = H[i][1], bol = q.p; q.p = p; if (p >= bol) q.z = Math.max(p, q.z - 0.01);
      if (!zv) { q.z = p; continue; } const a = this.kde(q, k); if (a[0] > naj) { naj = a[0]; this.b = q.st ? 1 : 0; }
      if (a[0] < 0.03) { q.z = p; continue; }
      if (bol < 0.15 && p >= 0.15 && q.st) this.priloz(q, a); // klátik dosadne na koleso
if (q.z - p > 0.25) { const e = Math.min(p, S.emerg ? 5 : (S.brake || 0) * 0.4); this.vypust(q, a, q.z - e, e < 0.05); q.z = e; } // jedno syknutie až po tlak, ktorý žiada páka
    }
    snd.klat = this.b;
  }
  priloz(q, [a, s]) { const { r } = this, g = r.h.snd.g.jazda; r.puk(g, 'lowpass', 260, 1, a * (q.nakl ? 0.3 : 0.16), 0.07, R() * 0.1, s); if (q.nakl) r.ocel(g, a * 0.1, 0.8 + R() * 0.3, 0.03 + R() * 0.1, s); }
  /** o = o koľko klesne tlak; uplne = valec je prázdny */
  vypust(q, [a, s], o, uplne) {
    const { r } = this, snd = r.h.snd, g = snd.g.jazda, T = snd.tech, k = Math.min(1, 0.35 + o * 0.3), z = R() * 0.12;
    if (q.st) { T.fuk1(g, 'bandpass', 2600 + R() * 500, 1500, 0.45, a * k * 0.5, 0.05, (q.nakl ? 1.5 : 0.8) + o * (q.nakl ? 0.75 : 0.45), z, s); if (uplne) r.puk(g, 'lowpass', 210, 1, a * 0.22, 0.08, z + 0.5 + o * 0.2, s); }
    else { T.fuk1(g, 'highpass', 2300, 3400, 0.5, a * k * 0.42, 0.012, 0.35 + o * 0.12, z, s); if (uplne) r.puk(g, 'bandpass', 900, 2, a * 0.12, 0.03, z, s); }
  }
}
