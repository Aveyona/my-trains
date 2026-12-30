// Nočná hliadka v stanici: čistá logika bez grafiky, aby sa dala skúšať v Node (tools/skusky/drezina-hliadka.mjs). Kreslí ju src/drezina-misia.js.
// Strážnik chodí po trase, vidí len pred seba a len to, čo nezakrýva stena, vozeň alebo debna. Beh počuje, chôdzu takmer nie.

export const OBT_HLIADKY = {
  lahka: { n: 2, vidi: 17, uhol: 0.5, rast: 0.55, beh: 13, chod: 1.6, nah: 4.1 },
  normalna: { n: 2, vidi: 22, uhol: 0.56, rast: 0.8, beh: 16, chod: 2.2, nah: 4.4 },
  narocna: { n: 3, vidi: 27, uhol: 0.62, rast: 1.05, beh: 20, chod: 3, nah: 4.7 },
};
const CHOD = 1.25, HLADA = 1.9, CHYTI = 1.5, BLIZKO = 2.6, STRATI = 4.5;
const uhl = (a) => { while (a > Math.PI) a -= 6.283185; while (a < -Math.PI) a += 6.283185; return a; };

export class Straznici {
  /** o = { obt: OBT_HLIADKY[..], trasy: [[{ x, z, t = koľko stojí, a = kam sa pritom díva }]], zakryte(x0, z0, x1, z1) = medzi bodmi je prekážka, volne(x, z) = dá sa tam stáť } */
  constructor(o) { this.o = o; this.k = o.obt; this.L = o.trasy.slice(0, this.k.n).map((T, i) => { const p = T[0]; return { i, T, n: 0, x: p.x, z: p.z, a: p.a ?? 0, st: 'hliadka', t: p.t || 0, pod: 0, v: 0, ex: 0, ez: 0, strata: 0, obch: 0 }; }); this.nova = null; }
  /** najvyššie podozrenie 0–1; 1 = naháňa */
  get podozrenie() { return this.L.reduce((m, s) => Math.max(m, s.st === 'nahana' ? 1 : s.st === 'hlada' ? Math.max(0.55, s.pod) : s.pod), 0); }
  get stav() { return this.L.some((s) => s.st === 'nahana') ? 'nahana' : this.L.some((s) => s.st === 'hlada') ? 'hlada' : this.podozrenie > 0.12 ? 'pozor' : 'pokoj'; }
  /** ako dobre strážnik s vidí hráča: 0 = nevidí, 1 = zblízka v strede svetla */
  vidi(s, h) {
    const dx = h.x - s.x, dz = h.z - s.z, d = Math.hypot(dx, dz), D = this.k.vidi * (s.st === 'nahana' ? 1.35 : 1); if (d > D) return 0;
    const u = Math.abs(uhl(Math.atan2(-dx, -dz) - s.a)); if (d > BLIZKO && u > this.k.uhol) return 0; if (d <= BLIZKO && u > 1.9) return 0; if (this.o.zakryte(s.x, s.z, h.x, h.z)) return 0;
    return Math.max(0.12, (1 - d / D) * (1 - 0.45 * u / this.k.uhol)) * (h.ide ? 1 : 0.6);
  }
  otoc(s, a, k) { s.a += uhl(a - s.a) * Math.min(1, k); }
  /** krok k bodu; prekážku obíde bokom. Vráti vzdialenosť, ktorá ostáva. */
  k_(s, x, z, r, dt) {
    const dx = x - s.x, dz = z - s.z, d = Math.hypot(dx, dz); if (d < 0.05) { s.v = 0; return d; } const n = Math.min(d, r * dt), a0 = Math.atan2(-dx, -dz); for (const o of [0, 0.5, -0.5, 1, -1, 1.55, -1.55, 2.2, -2.2]) { const a = a0 + o * (s.obch < 0 ? -1 : 1), X = s.x - Math.sin(a) * n, Z = s.z - Math.cos(a) * n; if (!this.o.volne(X, Z)) continue; if (o && !s.obch) s.obch = Math.sign(o); if (!o) s.obch = 0; s.x = X; s.z = Z; s.v = r; this.otoc(s, a, dt * 7); return Math.hypot(x - X, z - Z); } s.v = 0; return d;
  }
  /** h = { x, z, ide, bezi }; vráti '' alebo 'chyteny' */
  krok(dt, h) {
    this.nova = null; let chyt = ''; for (const s of this.L) {
      const w = this.vidi(s, h), d = Math.hypot(h.x - s.x, h.z - s.z), hl = h.bezi ? this.k.beh : h.ide ? this.k.chod : 0; s.v = 0;
      if (w > 0) { s.ex = h.x; s.ez = h.z; }
      if (s.st === 'nahana') {
        if (w > 0) s.strata = 0; else if ((s.strata += dt) < 1.2) { s.ex = h.x; s.ez = h.z; } /* chvíľu tuší, kam bežal */
        const r = this.k_(s, s.ex, s.ez, this.k.nah, dt); if (d < CHYTI && Math.abs((h.y ?? 0) - (s.y ?? h.y ?? 0)) < 2.5) chyt = 'chyteny'; if (s.strata > STRATI || (s.strata > 1.2 && r < 0.4)) { s.st = 'hlada'; s.t = 9; s.pod = 0.6; this.nova = [s, 'stratil']; } continue;
      }
      if (w > 0) s.pod += w * this.k.rast * 1.7 * dt; else if (d < hl) { s.pod = Math.max(s.pod, 0.3); if (s.st === 'hliadka') { s.st = 'pozor'; s.t = 2.6; this.nova = [s, 'poculi']; } s.ex = h.x; s.ez = h.z; } else s.pod = Math.max(0, s.pod - dt * (s.st === 'hlada' ? 0.05 : 0.16));
      if (s.pod >= 1) { s.pod = 1; s.st = 'nahana'; s.strata = 0; s.obch = 0; this.nova = [s, 'stoj']; continue; }
      if (s.st === 'hliadka') {
        if (s.pod > 0.25) { s.st = 'pozor'; s.t = 2.6; this.nova = [s, 'videli']; continue; }
        const c = s.T[s.n]; if (s.t > 0) { s.t -= dt; if (c.a !== undefined) this.otoc(s, c.a + Math.sin(s.t * 0.9) * 0.35, dt * 3); if (s.t <= 0) s.n = (s.n + 1) % s.T.length; } else if (this.k_(s, c.x, c.z, CHOD, dt) < 0.25) { s.t = c.t || 0.01; s.obch = 0; } else if ((s.bl = s.v ? 0 : (s.bl || 0) + dt) > 3) { s.bl = 0; s.n = (s.n + 1) % s.T.length; }
      } else if (s.st === 'pozor') { this.otoc(s, Math.atan2(-(s.ex - s.x), -(s.ez - s.z)), dt * 3.5); if ((s.t -= dt) <= 0) { if (s.pod > 0.42) { s.st = 'hlada'; s.t = 8; } else { s.st = 'hliadka'; s.t = 0; } } } else {
        if (this.k_(s, s.ex, s.ez, HLADA, dt) < 0.6 || !s.v) { s.v = 0; s.a += Math.sin(s.t * 1.4) * dt * 1.3; } if ((s.t -= dt) <= 0) { s.st = 'hliadka'; s.t = 0; s.pod = Math.min(s.pod, 0.2); this.nova = [s, 'nic']; }
      }
    } return chyt;
  }
  /** po chytení začne hliadka odznova */
  znova() { for (const s of this.L) Object.assign(s, { n: 0, x: s.T[0].x, z: s.T[0].z, a: s.T[0].a ?? 0, st: 'hliadka', t: s.T[0].t || 0, pod: 0, strata: 0, obch: 0 }); }
}
