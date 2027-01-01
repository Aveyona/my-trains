// Vlaky v misii Kocka číslo sedem: po hlavnej trati pri závode v Sučanoch prejde nočný nákladný vlak na východ a nočný rýchlik na západ. Kým idú okolo, strážnici takmer nepočujú kroky.
// Sú len v tejto misii, vlaky z poriadku sú počas nej vypnuté. Hlavné koľaje sa s koľajou hráča (vlečka, Sučany, Vrútky) nikde nespájajú, preto rušňu nikdy nestoja v ceste.
// Kde sú, závisí len od hodín každého vlaku. Druhému hráčovi a po obnovení stránky preto stačí ich stav.

/** H = hrany hlavnej koľaje v poradí jazdy (číslo × smer), od = koľko metrov dráhy má vlak za sebou na začiatku misie, v = rýchlosť m/s, pauza = sekundy medzi jazdami */
export const VLAKY = [
  { n: 'Nočný nákladný vlak', H: [12469, 12604, 12609, 13102, 13103], od: 2700, v: 17, pauza: 40, rus: '363', voz: ['EAS', 'EAS', 'FAL', 'FAL', 'HBB', 'HBB', 'ZAE', 'ZAE'] },
  { n: 'Nočný rýchlik', H: [-13101, -13100, -12607, -12572], od: -2350, v: 25, pauza: 145, rus: '361', voz: ['BDT', 'BDT', 'WLP', 'WLP', 'BDT'], pesi: 1 },
];
const KROK = 4, DALEKO = 700, VID = [1250, 600], med = (x, a, b) => Math.max(a, Math.min(b, x));

