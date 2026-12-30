// Zvuky nehôd: náraz, krčenie a trhanie plechu, sklo, vykoľajenie, prevrátenie a zásah z kanóna. Nahrávky v hre nie sú.
// Vzor: skutočný náraz nákladných vozňov (freesound.org 75303, čas 2:34: takmer celý pod 200 Hz, drží asi pol sekundy) a filmové nárazy plechu (675850, 237375: šum zložený z hustých krátkych úderov, skoro bez tónov).
import * as P from './priestor.js';
import { nahoda } from './priestor.js';
import { buf, slucka } from './para.js';
import { vystrel } from './delo.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v)), C = new Map(), raz = (c, k, f) => { k += '/' + c.sampleRate; if (!C.has(k)) C.set(k, f()); return C.get(k); };
/** hustý sled krátkych úderov: h = počet za sekundu na začiatku, k = ako rýchlo redne */
const zrna = (N, len, h, k, dozv) => { const T = []; for (let t = 0; t < len - 0.05;) { t += -Math.log(1 - N() * 0.999) / (h * Math.exp(-t * k) + 4); T.push([t, 0.2 + N() ** 2, dozv * (0.5 + N())]); } return (x) => { let y = 0; for (const [u, a, z] of T) { if (u > x) break; const d = (x - u) * z; if (d < 7) y += a * Math.exp(-d); } return y; }; };
/** ťažká rana rámu */
const rana = (c, i) => raz(c, 'ra' + i, () => { const N = nahoda(i * 17 + 3), F = [62, 88, 127, 205].map((f, j) => [f * (0.9 + N() * 0.2), [1, 0.9, 0.55, 0.22][j], [6, 7, 9, 14][j], N() * 6]), B = buf(c, 1.1, [-3, -2, -4, -8, -11, -14, -20, -26], (t) => (t < 0.003 ? t / 0.003 : 0.75 * Math.exp(-t * 16) + 0.25 * Math.exp(-t * 5)) * Math.min(1, (1.1 - t) / 0.2), 300 + i), d = B.getChannelData(0); for (let k = 0; k < d.length; k++) { const t = k / c.sampleRate; let v = d[k]; for (const [f, a, z, p] of F) v += 0.75 * a * Math.sin(6.283185 * f * t + p) * Math.exp(-t * z) * Math.min(1, t / 0.004) * Math.min(1, (1.1 - t) / 0.2); d[k] = Math.tanh(v * 1.7) / 0.95; } return B; });
/** krčenie plechu */
const krk = (c, i) => raz(c, 'kr' + i, () => { const z = zrna(nahoda(i * 29 + 7), 1.4, 130, 2.2, 95); return buf(c, 1.4, [-10, -4, 0, -1, -1, -3, -6, -10], (t) => z(t) * (0.3 + 0.7 * Math.exp(-t * 1.6)) * Math.min(1, (1.4 - t) / 0.2), 400 + i, 1.8); });
/** trhanie: plech sa zachytáva a púšťa, každé pustenie rozozvučí tabuľu */
const trh = (c, i) => raz(c, 'tr' + i, () => { const N = nahoda(i * 43 + 5), sr = c.sampleRate, L = 0.75 + i * 0.2, n = L * sr | 0, B = c.createBuffer(1, n, sr), d = B.getChannelData(0), M = [310, 540, 930, 1480, 2260, 3350, 4900].map((f, j) => { const w = 6.283185 * f * (0.88 + N() * 0.24) / sr, r = Math.exp(-(110 + j * 45) / sr); return [2 * r * Math.cos(w), -r * r, 0, 0, [0.5, 0.8, 1, 0.9, 0.7, 0.45, 0.25][j]]; }); let ph = 0, f = 70 + N() * 60, m = 0, sm = 0; const f1 = 190 + N() * 210;
  for (let k = 0; k < n; k++) { const t = k / n; ph += (f + (f1 - f) * t) * (1 + sm * 0.9) / sr; let x = (N() - 0.5) * 0.45; if (ph >= 1) { ph -= 1; sm = N() - 0.5; x += 0.5 + N(); } let v = 0; for (const q of M) { const y = x + q[0] * q[2] + q[1] * q[3]; q[3] = q[2]; q[2] = y; v += y * q[4]; } d[k] = v * Math.min(1, t / 0.08) * (1 - t) ** 0.7; m = Math.max(m, Math.abs(d[k])); } for (let k = 0; k < n; k++) d[k] = Math.tanh(d[k] / m * 1.8) / 0.95; return B; });
