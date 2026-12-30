// Zvuky vozňov podľa typu: vnútro (hrkot, vŕzganie, klimatizácia, kuchyňa, WC, prechod medzi vozňami) a nákladné vozne pri trati.
// Všetko sa počíta vo Web Audio bez nahrávok. Krátke zvuky požičiava ruch.js a technika.js.
import * as P from './priestor.js';
import { rozloz } from './moje.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v));
/** h = hrkot, v = vŕzganie, k = vzduch z kúrenia alebo klimatizácie, q = hluk kolies, f = ako vysoko prejde, jed = kuchyňa */
const STARY = { h: 1, v: 1, k: 0.03, q: 1.12, f: 1.25 }, SLUZ = { h: 1.6, v: 1.1, k: 0.01, q: 1.35, f: 1.6 }, SPACI = { h: 0.35, v: 0.6, k: 0.035, q: 0.72, f: 0.7 }, KLIMA = { h: 0.1, v: 0.1, k: 0.12, q: 0.6, f: 0.62 };
const OSOBNE = { BDS: SLUZ, DS: SLUZ, LE: SPACI, WL: SPACI, WLM: { ...SPACI, h: 0.15, k: 0.05 }, WLP: { ...SPACI, h: 0.1, v: 0.2, k: 0.1, q: 0.6 }, WR: { ...STARY, h: 0.7, v: 0.6, k: 0.05, jed: 1 }, ARP: { ...KLIMA, jed: 1 }, BDT: KLIMA, APE: KLIMA, BEE: KLIMA, BMP: KLIMA, BMZ: KLIMA, BDG: KLIMA, BPZ: KLIMA, BDZ: KLIMA, APZ: KLIMA, WRM: { ...KLIMA, jed: 1 }, PV: KLIMA, PR: KLIMA, AMP: KLIMA, BDP: KLIMA, BDO: KLIMA, BPE: KLIMA, BME: { ...KLIMA, h: 0.3, v: 0.4, k: 0.06 }, BDH: { ...KLIMA, h: 0.4 }, BGT: { ...KLIMA, h: 0.35, k: 0.05 } };
/** typ bez pridaného čísla vlastného vozňa hráča */
const zaklad = (m) => { const r = m.zaklad || (rozloz(m.id) || {}).typ || m.id; return String(r); };
export const vnutro = (m) => OSOBNE[zaklad(m)] || STARY;
/** novší osobný vozeň s kotúčovými brzdami; podľa klimatizácie, je to odhad */
export const kotuce = (m) => !m.nakl && vnutro(m).k >= 0.05 && vnutro(m).v <= 0.4;
/** druh nákladného vozňa podľa medzinárodného písmena: d = duniaca korba, c = cisterna, p = plošina s reťazami, k = kontajnery, z = zatvorený */
export const nakladny = (m) => { if (!m.nakl || /^R\d/.test(m.id)) return ''; const t = zaklad(m); return t === 'SGS' || t === 'SGM' ? 'k' : { E: 'd', F: 'd', Z: 'c', U: 'c', R: 'p', L: 'p', S: 'p', H: 'z', G: 'z', T: 'z' }[t[0]] || 'p'; };