/** súvislá dráha po hranách siete; u = metre od začiatku */
export class Draha {
  constructor(net, H) {
    this.net = net; let d0 = 0; this.L = H.map((h) => { const e = Math.abs(h), sg = Math.sign(h), E = net.edges[e]; if (!E || !E.x) throw new Error('Koľaj ' + e + ' nie je načítaná'); const q = { e, sg, from: sg > 0 ? 0 : E.len, len: E.len, d0 }; d0 += E.len; return q; }); this.dlzka = d0; this.B = []; for (let u = 0; u < d0; u += KROK) this.B.push(this.bod(u));
    this.L.forEach((q, i) => { if (!i) return; const a = this.bod(q.d0 - 0.1), b = this.bod(q.d0 + 0.1); if (Math.hypot(a[0] - b[0], a[1] - b[1]) > 2) throw new Error('Koľaj ' + q.e + ' nenadväzuje'); });
  }
  i(u) { let i = this.L.length - 1; while (i && this.L[i].d0 > u) i--; return i; }
  bod(u) { const q = this.L[this.i(u)], p = this.net.at(q.e, q.from + q.sg * (u - q.d0), {}); return [p.x, p.z]; }
  poloha(u) { u = med(u, 0.1, this.dlzka - 0.5); const i = this.i(u), q = this.L[i]; return { P: this.L.slice(Math.max(0, i - 8), i + 1).map((x) => [x.e, x.sg]), e: q.e, s: q.from + q.sg * (u - q.d0), d: q.sg }; }
  /** najbližšie miesto dráhy k bodu sveta v úseku od u0 do u1: [u, vzdialenosť] */
  pri(x, z, u0 = 0, u1 = this.dlzka) { const B = this.B; let n = 1e9, u = 0; for (let i = Math.max(0, Math.floor(u0 / KROK)); i < B.length - 1 && i * KROK <= u1; i++) { const [ax, az] = B[i], dx = B[i + 1][0] - ax, dz = B[i + 1][1] - az, k = med(((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1), 0, 1), d = Math.hypot(ax + dx * k - x, az + dz * k - z); if (d < n) { n = d; u = (i + k) * KROK; } } return [u, n]; }
}

export class KockaVlaky {
  /** h = { net, suprava(rušeň, vozne), cam, toast, touch }; hodiny (metre dráhy) od = uložené alebo prijaté */
  constructor(h, od) {
    this.h = h; this.T = 0; this.tB = -99; this.ide = 0; this.tD = 0; this.L = VLAKY.map((O, i) => ({ O, u: od && od[i] !== undefined ? od[i] : O.od, r: 1, d: null, s: null, len: 0, o: 0, vid: false })); this.postav();
  }
  /** koľaje na krajoch sa môžu načítať až neskôr, dovtedy vlak čaká */
  postav() { for (const q of this.L) if (!q.d) try { q.d = new Draha(this.h.net, q.O.H); q.s = this.h.suprava(q.O.rus, q.O.voz); q.s.vidno(false); q.o = q.s.V.loko.len / 2 - q.s.V.loko.bogie; q.len = q.s.V.len; } catch (e) { q.d = null; if (this.T > 20 && !this.zle) { this.zle = 1; console.warn('Vlak misie', e); } } }
  /** vlak je na trati; mimo nej (u < dĺžka vlaku) čaká na ďalšiu jazdu */
  na(q) { return !!q.d && q.u > q.len && q.u < q.d.dlzka; }
  stav() { return this.L.flatMap((q) => [Math.round(q.u * 10) / 10, Math.round(q.r * 100) / 100]); }
  /** hodiny pre uloženie rozohratej misie */
  uloz() { return this.L.map((q) => Math.round(q.u)); }
  /** nakoľko smie ísť, keď je pred ním na koľaji človek (0 = zastaví) */
  pred(q, H) { const z = q.u - q.len; let r = 1; for (const h of H) { const [u, m] = q.d.pri(h.x, h.z, z, q.u + 420); if (m > 2.1) continue; const a = u - q.u; if (a < -1) continue; r = Math.min(r, Math.sqrt(med((a - 8) * 1.8, 0, 1e6)) / q.O.v); } return r; }
  /** H = hráči pešo, L = rušeň hráča, jazda = rušeň hráča už odišiel, sprava = stav() od vodiča a jeho vek v sekundách */
  krok(dt, H, L, jazda, sprava, vek = 0) {
    this.T += dt; this.ide = dt > 0 ? 1 : 0; if (!dt) return; if ((this.tD -= dt) <= 0) { this.tD = 1; this.postav(); } this.L.forEach((q, i) => {
      if (!q.d) return;
      if (sprava && sprava[2 * i] !== undefined) { q.r = sprava[2 * i + 1]; const c = sprava[2 * i] + q.r * q.O.v * Math.min(2, vek), o = c - q.u; q.u = Math.abs(o) > 60 ? c : q.u + Math.max(0, dt * q.r * q.O.v + o * Math.min(1, dt * 1.5)); }
      else if (!sprava) {
        // vlak sa zjaví na kraji trate, len keď je hráč ďaleko; rýchlik na západ by rušeň hráča dobiehal, preto vyráža len počas pešej časti
        if (q.u <= q.len && q.u + dt * q.O.v > q.len) { const b = q.d.B[0]; if ((q.O.pesi && jazda) || Math.hypot(b[0] - L.x, b[1] - L.z) < DALEKO) return; }
        const c = this.na(q) ? this.pred(q, H) : 1; q.r = c < q.r ? Math.max(c, q.r - dt * 1.1 / q.O.v) : Math.min(c, q.r + dt * 0.4 / q.O.v); if (c < 0.03) q.r = Math.min(q.r, c); q.u += dt * q.r * q.O.v; if (q.u >= q.d.dlzka) q.u = q.len - q.O.pauza * q.O.v;
        if (c < 0.4 && this.T - this.tB > 20) { this.tB = this.T; this.h.toast('Rušňovodič brzdí, lebo stojíš na koľaji. Odstúp, vlak ide ďalej.', 'bad'); }
      }
    });
  }
  /** nakoľko hluk vlakov v bode prekryje kroky alebo rušeň: 0 = vôbec, 1 = úplne */
  hluk(x, z) { if (!this.ide) return 0; let n = 0; for (const q of this.L) if (this.na(q) && q.r * q.O.v > 2) n = Math.max(n, 0.95 * med(2.2 - q.d.pri(x, z, q.u - q.len, q.u)[1] / 85, 0, 1)); return n; }
  v(q) { return this.ide ? q.r * q.O.v : 0; }
  /** pre kolízie; rýchlosť je zámerne malá, vlak hráča len odsunie */
  vozidla() { return this.L.filter((q) => this.na(q)).map((q) => ({ id: 'k' + q.O.rus, V: q.s.V, L: q.s.L, v: med(this.v(q), 0, 1.2) })); }
  /** pre zvuk cudzích vlakov: [id, vlak] */
  zvuky() { return this.L.filter((q) => q.vid).map((q) => ['k' + q.O.rus, { ok: 1, vrak: 0, rad: q.O.rus, el: true, L: q.s.L, V: q.s.V, v: this.v(q) }]); }
  kresli(dt) { const C = this.h.cam.position, D = VID[this.h.touch ? 1 : 0]; for (const q of this.L) { const vid = this.na(q) && q.d.pri(C.x, C.z, q.u - q.len, q.u)[1] < D; if (vid !== q.vid) { q.vid = vid; q.s.vidno(vid); } if (vid) q.s.krok(q.d.poloha(q.u - q.o), this.v(q), dt * this.ide); } }
  zmaz() { for (const q of this.L) if (q.s) q.s.zrus(); this.L = []; }
}
