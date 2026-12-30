// Zvuky techniky: posun a spájanie vozňov, spúšťanie a odstavenie rušňa, autá a závory na priecestí, poruchy a vykoľajenie.
// Všetko sa počíta vo Web Audio bez nahrávok. Väčšinu udalostí si trieda všimne sama zo stavu jazdy, krátke zvuky a smery požičiava ruch.js.
import * as P from './priestor.js';
import { hlas } from './hlasy.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v)), C = new Map();
/** krátka vypočítaná vzorka; vznikne raz a použije sa znova */
const vzorka = (c, k, s, f) => { const q = k + c.sampleRate; if (!C.has(q)) { const n = Math.round(c.sampleRate * s), B = c.createBuffer(1, n, c.sampleRate); f(B.getChannelData(0), n, c.sampleRate); C.set(q, B); } return C.get(q); };
/** elektrický oblúk: praskanie v rytme striedavého prúdu */
export const oblukB = (c) => vzorka(c, 'ob', 0.9, (d, n, sr) => { let y = 0; for (let i = 0; i < n; i++) { const t = i / sr, k = Math.abs(Math.sin(314.16 * t)) ** 5; y = R() < 0.012 * k ? 1 : y * 0.9; d[i] = ((R() * 2 - 1) * k * 0.55 + y * (R() < 0.5 ? -1 : 1)) * Math.exp(-t * 3.2) * Math.min(1, i / 60); } });
/** štrk vyletujúci spod kolies: stovky kamienkov, na konci redšie */
export const strkB = (c) => vzorka(c, 'st', 4.5, (d, n, sr) => { for (let j = 0; j < 1900; j++) { const i0 = R() ** 1.7 * (n - 900) | 0, f = 700 + R() * 3300, a = R() ** 3 * 0.7, u = 90 + R() * 260; for (let i = 0; i < 700; i++) { const t = i / sr; d[i0 + i] += Math.sin(6.2832 * f * t) * a * Math.exp(-t * u); } } });
/** druh motora auta: [zážihy na otáčku, voľnobeh, otáčky od, prírastok, m/s na stupeň, dolný priepust, sila] */
const MOTOR = { m: [2, 820, 1350, 1300, 7, 420, 1], v: [3, 560, 850, 800, 5, 300, 2.1], t: [2, 650, 1500, 500, 9, 520, 2.2], j: [1, 1300, 3000, 3200, 9, 1500, 1.5] };
const druh = (k) => (k === 3 || k === 4 || k === 9 ? 'v' : k === 12 ? 't' : k === 11 ? 'j' : 'm');