/** sypanie skla */
const sklo = (c) => raz(c, 'sk', () => { const N = nahoda(77), sr = c.sampleRate, n = 1.7 * sr | 0, B = c.createBuffer(1, n, sr), d = B.getChannelData(0); for (let j = 0; j < 95; j++) { const t0 = N() ** 2 * 1.4, i0 = t0 * sr | 0, F = [0, 1, 2].map(() => 2300 + N() * 6200), a = (0.15 + N() * 0.85) * Math.exp(-t0 * 1.2), z = 45 + N() * 120; for (let k = 0; k < 0.09 * sr && i0 + k < n; k++) { const t = k / sr; let v = (N() - 0.5) * Math.exp(-t * 400); for (const f of F) v += Math.sin(6.283185 * f * t) * 0.4; d[i0 + k] += v * a * Math.exp(-t * z) * Math.min(1, k / 12); } } let m = 0; for (const v of d) m = Math.max(m, Math.abs(v)); for (let k = 0; k < n; k++) d[k] /= m; return B; });
/** oceľ po štrku a podvaloch */
const strk = (c) => raz(c, 'st', () => { const B = slucka(c, 3, [-12, -7, -3, 0, -1, -3, -5, -9], 61), d = B.getChannelData(0), z = zrna(nahoda(19), 3, 70, 0, 60); for (let k = 0; k < d.length; k++) d[k] *= 0.45 + 0.9 * z(k / c.sampleRate); return B; });
/** príprava vopred (src/zvuky-vopred.js) */
export const narazVopred = [...[0, 1, 2].flatMap((i) => [(c) => rana(c, i), (c) => krk(c, i), (c) => trh(c, i)]), sklo, strk];

