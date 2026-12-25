// Zvuky rušňa počítané vo Web Audio (bez nahrávok): ventilátory, transformátor, trakcia, stýkače, kompresor, valenie, vzduch, húkačka.
/** skupiny zvukov, ktorých hlasitosť sa dá nastaviť zvlášť (hlas číta prehliadač, nejde cez Web Audio) */
export const ZVUKY = { lok: 'Rušeň a motory', jazda: 'Kolesá a koľaje', huk: 'Húkačka', dvere: 'Dvere vo vlaku', okolie: 'Priecestia a dážď', upoz: 'Upozornenia', radio: 'Šum vysielačky', hlas: 'Hlas výpravcu' };
export class Sound {
  constructor() { this.vol = 0.7; this.sk = Object.fromEntries(Object.keys(ZVUKY).map((k) => [k, 1])); }
  setSk(k, v) { this.sk[k] = v; if (this.c && this.g[k]) this.g[k].gain.setTargetAtTime(v, this.c.currentTime, 0.04); }
  /** krátka ukážka skupiny, aj keď je hra pozastavená v menu */
  ukazka(k, potom) {
    if (!this.c) this.start(); if (!this.c) return; this.mute = false; this.c.resume(); clearTimeout(this.uk); ({ lok: () => { this.click(0.5); this.puff(0.3, 0.7); }, jazda: () => { this.hit(0.6); setTimeout(() => this.hit(0.6), 160); }, huk: () => { this.horn(true); setTimeout(() => this.horn(false), 500); }, dvere: () => this.dvere(1, 1), okolie: () => { this.bell(0.8); setTimeout(() => this.bell(0.8), 500); }, upoz: () => this.beep(880, 0.25), radio: () => this.radio(0.7) }[k] || (() => {}))(); this.uk = setTimeout(potom, 1100);
  }
  /** pri každom štarte sa zvuk postaví nanovo: nový výstup sa napojí na práve používané reproduktory alebo slúchadlá */
  start() {
    if (this.c) { const o = this.c; this.c = null; try { o.close(); } catch (e) { /* už zatvorený */ } }
    this.mute = false; this.h = null; this.n = 0;
    const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    if (!this.on) { this.on = true; const w = () => { if (this.c && !this.mute && this.c.state !== 'running') this.c.resume(); }; addEventListener('pointerdown', w); addEventListener('keydown', w); addEventListener('focus', w); document.addEventListener('visibilitychange', w); try { navigator.mediaDevices.addEventListener('devicechange', () => { if (this.c && !this.mute) this.start(); }); } catch (e) { /* staršie prehliadače */ } }
    const c = this.c = new A(), out = this.out = c.createGain(); out.gain.value = this.vol * 1.25; const lim = c.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 8; out.connect(lim); lim.connect(c.destination); this.g = {}; for (const k in ZVUKY) { const q = this.g[k] = c.createGain(); q.gain.value = this.sk[k]; q.connect(out); } const an = this.an = c.createAnalyser(); an.fftSize = 1024; lim.connect(an); this.ab = new Float32Array(1024); c.resume();
    const n = c.sampleRate * 3, buf = this.buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0); let b = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = b * 0.97 + w * 0.03; d[i] = b * 3 + w * 0.25; }
    const noise = (type, f, q, sk = 'jazda') => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(this.g[sk]); s.start(0, Math.random() * 2); return { fl, g }; };
    const mf = this.mf = c.createBiquadFilter(); mf.type = 'lowpass'; mf.frequency.value = 1800; mf.connect(this.g.lok);
    const osc = (t, f) => { const o = c.createOscillator(), g = c.createGain(); o.type = t; o.frequency.value = f; g.gain.value = 0; o.connect(g); g.connect(mf); o.start(); return { o, g }; };
    this.roll = noise('lowpass', 300, 0.5); this.rum = noise('bandpass', 520, 0.6); this.hiss = noise('bandpass', 1400, 0.6); this.air = noise('highpass', 2500, 0.5, 'lok'); this.squeal = noise('bandpass', 2600, 10);
    this.mimo = noise('bandpass', 420, 0.5); this.mimo2 = noise('bandpass', 1500, 0.7); this.dazd = noise('highpass', 1700, 0.4, 'okolie'); this.vent = noise('bandpass', 620, 0.8, 'lok'); this.vent2 = noise('bandpass', 1250, 1.6, 'lok'); this.hum = osc('sawtooth', 100); this.hum2 = osc('triangle', 300); this.m1 = osc('sawtooth', 120); this.m2 = osc('triangle', 240); this.fan = osc('triangle', 196); this.comp = osc('square', 47);
    // naftový motor: zapaľovanie valcov, spodné dunenie a pískanie turbodúchadla
    const df = this.df = c.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 260; df.Q.value = 0.9; df.connect(this.g.lok); const dv = (t, f) => { const o = c.createOscillator(), g = c.createGain(); o.type = t; o.frequency.value = f; g.gain.value = 0; o.connect(g); g.connect(df); o.start(); return { o, g }; }; this.d1 = dv('sawtooth', 48); this.d2 = dv('square', 24); this.d3 = dv('sawtooth', 49); this.dn = noise('bandpass', 170, 0.8, 'lok'); this.dl = c.createOscillator(); this.dl.type = 'sawtooth'; this.dl.frequency.value = 24; this.dlg = c.createGain(); this.dlg.gain.value = 0; this.dl.connect(this.dlg); this.dlg.connect(this.dn.g.gain); this.dl.start(); this.tur = osc('sine', 1500);
  }
  pause(on) { this.mute = on; if (this.c) { if (on) this.c.suspend(); else this.c.resume(); } }
  set(v) { this.vol = v; if (this.c) this.out.gain.setTargetAtTime(v * 1.25, this.c.currentTime, 0.05); }
  /** hlasitosť, ktorá práve odchádza do reproduktorov (0–1) */
  level() { if (!this.c) return 0; this.an.getFloatTimeDomainData(this.ab); let s = 0; for (const v of this.ab) s += v * v; return Math.sqrt(s / this.ab.length); }
  /** krátka skúška: dva tóny a húkačka */
  test() { this.start(); if (!this.c) return; const c = this.c; [660, 880].forEach((f, i) => { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + 0.05 + i * 0.25; o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.4, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.24); o.connect(g); g.connect(this.out); o.start(t); o.stop(t + 0.26); }); setTimeout(() => this.horn(true), 600); setTimeout(() => this.horn(false), 1300); }

  update(kmh, load, brake, inside, o = {}) {
    if (!this.c || !Number.isFinite(kmh + load + brake)) return;
    if (this.c.state !== 'running' && !this.mute) this.c.resume();
    if (++this.n % 30 === 0) { this.an.getFloatTimeDomainData(this.ab); if (!Number.isFinite(this.ab[0])) { this.start(); return; } }
    if (this.n % 3) return; // parametre stačí meniť 20-krát za sekundu
    const t = this.c.currentTime, v = Math.min(260, Math.abs(kmh)), S = (p, x, k = 0.12) => p.setTargetAtTime(x, t, k), q = inside ? 0.8 : 1, near = inside || !o.far ? 1 : o.far, r = Math.min(1, v / 100);
    S(this.roll.g.gain, r * 0.55 * q * near); S(this.roll.fl.frequency, 220 + v * (inside ? 6 : 12)); S(this.rum.g.gain, r * 0.42 * q * near); S(this.rum.fl.frequency, 380 + v * 4);
    { const a = o.ai, k = a ? Math.min(1, a.v / 33) * Math.min(1, 14 / Math.max(6, a.d)) ** 1.3 * (inside ? 0.7 : 1) : 0; S(this.mimo.g.gain, k * 1.1, 0.1); S(this.mimo2.g.gain, k * 0.45, 0.1); if (a) S(this.mimo.fl.frequency, 300 + a.v * 9); }
    S(this.dazd.g.gain, (o.dazd || 0) * 0.3 * (1 + r * 0.6), 0.8); S(this.hiss.g.gain, Math.min(1, v / 150) ** 2 * (inside ? 0.22 : 0.35) * near);
    // ventilátory bežia stále, s ťahom silnejšie; v strojovni sú najhlasnejšie
    const ds = o.ot > 0 || o.otm > 1, lk0 = o.lok ?? 1, lk = ds ? lk0 * 0.35 : lk0; { const z = ds ? Math.min(1.1, o.ot / o.otm) : 0, a = ds && o.ot > 60 ? (0.1 + z * 0.2 + load * 0.14) * lk0 * (o.room ? 2 : inside ? 0.8 : 1.2) * near : 0, f = Math.max(6, (o.ot || 0) / 60 * 6); S(this.d1.g.gain, a, 0.2); S(this.d3.g.gain, a * 0.7, 0.2); S(this.d2.g.gain, a * 0.8, 0.2); S(this.d1.o.frequency, f, 0.15); S(this.d3.o.frequency, f * 1.013, 0.15); S(this.d2.o.frequency, f / 2, 0.15); S(this.df.frequency, 170 + z * 330 + load * 420, 0.3); S(this.dn.g.gain, a * 0.9, 0.2); S(this.dlg.gain, a * 0.8, 0.2); S(this.dl.frequency, f / 2, 0.15); S(this.tur.g.gain, a * load * 0.05, 0.6); S(this.tur.o.frequency, 1100 + z * 2100, 0.9); }
    const vt = (0.13 * (0.35 + 0.65 * lk) + load * 0.2 * lk) * (o.room ? 2.2 : 1) * near; S(this.vent.g.gain, vt, 0.5); S(this.vent2.g.gain, vt * 0.55, 0.5); S(this.vent2.fl.frequency, 1050 + load * 500, 0.7); S(this.fan.g.gain, (0.02 + load * 0.03) * near); S(this.fan.o.frequency, 186 + load * 60, 0.8);
    S(this.hum.g.gain, (0.012 + load * 0.03) * near * lk); S(this.hum2.g.gain, (0.014 + load * 0.03) * near * lk);
    S(this.m1.g.gain, (v > 0.3 ? 0.012 + load * 0.075 : load * 0.03) * near * lk); S(this.m1.o.frequency, 70 + v * 7.2); S(this.m2.g.gain, (v > 1 ? 0.012 + load * 0.06 : 0) * near * lk); S(this.m2.o.frequency, 140 + v * 13.5);
    S(this.squeal.g.gain, brake > 0.1 && v > 1 && v < 30 ? brake * 0.3 * (1 - v / 30) * near : 0);
    // kompresor: po brzdení doplní vzduch
    this.tank = Math.min(1, Math.max(0, (this.tank ?? 0.72) - brake * 0.0016 - 0.00012)); if (this.tank < 0.7) this.cr = 1; if (this.cr) { this.tank += 0.0011; if (this.tank >= 0.98) { this.cr = 0; this.puff(0.2, 0.9); } } S(this.comp.g.gain, this.cr ? 0.05 * lk * (o.room ? 1.8 : 1) * near : 0, 0.3); S(this.comp.o.frequency, this.cr ? 47 : 20, 0.4);
  }
  hit(vol, f = 95) { if (!this.c || !(vol > 0.004)) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; fl.type = 'lowpass'; fl.frequency.value = f * 7; g.gain.setValueAtTime(vol * 1.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.13); s.connect(fl); fl.connect(g); g.connect(this.g.jazda); s.start(t, Math.random() * 2, 0.2); }
  /** stýkač odporovej regulácie: suché cvaknutie zo strojovne */
  click(v = 0.4) { if (!this.c) return; const c = this.c, t = c.currentTime; for (const [d, f, a] of [[0, 1700, 1], [0.035, 900, 0.7]]) { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = 1.4; g.gain.setValueAtTime(v * a * 2.2, t + d); g.gain.exponentialRampToValueAtTime(0.001, t + d + 0.05); s.connect(fl); fl.connect(g); g.connect(this.g.lok); s.start(t + d, Math.random() * 2, 0.07); } }
  /** posuvné dvere: zasyčanie vzduchu, šúchanie krídla a dosadnutie */
  dvere(otvara, v) {
    if (!this.c || !(v > 0.02)) return; const c = this.c, t = c.currentTime, L = otvara ? 0.5 : 0.68, sum = (type, f0, f1, q, a, t0, l) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t + t0); fl.frequency.exponentialRampToValueAtTime(f1, t + t0 + l); g.gain.setValueAtTime(0.0001, t + t0); g.gain.linearRampToValueAtTime(a * v, t + t0 + Math.min(0.04, l / 3)); g.gain.exponentialRampToValueAtTime(0.0005, t + t0 + l); s.connect(fl); fl.connect(g); g.connect(this.g.dvere); s.start(t + t0, Math.random() * 1.5, l + 0.02); };
    sum('highpass', 3200, 2200, 0.5, 0.75, 0, 0.3); sum('bandpass', otvara ? 500 : 800, otvara ? 850 : 420, 1.1, 0.8, 0.05, L); sum('lowpass', 260, 120, 0.7, 2.2, L, 0.16); sum('bandpass', 1900, 1300, 2, 0.8, L, 0.05);
  }
  puff(vol, len) { if (!this.c) return; const g = this.air.g.gain, t = this.c.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(vol * 1.6, t); g.exponentialRampToValueAtTime(0.0001, t + len); }
  radio(len) { if (!this.c) return; const c = this.c, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; f.type = 'bandpass'; f.frequency.value = 1900; f.Q.value = 0.9; g.gain.setValueAtTime(0.16, t); g.gain.setValueAtTime(0.05, t + 0.06); g.gain.setValueAtTime(0.16, t + len - 0.05); g.gain.setValueAtTime(0, t + len); s.connect(f); f.connect(g); g.connect(this.g.radio); s.start(t, Math.random(), len + 0.05); }
  /** náraz vlakov: dunenie, trhanie plechu a sypanie skla */
  naraz(sila) { if (!this.c) return; const c = this.c, t = c.currentTime, out = this.g.jazda; for (const [ty, f, q, a, d, l] of [['lowpass', 160, 0.7, 2.6, 0, 1.6], ['bandpass', 700, 1.2, 1.1, 0.03, 1.1], ['bandpass', 2300, 3, 0.7, 0.12, 1.4], ['highpass', 4200, 0.7, 0.35, 0.25, 1.8]]) { const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; s.loop = true; fl.type = ty; fl.frequency.setValueAtTime(f, t + d); fl.frequency.exponentialRampToValueAtTime(f * 0.45, t + d + l); fl.Q.value = q; g.gain.setValueAtTime(0.0001, t + d); g.gain.exponentialRampToValueAtTime(a * (0.35 + sila * 0.65), t + d + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + d + l); s.connect(fl); fl.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + d + l + 0.1); } for (let i = 1; i < 5; i++) setTimeout(() => this.hit(0.9 * sila, 55), i * 230 + Math.random() * 120); }
  beep(f = 1000, len = 0.12, v = 0.16) { if (!this.c) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(0, t + len); o.connect(g); g.connect(this.g.upoz); o.start(t); o.stop(t + len + 0.02); }
  /** píšťalka výpravcu */
  pistala() { if (!this.c) return; const c = this.c, t = c.currentTime, o = c.createOscillator(), l = c.createOscillator(), lg = c.createGain(), g = c.createGain(); o.type = 'sine'; o.frequency.value = 2650; l.type = 'square'; l.frequency.value = 34; lg.gain.value = 170; l.connect(lg); lg.connect(o.frequency); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.04); g.gain.setValueAtTime(0.16, t + 0.75); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.95); o.connect(g); g.connect(this.g.upoz); o.start(t); l.start(t); o.stop(t + 1); l.stop(t + 1); }
  bell(v) { if (!this.c) return; const c = this.c, t = c.currentTime; for (const [f, a] of [[1180, 1], [2790, 0.4]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; g.gain.setValueAtTime(v * a * 0.35, t); g.gain.exponentialRampToValueAtTime(0.0005, t + 0.45); o.connect(g); g.connect(this.g.okolie); o.start(t); o.stop(t + 0.5); } }
  horn(on) {
    if (!this.c) return; const c = this.c, t = c.currentTime;
    if (on && !this.h) { const g = c.createGain(), f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 900; f.Q.value = 0.4; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.4, t + 0.07); f.connect(g); g.connect(this.g.huk); const o = [370, 372.5, 440].map((x) => { const q = c.createOscillator(); q.type = 'sawtooth'; q.frequency.value = x; q.connect(f); q.start(); return q; }); this.h = { g, o }; }
    if (!on && this.h) { const { g, o } = this.h; g.gain.setTargetAtTime(0, t, 0.05); o.forEach((q) => { try { q.stop(t + 0.4); } catch (e) { /* zvuk medzitým postavený nanovo */ } }); this.h = null; }
  }
}
