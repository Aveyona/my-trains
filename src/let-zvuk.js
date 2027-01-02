// Zvuky lietania rogalom, počítané vo Web Audio ako zvuky rušňa (src/sound.js), bez nahrávok: vietor podľa rýchlosti, trepot plachty, hvízdanie lán, variometer, dvojtaktný motor s vrtuľou, rozbeh a dosadnutie.
// Hlasitosť berie zo skupín v Nastaveniach: motor „Rušeň a motory“ (lok), vietor, plachta a laná „Príroda, vietor a ľudia“ (priroda), kroky, kolesá a dosadnutie „Kolesá a koľaje“ (jazda), variometer „Ostatné upozornenia“ (upoz).
// Zapnuté rádio v kabíne stíši motor aj vietor samo (POD_RADIOM v src/sound.js). Let volá len krok() raz za snímku a vyp() na konci, viac o zvuku vedieť nemusí.
const med = (x, a, b) => Math.max(a, Math.min(b, x));
/** variometer: od koľkých m/s pípa pri stúpaní a od koľkých hučí pri klesaní (bežné nastavenie prístrojov) */
export const VARIO = { hore: 0.2, dole: -3 };
/** tón a rozostup pípania pri stúpaní vs m/s: čím rýchlejšie stúpa, tým vyššie a častejšie */
export const pipanie = (vs) => ({ hz: med(600 + 150 * vs, 600, 1500), po: med(0.6 - vs * 0.1, 0.12, 0.6) });

