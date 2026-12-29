// Zvuky miest a ročných období: hala, veľká stanica a malá zastávka, zasnežená krajina, ľad na troleji, jarné potoky, kosačka, traktor, píla a lístie.
// Všetko sa počíta vo Web Audio bez nahrávok. Stav sa zisťuje raz za pol sekundy.
import * as P from './priestor.js';
import { hala } from './ruch.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v));
/** ozvena rozhlasu podľa miesta: [oneskorenie s, sila]; 0 zastávka, 1 stanica, 2 veľká stanica, 3 hala */
export const OZVENA = [[0.09, 0.1], [0.16, 0.24], [0.25, 0.33], [0.12, 0.46]];
const STROJE = { kosacka: [1, 48, 2000, 0.8], traktor: [3, 11, 420, 1.1], pila: [1, 118, 5200, 0.75] }; // zážihy, otáčky (Hz), dolný priepust, sila

export class Miesta {
  /** h = { snd, ruch, S, cam, net, world, land, pocasie, sky, strecha(x, z) → bod je pod halou nad koľajami, dnu(), tunel() } */
  constructor(h) { this.h = h; this.tO = 0; this.vel = 1; this.dLad = this.dVr = 5; this.dSt = 15; this.dHol = 6; this.dVoz = 14; this.st = null; }
  stavba() {
    const { snd } = this.h, c = this.c = snd.c, g = snd.g, n = this.n = {}; const zis = (kam) => { const z = c.createGain(); z.gain.value = 0; z.connect(kam); P.brana(z, kam); return z; };
    const sum = (typ, f, q, kam) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), z = zis(kam); s.buffer = snd.buf; s.loop = true; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(z); s.start(0, R() * 5); return { g: z.gain, f: fl.frequency }; };
    n.ruch = sum('bandpass', 420, 0.5, snd.o.priroda); n.lis = sum('highpass', 2700, 0.5, snd.o.priroda); n.lis2 = sum('bandpass', 1500, 0.8, snd.o.priroda); n.poP = P.smerovac(c, g.priroda, snd.sluch); n.pot = sum('bandpass', 1300, 0.7, n.poP.n); n.pot2 = sum('bandpass', 2600, 1.4, n.poP.n);
    { const p = n.sP = P.smerovac(c, g.priroda, snd.sluch), z = zis(p.n), f = c.createBiquadFilter(), o = c.createOscillator(); f.type = 'lowpass'; o.connect(f); f.connect(z); o.start(); n.s = { g: z.gain, o, l: f.frequency }; } // vzdialený stroj
    this.oz = null; this.hk = snd.usp ? null : c.createConvolver(); if (this.hk) this.hk.buffer = hala(c); this.W = {}; for (const k in STROJE) this.W[k] = P.valce(c, STROJE[k][0], 1.1, 180 + k.length);
  }
  /** ozvena haly je pripravená od štartu zvuku (príprava stojí obraz asi 25 ms), pripojí sa, až keď ju treba */
  ozvena(x, t) { const { snd } = this.h; if (snd.usp) return; if (!this.oz) { if (x < 0.02) return; const c = this.c, k = this.hk, z = this.oz = c.createGain(); z.gain.value = 0; for (const q of [snd.vonok, snd.spodok, snd.g.stan]) q.connect(z); z.connect(P.doOzveny(c, k, snd.sluch)); const v = c.createGain(); v.gain.value = 0.8; k.connect(v); v.connect(snd.o.pod); } this.oz.gain.setTargetAtTime(x, t, 0.4); }
  /** 0 zastávka, 1 stanica, 2 veľká stanica, 3 hala; −1 mimo stanice */
  velkost(x, z) {
    const { net, world } = this.h; if (this.h.strecha(x, z)) return 3; let b = null, m = 320; for (const s of net.stations) { const d = Math.hypot(s.x - x, s.z - z); if (d < m) { m = d; b = s; } } if (!b) return -1; if (b.halt) return 0; const N = new Set(); for (const p of world.platforms) { const w = p.rows[p.rows.length >> 1]; if (w && Math.hypot(w[0] - b.x, w[1] - b.z) < 420) N.add(p); } return N.size >= 4 ? 2 : 1;
  }
  krok(dt) {
    const { snd, ruch, S } = this.h; if (!snd.c || snd.mute || snd.c.state !== 'running' || ruch.c !== snd.c || !snd.tech.ok) return; if (this.c !== snd.c) this.stavba(); const n = this.n, t = this.c.currentTime, set = (p, x, k = 0.5) => P.nastav(p, x, t, k, t);
    if ((this.tO -= dt) < 0) { this.tO = 0.5; this.stav(set, t); } if (!S.run) return; this.nahodne(dt); const s = this.st; if (s) { s.t -= dt; const [, f, l, a] = STROJE[s.k], [sm, , fr] = ruch.smer(s), kol = s.k === 'pila' ? (Math.sin(s.t * 1.7) > -0.2 ? 1 : 0.55) : 0.95 + Math.sin(s.t * 0.9) * 0.06, u = s.t > 0 && s.t < s.d && !this.tu ? Math.min(1, s.t / 2, (s.d - s.t) / 2) * a * this.pok * 0.16 / (1 + (ruch.smer(s)[1] / 55) ** 1.5) : 0; set(n.s.g, u, 0.2); set(n.s.o.frequency, f * kol / (s.k === 'traktor' ? 1 : 2), 0.12); set(n.s.l, l * (s.k === 'pila' ? kol : 1), 0.15); n.sP.daj(sm, fr, 0.3); if (s.k === 'traktor') { s.x += s.vx * dt; s.z += s.vz * dt; } if (s.t < -1) this.st = null; }
  }
  stav(set, t) {
    const { snd, ruch, S, cam, land, pocasie, sky, world } = this.h, n = this.n, p = cam.position, a = pocasie.a || {}, rok = pocasie.rok(), tu = (this.tu = this.h.tunel() ? 1 : 0), dnu = this.h.dnu(), v = Math.abs(ruch.rychlost()), h = sky.hour ?? 12, x = this.x = { rok, a, dnu, v, h }; this.pok = med(1 - v / 45, 0, 1);
    const V = S.run && !tu ? this.velkost(p.x, p.z) : -1; this.vel = V; snd.stVel = V < 0 ? 1 : V; this.ozvena(V === 3 ? 0.42 : V === 2 && !dnu ? 0.07 : 0, t); const den = h > 5 && h < 22.5 ? 1 : 0.35; set(n.ruch.g, V >= 2 ? (V === 3 ? 0.1 : 0.055) * den * (dnu ? 0.5 : 1) * this.pok : 0, 1);
    // sneh pohltí ozvenu a výšky krajiny
    snd.tlm = S.run && !tu && (V < 2) ? med(((a.pok || 0) - 0.2) * 1.6, 0, 1) : 0;
    const L = land.t ? land.at(p.x, p.z) : null, vie = a.w ? Math.hypot(a.w[0], a.w[1]) : 2, les = (x.les = L ? med((L[3] - 70) / 110, 0, 1) : 0), such = 1 - Math.min(1, (a.dazd || 0) * 3);
    const li = rok === 'jesen' && !tu && !dnu ? med((vie - 0.8) / 7, 0.05, 1) * (0.25 + les * 0.75) * such * this.pok : 0, kym = 0.45 + 0.55 * Math.sin(t * 0.61) * Math.sin(t * 0.23 + 2); set(n.lis.g, S.run ? li * 0.12 * Math.max(0, kym) : 0, 0.8); set(n.lis2.g, S.run ? li * 0.09 * Math.max(0, kym) : 0, 0.8);
    // na jar stekajú zo svahov potôčiky
    let po = 0; if (rok === 'jar' && L && !tu && S.run) { let m = 0, kam = null; for (const [dx, dz] of [[45, 0], [-45, 0], [0, 45], [0, -45]]) { const q = land.at(p.x + dx, p.z + dz); if (q && q[0] - L[0] > m) { m = q[0] - L[0]; kam = { x: p.x + dx, z: p.z + dz }; } } if (m > 5) { po = med((m - 4) / 14, 0, 1) * this.pok * (dnu ? 0.3 : 1); const [s, , f] = ruch.smer(kam); n.poP.daj(s, f, 0.8); } } set(n.pot.g, po * 0.075 * (0.8 + R() * 0.4), 0.7); set(n.pot2.g, po * 0.035 * (0.5 + R()), 0.4);
    x.domy = world.buildings.reduce((q, b) => q + (Math.hypot(b.c[0] - p.x, b.c[1] - p.z) < 220 ? 1 : 0), 0); x.L = L;
  }
  /** občasné zvuky podľa miesta a obdobia */
  nahodne(dt) {
    const { snd, ruch, S, cam, net, pocasie, sky } = this.h, x = this.x, g = snd.g.priroda, T = snd.tech; if (!x || this.tu) return; const vn = x.dnu ? 0.45 : 1, V = this.vel, tichy = this.pok > 0.35;
    if (V >= 2 && tichy && x.h > 5 && x.h < 21 && (this.dHol -= dt) < 0) { this.dHol = 7 + R() * 16; this.holub(0.09 * vn, R() * 1.6 - 0.8); } if (V >= 2 && tichy && (this.dVoz -= dt) < 0) { this.dVoz = 18 + R() * 40; const s = R() - 0.5, m = 8 + (R() * 8 | 0); for (let i = 0; i < m; i++) { ruch.puk(g, 'bandpass', 700 + R() * 500, 1.5, 0.12 * vn, 0.05, i * 0.14, s); if (i % 3 === 0) ruch.ocel(g, 0.03 * vn, 1.8 + R(), i * 0.14, s); } } // vozík s batožinou
    if (V === 0 && tichy && !x.dnu && (this.dVr -= dt) < 0) { this.dVr = 6 + R() * 14; const w = x.a.w ? Math.hypot(...x.a.w) : 2; if (w > 2) T.ton1(g, P.vlna(this.c, 191, 8, 0.8), 620, 760, 0.012 + Math.min(0.03, w * 0.003), 0.15, 0.5, 0, 0.4, 2400); } // tabuľa zastávky vo vetre
    // ľad na troleji a stožiaroch
    const d = pocasie.skut() && pocasie.data, mraz = d ? d.t < 0 : x.rok === 'zima'; if (mraz && tichy && (this.dLad -= dt) < 0) { this.dLad = 2.5 + R() * 9; const p = cam.position; if (!x.dnu && net.around(p.x, p.z, 14).some((s) => net.edges[s[0]] && net.edges[s[0]].el)) { const m = 1 + (R() * 4 | 0), s = R() * 1.4 - 0.7; for (let i = 0; i < m; i++) { ruch.puk(g, 'highpass', 3200 + R() * 2600, 1, 0.09 + R() * 0.12, 0.014, i * 0.04 * R(), s); if (R() < 0.3) T.ton1(g, 'sine', 2400 + R() * 900, 1500, 0.012, 0.002, 0.18, i * 0.03, s, 9000); } } }
    if (!this.st && tichy && (this.dSt -= dt) < 0) { this.dSt = 25 + R() * 60; const den = x.h > 8 && x.h < 19.5, su = (x.a.dazd || 0) < 0.05 && (x.a.sneh || 0) < 0.05, k = !den || !su ? '' : x.rok === 'leto' || (x.rok === 'jar' && sky.hour > 9) ? (x.domy > 6 ? 'kosacka' : x.les < 0.4 && V < 1 ? 'traktor' : '') : x.les > 0.45 ? 'pila' : x.rok === 'jesen' && x.domy < 5 && V < 1 ? 'traktor' : ''; if (k) { const u = R() * 6.283, r = 45 + R() * 90, p = cam.position; this.st = { k, x: p.x + Math.cos(u) * r, z: p.z + Math.sin(u) * r, vx: (R() - 0.5) * 4, vz: (R() - 0.5) * 4, d: 20 + R() * 35 }; this.st.t = this.st.d; this.n.s.o.setPeriodicWave(this.W[k]); } } void S;
  }
  holub(a, s) { const g = this.h.snd.g.priroda, T = this.h.snd.tech; for (const [t, f, l] of [[0, 390, 0.22], [0.3, 450, 0.42], [0.8, 400, 0.24]]) T.ton1(g, 'sine', f, f * 0.9, a, 0.06, l, t, s, 1200); }
  ticho() { const { snd } = this.h; snd.tlm = 0; if (!this.c || this.c !== snd.c) return; const t = this.c.currentTime, n = this.n; for (const p of [n.ruch.g, n.lis.g, n.lis2.g, n.pot.g, n.pot2.g, n.s.g]) p.setTargetAtTime(0, t, 0.1); if (this.oz) this.oz.gain.setTargetAtTime(0, t, 0.1); this.st = null; }
}
