// Zvuky sveta okolo vlaku: most, oblúk, odrazy od stien, spriahadlá, príroda, počasie, ľudia v stanici, ostatné vlaky, zberač, vozeň a hala depa.
// Všetko sa počíta vo Web Audio bez nahrávok. Stav sveta sa zisťuje 4-krát za sekundu, drahé podklady vzniknú až pri prvom použití.
import { BrzdyZvuk } from './brzdy-zvuk.js';
import { kupa } from './kupa-zvuk.js';
import { Ozvena } from './ozvena.js';
import { StanicaZvuky } from './stanica-zvuky.js';
import { NocneZvuky } from './nocne-zvuky.js';
import * as P from './priestor.js';
import { hlas } from './hlasy.js';
import { huk } from './hukacka.js';
import { VYPNUTE } from './hlasy-zvierat.js';
const C = new Map(), raz = (k, f) => { if (!C.has(k)) C.set(k, f()); return C.get(k); };
const R = Math.random, med = (v, a, b) => Math.max(a, Math.min(b, v));
/** vrava v stanici: niekoľko hlasov, ktoré hovoria slabiky bez slov; slučka 9 s */
export const vrava = (c) => raz('vr', () => {
  const sr = 16000, n = sr * 9, B = c.createBuffer(2, n, sr), S = [[700, 1150], [320, 2100], [450, 900], [500, 1700], [300, 800], [600, 1400]];
  for (let h = 0; h < 11; h++) {
    const f0 = h % 2 ? 175 + R() * 55 : 98 + R() * 38, pan = R(), L = B.getChannelData(0), Q = B.getChannelData(1), a = 0.35 + R() * 0.65; let i = 0, ph = 0, y1 = 0, y2 = 0, z1 = 0, z2 = 0;
    while (i < n) { const pauza = R() < 0.16, d = Math.round(sr * (pauza ? 0.35 + R() * 1.1 : 0.09 + R() * 0.13)), [F1, F2] = S[R() * S.length | 0], r1 = Math.exp(-Math.PI * 90 / sr), r2 = Math.exp(-Math.PI * 140 / sr), a1 = 2 * r1 * Math.cos(6.2832 * F1 / sr), a2 = 2 * r2 * Math.cos(6.2832 * F2 / sr), f = f0 * (0.88 + R() * 0.28);
      for (let k = 0; k < d && i < n; k++, i++) { ph += f / sr; let x = 0; if (ph >= 1) { ph -= 1; x = 1; } x = pauza ? 0 : (x + (R() - 0.5) * 0.06) * Math.sin(Math.PI * k / d); const y = x + a1 * y1 - r1 * r1 * y2; y2 = y1; y1 = y; const z = x + a2 * z1 - r2 * r2 * z2; z2 = z1; z1 = z; const v = (y * 0.05 + z * 0.028) * a * Math.min(1, i / 2000, (n - i) / 2000); L[i] += v * (1 - pan * 0.8); Q[i] += v * (0.2 + pan * 0.8); } }
  }
  return B;
});
/** kvapky na plechovej streche: stovky krátkych ťuknutí v slučke */
export const kvapky = (c) => raz('kv', () => { const sr = 22050, n = sr * 5, B = c.createBuffer(2, n, sr); for (let k = 0; k < 2; k++) { const d = B.getChannelData(k); for (let j = 0; j < 1500; j++) { const i0 = R() * n | 0, f = 500 + R() * 1900, a = R() ** 3 * 0.5, u = 90 + R() * 160; for (let i = 0; i < 500; i++) { const t = i / sr; d[(i0 + i) % n] += Math.sin(6.2832 * f * t) * a * Math.exp(-t * u); } } } return B; });
/** ozvena veľkej haly */
export const hala = (c) => raz('ha' + c.sampleRate, () => { const n = Math.round(c.sampleRate * 3.2), B = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const d = B.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate; y += Math.max(0.06, 0.5 - t * 0.2) * (R() * 2 - 1 - y); d[i] = y * Math.exp(-t * 2.1) * Math.min(1, t / 0.02); } } return B; });
/** vtáky: [výška Hz, rozsah, počet slabík, dĺžka slabiky, medzera, tvar] */
const VTAKY = [[3900, 0.35, 5, 0.09, 0.07, 0], [2700, 0.25, 3, 0.2, 0.12, 1], [5200, 0.2, 9, 0.045, 0.035, 2], [3300, 0.5, 6, 0.12, 0.05, 3], [4400, 0.1, 2, 0.16, 0.2, 1]], VRABEC = [3600, 0.3, 3, 0.05, 0.16, 0];

