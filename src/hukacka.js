// Vzduchová húkačka a píšťala rušňa: hlboký a vysoký tón zvlášť, ako na skutočnom vozidle. Ukážky: tools/skusky/hukacky.cjs.
// Staré rušne podľa skutočných slovenských nahrávok (Karel Furiš, Wikimedia Commons, videá ZSSK Class 754 z kabíny a ZSSK Class 363): hlboký tón 754 má 445 Hz, vysoký 363 asi 690 Hz, druhý až štvrtý násobok je slabý a okolo 2 100 až 2 800 Hz je tón znova silný.
// Nové vozidlá a motorové vozne podľa dvoch zahraničných húkačiek (freesound.org 157912 a 543432) a normy EN 15153-2: 370 a 660 Hz. Nahrávky v hre nie sú. Odhad: výška píšťaly a že ostatné staré rady majú rovnakú húkačku ako 754 a 363.
import { nahoda } from './priestor.js';
import { hlas } from './hlasy.js';
import { parnaPistala } from './para.js';
const raz = new WeakMap();
// sila vyšších tónov oproti základnému v dB, od druhého: hlboký a vysoký tón
const FARBA = { n: [-2, -10, -6, -10, -13, -18, -21, -17, -18, -20, -21, -24], v: [-9, -7.5, -11, -15, -19, -22, -25] };
/** farba tónu: jas 0 = tlak ešte len stúpa, 1 = plný tlak; membrána pri plnom tlaku naráža na sedlo a zosilní vyššie tóny */
const stara = (f) => (f < 1950 ? -20 : f < 2050 ? -12 : f < 2900 ? -5 : f < 3600 ? -18 : -21); // zvukovod starej húkačky zosilňuje úzke pásmo
const vlna = (c, s, jas, D, zak) => { let m = raz.get(c); if (!m) raz.set(c, m = new Map()); const k = s + '/' + jas + D + (zak || ''); if (m.has(k)) return m.get(k);
  const N = nahoda(s * 389 + 17), F = zak ? Array.from({ length: Math.floor(5600 / zak) - 1 }, (_, i) => stara(zak * (i + 2))) : FARBA[D], n = F.length + 1, re = new Float32Array(n + 1), im = new Float32Array(n + 1); for (let i = 1; i <= n; i++) { const a = i === 1 ? 1 : 10 ** ((F[i - 2] + (N() - 0.5) * 4 - (jas ? 0 : 5 * (i - 1))) / 20), f = -i * 1.1 + (N() - 0.5) * 0.9; re[i] = a * Math.cos(f); im[i] = a * Math.sin(f); } const w = c.createPeriodicWave(re, im, { disableNormalization: true }); m.set(k, w); return w; };
