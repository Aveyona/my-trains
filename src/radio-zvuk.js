// Zvuk vysielačky: kliknutie pri stlačení a pustení, šum kanála počas hovoru, dozvuk po skončení a zafarbenie hlasu. Všetko sa počíta, bez nahrávok. Šírka pásma 300 až 3 000 Hz zodpovedá telefónnemu a rádiovému hovoru, ostatné čísla sú odhad.
// Použitie: const rz = new RadioZvuk(snd); rz.zacni({ ja: 1 }); … rz.koniec();  Hlas z mikrofónu alebo nahrávky pripojiť do rz.vstup(). Hlas, ktorý číta prehliadač, sa zafarbiť nedá, šum a kliknutia k nemu však hrajú.
const krivka = (() => { const d = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; d[i] = Math.tanh(x * 2.6 + 0.12) - Math.tanh(0.12); } return d; })();

export class RadioZvuk {
  constructor(snd) { this.snd = snd; this.on = null; }
  /** krátky šum v pásme: od času t, dĺžka l, sila a */
  _sum(t, l, a, f = 1700, q = 0.6, kam = this.snd.g.radio) { const { c, buf } = this.snd, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = buf; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + 0.004); g.gain.setValueAtTime(a, t + Math.max(0.005, l - 0.012)); g.gain.linearRampToValueAtTime(0, t + l); s.connect(b); b.connect(g); g.connect(kam); s.start(t, Math.random() * 4, l + 0.05); }
  /** mechanické cvaknutie tlačidla na mikrotelefóne */
  _klik(t, dole) { const { c } = this.snd; for (const [d, f, a] of [[0, dole ? 2100 : 2700, 0.16], [0.011, dole ? 950 : 1300, 0.1]]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(a, t + d); g.gain.exponentialRampToValueAtTime(0.0005, t + d + 0.022); o.connect(g); g.connect(this.snd.g.radio); o.start(t + d); o.stop(t + d + 0.03); } }
  /** začiatok hovoru; o = { ja: hovorí hráč (cvakne jeho tlačidlo), sila: 0 až 1, o koľko horší je príjem }. Vráti, o koľko sekúnd sa má ozvať hlas. */
  zacni(o = {}) {
    const S = this.snd; if (!S.c || S.repro === 0) return 0; if (this.on) this.koniec(1); const c = S.c, t = c.currentTime + 0.01, z = Math.min(1, Math.max(0, o.sila || 0)); if (o.ja) this._klik(t, 1); else this._sum(t, 0.07, 0.2, 2100);
    const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), k = c.createBufferSource(), kg = c.createGain(), kf = c.createBiquadFilter(), a = 0.018 + z * 0.075; s.buffer = S.buf; s.loop = true; b.type = 'bandpass'; b.frequency.value = 1900; b.Q.value = 0.55; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(a, t + 0.09); k.buffer = S.buf; k.loop = true; kf.type = 'lowpass'; kf.frequency.value = 5; kg.gain.value = a * (4 + z * 9); k.connect(kf); kf.connect(kg); kg.connect(g.gain); s.connect(b); b.connect(g); g.connect(S.g.radio); s.start(t, Math.random() * 4); k.start(t, Math.random() * 4);
    this.on = { c, s, k, g, kg, ja: o.ja }; return 0.16;
  }
  /** koniec hovoru: hráčovi cvakne tlačidlo, pri prijímaní zostane krátky šum, kým sa prijímač uzavrie; ticho = bez dozvuku */
  koniec(ticho) {
    const q = this.on; this.on = null; if (!q || q.c !== this.snd.c) return; const t = q.c.currentTime + 0.01; q.kg.gain.cancelScheduledValues(t); q.kg.gain.setValueAtTime(0, t); q.g.gain.cancelScheduledValues(t); q.g.gain.setTargetAtTime(0, t, 0.012); q.s.stop(t + 0.15); q.k.stop(t + 0.15); if (ticho) return; if (q.ja) this._klik(t, 0); else this._sum(t, 0.13, 0.24, 2000, 0.45);
  }
  /** tón výzvy pred hlásením výpravcu; vráti jeho dĺžku v sekundách */
  vyzva() { return this._tony([[0, 1060, 0.14], [0.17, 1270, 0.2]], 0.13); }
  /** tichý tón, keď príde textová správa */
  sprava() { return this._tony([[0, 1480, 0.07], [0.1, 1480, 0.07]], 0.06); }
  _tony(T, a) { const S = this.snd, c = S.c; if (!c || S.repro === 0) return 0; const t = c.currentTime + 0.01; let k = 0; for (const [d, f, l] of T) { const o = c.createOscillator(), g = c.createGain(), u = t + d; o.frequency.value = f; g.gain.setValueAtTime(0, u); g.gain.linearRampToValueAtTime(a, u + 0.006); g.gain.setValueAtTime(a, u + l - 0.015); g.gain.linearRampToValueAtTime(0, u + l); o.connect(g); g.connect(S.g.radio); o.start(u); o.stop(u + l + 0.02); k = d + l; } return k; }
  /** kam pripojiť hlas: zúži pásmo, vyrovná hlasitosť a jemne ho skreslí ako malý reproduktor */
  vstup() {
    const c = this.snd.c; if (!c) return null; if (this.vs && this.vs.c === c) return this.vs.n; const f = (t, x, q, g) => { const b = c.createBiquadFilter(); b.type = t; b.frequency.value = x; b.Q.value = q; if (g) b.gain.value = g; return b; }, k = c.createDynamicsCompressor(), w = c.createWaveShaper(), g = c.createGain(), pr = c.createGain(); k.threshold.value = -30; k.ratio.value = 6; k.attack.value = 0.004; k.release.value = 0.12; pr.gain.value = 0.9; w.curve = krivka; g.gain.value = 0.52;
    const L = [f('highpass', 340, 0.8), f('highpass', 300, 0.7), k, pr, w, f('peaking', 1750, 0.9, 4.5), f('lowpass', 2900, 0.9), f('lowpass', 3100, 0.7), g]; L.forEach((x, i) => { if (i) L[i - 1].connect(x); }); g.connect(this.snd.g.hlas); this.vs = { c, n: L[0] }; return L[0];
  }
}
