// Zvuky parného rušňa: výfuk pary do komína v rytme kolies, státie pod parou, odvodnenie valcov, vzduchová pumpa, injektor, prikladanie, poistný ventil a píšťala.
// Nahrávky v hre nie sú, zvuk je počítaný. Priebeh a farba výfuku sú odmerané z nahrávok freesound.org 321180, 125211 a 453192, státie zo 752568 a 125211, píšťala z 453192 (835 Hz) a 321180 (906 Hz).
// Malý úzkorozchodný U 37.0 (id u37): dva valce 290 × 400 mm, koleso 800 mm (loco-info.com), najviac 35 km/h. Tie isté zvuky sú kratšie a vyššie, píšťala má 1 060 Hz. Koľko, je odhad.
// Rušeň 320.2: dva valce, štyri výfuky na otáčku, koleso 1 040 mm. Zvuk práve tohto radu sa nezachoval, preto ide o podobu z iných rušňov.
import * as P from './priestor.js';
import { nahoda } from './priestor.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v)), OKT = [63, 125, 250, 500, 1000, 2000, 4000, 8000];
const C = new Map(), raz = (c, k, f) => { k += '/' + c.sampleRate; if (!C.has(k)) C.set(k, f()); return C.get(k); };
/** šum s danou silou oktáv v dB (63 Hz až 8 kHz) */
function farba(n, sr, dB, N) {
  const o = new Float32Array(n), y = new Float32Array(n);
  OKT.forEach((f, i) => { const w = 6.283185 * Math.min(f, sr * 0.45) / sr, a = Math.sin(w) / 2.6, a0 = 1 + a, b = a / a0, a1 = -2 * Math.cos(w) / a0, a2 = (1 - a) / a0; let x1 = 0, x2 = 0, y1 = 0, y2 = 0, e = 0; for (let k = -2000; k < n; k++) { const x = N() * 2 - 1, v = b * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = v; if (k >= 0) { y[k] = v; e += v * v; } } const g = 10 ** (dB[i] / 20) / Math.sqrt(e / n); for (let k = 0; k < n; k++) o[k] += y[k] * g; });
  return o;
}
/** šum s farbou ako AudioBuffer; tvar(t) = priebeh hlasitosti; najvyššia hodnota je 1; tlak = presýtenie (hustejší zvuk pri rovnakej špičke) */
export function buf(c, len, dB, tvar, seed, tlak = 0) { const sr = c.sampleRate, n = len * sr | 0, B = c.createBuffer(1, n, sr), d = B.getChannelData(0), x = farba(n, sr, dB, nahoda(seed)); let m = 0; for (let i = 0; i < n; i++) { d[i] = x[i] * tvar(i / sr); m = Math.max(m, Math.abs(d[i])); } for (let i = 0; i < n; i++) d[i] = tlak ? Math.tanh(d[i] / m * tlak) / Math.tanh(tlak) : d[i] / m; return B; }
/** slučka bez počuteľného spoja */
export const slucka = (c, len, dB, seed) => { const sr = c.sampleRate, n = len * sr | 0, p = sr * 0.3 | 0, B = c.createBuffer(1, n, sr), d = B.getChannelData(0), x = farba(n + p, sr, dB, nahoda(seed)); let e = 0; for (let i = 0; i < n; i++) { const u = i < p ? i / p : 1; d[i] = x[i] * Math.sqrt(u) + (u < 1 ? x[n + i] * Math.sqrt(1 - u) : 0); e += d[i] * d[i]; } const g = 0.25 / Math.sqrt(e / n); for (let i = 0; i < n; i++) d[i] *= g; return B; };
/** výfuky: r = 0 pomalé (široké „čchuf“), 1 rýchle (krátke) */
const vyfuk1 = (c, r, i) => raz(c, 'v' + r + i, () => { const N = nahoda(i * 71 + r * 13 + 5), a = r ? 0.016 : 0.052 + N() * 0.012, z = r ? 38 : 13.5 + N() * 3, k = N() * 6, dr = 0.2 + N() * 0.12; return buf(c, r ? 0.26 : 0.75, r ? [-9, -4, 0, -2, -5, -9, -15, -20] : [-10, -4, 0, -2, -4, -7, -11, -16], (t) => (t < a ? Math.sin(t / a * 1.5708) ** 2 : 0.88 * Math.exp(-(t - a) * z) + 0.12 * Math.exp(-(t - a) * 5)) * (1 - dr + dr * Math.sin(t * 190 + k + Math.sin(t * 83 + k) * 2)) * Math.min(1, ((r ? 0.26 : 0.75) - t) / 0.05), i * 97 + r * 41 + 11, 1.6); });