/** TYP: nabeh = za koľko sekúnd tón dosiahne plný tlak, drs = drsnosť, jas = podiel vyšších tónov, vzd = šum vzduchu */
export const TYPY = { stara: { nabeh: 0.06, drs: 0.02, jas: 1.35, vzd: 0.03 }, nova: { nabeh: 0.06, drs: 0.012, jas: 1.1, vzd: 0.02 }, vozen: { nabeh: 0.07, drs: 0.022, jas: 1.6, vzd: 0.04 } };
/** jeden tón; h = { f, typ, seed, sum }; vráti stop() */
export function ton(c, kam, { f, typ, seed, sum }, t = c.currentTime) {
  const T = TYPY[typ], N = nahoda(seed * 31 + Math.round(f)), F = f * (1 + (N() - 0.5) * 0.02), hl = f < 500 ? 1 : 0.72, nab = T.nabeh * (f < 500 ? 1 : 0.7), von = c.createGain(), O = []; von.gain.setValueAtTime(0, t); von.gain.linearRampToValueAtTime(0.35, t + nab * 0.25); von.gain.linearRampToValueAtTime(1.06, t + nab); von.gain.exponentialRampToValueAtTime(0.97, t + nab + 0.35); von.connect(kam);
  // dva rovnaké kmitočty s rôznou farbou: jasná sa pridá, až keď je v húkačke plný tlak
  const G = [0, 1].map((j) => { const o = c.createOscillator(), g = c.createGain(); o.setPeriodicWave(vlna(c, seed, j, f < 500 ? 'n' : 'v', typ === 'stara' ? f : 0)); o.frequency.setValueAtTime(F * 0.965, t); o.frequency.exponentialRampToValueAtTime(F * 1.008, t + nab * 0.9); o.frequency.exponentialRampToValueAtTime(F, t + nab + 0.4); const p = (j ? T.jas : 0.35) * 0.4 * hl; if (j) { g.gain.setValueAtTime(0, t); g.gain.setValueAtTime(0, t + nab * 0.3); g.gain.linearRampToValueAtTime(p, t + nab * 1.3); } else g.gain.value = p; o.connect(g); g.connect(von); o.start(t); O.push(o); return [o, g]; });
  // tlak vzduchu nie je úplne stály: jemné chvenie hlasitosti aj výšky
  { const s = c.createBufferSource(), lp = c.createBiquadFilter(), a = c.createGain(), v = c.createGain(); s.buffer = sum; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 26; a.gain.value = T.drs * 9; v.gain.value = T.drs * 900; s.connect(lp); lp.connect(a); a.connect(von.gain); lp.connect(v); for (const [o] of G) v.connect(o.detune); s.start(t, N() * 4); O.push(s);
    const bp = c.createBiquadFilter(), g = c.createGain(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 0.5; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(T.vzd * 5, t + 0.02); g.gain.exponentialRampToValueAtTime(T.vzd, t + nab + 0.1); s.connect(bp); bp.connect(g); g.connect(kam); O.g = g; }
  return (u = c.currentTime) => { u = Math.max(u, t + nab); von.gain.cancelScheduledValues(u); von.gain.setTargetAtTime(0, u, 0.055); G[1][1].gain.cancelScheduledValues(u); G[1][1].gain.setTargetAtTime(0, u, 0.025); for (const [o] of G) { o.frequency.cancelScheduledValues(u); o.frequency.setTargetAtTime(F * 0.97, u, 0.1); } O.g.gain.cancelScheduledValues(u); O.g.gain.setTargetAtTime(T.vzd * 1.6, u, 0.02); O.g.gain.setTargetAtTime(0, u + 0.09, 0.07); for (const o of O) o.stop(u + 0.7); };
}
/** píšťala: takmer čistý tón s dychom vzduchu; výška je odhad */
export function pistala(c, kam, { f = 1180, seed, sum }, t = c.currentTime) {
  const N = nahoda(seed * 53 + 7), F = f * (0.97 + N() * 0.06), g = c.createGain(), O = []; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 0.045); g.connect(kam); for (const [k, a] of [[1, 0.34], [2.004, 0.05], [3.01, 0.035]]) { const o = c.createOscillator(), z = c.createGain(); z.gain.value = a; o.frequency.setValueAtTime(F * k * 0.95, t); o.frequency.exponentialRampToValueAtTime(F * k, t + 0.06); o.connect(z); z.connect(g); o.start(t); O.push(o); }
  const s = c.createBufferSource(), lp = c.createBiquadFilter(), v = c.createGain(), bp = c.createBiquadFilter(), z = c.createGain(); s.buffer = sum; s.loop = true; lp.type = 'lowpass'; lp.frequency.value = 45; v.gain.value = 60; s.connect(lp); lp.connect(v); for (const o of O) v.connect(o.detune); bp.type = 'bandpass'; bp.frequency.value = F * 1.5; bp.Q.value = 0.8; z.gain.value = 0.22; s.connect(bp); bp.connect(z); z.connect(g); s.start(t, N() * 4); O.push(s);
  return (u = c.currentTime) => { u = Math.max(u, t + 0.06); g.gain.cancelScheduledValues(u); g.gain.setTargetAtTime(0, u, 0.03); for (const o of O) { if (o.frequency) o.frequency.setTargetAtTime(F * 0.9, u, 0.08); o.stop(u + 0.4); } };
}
/** húkačka radu: druh n, v, nv alebo p; t = začiatok; vráti stop(kedy). Vozíky MUV majú jednu malú húkačku. */
export function huk(c, kam, rad, druh, sum, t = c.currentTime) {
  const id = String(rad || 350), typ = /^(361|381|383|193[2-5]?|7426|561|66[01]|671|757|840|8611?)$/.test(id) ? 'nova' : /^(81|82|85|69muv)/.test(id) ? 'vozen' : 'stara', seed = [...id].reduce((a, z) => (a * 7 + z.charCodeAt(0)) % 997, 3), muv = /^69/.test(id), g = c.createGain(); g.gain.value = muv ? 0.2 : druh === 'nv' ? 0.32 : 0.36; g.connect(kam);
  if (hlas(id).para) { g.gain.value = 1.15; return parnaPistala(c, g, druh, sum, t, hlas(id).para.pist); }
  const S = [...druh].map((k) => (k === 'p' ? pistala(c, g, { seed, sum }, t) : ton(c, g, { f: muv ? 494 : typ === 'stara' ? (k === 'v' ? 690 : 445) : k === 'v' ? 660 : 370, typ, seed, sum }, t))); return (u) => { for (const f of S) f(u); };
}
