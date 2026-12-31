// Skutočné nahrávky ľudí a psov (assets/nahravky, freesound.org, licencia CC0, zdroje v THIRD-PARTY.md, výroba tools/nahravky/priprav.py).
// Súbor sa stiahne, až keď ho treba prvýkrát. Vrava sú 28 až 40-sekundové slučky, ktorých koniec plynule prechádza do začiatku; pred a po slučke je 0,25 s navyše, aby neprekážal posun mp3.
import * as P from './priestor.js';
const R = Math.random, SLUCKA = { 'stanica-hala': 36, 'stanica-vonku': 28 } /* ostatné 40 s */, OKRAJ = 0.12;
/** štekoty v psy.mp3: [pes, začiatok, dĺžka v s]; 0 = pes na dvore, 1 = malý pes, 2 = psy v dedine */
export const STEKY = [[0, 0.3, 2.11], [0, 2.71, 2.03], [0, 5.04, 1.09], [0, 6.43, 0.36], [0, 7.09, 2.73], [0, 10.12, 2.09], [0, 12.51, 0.6], [1, 13.41, 0.35], [1, 14.06, 0.82], [1, 15.18, 2.19], [1, 17.67, 0.92], [1, 18.89, 1.82], [1, 21.01, 0.37], [1, 21.68, 1.63], [2, 23.61, 0.35], [2, 24.26, 0.36], [2, 24.92, 0.36], [2, 25.58, 1.03], [2, 26.91, 0.35], [2, 27.56, 0.34], [2, 28.2, 0.36]];
/** sila každej vravy pri plnej hlasitosti */
const SILA = { 'stanica-hala': 0.2, 'stanica-vonku': 0.13, 'vagon-tichy': 0.24, 'vagon-plny': 0.3 };

export class Nahravky {
  /** url(meno) = adresa súboru */
  constructor(url) { this.url = url; this.B = {}; this.H = {}; this.naposledy = -1; }
  /** hotový zvuk, alebo null, kým sa sťahuje; po chybe skúsi znova o 30 s */
  daj(c, k) {
    const b = this.B[k]; if (b && b.d) return b.d; if (b && (b.ide || performance.now() < b.znova)) return null; const q = (this.B[k] = { ide: 1 });
    fetch(this.url(k)).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, zle) => c.decodeAudioData(a, ok, zle))).then((d) => { q.d = d; }).catch(() => { q.ide = 0; q.znova = performance.now() + 30000; }); return null;
  }
  /** nastaví hlasitosti vravy: V = { meno: 0 až 1 }, čo v zozname nie je, stíchne; tlm = výšky v Hz (z vozidla je vrava zvonku tlmená), usp = úsporný zvuk */
  vrava(c, kam, V, tlm = 16000, usp = 0) {
    if (this.c !== c) { this.c = c; this.H = {}; } const t = c.currentTime;
    for (const k in SILA) {
      const a = V[k] || 0; let h = this.H[k]; if (!h) { if (a < 0.02) continue; const d = this.daj(c, k); if (!d) continue; h = this.H[k] = this.zapni(c, kam, d, !usp && k !== 'vagon-tichy', SLUCKA[k] || 40); }
      P.nastav(h.g, a * SILA[k], t, a ? 1.2 : 0.8, t); P.nastav(h.f, k[0] === 's' ? tlm : 16000, t, 0.4, t);
      if (a) h.ticho = 0; else if (!h.ticho) h.ticho = t; else if (t - h.ticho > 8) { for (const s of h.S) s.stop(); h.von.disconnect(); delete this.H[k]; }
    }
  }
  /** slučka od náhodného miesta; dvakrát s posunom do strán, aby bola širšia a nebolo počuť opakovanie */
  zapni(c, kam, d, dva, dl = 40) {
    const von = c.createGain(), f = c.createBiquadFilter(), S = []; von.gain.value = 0; f.type = 'lowpass'; f.Q.value = 0.4; f.connect(von); von.connect(kam); const z = R() * dl;
    for (const [pan, pos, rate] of dva ? [[-0.65, 0, 1], [0.65, 17, 0.985]] : [[0, 0, 1]]) { const s = c.createBufferSource(); s.buffer = d; s.loop = true; s.loopStart = OKRAJ; s.loopEnd = OKRAJ + dl; s.playbackRate.value = rate; if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; s.connect(p); p.connect(f); } else s.connect(f); s.start(0, OKRAJ + (z + pos) % dl); S.push(s); }
    return { g: von.gain, f: f.frequency, von, S, ticho: 0 };
  }
  ticho() { if (this.c) this.vrava(this.c, null, {}); }
  /** jeden štekot psa druhu 0 až 2, nie ten istý dvakrát po sebe: { b, od, d } alebo null, kým sa sťahuje */
  stek(c, pes) { const b = this.daj(c, 'psy'); if (!b) return null; const L = STEKY.map((q, i) => i).filter((i) => STEKY[i][0] === pes && i !== this.naposledy), i = (this.naposledy = L[R() * L.length | 0]), [, od, d] = STEKY[i]; return { b, od, d }; }
}