export class Vozne {
  /** h = { snd, ruch, S, vlak, cam, peso(), dnu() } */
  constructor(h) { this.h = h; this.t = 0; this.dH = this.dV = 1; this.dW = 40 + R() * 60; this.dK = 12; this.N = []; this.tN = 0; this.dr = 0; this.pl = 0; }
  stavba() {
    const { snd } = this.h, c = this.c = snd.c, g = snd.g, n = this.n = {}; const zis = (kam) => { const z = c.createGain(); z.gain.value = 0; z.connect(kam); P.brana(z, kam); return z; };
    const sum = (typ, f, q, kam) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), z = zis(kam); s.buffer = snd.buf; s.loop = true; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(z); s.start(0, R() * 5); return z.gain; };
    n.pr1 = sum('lowpass', 480, 0.6, g.priroda); n.pr2 = sum('bandpass', 1500, 0.6, g.priroda); // hluk medzi vozňami
    { const z = zis(g.priroda), o = c.createOscillator(), f = c.createBiquadFilter(); o.setPeriodicWave(P.vlna(c, 151, 10)); o.frequency.value = 50; f.type = 'lowpass'; f.frequency.value = 420; o.connect(f); f.connect(z); o.start(); n.chl = z.gain; } // chladnička
  }
  /** vozeň, v ktorom hráč práve je: vo svojom vlaku alebo ako cestujúci v inom */
  kde() { const { S, vlak } = this.h, p = this.h.peso(); if (!this.h.dnu()) return null; if (p && p.vo) return p.vo.car ? { V: p.vo.V, i: p.vo.car, z: p.vo.z } : null; return S.run && vlak.car ? { V: vlak, i: vlak.car, z: S.wz || 0 } : null; }
  krok(dt) {
    const { snd, ruch } = this.h; if (!snd.c || snd.mute || snd.c.state !== 'running' || ruch.c !== snd.c || !snd.tech.ok) return; if (this.c !== snd.c) this.stavba(); this.t += dt; const t = this.c.currentTime, set = (p, x, k = 0.12) => P.nastav(p, x, t, k, t), n = this.n, v = Math.abs(ruch.rychlost()), K = this.kde(), W = K && K.V.voz[K.i - 1];
    if (!W || W.t.m.nakl) { snd.vz = null; set(n.pr1, 0); set(n.pr2, 0); set(n.chl, 0); if (!this.h.dnu()) this.nakladne(dt); return; }
    const D = vnutro(W.t.m), pol = W.z.len / 2, kraj = pol - Math.abs(K.z), g = snd.g.priroda, r = med(v / 100, 0, 1.3); snd.vz = D;
    // prechod medzi vozňami: cez otvorené dvere vtrhne hluk, na plošine klopkajú plechy
    let o = 0; for (const d of W.dv) if (d.prechod && Math.sign(d.z) === Math.sign(K.z || 1)) o = Math.max(o, d.o); const pr = Math.max(kraj < 0.75 ? 1 : 0, o * med(1.2 - (kraj - 0.7) / 4.5, 0, 1)); set(n.pr1, pr * (0.06 + r * 0.6), 0.1); set(n.pr2, pr * r * 0.22, 0.1);
    if (pr > 0.35 && v > 8 && (this.pl -= dt * v) < 0) { this.pl = 9 + R() * 22; const a = pr * (0.12 + r * 0.22); ruch.ocel(g, a, 0.8 + R() * 0.3, 0, R() - 0.5); ruch.ocel(g, a * 0.6, 1.1 + R() * 0.3, 0.07 + R() * 0.06, R() - 0.5); if (R() < 0.3) snd.tech.ton1(g, 'triangle', 430, 520, a * 0.12, 0.05, 0.25, 0.05, R() - 0.5, 1800); }
    // hrkot okien, poličiek a dverí rastie s rýchlosťou, vŕzganie stien pri kývaní
    if (v > 12 && D.h && (this.dH -= dt * D.h * (0.4 + r * 2.4)) < 0) { this.dH = 0.5 + R() * 1.9; const m = 2 + (R() * 5 | 0), f = 850 + R() * 1700, s = R() * 1.6 - 0.8, a = (0.05 + r * 0.13) * (0.5 + D.h * 0.5); for (let i = 0; i < m; i++) ruch.puk(g, 'bandpass', f * (0.94 + R() * 0.12), 6, a * (0.6 + R() * 0.7), 0.028, i * (0.045 + R() * 0.02), s); }
    if (v > 5 && D.v && (this.dV -= dt * D.v * (0.35 + r)) < 0) { this.dV = 1.4 + R() * 3.4; const f = 260 + R() * 420, l = 0.12 + R() * 0.3; snd.tech.ton1(g, P.vlna(this.c, 160 + (R() * 4 | 0), 9, 0.8), f, f * (0.8 + R() * 0.5), 0.014 + D.v * 0.012, l * 0.3, l, 0, R() * 1.6 - 0.8, 2400); }
    if (D === SLUZ && v > 20 && R() < dt * 0.12 * (1 + r)) ruch.puk(g, 'lowpass', 210, 0.9, 0.35, 0.13, 0, R() - 0.5); // balík na polici
    set(n.chl, D.jed ? (this.t % 95 < 60 ? 0.03 : 0) : 0, 0.8); if (D.jed && (this.dK -= dt) < 0) { this.dK = 35 + R() * 60; this.kava(R() - 0.5); }
    if ((this.dW -= dt * (0.3 + (ruch.x.plny || 0) * 1.4)) < 0) { this.dW = 70 + R() * 130; this.wc(D === KLIMA || D.k > 0.1, 0.4 / (1 + Math.max(0, kraj - 2.5) / 3.5), (K.z > 0 ? 1 : -1) * 0.4); }
  }
  /** kávovar: mletie, para a cinknutie šálky */
  kava(s) { const { snd, ruch } = this.h, g = snd.g.priroda, T = snd.tech; T.ton1(g, P.valce(this.c, 6, 1.6, 171), 21, 24, 0.055, 0.1, 1.6, 0, s, 2600); T.fuk1(g, 'highpass', 2600, 3300, 0.6, 0.11, 0.2, 2.6, 2.2, s); ruch.puk(g, 'lowpass', 320, 1, 0.4, 0.06, 1.8, s); for (const t of [5, 5.16]) ruch.ocel(g, 0.06, 4.6 + R(), t, s); }
  /** podtlakové WC v novom vozni sykne, v starom splachuje voda; potom dvierka */
  wc(nove, a, s) { if (a < 0.05) return; const { snd, ruch } = this.h, g = snd.g.priroda, T = snd.tech; if (nove) { T.fuk1(g, 'bandpass', 700, 2300, 0.8, a * 0.9, 0.08, 0.75, 0, s); T.fuk1(g, 'highpass', 1700, 900, 0.6, a * 0.45, 0.02, 1.5, 0.6, s); ruch.puk(g, 'lowpass', 300, 1, a, 0.08, 0.72, s); } else { ruch.puk(g, 'lowpass', 260, 1, a * 0.9, 0.09, 0, s); T.fuk1(g, 'bandpass', 900, 480, 0.5, a * 0.6, 0.25, 3.4, 0.05, s); T.fuk1(g, 'lowpass', 420, 200, 0.7, a * 0.5, 0.3, 2.6, 0.1, s); } for (const [t, k] of [[5.2, 0.6], [5.75, 1]]) ruch.puk(g, 'lowpass', 340, 1, a * k, 0.08, t, s); }

  // ---------------------------------------------------------------- nákladné vozne pri trati
  nakladne(dt) {
    const { ruch, vlak, S } = this.h; if ((this.tN -= dt) < 0) { this.tN = 0.2; const L = [], pri = (V, v) => { if (Math.abs(v) < 0.4) return; for (const w of V.voz) { const d = nakladny(w.t.m); if (!d || !w.G.visible) continue; const q = ruch.smer(w.G.position); if (q[1] < 42) L.push([d, q, Math.abs(v)]); } }; if (S.run && !S.havaria) pri(vlak, S.v); for (const [, g] of ruch.vlaky()) if (g.ok && !g.vrak && g.V) pri(g.V, g.v || 0); this.N = L.sort((a, b) => a[1][1] - b[1][1]).slice(0, 2); }
    for (const [d, [s, e], v] of this.N) { const r = med(v / 22, 0.05, 1.2); if (R() < dt * (0.5 + r * 4.2)) this.zvukNakladu(d, (0.16 + r * 0.42) / (1 + (e / 11) ** 1.5), s); }
  }
  zvukNakladu(d, a, s) {
    const { snd, ruch } = this.h, g = snd.g.jazda, T = snd.tech; if (a < 0.015) return;
    if (d === 'd') { ruch.puk(g, 'bandpass', 88 + R() * 50, 5, a * 3.2, 0.32, 0, s); if (R() < 0.5) ruch.ocel(g, a * 0.5, 0.34 + R() * 0.1, 0.02, s); if (R() < 0.3) ruch.puk(g, 'bandpass', 1300, 3, a * 0.6, 0.05, 0.05, s); } // prázdna korba duní
    else if (d === 'c') { const f = 64 + R() * 22; T.ton1(g, 'sine', f, f * 0.94, a * 0.2, 0.03, 0.75, 0, s, 400); T.ton1(g, 'sine', f * 2.7, f * 2.6, a * 0.07, 0.02, 0.4, 0, s, 900); if (R() < 0.3) ruch.ocel(g, a * 0.3, 0.5, 0.02, s); } // cisterna dlho rezonuje
    else if (d === 'k') { ruch.puk(g, 'lowpass', 230, 1, a * 1.5, 0.09, 0, s); ruch.ocel(g, a * 0.55, 0.62 + R() * 0.12, 0.01, s); if (R() < 0.6) ruch.ocel(g, a * 0.4, 0.7, 0.09 + R() * 0.05, s); } // kontajner klopne v zámkoch
    else if (d === 'z') { const m = 2 + (R() * 3 | 0); for (let i = 0; i < m; i++) ruch.puk(g, 'bandpass', 620 + R() * 320, 3.5, a * 2.4, 0.05, i * 0.07, s); } // posuvné steny drkocú
    else { const m = 3 + (R() * 4 | 0); for (let i = 0; i < m; i++) ruch.ocel(g, a * (0.3 + R() * 0.35), 2.1 + R() * 1.5, i * 0.05 + R() * 0.03, s); } // reťaze a klanice
  }
  ticho() { this.h.snd.vz = null; if (!this.c || this.c !== this.h.snd.c) return; const t = this.c.currentTime; for (const k in this.n) this.n[k].setTargetAtTime(0, t, 0.1); }
}
