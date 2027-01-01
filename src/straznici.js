// Nočná hliadka v stanici: čistá logika bez grafiky, aby sa dala skúšať v Node (tools/skusky/drezina-hliadka.mjs). Kreslí ju src/drezina-misia.js.
// Strážnik chodí po trase, vidí len pred seba a len to, čo nezakrýva stena, vozeň alebo debna. Beh počuje, chôdzu takmer nie.

export const OBT_HLIADKY = {
  lahka: { n: 7, vidi: 15, uhol: 0.5, rast: 0.55, beh: 13, chod: 1.6, nah: 4.1 },
  normalna: { n: 10, vidi: 18, uhol: 0.54, rast: 0.8, beh: 16, chod: 2.2, nah: 4.4 },
  narocna: { n: 12, vidi: 21, uhol: 0.58, rast: 1.05, beh: 20, chod: 3, nah: 4.7 },
};
const STRAZI = 5, KRUZOK = 5.5; // m: čo stráži stály strážnik a z akej diaľky sa s ním dá rozprávať
export const REC = KRUZOK;
const CHOD = 1.25, HLADA = 1.9, CHYTI = 1.5, BLIZKO = 2.6, STRATI = 4.5;
const uhl = (a) => { while (a > Math.PI) a -= 6.283185; while (a < -Math.PI) a += 6.283185; return a; };

