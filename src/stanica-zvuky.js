// Zvuky stanice: píšťalka pred odchodom, klapková tabuľa, posun a narážajúce vozne v diaľke, minúta na staničných hodinách, v noci bzučanie osvetlenia.
// Píšťalka podľa nahrávky freesound 466839 (2 820 Hz, guľôčka 44-krát za sekundu, 1,5 s), tabuľa podľa freesound 23025 (8,1 klapnutia za sekundu). Nahrávky v hre nie sú.
import * as P from './priestor.js';
const R = Math.random, SR = 22050, W = 6.283185, C = new Map(), raz = (k, f) => { if (!C.has(k)) C.set(k, f()); return C.get(k); };
const zas = (c, y) => { let m = 1e-6; for (const v of y) m = Math.max(m, Math.abs(v)); const B = c.createBuffer(1, y.length, SR), d = B.getChannelData(0); for (let i = 0; i < y.length; i++) d[i] = y[i] / m; return B; };
/** píšťalka sprievodcu: guľôčka preruší tón, výška sa pri nej zachveje */
export const pistalka = (c) => raz('p', () => { const d = 1.35, n = d * SR | 0, y = new Float32Array(n); let f = 0, s = 0; for (let i = 0; i < n; i++) { const t = i / SR, g = Math.sin(W * (44 + 3 * Math.sin(t * 5)) * t), o = Math.min(1, t / 0.05) * Math.min(1, (d - t) / 0.12) * (0.75 + 0.25 * Math.min(1, t / 0.5)); f += (2690 + 130 * Math.min(1, t / 0.12) + g * 55) / SR; s += 0.5 * (R() * 2 - 1 - s); y[i] = o * ((Math.sin(W * f) + 0.09 * Math.sin(W * 2 * f)) * (0.62 + 0.38 * g) + s * 0.12); } return zas(c, y); });
/** klapková tabuľa: riadky listov sa pretáčajú spolu, postupne sa zastavujú */
export const tabula = (c) => raz('t', () => { const d = 5.2, y = new Float32Array(d * SR | 0), T = Array.from({ length: 9 }, () => [1.2 + R() * 3.6, R() * 0.02, 0.6 + R() * 0.8]); for (let k = 0; k * 0.1235 < d - 0.1; k++) for (const [kon, po, a] of T) { const t0 = k * 0.1235 + po + R() * 0.006; if (t0 > kon) continue; const i0 = t0 * SR | 0, f = 700 + R() * 1500, f2 = 2600 + R() * 1800; for (let i = 0; i < 700 && i0 + i < y.length; i++) { const t = i / SR; y[i0 + i] += a * ((R() * 2 - 1) * 0.55 * Math.exp(-t * 330) + Math.sin(W * f * t) * 0.5 * Math.exp(-t * 170) + Math.sin(W * f2 * t) * 0.22 * Math.exp(-t * 260)); } } return zas(c, y); });

export class StanicaZvuky {
  /** r = Ruch */
  constructor(r) { this.r = r; this.dTab = 12; this.dPos = 20; this.min = -1; this.st = 0; this.tPis = -99; }
  hraj(B, a, smer = 0, vpred = 0.4, lp = 9000, rate = 1) { const { snd } = this.r.h; if (!snd.miesto(a, 1.5)) return; const c = snd.c, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, snd.g.okolie, snd.sluch); s.buffer = B; s.playbackRate.value = rate; f.type = 'lowpass'; f.frequency.value = lp; g.gain.value = a; p.daj(smer, vpred); s.connect(f); f.connect(g); g.connect(p.n); s.start(); s.onended = () => { g.disconnect(); p.n.disconnect(); }; }
  /** vlak odchádza: d = vzdialenosť, s, z = smer; najviac raz za 8 s */
  odchod(d = 25, s = 0.3, z = 0.2) { if (this.r.t - this.tPis < 8) return false; this.tPis = this.r.t; const dnu = this.r.h.dnu(); this.hraj(pistalka(this.r.c), (dnu ? 0.5 : 1) * 0.2 / (1 + (d / 45) ** 1.3), s, z, 9000 / (1 + d / 120), 0.97 + R() * 0.06); return true; }
  klapky() { this.hraj(tabula(this.r.c), this.r.h.dnu() ? 0.05 : 0.13, R() * 1.2 - 0.6, 0.3, 6500, 0.97 + R() * 0.06); }
  /** posun v diaľke: nárazníky prebehnú vlakom, potom sykne brzda */
  posun() { const { r } = this, { snd } = r.h, c = snd.c, v = r.h.dnu() ? 0.4 : 1, f = c.createBiquadFilter(), g = c.createGain(), s = R() * 1.6 - 0.8, n = 5 + R() * 7 | 0, kr = 0.1 + R() * 0.09; f.type = 'lowpass'; f.frequency.value = 1500; f.connect(g); g.gain.value = 1; g.connect(snd.g.okolie); for (let i = 0; i < n; i++) { const a = 0.13 * v / (1 + i * 0.13); r.ocel(f, a, 0.5 + R() * 0.12, i * kr, s); r.ocel(f, a * 0.45, 1.05, i * kr + 0.03, s); } if (R() < 0.6) r.puk(f, 'bandpass', 1300, 0.5, 0.05 * v, 1.6, n * kr + 0.8, s); setTimeout(() => f.disconnect(), 7000); }
  minuta() { const v = this.r.h.dnu() ? 0.2 : 1, g = this.r.h.snd.g.okolie; this.r.puk(g, 'bandpass', 2300, 3, 0.1 * v, 0.02, 0, 0.2); this.r.puk(g, 'bandpass', 900, 2, 0.12 * v, 0.03, 0.045, 0.2); }
  krok(dt) {
    const { r } = this, { snd, S, sky, vlak, net, cam } = r.h; if (!S.run) return; const V = snd.miesta ? snd.miesta.vel : -1, rych = Math.abs(r.rychlost()), h = sky.hour ?? 12, noc = h < 5.5 || h > 21 ? 1 : 0;
    if (this.c !== snd.c) { this.c = snd.c; const o = snd.c.createOscillator(), g = (this.bz = snd.c.createGain()); o.setPeriodicWave(P.vlna(snd.c, 271, 7, 0.9)); o.frequency.value = 100; g.gain.value = 0; o.connect(g); g.connect(snd.o.okolie); P.brana(g, snd.o.okolie); o.start(); }
    const t = snd.c.currentTime; P.nastav(this.bz.gain, V >= 1 && noc && !r.h.dnu() && rych < 12 ? 0.004 + V * 0.0015 : 0, t, 0.8, t);
    // vlastný osobný vlak: dlho stál v stanici a rušňovodič sa chystá odísť
    if (Math.abs(S.v) < 0.05) { this.st += dt; if (this.st > 12 && V >= 0 && !S.sleduj && (vlak.osob || (vlak.loko && vlak.loko.osob)) && (S.power > 0 || S.brake < 0.5) && !this.pis) { this.pis = 1; this.odchod(r.h.dnu() ? 35 : 18, 0.5, -0.4); } } else if (Math.abs(S.v) > 1) { this.st = 0; this.pis = 0; }
    if (V < 0 || rych > 30) return; const m = Math.floor(h * 60); if (m !== this.min) { if (this.min >= 0 && V >= 1 && rych < 5) this.minuta(); this.min = m; }
    if (V >= 2) { if ((this.dTab -= dt) < 0) { this.dTab = 45 + R() * 70; if (!noc || R() < 0.4) this.klapky(); } } if (V >= 2 && (this.dPos -= dt) < 0) { this.dPos = 70 + R() * 130; this.posun(); } void net; void cam;
  }
}
