// Dve misie drevárskeho závodu v Pezinku (data/misie-pezinok.json).
// Ihla v pilinách (hpez1): vlak stojí na vlečke a hráč s kompasom hľadá vozeň so zmagnetizovanou formou. Železný podvozok priťahuje strelku z oboch strán vozňa, magnet ju z jednej strany priťahuje a z druhej odpudzuje. Kým formu nenájde, vlak neodíde, čakanie sa nepočíta ako meškanie.
// Lepí sa to (hpez2): páka je od lepidla, ťah aj brzda sa zmenia až po chvíli. Rýchlobrzda ide hneď, v stanici s vedrom teplej vody sa páka lepí menej.
const KLUC = 'mytn-ihla', KUSTODKA = 'Kustódka múzea', DOSAH = 2.4, POMOC = 25, TREST = 20;
const zamiesaj = (L) => { L = [...L]; for (let i = L.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; } return L; };
/** vozne vlaku: [sila vľavo, sila vpravo], plus = strelka sa stáča k vozňu, mínus = od neho. Práve jeden vozeň má na stranách opačné znamienka */
export function strelky(n, rnd = Math.random) {
  const Z = zamiesaj([[1, 1], [2, 2], [2, 1], [1, 2], [1, 1]]), kde = Math.min(n - 1, Math.floor(rnd() * n)), s = rnd() < 0.5 ? 1 : -1; return Array.from({ length: n }, (_, i) => (i === kde ? [2 * s, -2 * s] : Z[i % Z.length]));
}
export const jeMagnet = (q) => q[0] * q[1] < 0;
/** čo kompas na jednej strane vozňa ukazuje */
export const citanie = (s) => `${Math.abs(s) > 1 ? 'silno' : 'slabo'} ${s > 0 ? 'k vozňu' : 'od vozňa'}`;
/** kompas pohľadu: a = uhol strelky v radiánoch, 0 = pred hráčom, v smere hodín */
const kompas = (a) => `<br><svg viewBox="-50 -50 100 100" width="84" height="84" role="img" aria-label="Kompas" style="display:block;margin:6px auto 0"><circle r="46" fill="#f3ead2" stroke="#7a5b2e" stroke-width="5"/><path d="M0-42V-34M0 34V42M-42 0H-34M34 0H42" stroke="#7a5b2e" stroke-width="3"/><g transform="rotate(${Math.round(a * 57.2958 / 4) * 4})"><path d="M0-33 7 0H-7Z" fill="#b8261b"/><path d="M0 33 7 0H-7Z" fill="#39424a"/></g><circle r="4" fill="#7a5b2e"/></svg>`;