export class Straznici {
  /** o = { obt: OBT_HLIADKY[..], trasy: [[{ x, z, t = koľko stojí, a = kam sa pritom díva }]], zakryte(x0, z0, x1, z1) = medzi bodmi je prekážka, volne(x, z) = dá sa tam stáť, hluk(x, z) = 0 až 1, nakoľko hluk vlaku prekryje kroky (netreba) } */
  constructor(o) { this.o = o; this.k = o.obt; this.L = o.trasy.slice(0, this.k.n).map((T, i) => { const p = T[0]; return { i, T, n: 0, x: p.x, z: p.z, a: p.a ?? 0, st: 'hliadka', t: p.t || 0, pod: 0, v: 0, ex: 0, ez: 0, strata: 0, obch: 0, kto: 0 }; }); this.nova = null; this.chytil = 0; }
  /** najvyššie podozrenie 0–1; 1 = naháňa */
  get podozrenie() { return this.L.reduce((m, s) => Math.max(m, s.st === 'nahana' ? 1 : s.vedla ? 0 : s.st === 'hlada' ? Math.max(0.55, s.pod) : s.pod), 0); }
  get stav() { return this.L.some((s) => s.st === 'nahana') ? 'nahana' : this.L.some((s) => s.st === 'hlada' && !s.vedla) ? 'hlada' : this.podozrenie > 0.12 ? 'pozor' : 'pokoj'; }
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
  /** stály strážnik stojí v bode a díva sa na to, čo stráži (co = [x, z]). Kto ide okolo, toho si nevšíma, ale k veci nikoho nepustí, kým ho niekto nezabaví rozhovorom */
  pridaj(x, z, a, co) { const s = { i: this.L.length, T: [{ x, z, a, t: 1e9 }], n: 0, x, z, a, st: 'hliadka', t: 1e9, pod: 0, v: 0, ex: 0, ez: 0, strata: 0, obch: 0, kto: 0, co }; this.L.push(s); return s; }
  /** hráč j sa so strážnikom rozpráva ešte t sekúnd */
  rozhovor(s, j, t) { if (s.st === 'nahana') return; s.rec = t; s.kto = j; s.pod = 0; }
  /** hráča j nebude naháňať, ale zastaví ho a vypytuje sa (výsluch v src/drezina-rec.js) */
  zastav(s, j) { Object.assign(s, { st: 'vysluch', t: 50, kto: j, pod: 0, rec: 0, obch: 0, vedla: 0 }); }
  /** strážnik s uveril výhovorke: ide s najviac dvoma ďalšími hľadať na miesto x, z, kde nič nie je */
  posli(s, x, z) { const D = (q) => Math.hypot(q.x - x, q.z - z); [s, ...this.L.filter((q) => q !== s && !q.co && !(q.rec > 0) && (q.st === 'hliadka' || q.st === 'hlada')).sort((a, b) => D(a) - D(b)).slice(0, 2)].forEach((q, i) => { const u = i * 2.1; Object.assign(q, { st: 'hlada', vedla: 1, t: Math.min(50, D(q) / HLADA + 10), pod: 0, obch: 0, ex: x + Math.sin(u) * i * 2.5, ez: z + Math.cos(u) * i * 2.5 }); }); }
  /** H = hráč alebo dvaja hráči { x, z, ide, bezi, vys = toho najprv zastavia a vypočujú, rec = práve sa rozpráva so strážnikom, preto si ho nikto nevšíma }; vráti '' alebo 'chyteny', kto to bol, je v this.chytil */
  krok(dt, H) {
    if (!Array.isArray(H)) H = [H]; this.nova = null; let chyt = ''; for (const s of this.L) {
      s.v = 0; if (s.st !== 'hlada') s.vedla = 0; if (s.st === 'vysluch') { const q = H[s.kto]; if (!q || (s.t -= dt) <= 0) { s.st = 'hliadka'; s.t = 0; } else if (Math.hypot(q.x - s.x, q.z - s.z) > 2.6) this.k_(s, q.x, q.z, this.k.nah, dt); else this.otoc(s, Math.atan2(-(q.x - s.x), -(q.z - s.z)), dt * 5); continue; }
      if (s.rec > 0) { const q = H[s.kto]; s.rec -= dt; if (!q || Math.hypot(q.x - s.x, q.z - s.z) > KRUZOK + 1.5) s.rec = 0; else this.otoc(s, Math.atan2(-(q.x - s.x), -(q.z - s.z)), dt * 5); if (s.rec > 0) continue; s.rec = 0; s.st = 'hliadka'; s.t = s.co ? 1e9 : 0; this.nova = [s, 'dorozpraval']; }
      let w = 0, h = null, j = 0, hl = false; const sl = this.o.hluk ? 1 - this.o.hluk(s.x, s.z) : 1; H.forEach((q, i) => { if (!q || q.rec) return; const d = Math.hypot(q.x - s.x, q.z - s.z), pri = !s.co || Math.hypot(q.x - s.co[0], q.z - s.co[1]) < STRAZI || s.st === 'nahana', v = pri ? this.vidi(s, q) * (s.co ? 1.7 : 1) : 0; if (v > w) { w = v; h = q; j = i; } if (!s.co && !w && d < (q.bezi ? this.k.beh : q.ide ? this.k.chod : 0) * sl) { hl = true; h = q; j = i; } });
      if (w > 0) { s.ex = h.x; s.ez = h.z; if (s.st !== 'nahana') s.kto = j; }
      if (s.st === 'nahana') {
        const q = H[s.kto] || H[0], d = Math.hypot(q.x - s.x, q.z - s.z); if (w > 0) { s.strata = 0; s.kto = j; } else if ((s.strata += dt) < 1.2) { s.ex = q.x; s.ez = q.z; } /* chvíľu tuší, kam bežal */
        const r = this.k_(s, s.ex, s.ez, this.k.nah, dt); if (d < CHYTI && Math.abs((q.y ?? 0) - (s.y ?? q.y ?? 0)) < 2.5) { chyt = 'chyteny'; this.chytil = s.kto; } if (s.strata > STRATI || (s.strata > 1.2 && r < 0.4)) { s.st = 'hlada'; s.t = 9; s.pod = 0.6; this.nova = [s, 'stratil']; } continue;
      }
      if (w > 0) s.pod += w * this.k.rast * 1.7 * dt; else if (hl) { s.pod = Math.max(s.pod, 0.3); if (s.st === 'hliadka') { s.st = 'pozor'; s.t = 2.6; this.nova = [s, 'poculi']; } s.ex = h.x; s.ez = h.z; } else s.pod = Math.max(0, s.pod - dt * (s.st === 'hlada' ? 0.05 : 0.16));
      if (s.pod >= 1 && !s.co && H[s.kto] && H[s.kto].vys) { this.zastav(s, s.kto); this.nova = [s, 'zastavil']; continue; }
      if (s.pod >= 1) { s.pod = 1; s.st = 'nahana'; s.strata = 0; s.obch = 0; this.nova = [s, 'stoj']; continue; }
      if (s.st === 'hliadka') {
        if (s.pod > 0.25) { s.st = 'pozor'; s.t = 2.6; this.nova = [s, 'videli']; continue; }
        const c = s.T[s.n]; if (s.co) { if (this.k_(s, c.x, c.z, CHOD, dt) < 0.3) { s.v = 0; this.otoc(s, c.a, dt * 3); } } else if (s.t > 0) { s.t -= dt; if (c.a !== undefined) this.otoc(s, c.a + Math.sin(s.t * 0.9) * 0.35, dt * 3); if (s.t <= 0) s.n = (s.n + 1) % s.T.length; } else if (this.k_(s, c.x, c.z, CHOD, dt) < 0.25) { s.t = c.t || 0.01; s.obch = 0; } else if ((s.bl = s.v ? 0 : (s.bl || 0) + dt) > 3) { s.bl = 0; s.n = (s.n + 1) % s.T.length; }
      } else if (s.st === 'pozor') { this.otoc(s, Math.atan2(-(s.ex - s.x), -(s.ez - s.z)), dt * 3.5); if ((s.t -= dt) <= 0) { if (s.pod > 0.42) { s.st = 'hlada'; s.t = 8; this.nova = [s, 'idem']; } else { s.st = 'hliadka'; s.t = 0; } } } else {
        if (this.k_(s, s.ex, s.ez, HLADA, dt) < 0.6 || !s.v) { s.v = 0; s.a += Math.sin(s.t * 1.4) * dt * 1.3; } if ((s.t -= dt) <= 0) { s.st = 'hliadka'; s.t = 0; s.pod = Math.min(s.pod, 0.2); this.nova = [s, s.vedla ? 'nenasiel' : 'nic']; s.vedla = 0; }
      }
    } return chyt;
  }
  /** hliadka už chvíľu chodí, každá trasa inak dlho, aby sa nedala naučiť naspamäť */
  rozchod(nah = Math.random) { const ZIAL = []; for (const s of this.L) { if (s.co) continue; const L = this.L, t = nah() * 90; this.L = [s]; for (let i = 0; i < t * 5; i++) this.krok(0.2, ZIAL); this.L = L; } this.nova = null; }
  /** niekto iný (posunovač) zavolal, že tam niekoho videl: prídu sa pozrieť najviac traja najbližší */
  privolaj(x, z, r = 70) { this.L.filter((s) => !s.co && !(s.rec > 0) && s.st !== 'nahana' && s.st !== 'vysluch' && Math.hypot(s.x - x, s.z - z) < r).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z)).slice(0, 3).forEach((s, i) => { const u = i * 2.1; Object.assign(s, { st: 'hlada', vedla: 0, t: 12, pod: Math.max(s.pod, 0.45), ex: x + Math.sin(u) * i * 2, ez: z + Math.cos(u) * i * 2 }); }); }
  /** drezina zmizla: všetci sa zbehnú tam, kde stála */
  poplach(x, z) { this.L.forEach((s, i) => { if (s.st === 'nahana' || s.st === 'vysluch') return; const u = i * 2.4; Object.assign(s, { st: 'hlada', vedla: 0, t: 30 + i, ex: x + Math.sin(u) * (4 + i), ez: z + Math.cos(u) * 5, rec: 0 }); }); }
  /** po chytení začne hliadka odznova */
  znova() { for (const s of this.L) Object.assign(s, { n: 0, x: s.T[0].x, z: s.T[0].z, a: s.T[0].a ?? 0, st: 'hliadka', t: s.T[0].t || 0, pod: 0, strata: 0, obch: 0, rec: 0 }); this.rozchod(); }
}