const SL = { sip: [5, [-40, -30, -24, -16, -9, -5, -1, 0], 3], kot: [4, [0, -4, -5, -9, -11, -18, -24, -30], 4], val: [5.5, [-30, -22, -14, -8, -3, 0, -1, -4], 5], ven: [4.5, [-24, -16, -9, -3, 0, -1, -3, -6], 8] }, sl = (c, k) => raz(c, 's' + k, () => slucka(c, ...SL[k]));
const uhlie = (c, i) => raz(c, 'lop' + i, () => { const Z = nahoda(i + 31), T = Array.from({ length: 26 }, () => [0.02 + Z() * 0.38, 0.25 + Z() * 0.75]); return buf(c, 0.55, [-30, -22, -14, -8, -3, 0, -1, -5], (x) => { let y = 0.22 * Math.sin(Math.min(1, x / 0.42) * 3.1416); for (const [u, q] of T) if (x > u) y += q * Math.exp(-(x - u) * 110); return y; }, 200 + i); });
/** práce na prípravu vopred (src/zvuky-vopred.js), každá do pár milisekúnd */
export const paraVopred = [...Array.from({ length: 16 }, (_, i) => (c) => vyfuk1(c, i >> 3, i & 7)), ...Object.keys(SL).map((k) => (c) => sl(c, k)), ...[0, 1, 2].map((i) => (c) => uhlie(c, i))];