/** spoločný výstup: veľa zvukov naraz sa mäkko nasýti ako v mikrofóne, aby nepraskal reproduktor */
const zber = (snd) => { const c = snd.c; if (!snd.nehZ || snd.nehZ.context !== c) { const z = snd.nehZ = c.createWaveShaper(), k = new Float32Array(2049); for (let i = 0; i < 2049; i++) k[i] = Math.tanh((i / 1024 - 1) * 3) * 0.6; z.curve = k; z.connect(snd.pod); const g = c.createGain(); g.gain.value = 1 / 2.2; g.connect(z); z.vstup = g; } return snd.nehZ.vstup; };
/** miesto deja: vzdialenosť, smer a tlmenie z kabíny; vráti hraj(zvuk, sila, kedy, rýchlosť) */
function miesto(snd, { d = 0, smer = 0, vpred = 0.4 } = {}) {
  const c = snd.c, dnu = snd.tech && snd.tech.h.dnu() ? 1 : 0, f = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, zber(snd), snd.sluch), oz = c.createGain(); f.type = 'lowpass'; f.Q.value = 0.4; f.frequency.value = dnu ? 3800 : 700 + 15000 / (1 + d / 70); g.gain.value = (dnu ? 0.8 : 1) / (1 + (d / 60) ** 1.2) * snd.sk.jazda; p.daj(med(smer, -1, 1), vpred); f.connect(g); g.connect(p.n); oz.gain.value = 0.22; g.connect(oz); oz.connect(snd.g.huk); snd.tH = performance.now(); const t = c.currentTime + 0.01 + d / 340;
  setTimeout(() => { p.n.disconnect(); oz.disconnect(); }, 14000 + d * 3);
  const hraj = (B, a, kedy = 0, r = 1) => { if (a * g.gain.value < 0.003 || !snd.miesto(a, kedy + B.duration / r)) return; const s = c.createBufferSource(), q = c.createGain(); s.buffer = B; s.playbackRate.value = r * (0.95 + R() * 0.1); q.gain.value = a; s.connect(q); q.connect(f); s.start(t + kedy); };
  hraj.kus = (a, kedy) => { const K = P.kolesa(c); hraj(K[R() * K.length | 0], a, kedy, 0.8 + R() * 1.1); }; hraj.c = c; hraj.f = f; hraj.t = t; return hraj;
}
/** úsporný režim: počet drobných častí */
const men = (snd, plne, usp) => (snd.usp ? Math.min(plne, usp) : plne);
const ide = (snd) => snd.c && !snd.mute, i3 = () => R() * 3 | 0, sil = (s) => med(Number.isFinite(s) ? s : 0.5, 0, 1);
/** hlavný náraz; vozne = koľko ďalších vozidiel dorazí po 0,13 s */
export function naraz(snd, sila, o = {}) {
  if (!ide(snd)) return; const s = sil(sila), h = miesto(snd, o), { c } = h, a = 0.25 + 0.75 * s; h(rana(c, i3()), 0.95 * a, 0, 1.15 - s * 0.3); h(krk(c, i3()), 0.6 * a * Math.min(1, 0.35 + s), 0.015, 1.25 - s * 0.35);
  if (s > 0.35) { if (!snd.usp) h(sklo(c), 0.2 * s, 0.07); h(trh(c, i3()), 0.26 * s, 0.16 + R() * 0.08); } if (s > 0.65 && !snd.usp) h(krk(c, i3()), 0.4 * s, 0.5, 0.8);
  for (let i = 1, n = men(snd, Math.min(9, o.vozne || 0), 2); i <= n; i++) { const k = a / (1 + i * 0.28), t = i * 0.13 * (0.94 + R() * 0.12); h(rana(c, i3()), 0.6 * k, t, 0.95 + R() * 0.25); if (!snd.usp) h(krk(c, i3()), 0.2 * k, t + 0.01, 1.3); }
  for (let i = 0, n = men(snd, Math.round(s * 7), 1); i < n; i++) h.kus(0.13 * a * (1 - i / 9), 0.6 + R() * 1.1);
}
/** krčenie a odtrhnutie plechu; odletený kus dopadne po 0,5 až 1,5 s */
export function plech(snd, o = {}) { if (!ide(snd)) return; const s = sil(o.sila), h = miesto(snd, o), a = 0.3 + 0.7 * s; h(krk(h.c, i3()), 0.28 * a, 0, 1.15); h(trh(h.c, i3()), 0.3 * a, 0.03, 0.9 + R() * 0.25); const t = 0.5 + R(); for (const [d, q] of [[0, 1], [0.16, 0.55], [0.27, 0.3]].slice(0, men(snd, 3, 1))) h.kus(0.26 * a * q, t + d); }
/** vykoľajené kolesá skáču po podvaloch, rám sa šúcha po štrku; dlzka v sekundách */
export function vykolajenie(snd, o = {}) {
  if (!ide(snd)) return; const s = sil(o.sila), L = med(o.dlzka || 1.7, 0.4, 12), h = miesto(snd, o), { c, t } = h, a = 0.3 + 0.7 * s, x = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); x.buffer = strk(c); x.loop = true; x.playbackRate.setValueAtTime(1.15, t); x.playbackRate.linearRampToValueAtTime(0.6, t + L); f.type = 'lowpass'; f.frequency.setValueAtTime(7000, t); f.frequency.exponentialRampToValueAtTime(900, t + L); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.42 * a, t + 0.07); g.gain.linearRampToValueAtTime(0.26 * a, t + L * 0.5); g.gain.linearRampToValueAtTime(0, t + L + 0.12); x.connect(f); f.connect(g); g.connect(h.f); x.start(t, R() * 2.5); x.stop(t + L + 0.15);
  const v0 = 4 + 16 * s; for (let u = 0.04, n = 0; u < L && n < 26; n++) { const v = v0 * (1 - u / L) + 1.2; h(rana(c, i3()), 0.36 * a * (0.4 + 0.6 * v / v0) * (0.7 + R() * 0.5), u, 1.35 + R() * 0.3); u += (snd.usp ? 3.6 : 1.2) / v * (0.8 + R() * 0.4); } // každý druhý podval, v úspornom režime každý šiesty
  h(trh(c, 2), 0.3 * a, 0.1, 0.8); if (L > 1.2 && !snd.usp) h(trh(c, 1), 0.2 * a, L * 0.55, 0.65);
}
/** vozidlo dopadne na bok a dosypú sa úlomky */
export function prevratenie(snd, o = {}) { if (!ide(snd)) return; const s = sil(o.sila), h = miesto(snd, o), { c } = h, a = 0.35 + 0.65 * s; h(rana(c, 0), 0.75 * a, 0, 0.72); h(krk(c, i3()), 0.32 * a, 0.01, 0.75); if (!snd.usp) { h(rana(c, 1), 0.4 * a, 0.14, 0.85); h(sklo(c), 0.3 * a, 0.05); h(krk(c, i3()), 0.34 * a, 0.4, 0.65); } for (let i = 0, n = men(snd, 7, 1); i < n; i++) h.kus(0.17 * a * (1 - i / 9), 0.45 + R() * 1.4); }
/** strela do vlaku: výbuch, prerazený plech a padajúce kusy */
export function zasah(snd, o = {}) { if (!ide(snd)) return; const s = sil(o.sila ?? 0.8), h = miesto(snd, o), { c } = h, a = 0.4 + 0.6 * s; vystrel(snd, { ...o, d: Math.max(45, o.d || 0), sila: 0.8 * a }); h(rana(c, i3()), 0.8 * a, 0, 1.35); h(krk(c, i3()), 0.7 * a, 0.01, 1.35); h(trh(c, 0), 0.3 * a, 0.07, 1.1); if (!snd.usp) h(sklo(c), 0.22 * a, 0.09); for (let i = 0, n = men(snd, 8, 2); i < n; i++) h.kus(0.18 * a * (1 - i / 10), 0.5 + R() * 1.2); }
