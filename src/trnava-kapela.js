// Závodná dychovka v misii Kapela drží takt (data/misie-trnava.json): takt udáva prejdená dráha, melódie sú vlastné. Bubeník chýba, bicie nahrádza klopkanie kolies.
/** skladby: rýchlosť, pri ktorej znejú správne, koľko sekúnd treba vydržať, metre na dobu, melódia [poltóny od F4, dĺžka v poldobách], basy po taktoch */
export const SKLADBY = {
  trkap1: { n: 'pochod', lim: [55, 65], s: 45, m: 8.9, takt: 4, M: [[0, 2], [4, 1], [7, 1], [12, 3], [9, 1], [7, 2], [4, 2], [7, 4], [5, 2], [9, 1], [5, 1], [4, 2], [7, 1], [4, 1], [2, 2], [4, 1], [2, 1], [0, 4], [9, 2], [9, 1], [12, 1], [14, 3], [12, 1], [12, 2], [9, 1], [7, 1], [9, 4], [7, 2], [4, 1], [7, 1], [5, 2], [2, 2], [0, 1], [4, 1], [7, 1], [4, 1], [0, 4]], B: [0, 0, 0, 7, 5, 0, 7, 0, 5, 5, 0, 5, 0, 7, 0, 0] },
  trkap2: { n: 'valčík', lim: [40, 50], s: 30, m: 5, takt: 6, M: [[7, 4], [4, 2], [12, 4], [7, 2], [9, 2], [12, 2], [9, 2], [7, 6], [5, 4], [2, 2], [11, 4], [5, 2], [4, 2], [7, 2], [12, 2], [4, 6], [9, 4], [5, 2], [14, 4], [9, 2], [12, 2], [9, 2], [7, 2], [4, 6], [2, 2], [5, 2], [9, 2], [7, 4], [-1, 2], [0, 6], [0, 6]], B: [0, 0, 5, 0, 7, 7, 0, 0, 5, 5, 0, 0, 7, 7, 0, 0] },
};
/** čo hrá v poldobe t: melódia sa opakuje dookola; { tón, dĺžka } alebo null */
export function notaV(S, t) { const L = S.M.reduce((a, q) => a + q[1], 0); let i = t % L; for (const [p, d] of S.M) { if (!i) return { p, d }; i -= d; if (i < 0) return null; } return null; }
const Hz = (p) => 349.23 * 2 ** (p / 12);

export class Kapela {
  constructor(snd) { this.snd = snd; this.f = 0; this.t = 0; }
  ton(f, dl, sila, typ, filt, rozlad) {
    const { c, g, mute } = this.snd; if (!c || !g || mute) return; const T = c.currentTime + 0.02 + (rozlad ? Math.random() * 0.12 : 0), o = c.createOscillator(), h = c.createGain(), l = c.createBiquadFilter(); o.type = typ; o.frequency.value = f; o.detune.value = rozlad ? (Math.random() - 0.5) * 220 : (Math.random() - 0.5) * 12; if (rozlad) o.detune.linearRampToValueAtTime(o.detune.value - 120 * Math.random(), T + dl);
    l.type = 'lowpass'; l.frequency.setValueAtTime(filt * 0.5, T); l.frequency.linearRampToValueAtTime(filt, T + 0.06); h.gain.setValueAtTime(0, T); h.gain.linearRampToValueAtTime(sila, T + 0.03); h.gain.setValueAtTime(sila * 0.8, T + Math.max(0.04, dl * 0.75)); h.gain.linearRampToValueAtTime(0, T + Math.max(0.08, dl)); o.connect(l); l.connect(h); h.connect(g.hudbar); o.start(T); o.stop(T + dl + 0.1);
  }
  /** posun o prejdených ds metrov; dobre = kapela drží takt */
  krok(S, ds, v, dobre) {
    if (v < 2) return; this.f += ds / S.m * 2; const t = Math.floor(this.f); if (t === this.t) return; this.t = t; const pol = Math.min(0.6, S.m / 2 / v), z = !dobre, n = notaV(S, t), r = z && Math.random() < 0.35; /* mimo taktu časť hráčov vypadne */
    if (n && !r) { const f = Hz(n.p + (z && Math.random() < 0.4 ? (Math.random() < 0.5 ? 1 : -1) : 0)), d = n.d * pol * 0.92; this.ton(f, d, 0.075, 'sawtooth', 1900, z); this.ton(f * 0.5, d, 0.05, 'square', 900, z); if (dobre) this.ton(f * 1.003, d, 0.035, 'sawtooth', 2600, 0); }
    if (t % 2) return; const q = t % S.takt, b = S.B[Math.floor(t / S.takt) % S.B.length]; if (z && Math.random() < 0.4) return; if (!q) this.ton(Hz(b - 24), pol * 1.6, 0.16, 'triangle', 500, z); else if (S.takt === 4) { this.ton(Hz(b - 29), pol * 1.2, 0.1, 'triangle', 500, z); } if (q) for (const p of [b === 7 ? -5 : 0, 4 - (b === 7 ? 5 : 0)]) this.ton(Hz(p - 12 + (b === 5 ? 5 : 0)), pol * 0.6, 0.028, 'square', 1200, z);
  }
}
const VYCITKY = ['Pomalšie, tuba nestíha dýchať!', 'Toto nebol pochod, toto bol sťahovací voz.', 'Druhý trombón už hrá v inej tónine. A my mu to závidíme.', 'Kto to riadi, metronóm alebo vietor?', 'Klarinet sa stratil. Nájde sa, keď vrátite takt.'], POMALE = ['Trochu rýchlejšie, toto znie ako pohreb.', 'Pridajte, flauta medzi dvoma tónmi zaspala.', 'Takto pomaly to vie aj môj svokor. A ten nehrá na nič.'];

