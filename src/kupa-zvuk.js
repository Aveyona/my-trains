// Zvuk po kúpe vozidla v depe: vozidlo príde do haly a zabrzdí, potom zvonkohra a pozdrav vlastnou húkačkou. Znie v ozvene haly (src/ruch.js, depo).
// Zvonkohra je v tónine húkačky, preto spolu ladia: staré húkačky (445 a 690 Hz) sú A a F, nové (370 a 660 Hz) Fis a E. Animáciu robí depo, zvuk spustí snd.kupa().
import { huk } from './hukacka.js';
const R = Math.random, W = 6.283185;
const STARA = [[523.25, 698.46, 880, 1046.5], [174.61, 220, 261.63, 349.23]], NOVA = [[659.26, 880, 1108.73, 1318.51], [220, 277.18, 329.63, 440]];
/** kovový jazýček zvonkohry: jemný úder paličky a dlhé doznenie */
const zvonok = (c, kam, f, t, a, l) => { const g = c.createGain(); g.gain.value = a; g.connect(kam); for (const [k, s, d] of [[1, 1, 1], [2.001, 0.28, 0.6], [3.01, 0.1, 0.35], [5.4, 0.07, 0.1]]) { const o = c.createOscillator(), z = c.createGain(); o.frequency.value = f * k; z.gain.setValueAtTime(0, t); z.gain.linearRampToValueAtTime(s, t + 0.005); z.gain.exponentialRampToValueAtTime(0.0004, t + l * d); z.gain.linearRampToValueAtTime(0, t + l * d + 0.03); o.connect(z); z.connect(g); o.start(t); o.stop(t + l * d + 0.05); } };
/** mäkký súzvuk pod zvonkohrou */
const podklad = (c, kam, F, t, a, l) => { const lp = c.createBiquadFilter(), g = c.createGain(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(500, t); lp.frequency.linearRampToValueAtTime(1300, t + l * 0.45); lp.frequency.linearRampToValueAtTime(400, t + l); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + l * 0.35); g.gain.linearRampToValueAtTime(a * 0.75, t + l * 0.65); g.gain.linearRampToValueAtTime(0, t + l); lp.connect(g); g.connect(kam); for (const f of F) for (const r of [-3, 3]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = r + R(); o.connect(lp); o.start(t); o.stop(t + l + 0.05); } };

/** ruch = Ruch (puk, ocel), kam = vstup do haly, o = { rad, rusen, dojazd = o koľko sekúnd vozidlo zastane, spolu = dĺžka animácie }; vráti stop() */
export function kupa(ruch, kam, { rad, rusen, dojazd = 3, spolu = dojazd + 3 }) {
  const { snd } = ruch.h, c = snd.c, t = c.currentTime + 0.03, id = String(rad || 754), n = rusen && /^(361|381|383|193[2-5]?|7426|561|66[01]|671|757|840|8611?)$/.test(id), [Z, B] = n ? NOVA : STARA, v = c.createGain(), s0 = t + dojazd, dl = Math.max(2.6, spolu - dojazd + 0.6); v.gain.value = 0.9; v.connect(kam); const kon = setTimeout(() => v.disconnect(), (dojazd + dl + 5) * 1000);
  if (dojazd > 0.5) { // príchod do haly: hukot kolies slabne s rýchlosťou, styky koľajníc sú čoraz ďalej od seba, pri zastavení sykne brzda
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(420, t); f.frequency.linearRampToValueAtTime(130, s0); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.32, t + 0.35); g.gain.linearRampToValueAtTime(0, s0); s.connect(f); f.connect(g); g.connect(v); s.start(t, R() * 5); s.stop(s0 + 0.1);
    for (const u of [0.1, 0.24, 0.42, 0.68]) for (const [d, a] of [[0, 1], [0.09 + u * 0.16, 0.8]]) ruch.ocel(v, 0.3 * a * (1 - u * 0.6), 0.75, u * dojazd + d, 0, 0.3);
    podklad(c, v, B.slice(0, 3), t + dojazd * 0.35, 0.012, dojazd * 0.65 + 0.8); ruch.puk(v, 'bandpass', 2300, 0.4, 0.14, 0.9, dojazd - 0.25, 0); }
  // vozidlo stojí: svetlá haly, zvonkohra a pozdrav húkačkou spolu s dvoma bliknutiami (0,1 a 0,5 s po zastavení)
  ruch.puk(v, 'bandpass', 1500, 1.2, 0.18, 0.05, dojazd, 0); ruch.puk(v, 'lowpass', 260, 0.8, 0.45, 0.12, dojazd, 0);
  podklad(c, v, B, s0, 0.022, dl); Z.forEach((f, i) => zvonok(c, v, f, s0 + 0.02 + i * 0.14, 0.09 + i * 0.008, i === 3 ? 2.6 : 1.7)); [0, 2, 3].forEach((i, k) => zvonok(c, v, Z[i], s0 + dl * 0.52 + k * 0.05, 0.05, 1.9));
  let H = []; if (rusen) { const g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; g.gain.value = 0.23; g.connect(lp); lp.connect(v); H = /^69/.test(id) ? [[0.1, 0.5, 'n']] : [[0.1, 0.2, 'n'], [0.5, 0.65, 'nv']]; for (const [a, l, d] of H) huk(c, g, rad || 754, d, snd.buf, s0 + a)(s0 + a + l); }
  else for (let i = 0; i < 2; i++) { ruch.ocel(v, 0.3 - i * 0.12, 0.62, dojazd + 0.1 + i * 0.4, 0); ruch.ocel(v, 0.14 - i * 0.05, 1.15, dojazd + 0.13 + i * 0.4, 0); } // vozeň húkačku nemá, cinknú spriahadlá
  return () => { clearTimeout(kon); const q = c.currentTime; v.gain.cancelScheduledValues(q); v.gain.setTargetAtTime(0, q, 0.04); setTimeout(() => v.disconnect(), 400); };
}
