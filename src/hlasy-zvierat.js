// Hlasy zvierat: bučanie, bľačanie, erdžanie, štekot, mňaukanie, krákanie, kačky, husi, sliepky, kohút, líška, diviak a klepot bociana.
// Štekot je skutočná nahrávka (src/nahravky.js), ostatné sú počítané: hlasivky (pílovitý tón s chvením) a šum prejdú cez rezonancie hrdla a papule. Hotový zvuk sa vypočíta raz a potom sa len prehráva.
import * as P from './priestor.js';

const SR = 22050, R = Math.random;
/** hodnota na krivke [[čas 0–1, hodnota], …] */
const kr = (K, u) => { if (typeof K === 'number') return K; let i = 1; while (i < K.length - 1 && K[i][0] < u) i++; const [a, x] = K[i - 1], [b, y] = K[i], k = Math.max(0, Math.min(1, (u - a) / (b - a || 1))); return x + (y - x) * k * k * (3 - 2 * k); };
/** jeden hlas: d dĺžka s, f výška Hz, F rezonancie [[Hz, šírka, sila], …], s podiel šumu 0–1, o obálka, ch [rýchlosť, hĺbka] chvenie výšky, tr [rýchlosť, hĺbka] chvenie hlasitosti, dr drsnosť */
export function hlas({ d, f, F, s = 0.1, o = [[0, 0], [0.08, 1], [0.7, 0.8], [1, 0]], ch = [5, 0.01], tr = [0, 0], dr = 0 }) {
  const N = d * SR | 0, y = new Float32Array(N), x = new Float32Array(N); let p = 0, j = 0, sub = 1; for (let i = 0; i < N; i++) {
    const u = i / N, t = i / SR; if (i % 64 === 0) j += ((R() - 0.5) * 0.02 - j) * 0.2; const h = kr(f, u) * (1 + Math.sin(t * ch[0] * 6.283) * ch[1] + j), q = h / SR; p += q; if (p >= 1) { p -= 1; sub = 1 - dr * R(); } let v = 1 - 2 * p; if (p < q) { const a = p / q; v += a + a - a * a - 1; } else if (p > 1 - q) { const a = (p - 1) / q; v += a * a + a + a + 1; }
    x[i] = (v * sub * (1 - s) + (R() * 2 - 1) * s) * kr(o, u) * (1 - tr[1] * (0.5 + 0.5 * Math.sin(t * tr[0] * 6.283)));
  }
  for (const [fr, bw, si] of F) { let a = 0, b = 0, c1 = 0, c2 = 0, g = 0; for (let i = 0; i < N; i++) { if (i % 64 === 0) { const r = Math.exp(-Math.PI * bw / SR); c1 = 2 * r * Math.cos(6.283185 * Math.min(SR * 0.45, kr(fr, i / N)) / SR); c2 = -r * r; g = (1 - r) * 2.2; } const v = x[i] * g + c1 * a + c2 * b; b = a; a = v; y[i] += v * si; } }
  return y;
}
/** viac hlasov za sebou: [[začiatok s, hlas, sila], …] */
export const spolu = (L) => { const y = new Float32Array(Math.ceil(Math.max(...L.map(([t, h]) => t + h.length / SR)) * SR) + 1); for (const [t, h, v = 1] of L) { const o = t * SR | 0; for (let i = 0; i < h.length; i++) y[o + i] += h[i] * v; } return y; };
const opak = (n, t, f) => spolu(Array.from({ length: n }, (_, i) => [i * t * (0.92 + R() * 0.16), f(i)]));
export const r = (a, b) => a + R() * (b - a);
export const DR = {
  krava: () => { const k = r(0.88, 1.12), u = r(0.18, 0.3); return hlas({ d: r(1.5, 2.3), f: [[0, 92 * k], [0.35, 138 * k], [0.7, 128 * k], [1, 96 * k]], F: [[[[0, 230], [u, 260], [u + 0.2, 480], [0.85, 420], [1, 280]], 90, 1], [[[0, 700], [u + 0.2, 880], [1, 760]], 130, 0.45], [2300, 260, 0.1]], s: 0.06, o: [[0, 0], [0.12, 0.45], [0.4, 1], [0.8, 0.85], [1, 0]], ch: [5.5, 0.012], dr: 0.12 }); },
  ovca: (m) => { const k = (m ? 1.55 : 1) * r(0.9, 1.12); return hlas({ d: r(0.7, 1.15), f: [[0, 190 * k], [0.15, 232 * k], [1, 196 * k]], F: [[720 * (m ? 1.15 : 1), 130, 1], [1350, 180, 0.6], [2700, 260, 0.25]], s: 0.12, o: [[0, 0], [0.06, 1], [0.75, 0.75], [1, 0]], ch: [r(7, 9), 0.035], tr: [r(7, 9), 0.62], dr: 0.15 }); },
  kon: () => { const k = r(0.9, 1.1), L = [[0, hlas({ d: 1.5, f: [[0, 620 * k], [0.12, 1120 * k], [0.4, 980 * k], [0.75, 700 * k], [1, 430 * k]], F: [[1150, 260, 1], [2350, 320, 0.7], [3600, 420, 0.3]], s: 0.14, o: [[0, 0], [0.06, 0.9], [0.5, 1], [1, 0.25]], ch: [r(10, 12.5), 0.06], tr: [r(10, 12.5), 0.55], dr: 0.2 })]]; L.push([1.45, hlas({ d: 0.55, f: [[0, 210], [1, 120]], F: [[520, 160, 1], [1300, 260, 0.4]], s: 0.4, tr: [22, 0.8], o: [[0, 0.5], [0.3, 0.7], [1, 0]] }), 0.6]); return spolu(L); },
  macka: () => { const k = r(0.9, 1.15); return hlas({ d: r(0.6, 1), f: [[0, 480 * k], [0.3, 720 * k], [0.7, 640 * k], [1, 420 * k]], F: [[[[0, 520], [0.35, 1150], [1, 600]], 150, 1], [[[0, 2300], [0.4, 1900], [1, 1300]], 240, 0.55], [3600, 380, 0.2]], s: 0.05, o: [[0, 0], [0.18, 0.7], [0.45, 1], [1, 0]], ch: [6, 0.012] }); },
  havran: () => { const k = r(0.88, 1.12), n = 1 + R() * 3 | 0; return opak(n, 0.52, () => hlas({ d: r(0.28, 0.4), f: [[0, 290 * k], [0.2, 350 * k], [1, 270 * k]], F: [[1050 * k, 200, 1], [1650 * k, 240, 0.8], [2900, 400, 0.35]], s: 0.42, o: [[0, 0], [0.08, 1], [0.7, 0.85], [1, 0]], tr: [r(60, 78), 0.55], dr: 0.6 })); },
  kacka: () => { const k = r(0.9, 1.15), n = 2 + R() * 5 | 0; return spolu(Array.from({ length: n }, (_, i) => [i * 0.23, hlas({ d: 0.15, f: [[0, 205 * k], [0.3, 250 * k], [1, 190 * k]], F: [[950, 170, 1], [1800, 210, 0.75], [2900, 340, 0.4]], s: 0.16, o: [[0, 0], [0.1, 1], [0.6, 0.8], [1, 0]], dr: 0.4 }), 1 - i * 0.12])); },
  hus: () => { const k = r(0.88, 1.15), n = 1 + R() * 3 | 0; return opak(n, 0.42, () => hlas({ d: r(0.22, 0.34), f: [[0, 330 * k], [0.35, 520 * k], [1, 400 * k]], F: [[880, 180, 1], [1700, 240, 0.7], [3000, 380, 0.3]], s: 0.14, dr: 0.35 })); },
  sliepka: () => { const n = 3 + R() * 5 | 0, dl = R() < 0.35; return spolu(Array.from({ length: n }, (_, i) => { const z = dl && i === n - 1; return [i * r(0.24, 0.34), hlas({ d: z ? 0.42 : 0.075, f: z ? [[0, 420], [0.4, 760], [1, 560]] : [[0, 520], [1, 340]], F: [[950, 200, 1], [2100, 280, 0.6]], s: 0.14, dr: 0.3 }), z ? 1 : 0.6]; })); },
  kohut: () => { const k = r(0.92, 1.1), h = (d, f, v = 1) => hlas({ d, f: f.map(([u, q]) => [u, q * k]), F: [[1100, 220, 1], [2250, 300, 0.75], [3400, 420, 0.3]], s: 0.1, dr: 0.3, ch: [9, 0.012], o: [[0, 0], [0.06, v], [0.75, v * 0.9], [1, 0]] }); return spolu([[0, h(0.17, [[0, 430], [1, 620]], 0.8)], [0.24, h(0.16, [[0, 640], [1, 760]], 0.9)], [0.45, h(0.32, [[0, 720], [0.3, 930], [1, 880]])], [0.8, h(1.0, [[0, 820], [0.15, 900], [0.5, 720], [1, 430]])]]); },
  liska: () => { const k = r(0.9, 1.1); return opak(1 + R() * 3 | 0, 1.1, () => hlas({ d: r(0.4, 0.6), f: [[0, 560 * k], [0.25, 930 * k], [0.7, 860 * k], [1, 520 * k]], F: [[1250, 240, 1], [2500, 320, 0.7]], s: 0.3, dr: 0.7, tr: [40, 0.3] })); },
  diviak: () => opak(1 + R() * 4 | 0, 0.4, () => hlas({ d: r(0.18, 0.34), f: [[0, 78], [0.4, 96], [1, 64]], F: [[330, 120, 1], [880, 200, 0.4]], s: 0.5, tr: [26, 0.5], dr: 0.6 })),
  bocian: () => { const n = 14 + R() * 12 | 0; return spolu(Array.from({ length: n }, (_, i) => [i * (0.105 - Math.min(i, 8) * 0.004), hlas({ d: 0.03, f: 200, F: [[1450, 220, 1], [2600, 320, 0.5]], s: 0.9, o: [[0, 1], [0.3, 0.4], [1, 0]] }), 0.4 + 0.6 * Math.sin(Math.PI * (i + 1) / (n + 1))])); },
  vlk: () => { const k = r(0.88, 1.12); return hlas({ d: r(2.4, 3.6), f: [[0, 260 * k], [0.18, 500 * k], [0.3, 540 * k], [0.75, 480 * k], [1, 300 * k]], F: [[620, 150, 1], [1250, 220, 0.4]], s: 0.02, o: [[0, 0], [0.15, 0.7], [0.4, 1], [0.8, 0.8], [1, 0]], ch: [4.5, 0.012], dr: 0.05 }); },
  jelen: () => { const k = r(0.88, 1.1); return hlas({ d: r(1.8, 2.8), f: [[0, 105 * k], [0.25, 165 * k], [0.7, 150 * k], [1, 85 * k]], F: [[380, 130, 1], [900, 200, 0.5]], s: 0.3, o: [[0, 0], [0.12, 0.9], [0.7, 1], [1, 0]], tr: [22, 0.35], dr: 0.4 }); },
  sova: () => { const k = r(0.92, 1.08), h = (d) => hlas({ d, f: [[0, 330 * k], [0.3, 390 * k], [1, 340 * k]], F: [[380, 90, 1], [780, 160, 0.2]], s: 0.04, o: [[0, 0], [0.2, 1], [0.7, 0.8], [1, 0]], ch: [7, 0.02], dr: 0.05 }); return spolu([[0, h(0.45)], [1.6, h(0.16)], [1.9, h(0.9)]]); },
  srnka: () => opak(1 + R() * 3 | 0, 0.75, () => hlas({ d: 0.26, f: [[0, 190], [0.2, 290], [1, 170]], F: [[620, 170, 1], [1250, 240, 0.6]], s: 0.45, dr: 0.7 })),
  // vtáky a zver z lúk, lesov a hôľ (1. 1. 2027): straka škrekoce, sojka chrapľavo kričí, bažant dvakrát zakikiríka a zatrepoce krídlami, jarabica čirikne, veverica cmuká, kamzík a svišť hvízdajú, žlna sa „smeje“, lastovičky štebocú
  straka: () => { const k = r(0.9, 1.12), n = 4 + R() * 5 | 0; return spolu(Array.from({ length: n }, (_, i) => [i * r(0.1, 0.125), hlas({ d: 0.07, f: [[0, 640 * k], [1, 520 * k]], F: [[2200 * k, 420, 1], [3600, 520, 0.7], [5200, 700, 0.3]], s: 0.7, o: [[0, 0], [0.12, 1], [0.6, 0.7], [1, 0]], dr: 0.8 }), 0.75 + R() * 0.25])); },
  sojka: () => { const k = r(0.9, 1.1); return opak(1 + R() * 2 | 0, 0.75, () => hlas({ d: r(0.38, 0.55), f: [[0, 520 * k], [0.2, 560 * k], [1, 430 * k]], F: [[1900 * k, 360, 1], [3000, 460, 0.8], [4600, 700, 0.3]], s: 0.62, o: [[0, 0], [0.06, 1], [0.75, 0.85], [1, 0]], tr: [r(62, 80), 0.5], dr: 0.8 })); },
  bazant: () => { const k = r(0.92, 1.08), h = (d, v) => hlas({ d, f: [[0, 560 * k], [0.25, 620 * k], [1, 380 * k]], F: [[1300, 230, 1], [2500, 320, 0.65], [3700, 480, 0.25]], s: 0.35, o: [[0, 0], [0.05, v], [0.6, v * 0.8], [1, 0]], dr: 0.6 }); return spolu([[0, h(0.15, 0.8)], [0.2, h(0.24, 1)], [0.46, hlas({ d: 0.55, f: 90, F: [[420, 260, 1], [1100, 500, 0.5]], s: 0.95, tr: [r(20, 24), 0.9], o: [[0, 0.7], [0.5, 0.5], [1, 0]] }), 0.45]]); },
  jarabica: () => { const k = r(0.92, 1.1); return opak(1 + R() * 3 | 0, 0.42, () => hlas({ d: r(0.22, 0.3), f: [[0, 1900 * k], [0.55, 2500 * k], [1, 2100 * k]], F: [[2300 * k, 320, 1], [3800, 420, 0.5]], s: 0.3, tr: [r(40, 50), 0.6], dr: 0.5 })); },
  veverica: () => { const k = r(0.9, 1.15), n = 4 + R() * 6 | 0; return spolu(Array.from({ length: n }, (_, i) => [i * r(0.17, 0.24), hlas({ d: 0.055, f: [[0, 950 * k], [1, 600 * k]], F: [[1800 * k, 320, 1], [3200, 420, 0.5]], s: 0.5, o: [[0, 1], [0.35, 0.5], [1, 0]], dr: 0.4 }), 0.6 + R() * 0.4])); },
  kamzik: () => { const k = r(0.92, 1.08); return hlas({ d: r(0.4, 0.65), f: [[0, 2300 * k], [0.12, 2600 * k], [1, 2350 * k]], F: [[2600 * k, 220, 1], [4300, 420, 0.4]], s: 0.45, o: [[0, 0], [0.04, 1], [0.7, 0.8], [1, 0]], ch: [11, 0.008] }); },
  svist: () => { const k = r(0.94, 1.06); return opak(1 + R() * 4 | 0, r(0.8, 1.1), () => hlas({ d: r(0.28, 0.4), f: [[0, 2600 * k], [0.15, 3100 * k], [1, 2950 * k]], F: [[3000 * k, 160, 1], [6000, 500, 0.15]], s: 0.03, o: [[0, 0], [0.04, 1], [0.8, 0.85], [1, 0]], ch: [0, 0] })); },
  zlna: () => { const k = r(0.92, 1.08), n = 8 + R() * 7 | 0; return spolu(Array.from({ length: n }, (_, i) => { const p = k * (1 - i * 0.018); return [i * 0.135 - i * i * 0.0012, hlas({ d: 0.1, f: [[0, 1250 * p], [0.25, 1600 * p], [1, 1150 * p]], F: [[1550 * p, 220, 1], [2900, 320, 0.4]], s: 0.05, o: [[0, 0], [0.15, 1], [0.6, 0.8], [1, 0]], ch: [0, 0] }), 1 - i * 0.035]; })); },
  lastovicka: () => { const n = 8 + R() * 9 | 0, L = []; let t = 0; for (let i = 0; i < n; i++) { const a = r(3000, 5600), b = r(3000, 5600), d = r(0.04, 0.09); L.push([t, hlas({ d, f: [[0, a], [0.5, (a + b) / 2 + r(-700, 700)], [1, b]], F: [[(a + b) / 2, 700, 1], [7000, 900, 0.3]], s: 0.05, o: [[0, 0], [0.2, 1], [0.7, 0.8], [1, 0]], ch: [0, 0] }), 0.6 + R() * 0.4]); t += d + r(0.015, 0.07); } L.push([t, hlas({ d: 0.22, f: 3600, F: [[4200, 600, 1]], s: 0.25, tr: [55, 0.9], o: [[0, 0.8], [1, 0]] }), 0.5]); return spolu(L); } };
