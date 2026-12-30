// Ozvena húkačky podľa krajiny: odraz od svahov, lesa a domov príde neskôr z ich smeru, v údolí ostane doznievať, na rovine takmer nič.
// Doznievanie (asi 10 dB za sekundu, výšky miznú skôr) je podľa nahrávok freesound 332072 a 195727. Sila odrazu od svahu, lesa a domu je odhad.
import * as P from './priestor.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v)), LUC = 16, KR = 48, N = 33;
const C = new Map(), raz = (k, f) => { if (!C.has(k)) C.set(k, f()); return C.get(k); };
/** svah nie je zrkadlo: jeden odraz sa rozmaže asi na štvrť sekundy */
export const rozmaz = (c) => raz('r' + c.sampleRate, () => { const n = c.sampleRate * 0.4 | 0, B = c.createBuffer(1, n, c.sampleRate), d = B.getChannelData(0); for (let i = 0; i < n; i++) { const t = i / c.sampleRate; d[i] = (R() * 2 - 1) * Math.min(1, t / 0.02) * Math.exp(-t * 11); } return B; });
/** doznievanie údolia */
export const udolie = (c) => raz('u' + c.sampleRate, () => { const n = c.sampleRate * 4.5 | 0, B = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = B.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate; y += (0.05 + 0.32 * Math.exp(-t * 1.1)) * (R() * 2 - 1 - y); d[i] = y * Math.min(1, t / 0.35) * Math.exp(-t * 1.15) * Math.min(1, (n - i) / 9000); } } return B; });

/** odrazy z miesta x, z vo výške y: { T: [[vzdialenosť, sila, uhol, tlmenie výšok]], D: uzavretosť údolia 0–1 }; vys(x, z) = výška, les(x, z) 0–255, domy = [{ c, r }] */
export function odrazy(x, y, z, vys, les, domy, n = 4) {
  const L = []; let uz = 0;
  for (let i = 0; i < LUC; i++) { const u = i / LUC * 6.283185, dx = Math.cos(u), dz = Math.sin(u); let naj = 0.02, h0 = y - 3, b = null; for (let d = KR; d < 1100; d += KR) { const h = vys(x + dx * d, z + dz * d), a = (h - y) / d, s = (h - h0) / KR; h0 = h; if (a > naj) { naj = a; if (s > 0.1 && a > 0.045) { const k = Math.min(0.75, s) * Math.min(1, a * 5) / (1 + d / 450); if (!b || k > b[1]) b = [d, k, u, 1]; } } } if (b) L.push(b); uz += Math.min(0.3, naj - 0.02);
    for (const d of [45, 75, 115, 165]) if (les(x + dx * d, z + dz * d) > 140) { L.push([d, 0.13 / (1 + d / 130), u, 0.55]); break; } }
  for (const q of domy) { const d = Math.hypot(q.c[0] - x, q.c[1] - z); if (d > 32 && d < 300 && q.r > 5) L.push([d, 0.2 * Math.min(1, q.r / 16) / (1 + d / 110), Math.atan2(q.c[1] - z, q.c[0] - x), 1.5]); }
  L.sort((p, q) => q[1] - p[1]); const T = []; for (const q of L) { if (T.length >= n) break; if (T.every((w) => Math.abs(w[0] - q[0]) > 19)) T.push(q); } return { T, D: med(uz / LUC * 5, 0, 1) };
}

export class Ozvena {
  /** r = Ruch (snd, cam, land, world, tunel) */
  constructor(r) { this.r = r; this.t = 0; this.x = 1e9; this.z = 0; }
  stavba() {
    const { snd } = this.r.h, c = this.c = snd.c, f = this.f = c.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.4; f.connect(snd.pod); this.x = 1e9;
    let v = snd.g.huk; if (!snd.usp) { const g = c.createGain(), k = c.createConvolver(); g.channelCount = 1; g.channelCountMode = 'explicit'; v.connect(g); k.buffer = rozmaz(c); g.connect(k); v = k; const u = c.createConvolver(), z = (this.D = c.createGain()), l = c.createBiquadFilter(); u.buffer = udolie(c); z.gain.value = 0; l.type = 'lowpass'; l.Q.value = 0.4; this.f2 = l; snd.g.huk.connect(z); z.connect(P.doOzveny(c, u, snd.sluch)); u.connect(l); l.connect(snd.o.pod); }
    this.T = Array.from({ length: snd.usp ? 2 : 4 }, () => { const d = c.createDelay(7), l = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, f, snd.sluch); l.type = 'lowpass'; l.Q.value = 0.3; g.gain.value = 0; v.connect(d); d.connect(l); l.connect(g); g.connect(p.n); return { d: d.delayTime, l: l.frequency, g: g.gain, p }; });
  }
  krok(dt) {
    const { snd, cam, land, world, tunel } = this.r.h; if (this.c !== snd.c) this.stavba(); if ((this.t -= dt) > 0) return; this.t = 0.5;
    const t = this.c.currentTime, fr = snd.vonok.frequency.value, p = cam.position, tu = tunel && tunel() ? 1 : 0; this.f.frequency.setTargetAtTime(fr, t, 0.15); if (this.f2) this.f2.frequency.setTargetAtTime(fr, t, 0.15);
    // oneskorenie sa počas húkania nemení, inak by ozvena menila výšku
    const huka = snd.h || performance.now() - (snd.tH || -1e9) < 6000 || this.r.t - this.r.trub < 7; if (!huka && land.t && Math.hypot(p.x - this.x, p.z - this.z) > 70) { this.x = p.x; this.z = p.z; const K = KR * 2, X = p.x - 1200, Z = p.z - 1200, m = 26, G = land.demGrid(X, Z, K, m), vys = (x, z) => { const a = med((x - X) / K, 0, m - 1.001), b = med((z - Z) / K, 0, m - 1.001), i = a | 0, j = b | 0, u = a - i, w = b - j; return (G[j * m + i] * (1 - u) + G[j * m + i + 1] * u) * (1 - w) + (G[j * m + m + i] * (1 - u) + G[j * m + m + i + 1] * u) * w; };
      const O = (this.O = odrazy(p.x, p.y, p.z, vys, (x, z) => { const q = land.at(x, z); return q ? q[3] : 0; }, world.buildings, this.T.length)); this.T.forEach((q, i) => { const o = O.T[i]; q.s = o ? o[1] * 0.62 : 0; if (!o) return; q.d.value = Math.min(6.9, o[0] * 2 / 340); q.l.value = Math.min(9000, 3400 / (1 + o[0] / 400) * o[3] + 250); q.u = o[2]; }); }
    const O = this.O, tl = 1 - (snd.tlm || 0) * 0.6; for (const q of this.T) { q.g.setTargetAtTime(tu || !O ? 0 : (q.s || 0) * tl, t, 0.3); if (q.u !== undefined) { const [s, , f] = this.r.smer({ x: p.x + Math.cos(q.u) * 100, z: p.z + Math.sin(q.u) * 100 }); q.p.daj(s, f, 0.3); } }
    if (this.D) this.D.gain.setTargetAtTime(tu || !O ? 0 : (0.05 + O.D * 0.5) * tl, t, 0.3); snd.kra = O ? 0.15 + O.D * 0.4 : 1;
  }
}