export class IhlaMisia {
  /** h = { S, online(), vlak, zem(x, z, y), look, peso(), volby, snd, toast, radio(kto, text), ine() = beží iný postup } */
  constructor(h) { this.h = h; this.id = 0; this.f = ''; this.t = 0; this.T = 0; }
  get m() { const o = this.h.online(), c = o && o.cp, m = c && !c.hotovo && c.misia; return this.h.S.online && m && m.vl === 'hpez1' ? m : null; }
  /** forma ešte nie je nájdená, vlak nesmie odísť */
  get drzi() { return !!this.id && this.f !== 'jazda'; }
  uloz() { try { sessionStorage.setItem(KLUC, JSON.stringify({ id: this.id, f: this.f, Q: this.Q, N: this.N })); } catch { /* bez úložiska sa po obnovení stránky hľadá znova */ } }
  zacni(m) {
    let z = null; try { z = JSON.parse(sessionStorage.getItem(KLUC)); } catch { /* nič */ } if (!z || z.id !== m.id) z = null; const c = this.h.online().cp, n = this.h.vlak.voz.length; if (z && z.f !== 'jazda' && (!z.Q || z.Q.length !== n)) z = null;
    Object.assign(this, { id: m.id, T: 0, tV: 0, chodi: 0, uvod: 0, zle: 0, zakaz: 0, Q: z ? z.Q : strelky(n), N: z ? z.N : Array.from({ length: n }, () => [0, 0]) }); this.f = (z && z.f === 'jazda') || c.i > 1 || this.h.S.dist > 30 ? 'jazda' : z ? z.f : 'hladaj'; this.uloz();
  }
  zrus() { this.id = 0; this.f = ''; if (this.h.volby.je('pezinok')) this.h.volby.ukaz('pezinok', null); }
  /** miesto pri strede vozňa i, strana 0 = vľavo, 1 = vpravo od osi vozňa; v svete */
  bod(i, s) { const g = this.h.vlak.voz[i].G, e = g.matrixWorld.elements, l = Math.hypot(e[0], e[2]) || 1, k = (s ? 1 : -1) * 2.7, x = e[12] + e[0] / l * k, z = e[14] + e[2] / l * k; return { i, s, x, z, y: e[13], a: Math.atan2(x - e[12], z - e[14]) /* pohľad na vozeň */ }; }
  body() { const O = []; this.h.vlak.voz.forEach((_, i) => { if (i < this.Q.length) O.push(this.bod(i, 0), this.bod(i, 1)); }); return O; }
  /** smer strelky voči pohľadu: sever a k nemu ťah vozňov naokolo */
  uhol(P, B) { let x = 0, z = -1; for (const b of B) { const g = this.h.vlak.voz[b.i].G.matrixWorld.elements, dx = g[12] - b.x, dz = g[14] - b.z, l = Math.hypot(dx, dz) || 1, r = Math.hypot(b.x - P.x, b.z - P.z); if (r > 9) continue; const k = this.Q[b.i][b.s] * 2.2 * Math.max(0, 1 - r / 9) ** 2; x += dx / l * k; z += dz / l * k; } const a = Math.atan2(x, -z) + this.h.look.yaw; return Math.atan2(Math.sin(a), Math.cos(a)); }
  krok(dt) {
    const m = this.m; if (!m) { if (this.id) this.zrus(); return; } if (!this.h.vlak.voz.length) return; if (this.id !== m.id) this.zacni(m); if (this.f === 'jazda') return; const { S: A, volby } = this.h; this.T += dt;
    if (this.h.ine()) { if (volby.je('pezinok')) volby.ukaz('pezinok', null); return; } this.stoj(dt); if ((this.t += dt) < 0.25) return; const d = this.t; this.t = 0; if (Math.abs(A.v) > 1) return; this.panel(d);
  }
  stoj(dt) { const { S: A, toast } = this.h, c = this.h.online().cp; if (Math.abs(A.v) > 1) return; if (A.power > 0) { A.power = 0; A.tract = 0; if (this.T > this.tV) { this.tV = this.T + 6; toast(this.f === 'pokyn' ? 'Najprv <b>potvrď odchod</b>.' : 'Forma je ešte v niektorom vozni. <b>Najprv ju nájdi.</b>', 'bad'); } } A.v = 0; if (c && Date.now() > c.body[0].od) c.kriz = Math.min(18e5, (c.kriz || 0) + dt * 1000); }
  /** zápisník: čo hráč pri ktorom vozni nameral */
  zapisnik() { return this.N.map(([a, b], i) => (a || b ? `<br>${i + 1}. vozeň: ${[a, b].map((x, s) => (x ? `${s ? 'pravá' : 'ľavá'} strana ${citanie(this.Q[i][s])}` : '')).filter(Boolean).join(', ')}` : '')).join(''); }
  panel(d) {
    const { volby, snd, toast, radio } = this.h, P = this.h.peso(), von = P.on && !P.vo, E = (text, V) => volby.ukaz('pezinok', { nadpis: 'Ihla v pilinách', pod: this.f === 'hladaj' ? `${this.N.flat().filter(Boolean).length} z ${this.N.length * 2} meraní` : '', text: `<b>Teraz:</b> ${text}`, volby: V });
    if (!this.uvod) { this.uvod = 1; snd.radio(0.6); radio(KUSTODKA, 'Dobrý deň, tu múzeum. Forma je silný magnet a kompas ju prezradí. Pozor, železný podvozok strelku tiež priťahuje, ale z oboch strán vozňa rovnako k sebe. Magnet má dva konce: z jednej strany strelku priťahuje, z druhej ju odpudzuje.'); }
    if (this.f === 'pokyn') return E(von ? 'Formu máš zabalenú pod pazuchou. Vráť sa do rušňa.' : 'Forma je v kabíne. Potvrď odchod a vytlač vozne z vlečky.', [von ? { t: 'Nastúpiť do rušňa', main: 1, f: () => P.dnu() } : { t: 'Potvrdiť odchod', main: 1, f: () => this.odchod() }]);
    const B = this.body(); if (!von) return E('Vystúp z rušňa, choď s kompasom okolo vozňov a zmeraj ich z oboch strán.', [{ t: 'Vystúpiť s kompasom', main: 1, f: () => this.presun(B[0], 1.2) }]);
    let b = null, l = 1e9, n = null, r = 1e9; for (const q of B) { const D = Math.hypot(q.x - P.x, q.z - P.z); if (D < l) { l = D; b = q; } if (!this.N[q.i][q.s] && D < r) { r = D; n = q; } } const K = kompas(this.uhol(P, B)), kc = this.zakaz - this.T;
    if (l < DOSAH) {
      if (!this.N[b.i][b.s]) { this.N[b.i][b.s] = 1; this.chodi = 0; snd.beep(880, 0.08); this.uloz(); } const s = this.Q[b.i][b.s], V = []; if (kc <= 0) V.push({ t: `Prehľadať ${b.i + 1}. vozeň`, main: this.N[b.i][0] && this.N[b.i][1] ? 1 : 0, f: () => this.hladaj(b.i) }); V.push({ t: 'Prejsť na druhú stranu vozňa', f: () => this.presun(this.bod(b.i, 1 - b.s), 0) }); V.push(n ? { t: 'Presunúť ma k ďalšiemu meraniu', f: () => this.presun(n, 0) } : { t: 'Presunúť ma k ďalšiemu vozňu', f: () => this.presun(this.bod((b.i + 1) % this.Q.length, b.s), 0) });
      return E(`Pri ${b.i + 1}. vozni sa strelka stáča <b>${citanie(s)}</b>.${kc > 0 ? ` Štiepky rozhrabávaš ešte ${Math.ceil(kc)} s.` : ''}${this.zapisnik()}${K}`, V);
    }
    this.chodi += d; const c = n || b, u = Math.atan2(-(c.x - P.x), -(c.z - P.z)) - this.h.look.yaw, a = Math.atan2(Math.sin(u), Math.cos(u)), kam = Math.abs(a) < 0.5 ? 'pred tebou' : Math.abs(a) > 2.5 ? 'za tebou' : a > 0 ? 'vľavo' : 'vpravo';
    E(`${n ? 'Ďalšie miesto na meranie' : 'Všetko je zmerané. Najbližší vozeň'} je ${(n ? r : l) < 8 ? 'hneď' : (n ? r : l) < 25 ? 'kúsok' : 'ďalej'} ${kam}.${this.zapisnik()}${K}`, this.chodi > POMOC || !n ? [{ t: 'Presunúť ma tam', f: () => this.presun(c, 0) }] : []);
  }
  hladaj(i) {
    if (this.f !== 'hladaj' || this.zakaz > this.T) return; const { snd, toast, radio } = this.h; this.t = 1;
    if (!jeMagnet(this.Q[i])) { this.zle++; this.zakaz = this.T + TREST; snd.beep(300, 0.2); toast(this.zle > 1 ? 'Sú tu len štiepky. Hľadaj vozeň, pri ktorom sa strelka z jednej strany stáča <b>k nemu</b> a z druhej <b>od neho</b>.' : 'Sú tu len štiepky a železný podvozok. Strelku pomýlilo <b>obyčajné železo</b>.', 'bad', 7000); return; }
    this.f = 'pokyn'; this.uloz(); snd.beep(990, 0.25); radio(KUSTODKA, 'To je ona! Zabaľte ju a nechajte v kabíne. Vlak nech ide ďalej, ako keby sa nič nestalo. Kto príde po ten vozeň, ten formu ukradol.');
  }
  presun(q, o) { const x = q.x + Math.sin(q.a) * o, z = q.z + Math.cos(q.a) * o; this.h.peso().obnov(x, z, this.h.zem(x, z, q.y), q.a); this.chodi = 0; this.t = 1; }
  odchod() { if (this.f !== 'pokyn') return; this.f = 'jazda'; this.uloz(); this.h.volby.ukaz('pezinok', null); this.h.snd.beep(990, 0.2); }
  /** pokyn do riadku „Teraz“ */
  navod() { if (!this.drzi || !this.m) return null; return this.f === 'pokyn' ? { t: 'Vráť sa do rušňa a ťukni na Potvrdiť odchod.', p: 'Forma je u teba, vozne potom vytlač z vlečky.' } : { t: 'Vystúp a nájdi vozeň, ktorý strelku z jednej strany priťahuje a z druhej odpudzuje.', p: 'Čakanie sa nepočíta ako meškanie.' }; }
}