/** ako ďaleko ho počuť (m), hlasitosť a ako často sa jeden kus ozve (s) */
export const DOSAH = { krava: [260, 0.75, 55], ovca: [220, 0.55, 45], kon: [280, 0.6, 130], pes: [300, 0.5, 200], macka: [55, 0.3, 90], havran: [260, 0.45, 35], kacka: [140, 0.42, 30], hus: [220, 0.5, 45], sliepka: [60, 0.3, 26], kohut: [380, 0.6, 75], liska: [280, 0.4, 60], diviak: [70, 0.4, 16], vlk: [460, 0.3, 170], jelen: [420, 0.32, 70], bocian: [220, 0.4, 70], srnka: [240, 0.4, 260], sova: [260, 0.35, 40], straka: [200, 0.4, 50], sojka: [240, 0.4, 70], bazant: [350, 0.5, 120], jarabica: [150, 0.35, 90], veverica: [60, 0.25, 60], kamzik: [300, 0.35, 150], svist: [400, 0.4, 80], zlna: [350, 0.4, 90], lastovicka: [70, 0.22, 9] };

/** vypnuté hlasy: majiteľovi zneli umelo (30. 12. 2026), zapnú sa až so skutočnými nahrávkami, ktoré schváli */
export const VYPNUTE = new Set(['recM', 'recZ', 'smiech', 'decko']);