export class Ruch {
  /** h = { snd, S, net, world, land, cam, center, ai, vlak, pocasie, sky, cestujuci, cars, path(), body(), spec(), tunel() } */
  constructor(h) { this.h = h; this.t = 0; this.V = new Map(); this.zat = 0; this.trub = -9; this.zs = 0; this.x = {}; this.dVt = this.dKr = this.dVg = 2; this.bolo = new Set(); }
  stavba() {
    const { snd } = this.h, c = this.c = snd.c, g = snd.g, o = snd.o; this.n = {};
    const sum = (typ, f, q, kam, buf = snd.buf) => { const s = c.createBufferSource(), fl = c.createBiquadFilter(), z = c.createGain(); s.buffer = buf; s.loop = true; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; z.gain.value = 0; s.connect(fl); fl.connect(z); z.connect(kam); P.brana(z, kam); s.start(0, R() * buf.duration); return { f: fl.frequency, g: z.gain, z }; };
    const pan = (kam) => P.smerovac(c, kam, snd.sluch);
    const n = this.n; this.pan = pan;
    n.vietor = sum('bandpass', 330, 0.7, o.priroda); n.vietor2 = sum('bandpass', 950, 1.6, o.priroda); n.prud = sum('bandpass', 520, 0.4, o.jazda); // prud = vzduch okolo otvoreného okna
    n.zber = sum('bandpass', 5200, 1.1, o.lok); n.klima = sum('bandpass', 250, 0.8, o.jazda); n.kufor = sum('bandpass', 1250, 1.4, g.priroda);
    { // okolok o koľajnicu v oblúku: dva drsné tóny a šuchot
      const z = c.createGain(), dr = c.createGain(), lp = c.createBiquadFilter(), s = c.createBufferSource(), m = c.createGain(); z.gain.value = 0; dr.gain.value = 0.35; lp.type = 'lowpass'; lp.frequency.value = 17; m.gain.value = 11; s.buffer = snd.buf; s.loop = true; s.connect(lp); lp.connect(m); m.connect(dr.gain); s.start(0, R() * 5); dr.connect(z); z.connect(snd.o.jazda); P.brana(z, snd.o.jazda);
      n.obT = [[2410, 1], [2436, 0.7], [3870, 0.4], [5150, 0.18]].map(([f, a]) => { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = f; q.gain.value = a * 0.5; o.connect(q); q.connect(dr); o.start(); return o; }); n.obluk = z.gain; n.such = sum('highpass', 3300, 0.6, o.jazda); }
    n.od = []; if (!snd.usp) { // odrazy od steny, nástupišťa alebo svahu: krátke oneskorenie na každej strane zvlášť
      n.od = [-1, 1].map((s) => { const d = c.createDelay(0.2), z = c.createGain(), p = P.smerovac(c, snd.pod); d.delayTime.value = 0.02; z.gain.value = 0; p.daj(s * 0.9, 0); snd.spodok.connect(d); d.connect(z); z.connect(p.n); return { d: d.delayTime, g: z.gain }; }); }
    { // cvrčky: vysoký tón v rýchlych dávkach
      const z = c.createGain(), am = c.createGain(), l = c.createOscillator(), l2 = c.createOscillator(), a2 = c.createGain(), g1 = c.createGain(), g2 = c.createGain(); z.gain.value = 0; am.gain.value = 0.5; a2.gain.value = 0.5; g1.gain.value = 0.5; g2.gain.value = 0.5; l.type = 'square'; l.frequency.value = 31; l2.type = 'square'; l2.frequency.value = 2.3; l.connect(g1); g1.connect(am.gain); l2.connect(g2); g2.connect(a2.gain); for (const f of [4310, 4465, 4720]) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = f; q.gain.value = 0.3; o.connect(q); q.connect(am); o.start(); } am.connect(a2); a2.connect(z); z.connect(snd.o.priroda); P.brana(z, snd.o.priroda); l.start(); l2.start(); n.cvrcky = z.gain; }
    { // cudzí vlak: škrípanie bŕzd a kompresor stojaceho rušňa
      const p = pan(g.jazda), z = c.createGain(); z.gain.value = 0; z.connect(p.n); P.brana(z, p.n); for (const [f, a] of [[1760, 0.5], [1779, 0.35], [2870, 0.3], [4120, 0.15]]) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = f * (0.97 + R() * 0.06); q.gain.value = a; o.connect(q); q.connect(z); o.start(); } n.cbrz = { g: z.gain, daj: p.daj }; const pk = pan(g.jazda), k = c.createOscillator(), kz = c.createGain(); k.setPeriodicWave(P.valce(c, 2, 1.4, 9)); k.frequency.value = 11; kz.gain.value = 0; k.connect(kz); kz.connect(pk.n); P.brana(kz, pk.n); k.start(); n.ckom = { g: kz.gain, daj: pk.daj }; }
  }
  /** krátky šum: kvapka vzduchu, iskra, krok */
  puk(kam, typ, f, q, a, l, kedy = 0, smer = 0) { if (!this.h.snd.miesto(a, kedy + l)) return; const c = this.c, t = c.currentTime + kedy, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), p = this.pan(kam); p.daj(smer, R() - 0.3); s.buffer = this.h.snd.buf; fl.type = typ; fl.frequency.value = f; fl.Q.value = q; g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(0.0004, t + l); s.connect(fl); fl.connect(g); g.connect(p.n); s.start(t, R() * 5, l + 0.02); }
  /** úder ocele do ocele: spriahadlo, náradie v hale */
  ocel(kam, a, vyska, kedy = 0, smer = 0, vpred = R() - 0.3) { if (!this.h.snd.miesto(a, kedy + 0.5)) return; const c = this.c, K = P.kolesa(c), s = c.createBufferSource(), g = c.createGain(), p = this.pan(kam); p.daj(smer, vpred); s.buffer = K[R() * K.length | 0]; s.playbackRate.value = vyska * (0.94 + R() * 0.12); g.gain.value = a; s.connect(g); g.connect(p.n); s.start(c.currentTime + kedy); }
  vtak(a, mesto) {
    const c = this.c, [f, roz, k, l, m, tvar] = mesto && R() < 0.7 ? VRABEC : VTAKY[R() * VTAKY.length | 0], p = this.pan(this.h.snd.g.priroda), g0 = c.createGain(), z = f * (0.92 + R() * 0.16); p.daj(R() * 1.8 - 0.9, R() * 2 - 1); g0.gain.value = a * (0.25 + R() * 0.75); g0.connect(p.n); let t = c.currentTime + 0.02;
    for (let i = 0; i < k; i++) { const o = c.createOscillator(), g = c.createGain(), u = z * (1 + (tvar === 3 ? (R() - 0.5) * roz : (i % 2 ? roz : 0) * 0.4)), d = l * (0.8 + R() * 0.4); o.frequency.setValueAtTime(u * (tvar === 1 ? 1 : 1 + roz * 0.5), t); o.frequency.exponentialRampToValueAtTime(u * (tvar === 1 ? 1 - roz * 0.5 : 1 - roz * 0.2), t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1, t + d * 0.25); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(g0); o.start(t); o.stop(t + d + 0.01); t += d + m * (0.8 + R() * 0.5); }
  }
  sova() { const c = this.c, p = this.pan(this.h.snd.g.priroda); p.daj(R() * 1.6 - 0.8, R() * 2 - 1); let t = c.currentTime + 0.05; for (const [d, m] of [[0.5, 0.75], [0.14, 0.12], [0.14, 0.12], [0.75, 0]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(375, t); o.frequency.linearRampToValueAtTime(345, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.045, t + d * 0.3); g.gain.linearRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(p.n); o.start(t); o.stop(t + d + 0.02); t += d + m; } }
  hrom(blizko) { // prvé prasknutie len zblízka, potom vlny dunenia
    const c = this.c, t = c.currentTime + 0.05, kam = this.h.snd.g.priroda; if (blizko > 0.6) this.puk(kam, 'bandpass', 1300, 0.5, blizko * 0.6, 0.35, 0, R() - 0.5);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = this.pan(kam), L = 4 + R() * 4; p.daj(R() - 0.5); p.daj(R() - 0.5, R() * 2 - 1, L / 2); s.buffer = this.h.snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(130 + blizko * 260, t); f.frequency.exponentialRampToValueAtTime(65, t + L); g.gain.setValueAtTime(0.0001, t); let u = t + 0.08; for (let k = 0; u < t + L - 0.5; k++) { g.gain.linearRampToValueAtTime((0.5 + R() * 0.9) * (0.35 + blizko) * (1 - (u - t) / L) * 0.6, u); u += 0.12 + R() * 0.5; } g.gain.linearRampToValueAtTime(0.0001, t + L); s.connect(f); f.connect(g); g.connect(p.n); s.start(t, R() * 5); s.stop(t + L + 0.05);
  }
  /** húkačka cudzieho rušňa z jeho smeru a vzdialenosti */
  truba(rad, d, smer, l, vpred) {
    const { snd } = this.h, c = this.c, t = c.currentTime + 0.02, g = c.createGain(), lp = c.createBiquadFilter(), p = this.pan(snd.g.huk), stop = huk(c, lp, rad, 'n', snd.buf, t); p.daj(med(smer, -1, 1), vpred); lp.type = 'lowpass'; lp.frequency.value = 900 + 6000 / (1 + d / 90); g.gain.value = 0.75 / (1 + (d / 110) ** 1.3); lp.connect(g); g.connect(p.n); stop(t + l);
    return { stop: () => { if (this.c === c) stop(); } };
  }
  smer(p) { const c = this.h.cam.position, M = this.h.cam.matrixWorld.elements, x = p.x - c.x, z = p.z - c.z, d = Math.hypot(x, z); return [med((x * M[0] + z * M[2]) / Math.max(5, d), -1, 1), d, -(x * M[8] + z * M[10]) / Math.max(5, d)]; }
  /** vlaky v okolí: z grafikonu aj ostatní hráči */
  /** rýchlosť miesta, kde je hráč, v km/h */
  rychlost() { const { S } = this.h, p = this.h.peso && this.h.peso(); return (p && p.on ? (p.vo ? p.rych() : 0) : S.run ? S.v : 0) * 3.6; }
  *vlaky() { yield* this.h.ai.V; yield* this.h.hraci(); if (this.h.posunovaci) yield* this.h.posunovaci(); }
  /** najbližší cudzí vlak pre zvuk míňania; z = najbližší vlak z grafikonu */
  najblizsi(z) {
    for (const [id, g] of this.h.posunovaci ? [...this.h.hraci(), ...this.h.posunovaci()] : this.h.hraci()) { const L = this.smer(g.L.body.position); let B = L; for (const w of g.V.voz) { const q = this.smer(w.G.position); if (q[1] < B[1]) B = q; } if (B[1] < 900 && (!z || B[1] < z.d)) z = { id, d: B[1], v: g.v, pan: B[0], vp: B[2], dl: L[1], panl: L[0], vpl: L[2], rad: g.rad, el: g.el }; }
    return z;
  }

  // ---------------------------------------------------------------- stav sveta
  /** polomer oblúka pod vlakom v metroch; tri body po 35 m vyhladia zalomenia mapy */
  polomer() { const { net } = this.h, L = this.h.path() || [], B = []; for (const r of [0, 35, 70]) { const q = L.find((w) => r >= w.d0 && r <= w.d0 + w.len); if (!q || !net.edges[q.e]) return 1e5; const a = net.at(q.e, med(q.from + q.sign * (r - q.d0), 0, net.edges[q.e].len), {}); B.push([a.x, a.z]); } const [a, b, c] = B, S = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); return S < 1e-3 ? 1e5 : Math.hypot(a[0] - b[0], a[1] - b[1]) * Math.hypot(b[0] - c[0], b[1] - c[1]) * Math.hypot(a[0] - c[0], a[1] - c[1]) / (2 * S); }
  /** most pod vlakom: [druh, sila], druh 1 = oceľový bez štrku, 0 = so štrkovým lôžkom. Mapa druh nemá: na tratiach od 120 km/h a kratšie ako 12 m sú so štrkom, z ostatných je oceľový každý druhý (odhad, pre ten istý most vždy rovnako) */
  most() { const { S, net, vlak } = this.h; let m = null; for (const l of [S.front, vlak.at(45)]) { const E = l && net.edges[l.e]; if (E) for (const q of E.br) if (l.s > q[0] - 2 && l.s < q[1] + 2) { const d = q[1] - q[0], o = d >= 12 && net.limit(l.e, l.s) < 120 && Math.round(d * 10) % 2 ? 1 : 0, k = med(0.45 + d / 60, 0.5, 1); if (!m || k > m[1]) m = [o, k]; } } return m; }
  /** steny po stranách: vráti pre ľavú a pravú stranu [sila, vzdialenosť] */
  steny() {
    const { world, land } = this.h, b = this.h.body(), M = b.matrixWorld.elements, p = b.position, o = [[0, 10], [0, 10]], rx = M[0], rz = M[2], fx = M[8], fz = M[10];
    [-1, 1].forEach((s, i) => { const h = land.at(p.x + rx * s * 8, p.z + rz * s * 8); if (h && h[0] - p.y > 1.4) o[i] = [med((h[0] - p.y) / 5, 0.3, 0.9), 7]; });
    for (const q of world.buildings) { const x = q.c[0] - p.x, z = q.c[1] - p.z; if (Math.abs(x) > 60 || Math.abs(z) > 60) continue; const s = x * rx + z * rz, d = Math.abs(s) - q.r * 0.6; if (Math.abs(x * fx + z * fz) < q.r + 3 && d < 22) { const i = s < 0 ? 0 : 1, k = med(1 - d / 24, 0, 0.8); if (k > o[i][0]) o[i] = [k, Math.max(3, d)]; } }
    for (const q of world.platforms) { const w = q.rows; if (!w.length || Math.abs(w[w.length >> 1][0] - p.x) > 400 || Math.abs(w[w.length >> 1][1] - p.z) > 400) continue; for (const r of w) { const x = (r[0] + r[2]) / 2 - p.x, z = (r[1] + r[3]) / 2 - p.z; if (x * x + z * z < 625) { const s = x * rx + z * rz, i = s < 0 ? 0 : 1; if (Math.abs(s) < 9 && o[i][0] < 0.4) o[i] = [0.4, 3]; break; } } }
    return o;
  }
  krok(dt) {
    const { snd, S } = this.h; if (!snd.c || snd.mute || snd.c.state !== 'running') { this.zat = 0; return; } if (this.c !== snd.c) this.stavba();
    this.t += dt; if (S.run && !S.havaria) { this.spriahadla(dt); (this.brzdy = this.brzdy || new BrzdyZvuk(this)).krok(dt); } this.dalsie(dt); if (!this.ozv) { this.ozv = new Ozvena(this); this.sta = new StanicaZvuky(this); this.nocZ = new NocneZvuky(this); } this.ozv.krok(dt); this.sta.krok(dt); this.nocZ.krok(dt); if ((this.zat -= dt) > 0) return; const D = 0.25 - this.zat; this.zat = 0.25; this.obnov(D);
  }
  /** ráz spriahadlami, keď sa mení ťah na tlak: prebehne vlakom od rušňa dozadu */
  spriahadla(dt) {
    const { S, vlak, snd } = this.h, n = vlak.voz.length; if (!n) return; const a = (S.a || 0) * Math.sign(S.v || S.rev || 1); this.za = (this.za || 0) + (a - (this.za || 0)) * Math.min(1, dt * 5); const st = this.za > 0.035 ? 1 : this.za < -0.09 ? -1 : 0; if (!st || st === this.zs) return; this.zs = st; if (this.t - (this.tz || -9) < 2.5 || Math.abs(S.v) > 17) return; this.tz = this.t;
    const nakl = !vlak.osob, sila = (nakl ? 0.5 : 0.17) * med(Math.abs(this.za) * 3 + 0.35, 0.35, 1) * (this.h.dnu() ? 1 : 0.9), kr = nakl ? 0.13 : 0.075, zad = this.h.dnu() ? -0.4 : 0.3; for (let i = 0; i < Math.min(n, 16); i++) { const u = sila / (1 + i * 0.28), t = i * kr * (0.8 + R() * 0.4); this.ocel(snd.g.jazda, u, nakl ? 0.55 : 0.75, t, 0, zad - i * 0.03); if (nakl) this.ocel(snd.g.jazda, u * 0.5, 0.95, t + 0.035, 0, zad - i * 0.03); }
  }
  obnov(dt) {
    const { S, snd, cam, pocasie, sky, vlak, ai, cestujuci } = this.h, n = this.n, t = this.c.currentTime, set = (p, x, k = 0.25) => P.nastav(p, x, t, k, t), v = S.run && !S.sleduj ? Math.abs(S.v) * 3.6 : 0, dnu = this.h.dnu(), tu = S.front && this.h.tunel() ? 1 : 0, far = dnu ? 1 : med(26 / Math.max(26, cam.position.distanceTo(this.h.center)), 0, 1), okn = dnu && S.oknoO && !vlak.car ? 1 : 0, r = Math.min(1, v / 90), x = this.x, a = pocasie.a || {}, hod = sky.hour ?? 12, rok = pocasie.rok(), d = pocasie.skut() && pocasie.data, tep = d ? d.t : { zima: -3, jar: 11, leto: 24, jesen: 9 }[rok];
    // --- trať
    snd.most = S.run && S.front ? this.most() : null;
    x.R = S.run && S.front && v > 6 ? this.polomer() : 1e5; const ob = v > 7 && v < 75 ? med((420 - x.R) / 260, 0, 1) * Math.min(1, (v - 7) / 12) * Math.min(1, (75 - v) / 20) * (1 - 0.7 * (a.dazd || 0)) : 0; this.obv = (this.obv || 0) + ((R() < 0.72 ? ob : ob * 0.15) - (this.obv || 0)) * 0.5; set(n.obluk, this.obv * 0.1 * far, 0.18); set(n.such.g, ob * 0.12 * far); n.obT.forEach((o, i) => set(o.frequency, [2410, 2436, 3870, 5150][i] * (0.96 + this.obv * 0.05 + R() * 0.012), 0.3));
    const st = S.run && S.front && v > 4 && !tu ? this.steny() : [[0, 10], [0, 10]]; n.od.forEach((o, i) => { set(o.g, st[i][0] * 0.5, 0.1); set(o.d, med(st[i][1] * 2 / 340, 0.008, 0.15), 0.3); });
    set(n.prud.g, okn * r ** 1.5 * 0.9 + (S.view === 3 ? 0.05 : 0), 0.3); set(n.prud.f, 380 + v * 4);
    // --- zberač: šumenie po troleji, v mraze občas (raz za 10 a viac sekúnd) ticho zaiskrí; vo vozňoch ho nepočuť
    const voz0 = dnu && vlak.car ? 1 : 0;
    const el = S.run && this.h.spec().electric && (S.zbv ?? 0) >= 0.98 && !S.bezN && v > 3, mraz = tep < 0.5 || a.sneh > 0.2; set(n.zber.g, el ? r * 0.075 * (dnu ? 0.45 : 1) * far * (mraz ? 1.15 : 1) : 0); this.iskra = el && mraz && !voz0 ? r * 0.09 : 0; this.iskA = far * (dnu ? 0.35 : 1);
    // --- vozeň: klimatizácia a tichšie podvozky, pri dverách hlasnejšie
    const voz = dnu && vlak.car && S.run ? 1 : 0; set(n.klima.g, voz * (snd.vz ? snd.vz.k : 0.08)); snd.voz = voz ? (Math.abs(S.wz || 0) > vlak.pol(vlak.car) - 3.45 ? 2 : 1) : 0;
    // --- počasie
    const w = a.w ? Math.hypot(a.w[0], a.w[1]) * (this.h.pocasie.fuk || 1) : 2, vi = tu ? 0 : med((w - 1.5) / 11, 0, 1) * (0.55 + 0.45 * Math.sin(this.t * 0.37) * Math.sin(this.t * 0.83 + 1)); set(n.vietor.g, vi * (dnu ? 0.42 : 0.75), 0.7); set(n.vietor2.g, vi * vi * (dnu ? 0.2 : 0.4), 0.7); set(n.vietor.f, 260 + vi * 260, 0.8);
    const kv = dnu && !tu ? (a.dazd || 0) : 0; if (kv > 0.03 && !n.kvap) { const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = kvapky(this.c); s.loop = true; g.gain.value = 0; s.connect(g); g.connect(snd.o.jazda); s.start(0, R() * 5); n.kvap = g.gain; } if (n.kvap) set(n.kvap, kv * 0.2, 0.6);
    x.burka = (a.burka || 0) > 0.4; { const H = this.h.pocasie.burka.H; while (H.length && H[0].t <= performance.now()) { const q = H.shift(); if (!tu && performance.now() - q.t < 3000) this.hrom(q.b); } } // hrom príde za bleskom podľa vzdialenosti
    // --- príroda
    const ticho = med(1 - v / 55, 0, 1) * (dnu ? (okn ? 0.8 : 0.4) : 1) * (tu ? 0 : 1), zle = Math.max(a.dazd || 0, a.sneh || 0), stan = cestujuci.on !== false && cestujuci.st.size > 0;
    const den = hod > 4 && hod < 20.5 ? (hod < 8.5 ? 1.5 : hod > 18 ? 0.9 : 0.6) : 0, vt = den * { jar: 1.2, leto: 0.9, jesen: 0.35, zima: 0.1 }[rok] * (1 - Math.min(1, zle * 1.6)) * ticho; x.vt = vt; if (vt > 0.02 && (this.dVt -= dt * vt * 2.2) < 0) { this.dVt = 0.5 + R() * 2.4; this.vtak(0.05 * Math.min(1, ticho + 0.2), stan); }
    const cv = (rok === 'leto' ? 1 : rok === 'jesen' && tep > 13 ? 0.4 : 0) * (hod > 19 || hod < 2.5 ? 1 : hod > 11 ? 0.25 : 0) * (1 - Math.min(1, zle * 2)) * ticho * (tep > 11 ? 1 : 0); set(n.cvrcky, cv * 0.035, 0.8); if (!den && rok !== 'zima' && ticho > 0.3 && !zle && !stan && R() < dt / 70) this.sova();
    // --- ľudia
    let L = 0, kr = null, ku = 0; if (cestujuci.on !== false) for (const q of cestujuci.L) { const e = Math.hypot(q.x - cam.position.x, q.z - cam.position.z); if (e > 70) continue; L += 1 / (1 + (e / 14) ** 2); if (q.v > 0.4) { if (e < 16 && (!kr || e < kr[1])) kr = [q, e]; if (e < 20 && this.kufor(q)) ku = Math.max(ku, 1 - e / 20); } }
    const V = voz && vlak.voz[vlak.car - 1], plny = V && V.seats ? med((V.n || 0) / Math.max(20, V.seats.length), 0, 1) : 0; x.plny = plny; const vr = Math.max(plny * 0.32, this.jasot || 0, Math.min(1, L / 9) * (dnu ? 0.45 : 1) * (tu ? 0 : 1) * med(1 - v / 80, 0, 1)); if (vr > 0.02 && !n.vrava && !VYPNUTE.has('vrava')) { const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = vrava(this.c); s.loop = true; g.gain.value = 0; s.connect(g); g.connect(snd.o.priroda); s.start(0, R() * 8); n.vrava = g.gain; } if (n.vrava) set(n.vrava, vr * 0.5, 0.8); set(n.kufor.g, ku * 0.14 * (dnu ? 0.3 : 1), 0.2); x.kr = kr; x.ludia = L;
    // --- ostatné vlaky
    let br = null, ko = null; const M = new Set(); for (const [id, g] of this.vlaky()) {
      if (!g.ok || g.vrak || !g.L.body.visible) continue; const [s, e, vp] = this.smer(g.L.body.position); if (e > 900) continue; M.add(id); let q = this.V.get(id); if (!q) this.V.set(id, q = { v: g.v || 0, st: 0 }); if (g.hk !== undefined) { if (g.hk && !q.hk) q.hk = this.truba(g.rad, e, s, 25, vp); else if (!g.hk && q.hk) { q.hk.stop(); q.hk = null; } } /* hráč húka sám */ const vv = Math.abs(g.v || 0), sp = (q.v - vv) / dt; q.sp = (q.sp || 0) + (sp - (q.sp || 0)) * 0.4;
      if (vv > 0.7 && vv < 8.5 && q.sp > 0.12 && e < 130 && (!br || e < br[1])) br = [s, e, vv, vp]; if (vv < 0.05) { q.st += dt; if (e < 80 && (!ko || e < ko[1])) ko = [s, e, id, vp]; } else { if (q.st > 6 && e < 700 && g.hk === undefined && !(e < 170 && g.V.osob && this.sta && this.sta.odchod(e, s, vp))) this.zatrub(g.rad, e, s, 0.45, vp); /* osobný vlak v stanici vypraví píšťalka */ q.st = 0; }
      if (vv > 6 && g.hk === undefined) for (const p of this.h.cars.groups || []) { const k = Math.hypot(p.x - g.L.body.position.x, p.z - g.L.body.position.z), kl = id + ':' + Math.round(p.x) + ':' + Math.round(p.z), [, ec] = this.smer(p); if (k < 330 && k > 90 && ec < 700 && !this.bolo.has(kl)) { this.bolo.add(kl); if (this.bolo.size > 300) this.bolo.clear(); if (!p.bar || R() < 0.3) this.zatrub(g.rad, e, s, 1.1, vp); } } q.v = vv; }
    for (const [id, q] of this.V) if (!M.has(id)) { if (q.hk) q.hk.stop(); this.V.delete(id); } const vn = dnu ? 0.6 : 1;
    set(n.cbrz.g, br ? 0.09 * vn * Math.min(1, br[2] / 2) / (1 + (br[1] / 22) ** 1.5) : 0, 0.3); if (br) n.cbrz.daj(br[0], br[3], 0.25); const bezi = ko && (Date.now() / 1000 + (parseInt(ko[2], 10) || 0) * 7) % 48 < 15; set(n.ckom.g, bezi ? 0.2 * vn / (1 + (ko[1] / 14) ** 1.5) : 0, 0.4); if (ko) n.ckom.daj(ko[0], ko[3], 0.25); x.tr = this.V.size;
  }
  kufor(q) { return !!(q.fl & 2); }
  ukazka() { if (!this.h.snd.c) return; if (this.c !== this.h.snd.c) this.stavba(); for (let i = 0; i < 3; i++) setTimeout(() => this.vtak(0.07, false), i * 330); }
  zatrub(rad, d, s, l, vp) { if (this.t - this.trub < 4) return; this.trub = this.t; this.truba(rad, d, s, l, vp); }
  /** jednotlivé zvuky medzi obnoveniami: kroky, iskry na zberači */
  dalsie(dt) {
    const { snd, S } = this.h, dnu = this.h.dnu(), k = this.x.kr; if (k && (this.dKr -= dt) < 0) { this.dKr = 0.42 + R() * 0.16; this.puk(snd.g.priroda, 'bandpass', 900 + R() * 900, 1.2, 0.09 * (dnu ? 0.4 : 1) / (1 + k[1] / 5), 0.05, 0, this.smer(k[0])[0] * 0.8); }
    if (snd.voz) this.vagon(dt);
    if (this.iskra && R() < dt * this.iskra) { const m = 1 + (R() * 3 | 0); for (let i = 0; i < m; i++) this.puk(snd.g.lok, 'highpass', 2600 + R() * 2600, 0.6, (0.04 + R() * 0.08) * this.iskA, 0.012 + R() * 0.05, i * 0.03 * R()); }
  }

  /** vo vozni: zakašľanie, noviny, sedadlo, v reštauračnom riad; sprievodca kráča a cvaká kliešťami */
  vagon(dt) {
    const { snd, S, vlak } = this.h, kam = snd.g.priroda, V = vlak.voz[vlak.car - 1]; if (!V) return;
    if ((this.dVg -= dt * (0.25 + (this.x.plny || 0))) < 0) { this.dVg = 2.5 + R() * 7; const s = R() * 1.6 - 0.8, d = R(), jed = V.t.m.jedia || (snd.vz && snd.vz.jed); if (jed && d < 0.6) { const m = 1 + (R() * 3 | 0); for (let i = 0; i < m; i++) this.ocel(kam, 0.05 + R() * 0.05, 4 + R() * 2, i * (0.12 + R() * 0.2), s); } else if (d < 0.35) for (let i = 0; i < 2 + (R() * 2 | 0); i++) { this.puk(kam, 'bandpass', 620 + R() * 260, 1.6, 0.4, 0.13, i * 0.3, s); this.puk(kam, 'bandpass', 1500, 1.2, 0.16, 0.08, i * 0.3, s); } else if (d < 0.75) for (let i = 0; i < 5; i++) this.puk(kam, 'highpass', 1500 + R() * 1500, 0.6, 0.05 + R() * 0.09, 0.05 + R() * 0.09, i * 0.07 + R() * 0.05, s); else this.puk(kam, 'bandpass', 260, 5, 0.5, 0.22, 0, s); }
    const c = vlak.con, e = c && c.car === vlak.car ? Math.abs(c.z - (S.wz || 0)) : 99; if (e < 6) { const p = Math.abs(c.z - (this.cz ?? c.z)); this.cz = c.z; this.ck = (this.ck || 0) + (p < 1 ? p : 0); if (this.ck > 0.7) { this.ck = 0; this.puk(kam, 'lowpass', 500, 0.8, 0.3 / (1 + e / 2), 0.07); } if (c.pauza > 0 && !(this.cp > 0)) { this.puk(kam, 'bandpass', 2700, 2, 0.35 / (1 + e / 2), 0.025, 0.4); this.puk(kam, 'bandpass', 1900, 2, 0.3 / (1 + e / 2), 0.03, 0.47); } this.cp = c.pauza; } else this.cz = undefined;
  }

  // ---------------------------------------------------------------- hala depa
  /** depo = null pri zatvorení; vnútri znie sieť, vzdialená práca a kroky s dozvukom haly */
  depo(dt, d) {
    const { snd } = this.h; if (!d) { snd.kupene = null; if (this.dc) { try { this.dc.g.gain.setTargetAtTime(0, this.dc.c.currentTime, 0.1); } catch (e) { /* zvuk medzitým postavený nanovo */ } const z = this.dc; this.dc = null; setTimeout(() => { for (const o of z.o) try { o.stop(); } catch (e) { /* už stojí */ } z.g.disconnect(); if (z.stlm && z.c === snd.c && !this.dc && !this.h.S.run) snd.pause(true); }, 500); } return; }
    if (!this.dc || this.dc.c !== snd.c) { const stlm = !snd.c || snd.mute; if (!snd.c) snd.start(); if (!snd.c) return; if (stlm) snd.pause(false); if (this.c !== snd.c) this.stavba(); for (const p of [this.n.vietor.g, this.n.vietor2.g, this.n.cvrcky, this.n.obluk, this.n.such.g, this.n.cbrz.g, this.n.ckom.g, this.n.klima.g, this.n.zber.g, this.n.prud.g, this.n.kufor.g, this.n.vrava, this.n.kvap]) if (p) p.setTargetAtTime(0, snd.c.currentTime, 0.1); snd.ticho(); if (snd.tech) for (const q of [snd.tech, snd.vozne, snd.miesta]) q.ticho();
      const c = snd.c, g = c.createGain(), k = snd.usp ? c.createDelay(0.5) : c.createConvolver(), kz = c.createGain(), o = []; if (snd.usp) k.delayTime.value = 0.17; else k.buffer = hala(c); kz.gain.value = 0.9; g.gain.value = 1; g.connect(snd.g.priroda); g.connect(snd.usp ? k : P.doOzveny(c, k, snd.sluch)); k.connect(kz); kz.connect(snd.o.priroda); for (const [f, a] of [[100, 0.012], [200, 0.007], [300, 0.004]]) { const q = c.createOscillator(), z = c.createGain(); q.frequency.value = f; z.gain.value = a; q.connect(z); z.connect(g); q.start(); o.push(q); } const s = c.createBufferSource(), f = c.createBiquadFilter(), z = c.createGain(); s.buffer = snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.value = 240; z.gain.value = 0.05; s.connect(f); f.connect(z); z.connect(g); s.start(); o.push(s); this.dc = { c, g, o, stlm, t: 2, k: 0, p: null }; }
    const D = this.dc; if (D.c.state !== 'running') return; if (snd.kupene) { const q = snd.kupene; snd.kupene = null; snd.kupaStop(); snd.kupaZ = kupa(this, D.g, q); } if ((D.t -= dt) < 0) { D.t = 5 + R() * 11; const m = 1 + (R() * 4 | 0), v = 1 + R() * 0.9, s = R() * 1.6 - 0.8; for (let i = 0; i < m; i++) this.ocel(D.g, 0.05 + R() * 0.07, v, i * (0.28 + R() * 0.12), s); if (R() < 0.25) this.puk(D.g, 'highpass', 2600, 0.5, 0.06, 0.9, 0.4, s); }
    const K = d.vnutri ? d.K : null; if (K) { if (D.p && D.v === d.vnutri) { D.k += Math.hypot(K.x - D.p[0], K.z - D.p[1]); if (D.k > 0.72) { D.k = 0; this.puk(D.g, 'lowpass', 420, 0.8, 0.22, 0.09); } } D.p = [K.x, K.z]; } else D.p = null; if (D.v !== d.vnutri) { if (D.v !== undefined) { this.puk(D.g, 'lowpass', 300, 0.8, 0.5, 0.16); this.ocel(D.g, 0.1, 0.9, 0.05); } D.v = d.vnutri; }
  }
}