export class Para {
  /** snd = Sound, kam = kam ide zvuk stroja, o = { koleso: priemer v m, vyska: o koľko je zvuk vyšší a kratší (1 = 320.2), sila, pist: výška píšťaly v Hz } */
  constructor(snd, ven, { koleso = 1.04, vyska = 1, sila = 1 } = {}) {
    const c = this.c = snd.c, kam = c.createGain(); kam.gain.value = sila; kam.connect(ven); this.vys = vyska; this.snd = snd; this.kam = kam; this.Q = koleso * Math.PI / 4; this.m = 0; this.i = 0; this.t0 = c.currentTime; this.koh = 0; this.stal = 9; this.auto = true; this.tI = 25 + R() * 30; this.tL = 12 + R() * 15; this.tV = 70 + R() * 90; this.tP = 0; this.blok = {};
    const pol = (k, typ, f, q = 0.5) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = sl(c, k); s.loop = true; s.playbackRate.value = vyska; fl.type = typ; fl.frequency.value = f * vyska; fl.Q.value = q; g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(kam); P.brana(g, kam); s.start(0, R() * 4); return { g: g.gain, f: fl.frequency }; };
    this.sip = pol('sip', 'highpass', 600); // para uniká z tesnení
    this.kot = pol('kot', 'lowpass', 1800); // kotol a ťah v komíne
    this.val = pol('val', 'highpass', 500); // otvorené odvodňovacie ventily valcov
  }
  /** krátky zvuk z hotového šumu */
  hraj(B, a, t, rych = 1, f = 0, l = 9) { const c = this.c; if (a < 0.002 || !this.snd.miesto(a, t - c.currentTime + Math.min(l, B.duration))) return; const s = c.createBufferSource(), g = c.createGain(); s.buffer = B; s.playbackRate.value = rych * this.vys; g.gain.value = a; let k = s; if (f) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = f * this.vys; q.Q.value = 0.4; s.connect(q); k = q; } k.connect(g); g.connect(this.kam); s.start(t); }
  /** v = km/h, tah = 0–1, o = { near, dnu, smyk, dist (prejdené metre), uhol (natočenie kolesa v radiánoch, výfuk potom sedí s parou v obraze), komp } */
  krok(v, tah, { near = 1, dnu = 0, smyk = 0, dist, uhol, komp = 0, len = 0 } = {}) {
    const c = this.c, t = c.currentTime, dt = med(t - this.t0, 0, 0.5); this.t0 = t; if (this.mlci) this.mlci = 0;
    const w = v / 3.6 + smyk * 6, d = dist !== undefined && this.dB !== undefined && !(smyk > 0.02) ? Math.abs(dist - this.dB) : w * dt; this.dB = dist; const ku = uhol !== undefined && !(smyk > 0.02); this.m = ku ? Math.abs(uhol) / 1.570796 * this.Q : this.m + (d < 5 ? d : 0);
    const { Q } = this, dop = 0.16, per = w > 0.05 ? Q / w : 9, S = (p, x, k = 0.12) => P.nastav(p, x, t, k, t);
    if (this.i * Q < this.m - Q || this.i * Q > this.m + w * 0.4 + 2 * Q) this.i = Math.ceil(this.m / Q);
    // výfuky sa plánujú kúsok dopredu, aby rytmus nezávisel od obrazu
    if (w > 0.05) while ((this.i + 1) * Q <= this.m + w * dop) { this.i++; this.vyfuk(Math.max(t, t + (this.i * Q - this.m) / w), per, tah, near, len); }
    if (len) return;
    // rozjazd po státí: strojník odvodní valce, para syčí vpredu do strán
    if (v < 0.3) this.stal += dt; else { if (this.stal > 4 && tah > 0.02) this.koh = 5.5; this.stal = 0; } this.koh = v > 18 ? 0 : Math.max(0, this.koh - (v > 0.3 ? dt : 0));
    const st = v < 1 ? 1 : 0, fa = w > 0.05 ? 0.15 + 0.85 * Math.cos(this.m / Q * 3.14159) ** 2 : 0.5;
    S(this.sip.g, (0.022 + 0.015 * tah + (st ? 0.018 : 0)) * near * (dnu ? 0.8 : 1) * (0.85 + R() * 0.3), 0.25);
    S(this.kot.g, (0.075 + 0.1 * tah) * near * (dnu ? 1.2 : 0.8) * (0.8 + R() * 0.4), 0.3);
    S(this.val.g, this.koh > 0 ? 0.24 * fa * Math.min(1, this.koh / 2) * (0.3 + 0.7 * tah) * near * (dnu ? 0.45 : 1) : 0, 0.035);
    if (komp && (this.tP -= dt) < 0) { this.tP = 0.62 + R() * 0.05; this.pumpa(near); }
    if (!this.auto) return;
    // čo robí kurič sám od seba: injektor pri malom ťahu, prikladanie pod výkonom, poistný ventil pri dlhšom státí
    if ((this.tI -= dt) < 0) { this.tI = 70 + R() * 80; if (tah < 0.6) this.injektor(0.8 * near); }
    if ((this.tL -= dt * (tah > 0.1 ? 1 : 0.25)) < 0) { this.tL = 35 + R() * 35; this.lopata(near * (dnu ? 1 : 0.4)); }
    if (st && (this.tV -= dt) < 0) { this.tV = 160 + R() * 200; this.ventil(0.7 * near); }
  }
  vyfuk(t, per, tah, near, len) {
    const j = this.i & 3, r = med((0.26 - per) / 0.14, 0, 1), a = near * (tah < 0.03 ? 0.05 : 0.13 + 0.72 * tah ** 0.8) * (1 - 0.4 * r) * [1, 0.84, 0.94, 0.78][j] * (0.92 + R() * 0.16), f = 800 + 4400 * tah + (len ? -400 : 0), u = t + per * [0, 0.022, -0.016, 0.03][j] + 0.016, k = R() * 8 | 0;
    if (this.posl > u - per * 0.6 && this.posl < u + 1) return; // zrýchlený čas alebo zaseknutý obraz: radšej vynechať ako vystreliť dávku
    if (r < 1) this.hraj(vyfuk1(this.c, 0, k), a * (1 - r), u, 0.95 + R() * 0.1, f); if (r > 0) this.hraj(vyfuk1(this.c, 1, k), a * r * 0.85, u, 0.95 + R() * 0.1, f);
    this.posl = u; if (!len && tah < 0.12 && !(j & 1)) { const K = P.kolesa(this.c); this.hraj(K[R() * K.length | 0], near * 0.075 * Math.min(1, 0.6 / per), u + 0.02, 1.25 + R() * 0.1, 3800); } // bez pary počuť vôľu v ojniciach
  }
  /** parná vzduchová pumpa: dva zdvihy, „ťuk“ a krátky výfuk */
  pumpa(near) { const t = this.c.currentTime + 0.02, K = P.kolesa(this.c); for (const [d, a] of [[0, 1], [0.3, 0.75]]) { this.hraj(vyfuk1(this.c, 1, R() * 8 | 0), 0.085 * a * near, t + d, 1.35, 4200); this.hraj(K[0], 0.045 * a * near, t + d + 0.05, 0.8, 1500); } }
  /** tok pary: nábeh, trvanie, dobeh; T = tóny [Hz, sila] */
  prud(id, B, a, f0, f1, nab, l, dob, T = []) {
    if (this.blok[id] > this.c.currentTime) return; const c = this.c, t = c.currentTime + 0.02; this.blok[id] = t + l + dob; const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = B; s.loop = true; fl.type = 'highpass'; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + nab); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a * 0.5, t + nab * 0.3); g.gain.linearRampToValueAtTime(a, t + nab); g.gain.setValueAtTime(a, t + l); g.gain.setTargetAtTime(0, t + l, dob / 5); s.connect(fl); fl.connect(g); g.connect(this.kam); s.start(t, R() * 3); s.stop(t + l + dob);
    for (const [f, q] of T) { const o = c.createOscillator(), z = c.createGain(); o.frequency.setValueAtTime(f * 0.6, t); o.frequency.exponentialRampToValueAtTime(f, t + nab); o.frequency.setTargetAtTime(f * 0.75, t + l, dob / 4); z.gain.value = q; o.connect(z); z.connect(g); o.start(t); o.stop(t + l + dob); }
  }
  /** injektor: para nasaje vodu do kotla, zasyčí, zabublá a potom spieva; a = sila, l = trvanie v s */
  injektor(a = 0.8, l = 9) { const c = this.c, t = c.currentTime; this.prud('inj', sl(c, 'val'), 0.14 * a, 2600, 1300, 1.1, l, 0.6, [[1960, 0.035], [2475, 0.02]]); for (let i = 0; i < 5; i++) this.hraj(vyfuk1(c, 1, i), 0.09 * a, t + 0.1 + i * 0.11 + R() * 0.03, 0.8, 1600); }
  /** poistný ventil: prudký rev pary; a = sila */
  ventil(a = 0.7, l = 5) { const c = this.c; this.prud('ven', sl(c, 'ven'), 0.55 * a, 700, 260, 0.35, l, 1.4); }
  /** prikladanie: dvierka ohniska, päť lopát uhlia, zatvorenie */
  lopata(a = 1) {
    const c = this.c, t = c.currentTime + 0.03; if (this.blok.lop > t) return; this.blok.lop = t + 9; const K = P.kolesa(c), kov = (d, s, r) => this.hraj(K[R() * K.length | 0], s * a, t + d, r, 5200);
    kov(0, 0.2, 0.75); kov(0.12, 0.12, 1.05); for (let i = 0; i < 5; i++) { const d = 0.8 + i * 1.35 + R() * 0.15; this.hraj(uhlie(c, i % 3), 0.17 * a, t + d, 0.95 + R() * 0.1); kov(d + 0.62, 0.075, 1.5); this.hraj(uhlie(c, (i + 1) % 3), 0.08 * a, t + d + 0.66, 0.7, 1500); } kov(7.7, 0.24, 0.7); kov(7.8, 0.1, 1);
  }
  /** okamžite stíchne (depo, iný rušeň) */
  ticho() { if (this.mlci) return; this.mlci = 1; const t = this.c.currentTime; for (const q of [this.sip, this.kot, this.val]) q.g.setTargetAtTime(0, t, 0.1); }
}
/** parná píšťala: tón po otvorení stúpa asi tretinu sekundy, silný je tretí násobok a dych pary; druh n = hlbšia, v a nv = naplno, p = krátko a ticho. Vráti stop(kedy) */
export function parnaPistala(c, kam, druh, sum, t = c.currentTime, vyska = 835) {
  const plna = /v/.test(druh), F = plna ? vyska * 1.084 : vyska, a = druh === 'p' ? 0.45 : 1, von = c.createGain(), O = [], nab = plna ? 0.26 : 0.36; von.gain.setValueAtTime(0, t); von.gain.linearRampToValueAtTime(0.25 * a, t + 0.03); von.gain.linearRampToValueAtTime(a, t + nab); von.connect(kam);
  const s = c.createBufferSource(), lp = c.createBiquadFilter(), v = c.createGain(), am = c.createGain(); s.buffer = sum; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 30; v.gain.value = 75; am.gain.value = 1.1; s.connect(lp); lp.connect(v); lp.connect(am); am.connect(von.gain);
  for (const [k, d] of [[1, 0], [2, -16], [3, -8], [4, -16], [5, -17], [6, -19], [7, -26], [8, -24]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(F * k * 0.82, t); o.frequency.setTargetAtTime(F * k * 0.89, t, 0.03); o.frequency.setTargetAtTime(F * k, t + nab * 0.55, 0.045); g.gain.value = 0.2 * 10 ** (d / 20); v.connect(o.detune); o.connect(g); g.connect(von); o.start(t); O.push([o, k]); }
  for (const [f, q, z] of [[F * 1.02, 5, 0.5], [2700, 0.6, 0.12], [6000, 0.5, 0.07]]) { const b = c.createBiquadFilter(), g = c.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = z; s.connect(b); b.connect(g); g.connect(von); } s.start(t, R() * 4);
  return (u = c.currentTime) => { u = Math.max(u, t + 0.12); von.gain.cancelScheduledValues(u); von.gain.setTargetAtTime(0, u, 0.06); for (const [o, k] of O) { o.frequency.cancelScheduledValues(u); o.frequency.setTargetAtTime(F * k * 0.86, u, 0.09); o.stop(u + 0.6); } s.stop(u + 0.6); };
}