export class HlasyZvierat {
  /** h = { snd, ruch, zver, zvierata, cam, dnu() } */
  constructor(h) { Object.assign(this, { h, B: new Map(), t: 0, dal: {} }); if (h.ruch) h.ruch.hlasy = this; }
  /** obmeny jedného hlasu; mláďa má vlastné len tam, kde znie inak */
  obmeny(k, m) { const id = k + (m && DR[k].length ? 'm' : ''); let L = this.B.get(id); if (!L) this.B.set(id, (L = [])); return L; }
  /** vypočíta ďalšiu obmenu, najstaršia zo štyroch vypadne */
  nova(c, k, m, L = this.obmeny(k, m)) { const y = DR[k](m); let mx = 1e-6; for (const v of y) mx = Math.max(mx, Math.abs(v)); const b = c.createBuffer(1, y.length, SR), d = b.getChannelData(0); for (let i = 0; i < y.length; i++) d[i] = Math.tanh(y[i] / mx * 1.5) * 0.7; if (L.length >= 4) L.shift(); L.push(b); return b; }
  /** pred jazdou: pri každom volaní jedna obmena; false = všetky sú hotové */
  priprav(c) { for (const k in DR) if (!VYPNUTE.has(k)) for (const m of DR[k].length ? [false, true] : [false]) { const L = this.obmeny(k, m); if (L.length < 4) { this.nova(c, k, m, L); return true; } } return false; }
  /** hotový zvuk; každý druh má štyri obmeny, občas sa jedna vymení za novú, ale len vo voľnej chvíli prehliadača */
  zvuk(k, m) {
    const c = this.h.snd.c, L = this.obmeny(k, m); if (!L.length) return this.nova(c, k, m, L);
    if ((L.length < 4 || R() < 0.04) && !this.caka && window.requestIdleCallback) { this.caka = 1; requestIdleCallback((q) => { this.caka = 0; if (q.timeRemaining() > 10) this.nova(c, k, m, L); }); }
    return L[R() * L.length | 0];
  }
  /** zviera q = { k, x, z, m } sa ozve; vráti, či ho bolo počuť */
  ozvi(q, k = q.k, sila = 1, odpoved = false) {
    const { snd, ruch } = this.h, D = DOSAH[k]; if (!snd.c || !D || VYPNUTE.has(k)) return false; const [s, d, f] = ruch.smer(q), dnu = this.h.dnu(); if (!(d < D[0])) return false; const v = D[1] * sila * (1 - d / D[0]) ** 1.6 / (1 + d / 45) * (dnu ? 0.3 : 1) * Math.max(0, 1 - Math.abs(ruch.rychlost()) / (dnu ? 45 : 90)); if (v < 0.004) return false; let pes = null; if (k === 'pes') { const t = ruch.t; if (!odpoved && t - (this.tPes ?? -99) < 25) return false; pes = snd.nahravky && snd.nahravky.stek(snd.c, Math.floor(Math.abs((q.s ?? (q.x + q.z) * 0.137) * 997)) % 3); if (!pes) return false; } if (!snd.miesto(v, 1.5)) return false; if (pes) this.tPes = ruch.t; // štekot je zriedkavý, každý pes má svoj hlas
    const c = snd.c, n = c.createBufferSource(), l = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, snd.g.priroda, snd.sluch); n.buffer = pes ? pes.b : this.zvuk(k, q.m < 0.75); n.playbackRate.value = (0.95 + (q.s ?? R()) * 0.1); l.type = 'lowpass'; l.frequency.value = (dnu ? 900 : 7000) / (1 + d / 110); g.gain.value = v; p.daj(s, f); n.connect(l); l.connect(g); g.connect(p.n); if (pes) n.start(0, pes.od, pes.d); else n.start(); n.onended = () => { g.disconnect(); p.n.disconnect(); }; return true;
  }
  krok(dt) {
    if ((this.t -= dt) > 0) return; this.t = 0.4; const { zver, zvierata, snd } = this.h; if (!snd.c || snd.mute) return; const N = {}, p = this.h.cam.position, pridaj = (q, k = q.k) => { const D = DOSAH[k]; if (!D || q.ticho || Math.hypot(q.x - p.x, q.z - p.z) > D[0]) return; (N[k] || (N[k] = [])).push(q); };
    for (const q of zver.L) pridaj(q); if (zver.last && zver.last.s && zver.last.m && zver.last.m.visible) pridaj({ k: 'lastovicka', x: zver.last.s.x, z: zver.last.s.z }); // kŕdlik lastovičiek nad lúkou for (const q of zvierata.L) if (q.x !== undefined && !q.prec) pridaj(q, q.d);
    if (N.pes) { const q = N.pes.find((e) => e.brese || (zver.N || []).some((n) => Math.hypot(n.x - e.x, n.z - e.z) < (n.c ? 7 : 38))); if (q && this.dal.pes > 1.2) { this.dal.pes = 30 + R() * 60; this.ozvi(q, 'pes', 1.1); } } // pes brešte na vlak a na cudzieho
    for (const k in N) { if ((this.dal[k] = (this.dal[k] ?? R() * 6) - 0.4) > 0) continue; const n = N[k].length, T = DOSAH[k][2] / Math.min(n, 9); this.dal[k] = T * (0.5 + R()); this.ozvi(N[k][R() * n | 0], k); }
  }
}