export class Technika {
  /** h = { snd, ruch, S, loko, cars, start, prist, poruchy(), pocasie, spec(), rad(), voznov(), dnu(), tunel(), ini() → vlaky ostatných hráčov, havarie() } */
  constructor(h) { this.h = h; this.t = 0; this.fuk = 1; this.toc = 0; this.m = null; this.zav = new Map(); this.dTr = 14; this.dRe = 0; this.dSk = 0; this.kas = 0; }
  stavba() {
    const { snd } = this.h, c = this.c = snd.c, g = snd.g, n = this.n = {};
    const zis = (kam) => { const z = c.createGain(); z.gain.value = 0; z.connect(kam); P.brana(z, kam); return z; };
    const sum = (typ, f, q, kam) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), z = zis(kam); s.buffer = snd.buf; s.loop = true; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(z); s.start(0, R() * 5); return { g: z.gain, f: fl.frequency }; };
    n.zb = sum('highpass', 3000, 0.6, g.lok); n.un = sum('highpass', 2300, 0.7, g.lok); n.un2 = sum('bandpass', 950, 1.4, g.lok); // vzduch zberača, prasknutá hadica
    n.sm = sum('bandpass', 1900, 7, g.jazda); n.sm2 = sum('bandpass', 420, 1.2, g.jazda); // prekĺzavanie kolies
    this.W = {}; for (const k in MOTOR) this.W[k] = P.valce(c, MOTOR[k][0], k === 'm' ? 0.7 : 1.3, 60 + k.charCodeAt(0));
    this.A = Array.from({ length: snd.usp ? 1 : 3 }, () => { const p = P.smerovac(c, g.okolie, snd.sluch), z = zis(p.n), f = c.createBiquadFilter(), o = c.createOscillator(); f.type = 'lowpass'; f.frequency.value = 400; o.setPeriodicWave(this.W.m); o.frequency.value = 7; o.connect(f); f.connect(z); o.start(); return { p, o, m: z.gain, f: f.frequency, pn: sum('bandpass', 850, 0.6, p.n), vo: sum('highpass', 2600, 0.5, p.n), a: null }; });
    { const p = P.smerovac(c, g.okolie, snd.sluch), z = zis(p.n), f = c.createBiquadFilter(), o = c.createOscillator(); f.type = 'lowpass'; f.frequency.value = 1300; o.setPeriodicWave(P.vlna(c, 57, 14)); o.frequency.value = 120; o.connect(f); f.connect(z); o.start(); n.za = { p, g: z.gain, f: o.frequency }; } // motor závor
  }
  get ok() { const { snd, ruch } = this.h; if (!snd.c || snd.mute || ruch.c !== snd.c) return false; if (this.c !== snd.c) this.stavba(); return true; }
  /** blízkosť rušňa: v kabíne 1, zvonku podľa vzdialenosti */
  get bl() { return this.kde ? this.kde.b : this.h.dnu() ? 1 : 1 / (1 + (this.h.ruch.smer(this.h.loko)[1] / 24) ** 1.2); }
  get sm() { return this.kde ? this.kde.s : this.h.dnu() ? 0 : this.h.ruch.smer(this.h.loko)[0]; }

  // ---------------------------------------------------------------- stavebné kamene
  /** šum s posunom výšky: f0 → f1, nábeh n, dĺžka l */
  fuk1(kam, typ, f0, f1, q, a, n, l, kedy = 0, s = this.sm) { if (!this.h.snd.miesto(a, kedy + l)) return; const c = this.c, t = c.currentTime + 0.01 + kedy, b = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = this.h.ruch.pan(kam); p.daj(s, 0.4); b.buffer = this.h.snd.buf; b.loop = true; f.type = typ; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + l); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(a, t + n); g.gain.exponentialRampToValueAtTime(0.0003, t + l); b.connect(f); f.connect(g); g.connect(p.n); b.start(t, R() * 5); b.stop(t + l + 0.02); }
  /** tón s posunom výšky; tvar je názov alebo vypočítaná vlna */
  ton1(kam, tvar, f0, f1, a, n, l, kedy = 0, s = this.sm, lp = 3000) { if (!this.h.snd.miesto(a * 2, kedy + l)) return; const c = this.c, t = c.currentTime + 0.01 + kedy, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(), p = this.h.ruch.pan(kam); p.daj(s, 0.4); if (typeof tvar === 'string') o.type = tvar; else o.setPeriodicWave(tvar); f.type = 'lowpass'; f.frequency.value = lp; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + l); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(a, t + n); g.gain.setValueAtTime(a, t + Math.max(n, l * 0.55)); g.gain.linearRampToValueAtTime(0.0001, t + l); o.connect(f); f.connect(g); g.connect(p.n); o.start(t); o.stop(t + l + 0.02); }
  hra(kam, B, a, v = 1, kedy = 0, s = this.sm, typ = '', fr = 0) { const c = this.c, b = c.createBufferSource(), g = c.createGain(), p = this.h.ruch.pan(kam); p.daj(s, 0.4); b.buffer = B; b.playbackRate.value = v; g.gain.value = a; if (typ) { const f = c.createBiquadFilter(); f.type = typ; f.frequency.value = fr; b.connect(f); f.connect(g); } else b.connect(g); g.connect(p.n); b.start(c.currentTime + 0.01 + kedy); }
  obluk(a, kedy = 0) { this.hra(this.h.snd.g.lok, oblukB(this.c), a, 0.9 + R() * 0.25, kedy, this.sm, 'highpass', 500); }

  // ---------------------------------------------------------------- posun a spájanie
  /** nárazníky dosadnú na seba podľa rýchlosti a ráz prebehne vozňami; n = počet vozňov, ktorými prejde */
  naraznik(kmh, n = 1) {
    if (!this.ok) return this.h.snd.hit(Math.min(1, 0.3 + kmh / 20), 60); const { snd, ruch } = this.h, g = snd.g.jazda, v = med(kmh / 13, 0.09, 1), b = this.bl, a = b * (0.24 + v * 0.62), s = this.sm;
    ruch.puk(g, 'lowpass', 150 + v * 120, 0.8, a * 2.3, 0.12 + v * 0.22, 0, s); ruch.ocel(g, a * 0.75, 0.42 + v * 0.08, 0.004, s); ruch.ocel(g, a * 0.6, 0.5, 0.022 + R() * 0.02, s); // ľavý a pravý nárazník nikdy nedosadnú naraz
    this.ton1(g, P.vlna(this.c, 91, 9), 190, 120, a * 0.05, 0.02, 0.35, 0.05, s, 900); if (v > 0.45) { this.fuk1(g, 'bandpass', 1500, 600, 1.2, a * 0.7, 0.01, 0.5, 0.02, s); for (let i = 0; i < 5; i++) ruch.ocel(g, a * 0.25 * R(), 1.2 + R() * 1.4, 0.08 + R() * 0.5, s); }
    const kr = 0.13 - v * 0.055; for (let i = 1; i <= Math.min(n, 14); i++) { const u = a * 0.75 * (0.35 + v * 0.65) ** (i * 0.35) / (1 + i * 0.12), t = i * kr * (0.85 + R() * 0.3); if (u < 0.02) break; ruch.ocel(g, u, 0.5 + R() * 0.12, t, s); ruch.puk(g, 'lowpass', 190, 0.8, u, 0.1, t, s); }
  }
  /** zavesenie háku, doťahovanie skrutky, brzdové hadice a plnenie potrubia; n = pripojené vozne */
  spojenie(n = 1) {
    if (!this.ok) { this.h.snd.hit(0.8, 80); return this.h.snd.puff(0.25, 0.9); } const { snd, ruch } = this.h, g = snd.g.jazda, b = this.bl * 0.7, s = this.sm; for (let i = 0; i < 6; i++) ruch.ocel(g, b * (0.12 + R() * 0.16), 1.5 + R() * 0.9, i * 0.075 + R() * 0.03, s); ruch.ocel(g, b * 0.75, 0.62, 0.62, s); ruch.puk(g, 'lowpass', 240, 0.8, b * 0.9, 0.1, 0.62, s); // reťaz a hák
    for (let i = 0; i < 6; i++) { const t = 1.05 + i * 0.27; this.ton1(g, 'triangle', 820 + i * 35, 1010 + i * 45, b * 0.05, 0.05, 0.17, t, s, 2600); ruch.puk(g, 'bandpass', 520, 1.6, b * 0.3, 0.12, t, s); ruch.ocel(g, b * 0.13, 1.7, t + 0.2, s); } // skrutka vŕzga
    const h = 2.85; for (const k of [0, 0.34]) { ruch.puk(g, 'lowpass', 520, 1.2, b * 1.1, 0.07, h + k, s); ruch.ocel(g, b * 0.3, 1.25, h + k + 0.05, s); } ruch.ocel(g, b * 0.34, 2.1, h + 0.72, s); const l = 1.6 + Math.min(n, 15) * 0.16; this.fuk1(g, 'bandpass', 3400, 1500, 0.6, b * 0.85, 0.05, l, h + 0.75, s); this.fuk1(g, 'lowpass', 700, 260, 0.7, b * 0.5, 0.03, l * 0.6, h + 0.75, s); // kohút a vzduch
    for (let i = 0; i < Math.min(n, 8); i++) ruch.puk(g, 'lowpass', 330, 0.9, b * 0.35 / (1 + i * 0.25), 0.09, h + 1.15 + i * 0.17, s); // brzdy vozňov povolia jedna po druhej
  }
  rozpojenie(n = 1) {
    if (!this.ok) { this.h.snd.hit(0.5, 90); return this.h.snd.puff(0.3, 1.2); } const { snd, ruch } = this.h, g = snd.g.jazda, b = this.bl, s = this.sm; for (const t of [0, 0.3]) ruch.ocel(g, b * 0.32, 2, t, s); this.fuk1(g, 'highpass', 1500, 2600, 0.5, b * 1.5, 0.006, 0.45, 0.62, s); this.fuk1(g, 'bandpass', 1300, 500, 0.7, b * 1.1, 0.004, 0.2, 0.62, s); // zvyšok vzduchu z hadíc
    for (const t of [0.85, 1.02, 1.13]) ruch.puk(g, 'lowpass', 460, 1.2, b * (1.35 - t) * 1.4, 0.07, t, s); for (let i = 0; i < 3; i++) this.ton1(g, 'triangle', 1010 - i * 60, 800 - i * 50, b * 0.045, 0.04, 0.16, 1.35 + i * 0.25, s, 2600); ruch.ocel(g, b * 0.6, 0.72, 2.2, s); for (let i = 0; i < 7; i++) ruch.ocel(g, b * 0.22 * (1 - i / 8), 1.5 + R(), 2.28 + i * 0.085, s);
    for (let i = 0; i < Math.min(n, 8); i++) this.fuk1(g, 'highpass', 2800, 1900, 0.5, b * 0.2 / (1 + i * 0.3), 0.02, 0.5, 0.9 + i * 0.14, s); // vozne sa zabrzdia
  }

  // ---------------------------------------------------------------- spúšťanie a odstavenie
  vypinac(zap) {
    const { snd, ruch } = this.h, g = snd.g.lok, b = this.bl * 0.55, s = this.sm; ruch.puk(g, 'bandpass', 1900, 0.8, b * (zap ? 1.1 : 1.5), 0.05, 0, s); ruch.ocel(g, b * 0.45, 0.8, 0.005, s); ruch.puk(g, 'lowpass', 210, 0.8, b * 1.3, 0.16, 0, s);
    if (zap) { this.fuk1(g, 'highpass', 2400, 1700, 0.5, b * 0.35, 0.01, 0.3, 0.02); const H = hlas(this.kde ? this.kde.rad : this.h.rad()).hum; this.ton1(g, P.vlna(this.c, 33, 16, 0.75), H[0], H[0], b * 0.075, 0.01, 1.5, 0.03, s, 1700); this.ton1(g, P.vlna(this.c, 34, 10, 0.9), H[1], H[1], b * 0.03, 0.01, 0.8, 0.03, s, 2600); for (const t of [0.42, 0.6]) ruch.puk(g, 'bandpass', 1500, 1.5, b * 0.4, 0.035, t, s); }
    else { this.fuk1(g, 'highpass', 1800, 3200, 0.5, b * 0.9, 0.004, 0.4, 0.005); [0.16, 0.25, 0.31, 0.4].forEach((t, i) => ruch.puk(g, 'bandpass', 1700 - i * 170, 1.5, b * 0.45, 0.035, t, s)); }
  }
  /** štartér roztočí studený motor, až potom chytí */
  starter() { const { snd, ruch } = this.h, g = snd.g.lok, b = this.bl * 0.7, l = 1.7; if (!this.kde) this.toc = l; ruch.ocel(g, b * 0.4, 1.1, 0, this.sm); this.ton1(g, P.vlna(this.c, 67, 12, 0.9), 150, 250, b * 0.09, 0.08, l, 0.05, this.sm, 1900); for (let i = 0, t = 0.15; t < l; i++, t += 0.26 - Math.min(0.13, i * 0.02)) { ruch.puk(g, 'lowpass', 190, 0.9, b * 0.9, 0.12, t, this.sm); ruch.puk(g, 'bandpass', 520, 1.2, b * 0.3, 0.09, t + 0.03, this.sm); } for (const [t, a] of [[l - 0.28, 0.9], [l - 0.1, 1.2], [l, 1.6]]) { ruch.puk(g, 'lowpass', 300, 0.8, b * a, 0.2, t, this.sm); this.fuk1(g, 'bandpass', 700, 260, 0.7, b * a * 0.35, 0.01, 0.3, t); } }
  /** motor sa zastavuje: posledné otáčky spomaľujú a rušeň sa zatrasie */
  dobeh() { const { snd, ruch } = this.h, g = snd.g.lok, b = this.bl; for (let i = 0, t = 0.5; i < 9; i++, t += 0.075 + i * 0.024) ruch.puk(g, 'lowpass', 170 - i * 6, 0.9, b * (0.9 - i * 0.07), 0.13, t, this.sm); ruch.ocel(g, b * 0.16, 0.5, 2.05, this.sm); this.ton1(g, 'sine', 1300, 210, b * 0.02, 0.05, 3.2, 0.1); this.fuk1(g, 'highpass', 2400, 1500, 0.5, b * 0.22, 0.02, 1.3, 2.3); }
  /** ventilátory: každý sa rozbehne o chvíľu neskôr */
  ventily() { const { snd } = this.h, g = snd.g.lok, b = this.bl, H = hlas(this.h.rad()).vent; this.fuk = 0; for (const [t, k] of [[0, 1], [1.5, 1.03]]) { snd.click(0.2 * b); this.ton1(g, P.vlna(this.c, 17, 9), H[2] * 0.12, H[2] * k, b * 0.045, 0.6, 4.4, t, this.sm, 1500); this.fuk1(g, 'bandpass', 150, H[0], 0.8, b * 0.22 * H[1], 2.4, 5, t); } }
  zberac(hore) { const { snd, ruch } = this.h, g = snd.g.lok, b = this.bl * 0.6, s = this.sm; if (hore) { [0, 0.09, 0.15].forEach((t, i) => ruch.ocel(g, b * (0.42 - i * 0.12), 1.5 + i * 0.12, t, s)); this.obluk(b * 0.5, 0.01); } else { ruch.ocel(g, b * 0.55, 0.7, 0, s); [0.07, 0.13, 0.2].forEach((t) => ruch.ocel(g, b * 0.16, 1.1 + R() * 0.4, t, s)); this.fuk1(g, 'highpass', 2600, 1700, 0.5, b * 0.4, 0.01, 0.9, 0.05); } }
  kompresor(zap) { const { snd, ruch } = this.h, g = snd.g.lok, b = this.bl, s = this.sm; if (zap) { ruch.puk(g, 'bandpass', 1400, 1.5, b * 0.6, 0.04, 0, s); for (let i = 0, t = 0.08; i < 7; i++, t += 0.17 - i * 0.014) ruch.puk(g, 'lowpass', 240 + i * 14, 1, b * 0.38, 0.08, t, s); } else { ruch.puk(g, 'bandpass', 1100, 1.5, b * 0.5, 0.04, 0, s); this.fuk1(g, 'highpass', 2100, 3300, 0.6, b * 0.85, 0.005, 0.32, 0.12); this.fuk1(g, 'bandpass', 2600, 1300, 0.7, b * 0.3, 0.05, 2.1, 0.35); } }
  /** otáčky pre zvuk motora: počas štartovania ticho, pri nedostatku paliva kašle */
  ot(x) { if (this.toc > 0) return 0; if (this.kas > 0) return x * 0.5; return x; }

  // ---------------------------------------------------------------- poruchy a havária
  porucha(d) {
    const { snd, ruch } = this.h, g = snd.g.lok, b = this.bl, s = this.sm; if (d === 'hv') this.obluk(b * 0.8); else if (d === 'motor') { this.obluk(b * 0.9); ruch.puk(g, 'lowpass', 180, 0.8, b * 1.3, 0.4, 0.02, s); this.fuk1(g, 'bandpass', 1200, 300, 0.7, b * 0.8, 0.01, 0.8, 0.02); }
    else if (d === 'unik') { ruch.puk(g, 'bandpass', 900, 0.7, b * 2, 0.12, 0, s); ruch.puk(g, 'highpass', 2000, 0.5, b * 1.2, 0.3, 0, s); } else if (d === 'ventil') { const H = hlas(this.h.rad()).vent; this.ton1(g, P.vlna(this.c, 17, 9), H[2], H[2] * 0.1, b * 0.1, 0.02, 5.5, 0, s, 1700); this.ton1(g, 'triangle', 2350, 640, b * 0.035, 0.1, 3.6, 0.2, s, 4000); this.fuk = 0; }
  }
  /** dlhé vykoľajenie: kolesá v štrku, škrípanie skríň, nárazy vozňov za sebou, padajúce kusy a dosadanie */
  vykolajenie(sila, n) {
    const { snd, ruch } = this.h, g = snd.g.jazda, L = 2.2 + sila * 2.8, k = (0.32 + sila * 0.36) * (this.kde ? this.kde.b : 1), N = snd.usp ? 0.5 : 1; this.hra(g, strkB(this.c), k * 0.95, 4.5 / (L + 1), 0.05, 0); this.fuk1(g, 'lowpass', 320, 90, 0.7, k * 2.1, 0.06, L, 0, 0); this.fuk1(g, 'bandpass', 1300, 500, 0.8, k * 0.7, 0.2, L, 0.1, 0);
    for (const [f, a, t] of [[610, 1, 0.15], [893, 0.8, 0.35], [1470, 0.6, 0.6], [2230, 0.35, 0.2]]) { const c = this.c, t0 = c.currentTime + t, o = c.createOscillator(), z = c.createGain(), p = ruch.pan(g); p.daj(R() - 0.5); o.setPeriodicWave(P.vlna(c, 101 + (f | 0) % 7, 7, 0.9)); o.frequency.setValueAtTime(f * 1.25, t0); z.gain.setValueAtTime(0.0001, t0); for (let q = 0.08; q < L; q += 0.07 + R() * 0.14) { o.frequency.linearRampToValueAtTime(f * (1.25 - 0.5 * q / L) * (0.93 + R() * 0.16), t0 + q); z.gain.linearRampToValueAtTime(R() < 0.25 ? 0.002 : a * k * 0.085 * (1 - q / L) ** 0.6 * (0.4 + R() * 0.6), t0 + q); } z.gain.linearRampToValueAtTime(0.0001, t0 + L); o.connect(z); z.connect(p.n); o.start(t0); o.stop(t0 + L + 0.05); }
    for (let i = 0; i < Math.min(n + 1, 9); i++) { const t = 0.25 + i * (0.3 + R() * 0.2), a = k * (1.25 - i * 0.1), s = (i % 2 ? 1 : -1) * R() * 0.7; ruch.puk(g, 'lowpass', 150, 0.8, a * 1.9, 0.4, t, s); ruch.ocel(g, a * 0.8, 0.3 + R() * 0.12, t, s); ruch.ocel(g, a * 0.5, 0.6 + R() * 0.2, t + 0.05, s); }
    for (let i = 0; i < 22 * N; i++) ruch.ocel(g, k * 0.3 * R() ** 1.5, 1.1 + R() * 2.6, 0.9 + R() ** 1.6 * (L + 2.5), R() * 1.6 - 0.8); for (let i = 0; i < 26 * N; i++) this.ton1(g, 'sine', 2900 + R() * 4200, 2800 + R() * 3500, k * 0.03 * R(), 0.002, 0.05 + R() * 0.12, 0.35 + R() ** 1.8 * L, R() * 1.4 - 0.7, 12000); // kusy a sklo
    for (let i = 0; i < 4; i++) { const t = L + 0.7 + i * (1.1 + R() * 0.7), f = 210 + R() * 130; this.ton1(g, P.vlna(this.c, 120 + i, 9, 0.8), f, f * (0.72 + R() * 0.2), k * 0.05, 0.12, 0.6 + R() * 0.6, t, R() - 0.5, 1500); if (R() < 0.6) ruch.ocel(g, k * 0.22, 0.4 + R() * 0.3, t + 0.7, R() - 0.5); } this.fuk1(g, 'highpass', 2300, 1500, 0.5, k * 0.4, 0.3, 7, L * 0.7, 0.2); // skrine dosadajú a uchádza vzduch
  }

  // ---------------------------------------------------------------- každý snímok
  krok(dt) {
    const { snd, S, start, prist } = this.h; this.toc = Math.max(0, this.toc - dt); this.fuk = Math.min(1, this.fuk + dt / 5.5); if (!snd.c || snd.c.state !== 'running' || !this.ok) return; this.t += dt; const n = this.n, t = this.c.currentTime, set = (p, x, k = 0.12) => P.nastav(p, x, t, k, t), por = this.h.poruchy();
    if (!S.run || S.sleduj) this.m = null; else {
      const el = this.h.spec().electric, N = { hv: S.hv !== false, zb: S.zbv ?? 1, st: !!S.start, ve: S.vent !== 0 && prist.p('ventil') > 0, ko: !!prist.komp, po: por.d, rad: this.h.rad(), ha: !!S.havaria }, M = this.m; this.m = N;
      if (M && N.ha && !M.ha && Date.now() - S.havaria.od < 2500) this.vykolajenie(med(S.havaria.sila ?? 0.5, 0.1, 1), this.h.voznov()); if (M && M.rad === N.rad && M.st >= N.st && !(M.st && !N.st && N.zb - M.zb > 0.3) && !(M.st && !N.st && N.hv && !M.hv) && !N.ha) {
        if (el) { if (N.hv !== M.hv) this.vypinac(N.hv); if (N.zb >= 1 && M.zb < 1) this.zberac(1); if (N.zb <= 0 && M.zb > 0) this.zberac(0); } else if (N.hv !== M.hv && !this.h.spec().rucna) { if (this.h.spec().para) { /* kotol nemá štartér */ } else if (this.h.spec().aku) this.vypinac(N.hv); else if (N.hv) this.starter(); else { this.toc = 0; this.dobeh(); } }
        if (N.ve && !M.ve) this.ventily(); if (N.ko !== M.ko) this.kompresor(N.ko); if (N.po && N.po !== M.po) this.porucha(N.po);
      }
    }
    const b = this.m ? this.bl : 0, z = S.zbv ?? 1; set(n.zb.g, b && S.zb && z > 0 && z < 1 && this.h.spec().electric ? b * 0.09 : 0, 0.15); const un = b && por.d === 'unik' ? b * (por.i ? 0.12 : 0.3) : 0; set(n.un.g, un * (0.85 + R() * 0.3)); set(n.un2.g, un * 0.5 * (0.7 + R() * 0.6));
    const sk = this.m && !S.havaria ? med((prist.smyk || 0) * 1.4 - 0.15, 0, 1) * (Math.abs(S.v) > 0.05 || S.tract > 0.05 ? 1 : 0) * b : 0; set(n.sm.g, sk * (0.25 + R() * 0.75) * 0.9, 0.03); set(n.sm.f, 1500 + R() * 900, 0.04); set(n.sm2.g, sk * (0.3 + R() * 0.7) * 0.8, 0.03);
    if (b && por.d === 'kompresor' && !por.i && (this.dRe -= dt) < 0) { this.dRe = 1.1 + R() * 0.8; for (const q of [0, 0.06]) this.h.ruch.puk(snd.g.lok, 'bandpass', 1500, 1.6, b * 0.4, 0.03, q, this.sm); }
    if (por.zhas > 0 && this.m) { if (this.kas > 0) this.kas -= dt; else if (R() < dt * (0.8 + (9 - por.zhas) * 0.35)) { this.kas = 0.12 + R() * 0.2; this.h.ruch.puk(snd.g.lok, 'lowpass', 260, 0.9, b * 1.1, 0.14, 0, this.sm); } } else this.kas = 0;
    this.auta(dt, set); this.zavory(dt, set); if ((this.tIn = (this.tIn || 0) - dt) < 0) { this.tIn = 0.3; this.ini(); }
  }
  /** čo robia ostatní hráči: spájanie vozňov, zberač, hlavný vypínač alebo štart motora, havárie. zv = 4 + zberač hore + 2 × zapnuté, bez čísla sa nič nehrá */
  ini() {
    const { ruch, S } = this.h, I = this.I || (this.I = new Map()), je = new Set(); if (!S.run || !this.h.ini) return;
    const pri = (p, dosah, rad, f) => { const [s, d] = ruch.smer(p); if (d > dosah) return; this.kde = { b: (this.h.dnu() ? 0.5 : 1) / (1 + (d / (dosah / 9)) ** 1.25), s, rad }; try { f(); } finally { this.kde = null; } };
    for (const q of this.h.ini()) {
      je.add(q.id); const M = I.get(q.id), N = { zv: q.zv >= 4 ? q.zv : 0, n: q.n, rad: q.rad }; I.set(q.id, N); if (!M || M.rad !== N.rad || !q.p) continue; const kon = q.kon || q.p;
      if (N.n > M.n) pri(M.n ? kon : q.p, 230, q.rad, () => this.spojenie(N.n - M.n)); else if (N.n < M.n) pri(kon, 230, q.rad, () => this.rozpojenie(M.n - N.n));
      if (N.zv && M.zv && N.zv !== M.zv) { const z = (a) => a.zv & 1, h = (a) => a.zv & 2; if (q.el && z(N) !== z(M)) pri(q.p, 200, q.rad, () => this.zberac(z(N))); if (h(N) !== h(M)) pri(q.p, 260, q.rad, () => (q.el ? this.vypinac(!!h(N)) : h(N) ? this.starter() : this.dobeh())); }
    } for (const id of I.keys()) if (!je.has(id)) I.delete(id);
    const H = this.H || (this.H = new Set()); for (const h of this.h.havarie()) { if (H.has(h.id)) continue; H.add(h.id); if (!h.moja && Date.now() - h.cas < 45000) pri(h, 1500, '350', () => this.vykolajenie(med(h.sila ?? 0.5, 0.1, 1), 5)); }
  }
  /** tri najbližšie autá znejú každé zvlášť: motor podľa druhu, pneumatiky a na mokrej ceste špliechanie */
  auta(dt, set) {
    const { cars, ruch, snd, S, pocasie } = this.h, tu = this.h.tunel() ? 0 : 1, L = []; if (tu && this.m) for (const c of cars.cars) { if (c.dead || c.zr || c.a === null || c.x === undefined || c.dom) continue; const q = ruch.smer(c), d = q[1]; if (d < 95) L.push([c, d, q]); } L.sort((a, b) => a[1] - b[1]); L.length = Math.min(L.length, this.A.length); void S;
    for (const v of this.A) if (v.a && !L.some((q) => q[0] === v.a)) { v.a = null; set(v.m, 0, 0.15); set(v.pn.g, 0, 0.15); set(v.vo.g, 0, 0.15); v.vol = this.t + 0.4; } const mk = med(((pocasie.a || {}).dazd || 0) * 2.2, 0, 1), vn = this.h.dnu() ? 0.6 : 1;
    for (const [c, d, [s, , f]] of L) {
      let v = this.A.find((q) => q.a === c); if (!v) { v = this.A.find((q) => !q.a && !(q.vol > this.t)); if (!v) continue; v.a = c; v.d = d; v.w = 0; v.k = druh(c.k); v.v0 = c.v; v.o.setPeriodicWave(this.W[v.k]); v.lad = 0.93 + R() * 0.14; v.p.daj(s, f); }
      const [, id, od, pr, st, lp, si] = MOTOR[v.k], w = med((d - v.d) / Math.max(dt, 1e-3), -45, 45); v.d = d; v.w += (w - v.w) * Math.min(1, dt * 4); const D = 340 / (340 + v.w), ot = c.stuck ? 0 : c.v < 0.4 ? id : od + pr * (c.v % st) / st, zr = (c.v - v.v0) / Math.max(dt, 1e-3); v.zr = (v.zr || 0) + (zr - (v.zr || 0)) * Math.min(1, dt * 4); const u = vn / (1 + (d / 12) ** 1.6), pl = med(v.zr * 0.5, 0, 1);
      set(v.m, c.stuck ? 0 : u * 0.15 * si * (c.v < 0.4 ? 0.6 : 0.75 + pl * 0.7), 0.12); set(v.o.frequency, ot / 120 * v.lad * D, 0.14); set(v.f, lp * (1 + pl * 1.1 + c.v / 30), 0.2); set(v.pn.g, u * 0.55 * Math.min(1, c.v / 17) ** 1.3 * (v.k === 'v' ? 1.6 : 1)); set(v.pn.f, (620 + c.v * 24) * D); set(v.vo.g, u * mk * 0.7 * Math.min(1, c.v / 12)); v.p.daj(s, f, 0.08);
      if (v.k === 'v' && c.v < 0.3 && v.v0 >= 0.3) this.fuk1(snd.g.okolie, 'highpass', 2300, 1500, 0.5, u * 0.9, 0.01, 0.7, 0.15, s); v.v0 = c.v; // vzduchové brzdy
      if (c.stuck && (this.dUv = (this.dUv || 0) - dt) < 0) { this.dUv = 3.2 + R() * 2.5; if (R() < 0.3) this.klakson(s, d, v.k, 0.7); else this.nestartuje(u, s); }
    }
  }
  /** uviaznuté auto: štartér sa pretáča, motor nechytí */
  nestartuje(u, s) { const g = this.h.snd.g.okolie, l = 1.5 + R() * 0.9; this.ton1(g, P.vlna(this.c, 68, 10, 0.8), 215, 175, u * 0.16, 0.05, l, 0, s, 2200); for (let t = 0.06; t < l; t += 0.19 + t * 0.018) this.h.ruch.puk(g, 'bandpass', 430, 1, u * 0.7, 0.1, t, s); this.h.ruch.puk(g, 'bandpass', 1500, 2, u * 0.4, 0.03, l, s); }
  /** vodič c zatrúbi na chodca */
  zatrub(c, l) { const [s, d] = this.h.ruch.smer(c); this.klakson(s, d, druh(c.k), l); }
  /** dvojtónový klaksón osobného auta, hlbší pri nákladnom */
  klakson(s, d, k, l, kedy = 0) { const z = k === 'v' ? 0.68 : k === 'j' ? 1.35 : 1, a = 0.06 * (this.h.dnu() ? 0.5 : 1) / (1 + (d / 20) ** 1.5); for (const f of [415, 498]) this.ton1(this.h.snd.g.okolie, P.vlna(this.c, 77, 11, 0.6), f * z * 0.98, f * z, a, 0.015, l, kedy, s, 1200 + 4200 / (1 + d / 60)); }
  zavory(dt, set) {
    const { cars, ruch, snd } = this.h, n = this.n; let naj = null, cak = null; if (this.m) for (const g of cars.groups || []) {
      if (!g.G) continue; const b = this.zav.get(g); this.zav.set(g, g.k); const q = ruch.smer(g), d = q[1]; if (d > 170) continue; if (g.closed && (!cak || d < cak[1])) cak = [g, d]; if (!g.bar || b === undefined || b === g.k) continue; const a = (this.h.dnu() ? 0.6 : 1) / (1 + (d / 18) ** 1.4); if (g.k > 0 && g.k < 1 && (!naj || d < naj[1])) naj = [q, d, a, g.k > b ? 1 : 0];
      if (b <= 0 || b >= 1) ruch.ocel(snd.g.okolie, a * 0.35, 1.2, 0, q[0]); if (g.k >= 1 || g.k <= 0) { ruch.puk(snd.g.okolie, 'lowpass', 330, 1, a * 1.1, 0.1, 0, q[0]); [0, 0.13, 0.22].forEach((t, i) => ruch.ocel(snd.g.okolie, a * (0.5 - i * 0.15), 0.95 + i * 0.1, t, q[0])); }
    } if (this.zav.size > 80) this.zav.clear(); set(n.za.g, naj ? naj[2] * 0.12 : 0, 0.1); if (naj) { n.za.p.daj(naj[0][0], naj[0][2], 0.15); set(n.za.f, naj[3] ? 128 : 146, 0.3); }
    // v kolóne niekto stráca trpezlivosť
    const c = cak && cars.cars.find((q) => !q.dead && !q.zr && q.v < 0.3 && q.x !== undefined && Math.hypot(q.x - cak[0].x, q.z - cak[0].z) < 45); if (!c) { this.dTr = Math.max(this.dTr, 15); return; } if ((this.dTr -= dt) > 0) return; this.dTr = 40 + R() * 60; const [s, d] = ruch.smer(c), k = druh(c.k), r = R(); if (r < 0.45) { this.klakson(s, d, k, 0.16); this.klakson(s, d, k, 0.2, 0.3); } else this.klakson(s, d, k, r < 0.8 ? 0.35 : 1.1);
  }
  /** depo: trvalé zvuky stíchnu */
  ticho() { if (!this.c || this.c !== this.h.snd.c) return; const t = this.c.currentTime, n = this.n; for (const p of [n.zb.g, n.un.g, n.un2.g, n.sm.g, n.sm2.g, n.za.g, ...this.A.flatMap((v) => [v.m, v.pn.g, v.vo.g])]) p.setTargetAtTime(0, t, 0.1); this.m = null; }
}
