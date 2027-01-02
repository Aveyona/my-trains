// Zvuky zblízka: kroky podľa povrchu, zásahové tímy a ich autá, odpratávanie nehody, stierače, výhybka, voda, trolej a zvony.
// Všetko sa počíta vo Web Audio bez nahrávok. Pomocné zvuky a smery požičiava ruch.js.
import * as P from './priestor.js';
import { ZVONY } from './zvony.js';
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v));

/** sila kroku v snehu voči ostatným povrchom (majiteľ 2. 1. 2027: tichšie) */
const SNEH = 0.4;
export class Blizko {
  /** h = { snd, ruch, S, cam, net, land, pocasie, sky, zasah, odprac, peso, stier(), loko, alt() } */
  constructor(h) { this.h = h; this.t = 0; this.tO = 0; this.kr = new Map(); this.dTik = 1; this.dVys = 6; this.dPes = 3; this.dNar = 0.5; this.vody = 0; this.hod = null; this.fz = 0; }
  stavba() {
    const { snd } = this.h, c = this.c = snd.c, g = snd.g, n = this.n = {};
    const sm = (kam) => P.smerovac(c, kam, snd.sluch), zis = (kam) => { const z = c.createGain(); z.gain.value = 0; z.connect(kam); P.brana(z, kam); return z; };
    const sum = (typ, f, q, kam) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), z = zis(kam); s.buffer = snd.buf; s.loop = true; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; s.connect(fl); fl.connect(z); s.start(0, R() * 5); return { g: z.gain, f: fl.frequency }; };
    const ton = (tvar, f, kam) => { const o = c.createOscillator(); if (typeof tvar === 'string') o.type = tvar; else o.setPeriodicWave(tvar); o.frequency.value = f; o.connect(kam); o.start(); return o.frequency; };
    { // siréna: dva trochu rozladené tóny cez tlakový reproduktor
      const p = n.siP = sm(g.okolie), z = zis(p.n), f = c.createBiquadFilter(), w = c.createWaveShaper(), lp = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1150; f.Q.value = 0.8; lp.type = 'lowpass'; lp.frequency.value = 3500; w.curve = P.membrana(); w.connect(f); f.connect(lp); lp.connect(z); const m = c.createGain(); m.gain.value = 0.45; m.connect(w); n.si = { g: z.gain, a: ton('sawtooth', 500, m), b: ton('sawtooth', 503, m), l: lp.frequency }; }
    { const p = n.auP = sm(g.okolie), z = zis(p.n), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420; f.connect(z); n.au = { g: z.gain, f: ton(P.valce(c, 2, 1.1, 41), 7, f), l: f.frequency }; } // motor zásahového auta
    { const p = n.voP = sm(g.okolie); n.vo1 = sum('highpass', 1700, 0.5, p.n); n.vo2 = sum('bandpass', 620, 0.7, p.n); n.oh = sum('lowpass', 170, 0.7, p.n); } // prúd vody a horenie
    { const p = n.zeP = sm(g.okolie), z = zis(p.n), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.connect(z); n.ze = { g: z.gain, f: ton(P.vlna(c, 61, 12), 92, f) }; n.bru = sum('bandpass', 3400, 2.2, p.n); }
    { const z = zis(g.lok), f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1100; f.connect(z); n.stM = { g: z.gain, f: ton(P.vlna(c, 71, 14), 74, f) }; n.stS = sum('bandpass', 1500, 0.8, g.lok); const d = zis(g.lok), am = c.createGain(), s = c.createBufferSource(), fl = c.createBiquadFilter(), k = c.createGain(); am.gain.value = 0.4; s.buffer = snd.buf; s.loop = true; fl.type = 'lowpass'; fl.frequency.value = 26; k.gain.value = 16; s.connect(fl); fl.connect(k); k.connect(am.gain); s.start(0, R() * 5); am.connect(d); n.stD = { g: d.gain, f: ton('triangle', 820, am), f2: ton('sine', 1655, am) }; } // stierače: motor, zotieranie, drhnutie nasucho
    n.riP = sm(g.priroda); n.ri1 = sum('bandpass', 480, 0.5, n.riP.n); n.ri2 = sum('bandpass', 1750, 0.6, n.riP.n);
    { const z = zis(g.okolie), f = c.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 260; f.connect(z); n.tr = { g: z.gain, f: ton(P.vlna(c, 83, 20, 0.7), 100, f) }; n.trS = sum('highpass', 4200, 0.6, g.okolie); }
  }

  // ---------------------------------------------------------------- kroky
  /** povrch pod nohami: strk, beton, sneh, voda, les, trava, cesta */
  povrch(x, z, y) {
    const { net, land, pocasie } = this.h, a = pocasie.a || {}, p = land.t && land.at(x, z), k = net.near(x, z, 3.4), alt = y + this.h.alt(), sn = (a.pok || 0) > 0.25 && alt > (a.hr ?? 9999) - 60; if (p && y > p[0] + 0.22) return sn ? 'sneh' : 'beton'; if (k < 3.1) return 'strk'; if (this.h.nast(x, z)) return sn ? 'sneh' : 'beton'; if (sn) return 'sneh'; if (!p) return 'trava'; return p[2] > 120 ? 'voda' : p[3] > 110 ? 'les' : p[1] < 90 ? 'cesta' : 'trava';
  }
  /** jeden krok; a = sila, d = vzdialenosť, s = smer */
  krok1(typ, a, s = 0, beh = 0) {
    const { ruch, snd } = this.h; if (!this.c || this.c !== snd.c || !(a > 0.01)) return; const g = snd.g.priroda, u = 0.85 + R() * 0.3; if (typ === 'sneh') return this.sneh(a * SNEH, s, beh); a *= typ === 'voda' ? 0.8 : 1.8; const p = (t, f, q, v, l, k) => ruch.puk(g, t, f * u, q, v * a, l, k, s);
    if (typ === 'strk') { p('lowpass', 260, 0.8, 0.5, 0.07); for (let i = 0; i < 7; i++) p('bandpass', 1500 + R() * 2600, 2.5, 0.25 + R() * 0.4, 0.018 + R() * 0.03, R() * 0.13); }
    else if (typ === 'voda') { p('bandpass', 700, 0.7, 0.9, 0.16); p('highpass', 2200, 0.6, 0.4, 0.22, 0.05); }
    else if (typ === 'les' || typ === 'trava') { p('lowpass', 210, 0.8, 0.75, 0.08); for (let i = 0; i < (typ === 'les' ? 5 : 2); i++) p('highpass', 2300 + R() * 1500, 0.6, typ === 'les' ? 0.2 : 0.1, 0.05, R() * 0.12); if (typ === 'les' && R() < 0.08) p('bandpass', 1900, 2, 1, 0.02, 0.04); }
    else { p('lowpass', 420, 0.9, 0.7, 0.045); p('bandpass', 2100, 1.6, 0.35, 0.016); p('bandpass', 1500, 1.4, 0.2, 0.03, 0.07 + R() * 0.02); if (this.mokro > 0.2) p('highpass', 3000, 0.6, 0.25 * this.mokro, 0.09, 0.01); }
  }
  /** krok v snehu: mäkké došliapnutie a vŕzganie stláčaného snehu. Každý krok má inú výšku, dĺžku aj zrnitosť, v behu je kratší a ostrejší. */
  sneh(a, s = 0, beh = 0) {
    const { ruch, snd } = this.h; if (!snd.miesto(a, 0.3)) return; const c = this.c, t = c.currentTime, u = 0.8 + R() * 0.45, l = (beh ? 0.1 : 0.16) * (0.8 + R() * 0.4), n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = ruch.pan(snd.g.priroda), f0 = (beh ? 1150 : 880) * u, k = 4 + (R() * 4 | 0); p.daj(s, R() - 0.3);
    n.buffer = snd.buf; f.type = 'bandpass'; f.Q.value = 0.9 + R() * 0.7; f.frequency.setValueAtTime(f0, t); f.frequency.linearRampToValueAtTime(f0 * (1.3 + R() * 0.45), t + l); g.gain.setValueAtTime(0.0001, t); for (let i = 0; i < k; i++) g.gain.linearRampToValueAtTime(a * (0.4 + R() * 0.6), t + 0.012 + l * (i + R() * 0.7) / k); g.gain.exponentialRampToValueAtTime(0.0004, t + l + 0.07 + R() * 0.05);
    n.connect(f); f.connect(g); g.connect(p.n); n.start(t, R() * 5, l + 0.14); ruch.puk(snd.g.priroda, 'lowpass', 300 * u, 0.7, a * 0.55, 0.06, 0, s);
  }
  /** skok hráča pešo: dopad = 0 odraz, 1 dopad; sila okolo 1 (dopad z väčšej výšky viac). Povrch si zistí sám. */
  skok(dopad, sila = 1) {
    const { ruch, snd, peso } = this.h; if (!this.c || this.c !== snd.c) return; const q = peso(), typ = this.povrch(q.x, q.z, q.y), a = 0.2 * Math.max(0.4, Math.min(1.6, sila)), g = snd.g.priroda;
    if (!dopad) { this.krok1(typ, a * 0.8, 0, 1); if (typ !== 'sneh' && typ !== 'voda') ruch.puk(g, 'highpass', 2400 + R() * 800, 0.6, a * 0.35, 0.06); return; } // odraz: krátke odstrčenie podrážky
    this.krok1(typ, a * 1.2, -0.1); ruch.puk(g, 'lowpass', typ === 'beton' || typ === 'cesta' ? 190 : 130, 0.8, a * (typ === 'sneh' ? 1.1 : 1.4), 0.13, 0.01); ruch.puk(g, 'lowpass', 520, 0.7, a * 0.5, 0.05, 0.035 + R() * 0.02, 0.1); // obe nohy krátko po sebe a tlmený náraz tela
  }
  /** krok hráča pešo */
  krok0(beh) { const { peso } = this.h, p = peso(); this.krok1(this.povrch(p.x, p.z, p.y), beh ? 0.42 : 0.27, (this.noha = !this.noha) ? 0.12 : -0.12, beh); }

  /** prestavenie výhybky: motor, posun jazyka a dosadnutie zámku; d = vzdialenosť v m */
  vyhybka(d) {
    const { snd, ruch } = this.h; if (!snd.c || ruch.c !== snd.c) return snd.click(0.3); const c = snd.c, t = c.currentTime + 0.02, a = 0.12 + 0.7 / (1 + d / 45), g = c.createGain(), f = c.createBiquadFilter(), o = c.createOscillator(); f.type = 'lowpass'; f.frequency.value = 700 + 2600 / (1 + d / 60); o.setPeriodicWave(P.vlna(c, 47, 14)); o.frequency.setValueAtTime(60, t); o.frequency.exponentialRampToValueAtTime(155, t + 0.25); o.frequency.setValueAtTime(155, t + 1.35); o.frequency.exponentialRampToValueAtTime(70, t + 1.6); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(a * 0.22, t + 0.12); g.gain.setValueAtTime(a * 0.22, t + 1.35); g.gain.linearRampToValueAtTime(0.0001, t + 1.62); o.connect(f); f.connect(g); g.connect(snd.g.okolie); o.start(t); o.stop(t + 1.7);
    ruch.ocel(snd.g.okolie, a * 0.5, 0.9, 0.2); ruch.ocel(snd.g.okolie, a, 0.7, 1.4); ruch.ocel(snd.g.okolie, a * 0.6, 1.3, 1.52);
  }
  /** kostolný zvon: a = sila, v = výška Hz */
  zvon(a, v, s, z, kedy = 0) { const { snd } = this.h, c = snd.c, t = c.currentTime + 0.05 + kedy, p = P.smerovac(c, snd.g.okolie, snd.sluch); p.daj(s, z); for (const [k, b, l] of [[0.5, 0.35, 5.5], [1, 0.6, 4], [1.19, 0.4, 3.2], [1.5, 0.25, 2.4], [2, 0.5, 2.2], [2.66, 0.18, 1.2], [4.1, 0.1, 0.5]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = v * k; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(a * b, t + 0.012); g.gain.exponentialRampToValueAtTime(a * b * 0.002, t + l); o.connect(g); g.connect(p.n); o.start(t); o.stop(t + l + 0.05); } }
  /** nezrozumiteľná reč vo vysielačke tímu */
  vysielacka(a, s) { const { ruch, snd } = this.h, g = snd.g.okolie; ruch.puk(g, 'bandpass', 2000, 0.9, a * 0.7, 0.06, 0, s); let t = 0.12; const n = 5 + (R() * 7 | 0); for (let i = 0; i < n; i++) { const l = 0.07 + R() * 0.09; ruch.puk(g, 'bandpass', 600 + R() * 1300, 5, a * (0.7 + R() * 0.7), l * 1.6, t, s); t += l + (R() < 0.2 ? 0.14 : 0.02); } ruch.puk(g, 'bandpass', 2000, 0.9, a * 0.6, 0.09, t + 0.05, s); }
  stekot(q, a) { const h = this.h.ruch.hlasy; if (h) h.ozvi(q, 'pes', a); }

  /** zľaknutý výkrik človeka, ktorý uskočí z koľaje */
  vykrik(a, s, z) { const { snd } = this.h, c = snd.c, t = c.currentTime + 0.05, p = P.smerovac(c, snd.g.okolie, snd.sluch), o = c.createOscillator(), g = c.createGain(); p.daj(s, z); o.setPeriodicWave(P.vlna(c, 141, 16, 0.8)); o.frequency.setValueAtTime(190, t); o.frequency.exponentialRampToValueAtTime(330, t + 0.09); o.frequency.exponentialRampToValueAtTime(235, t + 0.42); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(a, t + 0.04); g.gain.setValueAtTime(a, t + 0.22); g.gain.linearRampToValueAtTime(0.0001, t + 0.44); for (const [f, q, k] of [[720, 5, 1], [1250, 7, 0.6], [2600, 6, 0.2]]) { const b = c.createBiquadFilter(), m = c.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; m.gain.value = k; o.connect(b); b.connect(m); m.connect(g); } g.connect(p.n); o.start(t); o.stop(t + 0.46); }

  // ---------------------------------------------------------------- každý snímok
  krok(dt) {
    const { snd, ruch } = this.h; if (!snd.c || snd.mute || snd.c.state !== 'running' || ruch.c !== snd.c) return; if (this.c !== snd.c) this.stavba(); this.t += dt; const c = this.c, t = c.currentTime, set = (p, x, k = 0.12) => P.nastav(p, x, t, k, t), tick = this.t - this.tO > 0.25;
    this.mokro = (this.h.pocasie.a || {}).dazd || 0; this.zasah(dt, set, tick); this.stierace(set); if (tick) { this.tO = this.t; this.okolie(set); } this.zvony(); const p = this.h.peso(), S = this.h.S;
    if (p.on && !p.vo && S.run && Math.abs(S.v) < 0.05) { const [s, d] = ruch.smer(this.h.loko); if (d < 16 && (this.dTik -= dt) < 0) { this.dTik = 0.5 + R() * 3.5; ruch.puk(snd.g.lok, 'bandpass', 2300 + R() * 2600, 9, 0.5 / (1 + d / 4), 0.03, 0, s); } } // chladnúci kov
  }
  /** kroky ľudí z tímu a peších hráčov okolo; kľúč je objekt postavy */
  nohy(o, x, z, y, v, dt) { const [s, d] = this.h.ruch.smer({ x, z }); if (d > 22 || v < 0.4) return; const k = (this.kr.get(o) || 0) - dt * v; if (k > 0) { this.kr.set(o, k); return; } if (this.kr.size > 60) this.kr.clear(); this.kr.set(o, 0.72); this.krok1(this.povrch(x, z, y), 0.3 / (1 + (d / 4) ** 1.3) * (this.h.dnu() ? 0.35 : 1), s); }
  zasah(dt, set, tick) {
    const { zasah: Z, odprac: O, ruch, snd, peso } = this.h, n = this.n, vn = this.h.dnu() ? 0.55 : 1, A = Z.G && Z.A; let si = 0, au = 0, vo = 0, oh = 0;
    if (A) {
      const ide = A.g && A.S && A.k > 0.01 && A.k < 0.985, pos = A.g ? A.g.position : A, [s, d0, f] = ruch.smer(pos), pri = Z.faza === 'prichod' || Z.faza === 'nastup';
      // tím počuť skôr, než ho vidno: na začiatku znie z diaľky, približuje sa a pred vlakom stíchne
      const dal = pri ? Math.max(0, 1 - Z.t / 7) : Z.faza === 'odchod' && A.kam === 0 ? Math.min(1, 1 - A.k) * 0.8 : 0, d = d0 + dal * 420, sir = Z.tim !== 'colnici' && ((Z.faza === 'prichod' && Z.t < 9) || (Z.faza === 'odchod' && A.kam === 0 && Z.tim === 'zachranka'));
      si = sir ? 0.42 * vn / (1 + (d / 45) ** 1.25) : 0; const dop = pri ? 1.035 : 0.975, T = this.t; let F; if (Z.tim === 'hasici') F = T % 1.5 < 0.75 ? 435 : 580; else if (Z.tim === 'zachranka') F = T % 0.9 < 0.45 ? 700 : 930; else { const k = T % 4.4 / 4.4; F = 620 + 760 * (k < 0.35 ? k / 0.35 : 1 - (k - 0.35) / 0.65); }
      if (sir) { set(n.si.a, F * dop, Z.tim === 'policia' ? 0.05 : 0.012); set(n.si.b, F * dop * 1.006, Z.tim === 'policia' ? 0.05 : 0.012); set(n.si.l, 700 + 4200 / (1 + d / 80), 0.2); } if (tick) { n.siP.daj(s, f, 0.15); n.auP.daj(s, f, 0.15); }
      au = (ide ? 0.5 : 0.22) * vn / (1 + (d0 / 13) ** 1.4); if (tick) { set(n.au.f, Z.tim === 'hasici' ? (ide ? 11 : 5.5) : ide ? 16 : 7.5, 0.4); set(n.au.l, ide ? 620 : 330, 0.4); }
      if (Z.faza === 'pracuje' && (this.dVys -= dt) < 0) { this.dVys = 7 + R() * 14; if (d0 < 60) this.vysielacka(0.2 * vn / (1 + d0 / 12), s); }
      if (Z.pes && Z.faza !== 'odchod' && (this.dPes -= dt) < 0) { this.dPes = 30 + R() * 40; this.stekot(Z.pes, 1); }
      for (const q of Z.L) if (!q.hotovy && !q.voz && q.g.visible) this.nohy(q, q.x, q.z, q.y, Math.abs(q.v || 0), dt);
    }
    ruch.jasot = A && Z.scenar === 'vip' && Z.namieste ? 1.5 / (1 + ruch.smer(A)[1] / 40) : 0; // fanúšikovia
    const V = Z.vrak, ho = V ? Math.max(0, 1 - (V.postup || 0)) : Z.G && Z.k === 'dym' ? (Z.hasia ? Math.max(0, 1 - Z.postup * 1.35) : 1) : 0, M = V ? V.m : ho || Z.hasia ? (this.oM = tick || !this.oM ? (([x, , z]) => ({ x, z }))(Z.ohnisko().P) : this.oM) : null;
    if (M) { const [s, d, f] = ruch.smer(M), b = vn / (1 + (d / 14) ** 1.4); if (tick) n.voP.daj(s, f, 0.15); vo = (V ? V.ide : Z.hasia) ? b : 0; oh = ho > 0.3 ? b * ho : 0; if (oh && R() < dt * 16 * ho) ruch.puk(snd.g.okolie, 'bandpass', 900 + R() * 3200, 2.5, oh * (0.25 + R() * 0.6), 0.012 + R() * 0.04, 0, s); }
    if (V) for (const q of V.C) this.nohy(q, q.x, q.z, q.y, Math.abs(q.v || 0), dt); { const p = this.h.chodec && this.h.chodec(); if (p && !p.skry && p.x !== undefined) { this.nohy(p, p.x, p.z, p.y, Math.abs(p.v || 0), dt); if (Math.abs(p.v || 0) > 3 && this.krical !== p) { this.krical = p; const [s, d, f] = ruch.smer(p); if (d < 90) this.vykrik(0.32 * vn / (1 + d / 14), s, f); } } } for (const g of this.h.pesi()) this.nohy(g, g.x, g.z, g.y, g.w > 0.4 ? 1.7 : 0, dt);
    // pes na dvore zašteká, keď vlak ide pomaly alebo stojí
    if (tick && (this.dDv = (this.dDv ?? 12) - 0.25) < 0) { this.dDv = 120 + R() * 200; const B = ruch.h.world.buildings, c = this.h.cam.position, L = Math.abs(ruch.rychlost()) < 25 ? B.filter((q) => { const d = Math.hypot(q.c[0] - c.x, q.c[1] - c.z); return d > 25 && d < 130; }) : []; if (L.length > 2) { const q = L[R() * L.length | 0]; this.stekot({ x: q.c[0], z: q.c[1] }, 0.8); } }
    // žeriav a čata pri koľaji
    let ze = 0, br = 0; const T = O.Z; if (O.robi) { const [s, d, f] = ruch.smer(T ? T.position : this.h.loko), b = vn / (1 + (d / 20) ** 1.3); if (tick) n.zeP.daj(s, f, 0.15); if (T) { const w = Math.abs(O.vez.rotation.y - (this.vr ?? O.vez.rotation.y)) + Math.abs(O.hak.position.y - (this.hy ?? O.hak.position.y)) * 0.6; this.vr = O.vez.rotation.y; this.hy = O.hak.position.y; this.pz = (this.pz || 0) + (Math.min(1, w / Math.max(dt, 1e-3) * 2.2) - (this.pz || 0)) * Math.min(1, dt * 6); ze = b * (0.16 + this.pz * 0.34); set(n.ze.f, 84 + this.pz * 46, 0.15); }
      if (O.robi === 3) { const q = this.t % 9; br = q < 3.2 ? b * (0.5 + 0.5 * Math.sin(this.t * 31)) * 0.5 : 0; if (q > 4 && (this.dNar -= dt) < 0) { this.dNar = q > 7 ? 0.09 : 0.62 + R() * 0.2; if (q > 7) ruch.puk(snd.g.okolie, 'bandpass', 1500, 3, b * 0.5, 0.05, 0, s); else ruch.ocel(snd.g.okolie, b * 0.5, 1.5, 0, s); } } else if (T && (this.dNar -= dt) < 0) { this.dNar = 2.5 + R() * 5; for (let i = 0; i < 3; i++) ruch.ocel(snd.g.okolie, b * (0.25 + R() * 0.3), 0.45 + R() * 0.5, i * 0.16 * R(), s); } }
    set(n.si.g, si, 0.15); set(n.au.g, au, 0.3); set(n.vo1.g, vo * 0.5); set(n.vo2.g, vo * 0.55); set(n.oh.g, oh * (0.38 + R() * 0.22), 0.08); set(n.ze.g, ze); set(n.bru.g, br, 0.03);
  }
  /** motorček, zotieranie po mokrom skle a drhnutie po suchom */
  stierace(set) {
    const w = this.h.stier(), n = this.n, S = this.h.S, f = w ? w.faza : 0, ide = w && S.run && S.view === 0 && !this.h.vozen() && f !== this.fz && (S.stier || w.ost > 0 || f > 0.02) ? 1 : 0, r = Math.abs(Math.sin(f)), m = w ? med(Math.max(w.mokro || 0, w.zas || 0) * 1.6, 0, 1) : 0, ry = S.stier === 2 || (w && w.ost > 0) ? 1 : 0; if (ide && Math.floor(f / Math.PI) !== Math.floor((this.fz || 0) / Math.PI)) { this.h.snd.hit(0.045, 90); this.h.ruch.puk(this.h.snd.g.lok, 'bandpass', 700, 1.5, 0.12, 0.05); } if (ide && m < 0.25) { const k = f % Math.PI; if (this.skr !== (k < 0.45) && k < 0.45) this.skripot(0.085 * (1 - m * 4), ry); this.skr = k < 0.45; } this.fz = f;
    set(n.stM.g, ide * (0.02 + 0.012 * ry), 0.08); set(n.stM.f, 70 + ry * 42 + r * 5, 0.1); set(n.stS.g, ide * r * (0.03 + m * 0.07) * (1 + ry * 0.4), 0.05); set(n.stS.f, 1200 + r * 700 + ry * 300, 0.05); set(n.stD.g, ide * (m < 0.25 ? (1 - m * 4) * (0.25 + r * 0.75) * (0.048 + R() * 0.02) : 0), 0.04); if (ide) { const u = 1 + (R() - 0.5) * 0.09; set(n.stD.f, (640 + r * 360) * u, 0.02); set(n.stD.f2, (1290 + r * 720) * u, 0.02); }
  }
  /** guma sa na suchom skle po obrátení zadrhne: zapíska smerom nahor a krátko drkotá */
  skripot(a, ry) {
    const { snd, ruch } = this.h, c = snd.c, t = c.currentTime + 0.01, l = ry ? 0.16 : 0.27, g = c.createGain(), b = c.createBiquadFilter(), v = 0.92 + R() * 0.16; b.type = 'bandpass'; b.frequency.value = 2100; b.Q.value = 0.7; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(a, t + 0.03); g.gain.linearRampToValueAtTime(a * 0.5, t + l * 0.6); g.gain.linearRampToValueAtTime(0.0001, t + l); b.connect(g); g.connect(snd.g.lok);
    for (const [k, z] of [[1, 0.8], [2.02, 0.5], [3.05, 0.25]]) { const o = c.createOscillator(), q = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(1050 * k * v, t); o.frequency.exponentialRampToValueAtTime(1720 * k * v, t + l * 0.45); o.frequency.exponentialRampToValueAtTime(1380 * k * v, t + l); q.gain.value = z; o.connect(q); q.connect(b); o.start(t); o.stop(t + l + 0.02); }
    for (let i = 0; i < 6; i++) ruch.puk(snd.g.lok, 'bandpass', 900 + R() * 500, 3, a * 1.6, 0.02, l * 0.7 + i * 0.034);
  }
  /** voda a trolej okolo kamery */
  okolie(set) {
    const { cam, land, net, ruch, S, pocasie } = this.h, n = this.n, p = cam.position, dnu = this.h.dnu(), tu = this.h.tunel(); if ((this.vody = (this.vody + 1) % 3) === 0 && land.t) { let b = null; for (const [r, k] of [[0, 1], [9, 8], [20, 10], [38, 12]]) { for (let i = 0; i < k; i++) { const a = i / k * 6.283, x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r, q = land.at(x, z); if (q && q[2] > 130) { const h = Math.max(0, p.y - q[0]), d = Math.hypot(r, h); if (!b || d < b[1]) b = [{ x, z }, d]; } } if (b) break; } this.vd = b; }
    let v = 0; if (this.vd && !tu) { const [s, , f] = ruch.smer(this.vd[0]); n.riP.daj(this.vd[1] < 4 ? 0 : s, f, 0.4); v = (dnu ? 0.3 : 1) / (1 + (this.vd[1] / 11) ** 1.6) * med(1 - Math.abs(ruch.rychlost()) / 60, 0, 1) * ((pocasie.a || {}).pok > 0.8 && pocasie.rok() === 'zima' ? 0.6 : 1); } set(n.ri1.g, v * 0.32 * (0.85 + R() * 0.3), 0.5); set(n.ri2.g, v * 0.1 * (0.7 + R() * 0.6), 0.4);
    // striedavá trolej 25 kV jemne bzučí, vo vlhku viac; v kabíne ju nepočuť
    let e = 0; if (!dnu && !tu && S.run) { const q = net.around(p.x, p.z, 10).some((s) => net.edges[s[0]] && net.edges[s[0]].nap === 2); e = q ? med(1 - Math.abs(ruch.rychlost()) / 25, 0, 1) * (0.5 + this.mokro) : 0; } set(n.tr.g, e * 0.011, 0.6); set(n.trS.g, e * 0.012 * (0.6 + R() * 0.8), 0.2);
  }
  /** celá hodina odbije v najbližšom kostole, na poludnie zvoní dlhšie */
  zvony() {
    const h = this.h.sky.hour; if (h === undefined) return; const c = Math.floor(h), b = this.hod; this.hod = c; if (b === null || c !== (b + 1) % 24 || !this.h.S.run) return; const { cam, ruch } = this.h, dnu = this.h.dnu() ? 0.35 : 1; let n = null; for (const [x, z] of ZVONY.values()) { const d = Math.hypot(x - cam.position.x, z - cam.position.z); if (d < 1600 && (!n || d < n[1])) n = [{ x, z }, d]; } if (!n) return;
    const [s, d, f] = ruch.smer(n[0]), a = 0.2 * dnu / (1 + (d / 260) ** 1.4), v = 330 + (Math.abs(Math.round(n[0].x * 7 + n[0].z)) % 9) * 22, k = c % 12 || 12; for (let i = 0; i < k; i++) this.zvon(a, v, s, f, i * 1.9); if (c === 12 || c === 18) for (let i = 0; i < 22; i++) this.zvon(a * 0.8, i % 2 ? v * 1.26 : v * 1.06, s, f, k * 1.9 + 1.5 + i * 0.95);
  }
}
