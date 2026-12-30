// 37 mm kanón tankového vozňa: výstrel, vzdialený dopad a nabitie. Nahrávky v hre nie sú, výstrel je podľa priebehu a farby nahrávok freesound.org 654077 a 415293 (iné delá, zvuk práve tohto kanóna sa nezachoval).
import * as P from './priestor.js';
import { buf } from './para.js';
import { nahoda } from './priestor.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v)), C = new Map(), raz = (c, k, f) => { k += '/' + c.sampleRate; if (!C.has(k)) C.set(k, f()); return C.get(k); };
/** rana a dunenie po nej: hlasitosť klesne za 0,1 s o 15 dB, potom sa kotúľa ešte asi dve sekundy */
const rana = (c, z) => raz(c, 'r' + z, () => [buf(c, 0.5, z ? [0, -2, -6, -13, -18, -24, -30, -40] : [0, -1, -5, -9, -10, -13, -17, -22], (t) => (t < 0.0015 ? t / 0.0015 : Math.exp(-(t - 0.0015) * (z ? 13 : 19))) * Math.min(1, (0.5 - t) / 0.1), 71 + z, 3), buf(c, 3.2, [0, -4, -7, -8, -9, -14, -22, -34], (() => { const N = nahoda(5 + z), T = Array.from({ length: 9 }, () => [0.12 + N() * 1.9, 0.3 + N() * 0.7]); return (t) => { let y = 0.7 * Math.exp(-t * 3.2) * Math.min(1, t / 0.03); for (const [u, q] of T) if (t > u) y += q * 0.5 * Math.min(1, (t - u) / 0.05) * Math.exp(-(t - u) * 6) * Math.exp(-u * 1.3); return y * Math.min(1, (3.2 - t) / 0.6); }; })(), 91 + z, 2.5)]);
/** snd = Sound, o = { d: vzdialenosť v m, smer −1 až 1, vpred −1 až 1, dnu: som v tankovom vozni, sila } */
export function vystrel(snd, { d = 8, smer = 0, vpred = 0.5, dnu = false, sila = 1 } = {}) {
  const c = snd.c; if (!c || snd.mute || !snd.miesto(1, 4)) return; const z = d > 250 ? 1 : 0, [B, D] = rana(c, z), t = c.currentTime + 0.01 + d / 340, a = sila * (dnu ? 0.7 : 0.95) / (1 + (d / 120) ** 1.1), p = P.smerovac(c, snd.g.huk, snd.sluch), lp = c.createBiquadFilter(); p.daj(med(smer, -1, 1), vpred); lp.type = 'lowpass'; lp.Q.value = 0.4; lp.frequency.value = dnu ? 1400 : 700 + 12000 / (1 + d / 90); lp.connect(p.n);
  snd.tH = performance.now(); // ozvena krajiny (src/ozvena.js) počas výstrelu nemení oneskorenie
  for (const [b, g0, u, r] of [[B, 1, 0, 0.97 + R() * 0.06], [D, 0.6 + Math.min(0.3, d / 900), 0.012, 0.95 + R() * 0.1]]) { const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.playbackRate.value = r; g.gain.value = a * g0; s.connect(g); g.connect(lp); s.start(t + u); }
  if (d < 40) nabojnica(snd, dnu ? 1 : 0.35, 0.75);
}
const kov = (snd, a, r, t, f = 6000) => { const c = snd.c, K = P.kolesa(c), s = c.createBufferSource(), g = c.createGain(), l = c.createBiquadFilter(); s.buffer = K[R() * K.length | 0]; s.playbackRate.value = r; g.gain.value = a; l.type = 'lowpass'; l.frequency.value = f; s.connect(l); l.connect(g); g.connect(snd.g.lok); s.start(t); };
/** mosadzná nábojnica vypadne na podlahu */
function nabojnica(snd, a, kedy) { const c = snd.c, t0 = c.currentTime + kedy; for (const [d, q] of [[0, 1], [0.17, 0.6], [0.29, 0.35], [0.37, 0.2]]) for (const [f, e, u] of [[2140, 1, 14], [3560, 0.6, 20], [5480, 0.35, 28]]) { const o = c.createOscillator(), g = c.createGain(), t = t0 + d; o.frequency.value = f * (1 + q * 0.01); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05 * a * q * e, t + 0.002); g.gain.setTargetAtTime(0, t + 0.002, 1 / u); o.connect(g); g.connect(snd.g.lok); o.start(t); o.stop(t + 0.45); } }
const sun = (c) => raz(c, 'sun', () => buf(c, 0.32, [-24, -16, -8, -3, 0, -2, -5, -10], (x) => Math.sin(Math.min(1, x / 0.32) * 3.14159) * (0.5 + 0.5 * x / 0.32), 123));
/** nabitie: otvorenie záveru, zasunutie náboja a zaklapnutie; trvá 1,3 s; a = sila */
// príprava vopred (src/zvuky-vopred.js)
export const deloVopred = [(c) => rana(c, 0), (c) => rana(c, 1), sun];
export function nabitie(snd, a = 1) { const c = snd.c; if (!c || snd.mute || !snd.miesto(0.3, 1.5)) return; const t = c.currentTime + 0.02, S = sun(c); kov(snd, 0.2 * a, 1.5, t); kov(snd, 0.14 * a, 1.1, t + 0.09); const s = c.createBufferSource(), g = c.createGain(); s.buffer = S; g.gain.value = 0.1 * a; s.connect(g); g.connect(snd.g.lok); s.start(t + 0.5); kov(snd, 0.1 * a, 1.9, t + 0.8); kov(snd, 0.34 * a, 0.95, t + 1.02, 4500); kov(snd, 0.16 * a, 1.45, t + 1.07); }