/** úlohy trkap1 a trkap2 sa pridajú k misiám vysielačky (src/radio-misie.js) */
export function pridajKapelu(P) {
  for (const [k, S] of Object.entries(SKLADBY)) {
    const [a, b] = S.lim;
    P['z_' + k] = function () { const L = this.h.trat.h.koniec(); return L < 2000 ? null : { hra: 0, naj: Math.min(3400, L - 700) /* pred cieľom ostane miesto na brzdenie */, zle1: 0, t: k === 'trkap1' ? `Skúšame pochod a bubeník ostal doma. Takt nám dávajú vaše kolesá: držte ${a} až ${b} km/h, kým ho neprehráme celý.` : `Teraz valčík, ten je pomalší. Držte ${a} až ${b} km/h, nech si večer v Seredi nešliapu po nohách.` }; };
    P['k_' + k] = function (s, dt, v) {
      const kmh = v * 3.6, ok = kmh >= a - 0.5 && kmh <= b + 0.5, d = this.h.S.dist - s.D0; s.nav = { lim: b, drz: [a, b] }; (this.kapela ||= new Kapela(this.h.snd)).krok(S, v * dt, v, ok); if (ok) { s.hra += dt; s.bola = 1; s.zle1 = 0; } else if (v > 2) s.zle1 += dt; s.pod = Math.min(1, s.hra / S.s);
      if (s.bola && s.zle1 > 5 && this.T > (s.tV || 0)) { s.tV = this.T + 22; this.h.radio('Kapelník', kmh > b ? VYCITKY[Math.random() * VYCITKY.length | 0] : POMALE[Math.random() * POMALE.length | 0]); }
      const z = Math.max(1, Math.ceil(S.s - s.hra)); s.txt = v < 2 ? `Kapela čaká, kým sa vlak rozbehne. Potom drž ${a} až ${b} km/h.` : ok ? `Znie ${S.n}! Ešte ${z} s.` : kmh < a ? `Kapela je falošná. Zrýchli.` : `Kapela je falošná. Spomaľ.`;
      if (s.hra >= S.s) return this.hotovo(true, k === 'trkap1' ? 'Pochod sedí na takt! Takého bubeníka sme ešte nemali.' : 'Valčík ako z promenády. V Seredi budú tancovať.'); if (d > s.naj) this.hotovo(false, 'Skúška sa rozsypala. Kapelník rozdáva cukríky na upokojenie a noty otáča správnou stranou hore.');
    };
  }
}