/** po koľkých sekundách sa páka pohne: čistá od začiatku a po jednej a dvoch umytiach */
export const LEPI = [3, 2, 1.2];
export class LepiMisia {
  /** h = { S, online(), snd, toast, tempo, taha() = hráč drží páku myšou alebo prstom } */
  constructor(h) { this.h = h; this.on = 0; this.c = 0; this.R = null; this.n = 0; }
  get m() { const { S } = this.h, o = this.h.online(), c = o && o.cp, m = c && !c.hotovo && c.misia; return S.online && !S.sleduj && !S.havaria && !S.ended && m && m.vl === 'hpez2' ? m : null; }
  /** koľkokrát je páka umytá */
  get umyte() { const m = this.m; return m && m.kroky ? m.kroky.L.filter((q) => /^xpez2/.test(q.k) && q.s === 'ok').length : 0; }
  /** páka je jedna: kladné číslo = ťah, záporné = brzda. Volá sa pred výpočtom jazdy */
  krok(dt) {
    const { S, snd, toast, tempo } = this.h, m = this.m; if (!m) { this.on = 0; this.R = null; return; } const teraz = S.power - S.brake; if (this.on !== m.id) { this.on = m.id; this.c = teraz; this.R = null; this.n = 0; return; }
    if (tempo && tempo.on) { tempo.vypni('Tempomat sa prilepil a vypol. <b>Páku musíš držať sám.</b>'); this.c = S.power - S.brake; this.R = null; return; }
    if (S.emerg || Math.abs(S.v) < 0.4) { this.c = teraz; this.R = null; return; } // rýchlobrzda a páka v stoji sa nelepia
    if (teraz !== this.c) { // hráč pákou pohol: vráti sa a pohne sa až neskôr
      const d = teraz - this.c, z = this.R ? this.R.z : this.c, chce = Math.max(-10, Math.min(10, Math.abs(d) > 1 || this.h.taha() ? teraz : z + d)); if (!this.R) { this.R = { z: chce, t: LEPI[Math.min(LEPI.length - 1, this.umyte)] }; if (++this.n < 3) toast('Páka sa lepí, pohne sa až o chvíľu.'); snd.hit(0.08, 240); } else this.R.z = chce; this.daj(this.c);
    }
    if (this.R && (this.R.t -= dt) <= 0) { const z = this.R.z; this.R = null; if (z !== this.c) { this.c = z; this.daj(z); snd.stupen(z < 0 ? 'brzda' : 'tah'); snd.click(0.6); } }
  }
  daj(c) { const { S } = this.h; S.power = Math.max(0, c); S.brake = Math.max(0, -c); }
}