export class LetZvuk {
  /** snd = Sound hry; o = { motor: 1 motorové rogalo, vario: 1 pípa variometer, beh: 1 pilot sa rozbieha po vlastných (bez kolies) } */
  constructor(snd, o = {}) { this.s = snd; this.o = o; this.N = null; this.tP = 0; this.tK = 0; this.bol = 0; this.sila = 0; }
  /** zapojenie; vráti null, kým hra zvuk nespustila */
  stavaj() {
    const s = this.s, c = s.c; if (!c || !s.g || !s.buf) return null;
    const t = c.currentTime, N = { c, G: [], Z: [] }, o = this.o;
    const sum = (od) => { const b = c.createBufferSource(); b.buffer = s.buf; b.loop = true; b.start(t, od % Math.max(0.1, s.buf.duration - 0.1)); N.Z.push(b); return b; };
    const filter = (typ, hz, q) => { const f = c.createBiquadFilter(); f.type = typ; f.frequency.value = hz; f.Q.value = q; return f; };
    const von = (sk) => { const g = c.createGain(); g.gain.value = 0; g.connect(s.g[sk]); N.G.push(g); return g; };
    const ton = (typ, hz) => { const q = c.createOscillator(); q.type = typ; q.frequency.value = hz; q.start(t); N.Z.push(q); return q; };
    /** zdroj → kolísanie hlasitosti oscilátorom lfo (hĺbka 0 až 1) → ďalej */
    const chvej = (zdroj, lfo, hlbka) => { const a = c.createGain(), d = c.createGain(); a.gain.value = 1 - hlbka / 2; d.gain.value = hlbka / 2; lfo.connect(d); d.connect(a.gain); zdroj.connect(a); return a; };
    // vietor okolo hlavy: široký šum, s rýchlosťou silnie a stúpa, k tomu sykot vo vyšších tónoch
    N.vG = von('priroda'); N.vF = filter('bandpass', 350, 0.6); sum(0).connect(N.vF); N.vF.connect(N.vG);
    N.sG = von('priroda'); N.sF = filter('highpass', 2600, 0.5); sum(0.7).connect(N.sF); N.sF.connect(N.sG);
    // plachta: hlboký šum, ktorý sa trepoce; laná a trubky: úzky hvizd
    N.pG = von('priroda'); N.pL = ton('sine', 11); chvej(sum(1.1).connect(filter('lowpass', 240, 0.8)), N.pL, 0.9).connect(N.pG);
    N.lG = von('priroda'); N.lF = filter('bandpass', 2200, 14); sum(0.3).connect(N.lF); N.lF.connect(N.lG);
    // zem: kolesá alebo kĺzanie po tráve
    N.zG = von('jazda'); N.zF = filter('lowpass', 300, 0.7); sum(1.5).connect(N.zF); N.zF.connect(N.zG);
    if (o.motor) { // dvojtakt: základný tón zapaľovania, výfuk, ktorý praská v jeho rytme, a vrtuľa za chrbtom
      N.mG = von('lok'); N.mF = filter('lowpass', 500, 0.8); N.m1 = ton('sawtooth', 42); N.m2 = ton('square', 63); const m2 = c.createGain(); m2.gain.value = 0.55; N.m1.connect(N.mF); N.m2.connect(m2); m2.connect(N.mF); N.mF.connect(N.mG);
      N.xG = von('lok'); N.xF = filter('bandpass', 900, 1.2); chvej(sum(0.9).connect(N.xF), N.m1, 1).connect(N.xG);
      N.rG = von('lok'); N.rF = filter('bandpass', 260, 1.5); N.rL = ton('sine', 30); chvej(sum(1.3).connect(N.rF), N.rL, 0.8).connect(N.rG);
    }
    if (o.vario) { N.kG = von('upoz'); N.k = ton('triangle', 380); N.k.connect(N.kG); } // súvislý tón silného klesania
    return N;
  }
  /** q = { v rýchlosť m/s, let 1 vo vzduchu, vs stúpanie m/s, plyn 0 až 1, r náklon v rad, brucho 1 kĺže po kolieskach hrazdy } */
  krok(q) {
    const s = this.s; if (s.c && (!this.N || this.N.c !== s.c)) { this.N = null; this.N = this.stavaj(); } const N = this.N; if (!N) return;
    const t = N.c.currentTime, o = this.o, v = Math.max(0, q.v || 0), k = med(v / 28, 0, 1), vo = q.let ? 1 : 0.45, na = med(Math.abs(q.r || 0) / 0.5, 0, 1), daj = (p, x, T = 0.2) => p.setTargetAtTime(x, t, T);
    daj(N.vF.frequency, 260 + 900 * k); daj(N.vG.gain, (0.012 + 0.13 * k * k) * vo * (o.motor ? 0.7 : 1)); daj(N.sF.frequency, 3400 - 1300 * k); daj(N.sG.gain, 0.05 * k * k * k * vo);
    daj(N.pL.frequency, 8 + 9 * k + 3 * na); daj(N.pG.gain, q.let ? (0.01 + 0.05 * k * k) * (0.5 + 0.9 * na) : 0.006 * k); // v zákrute a pri rýchlosti sa plachta trepoce viac
    daj(N.lF.frequency, 1500 + 2300 * k); daj(N.lG.gain, q.let ? 0.022 * med((v - 9) / 14, 0, 1) ** 2 : 0);
    const zem = q.let ? 0 : o.beh && !q.brucho ? 0 : med(v / 12, 0, 1); daj(N.zF.frequency, 180 + 500 * zem); daj(N.zG.gain, zem * (q.brucho ? 0.1 : 0.07), 0.12);
    if (o.motor) { const p = med(q.plyn || 0, 0, 1), hz = 38 + 70 * p; daj(N.m1.frequency, hz, 0.12); daj(N.m2.frequency, hz * 1.51, 0.12); daj(N.mF.frequency, 260 + 560 * p, 0.15); daj(N.mG.gain, 0.022 + 0.055 * p, 0.12); daj(N.xF.frequency, 700 + 900 * p); daj(N.xG.gain, 0.006 + 0.03 * p, 0.12); daj(N.rL.frequency, 18 + 34 * p, 0.15); daj(N.rF.frequency, 200 + 260 * p); daj(N.rG.gain, 0.008 + 0.05 * p * p, 0.15); }
    if (o.vario) {
      const vs = q.let ? q.vs || 0 : 0; if (vs > VARIO.hore && t > this.tP) { const P = pipanie(vs); this.tP = t + P.po; s.beep(P.hz, P.po * 0.5, 0.05); }
      const kl = med((VARIO.dole - vs) / 3, 0, 1); daj(N.k.frequency, 380 - 150 * kl, 0.1); daj(N.kG.gain, vs < VARIO.dole ? 0.018 + 0.02 * kl : 0, 0.08);
    }
    if (!q.let && o.beh && !q.brucho && v > 1.2 && t > this.tK) { this.tK = t + 1 / (2.1 + 0.28 * v); s.hit(0.035 + 0.006 * v, 55); } // kroky pri rozbehu a dobehu
    if (this.bol && !q.let) N.zG.gain.setTargetAtTime(med(v / 40, 0.05, 0.3), t, 0.02); // dosadnutie: šuchnutie po tráve, úder hrá let sám (snd.hit)
    this.bol = q.let ? 1 : 0;
  }
  vyp() { const N = this.N; this.N = null; if (!N || N.c.state === 'closed') return; const t = N.c.currentTime; for (const g of N.G) g.gain.setTargetAtTime(0, t, 0.15); for (const z of N.Z) z.stop(t + 1); setTimeout(() => { for (const g of N.G) g.disconnect(); }, 1200); }
}
