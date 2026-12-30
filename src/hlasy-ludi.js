// Tiché zvuky ľudí pri domoch (pri-domoch.js): deti na ihrisku, rozhovor susedov a ľudí na lavičke, lopta, hrable a lopata na sneh.
// Vravu na stanici má na starosti ruch.js. Zvuky sa počítajú rovnako ako hlasy zvierat, sú slabé a počuť ich len zblízka.
import { hlas, spolu, r, DR, DOSAH } from './hlasy-zvierat.js';
import { nah } from './plan-aut.js';

const R = Math.random, SR = 22050, SAM = [[760, 1250], [420, 2000], [520, 950], [330, 2250], [350, 800]]; // a, e, o, i, u
/** slabika: samohláska v s dĺžkou d a výškou f; m = mierka hrdla (dieťa má menšie) */
const slab = (d, f, v, m, o) => { const [a, b] = SAM[v]; return hlas({ d, f, F: [[a * m, 95 * m, 1], [b * m, 150 * m, 0.5], [2800 * m, 300, 0.14]], s: 0.09, o: o || [[0, 0], [0.18, 1], [0.7, 0.8], [1, 0]], ch: [5, 0.012], dr: 0.08 }); };
/** pár slov bez významu: slabiky s klesajúcou melódiou, medzi slovami krátka pauza */
const rec = (f0, m) => { const L = [], n = 4 + R() * 7 | 0; let t = 0; for (let i = 0; i < n; i++) { const u = i / n, f = f0 * (1.12 - u * 0.24 + (R() - 0.5) * 0.16), d = r(0.09, 0.19); L.push([t, slab(d, [[0, f], [1, f * r(0.9, 1.06)]], R() * 5 | 0, m), r(0.55, 1)]); t += d + (R() < 0.25 ? r(0.08, 0.2) : 0.012); } return spolu(L); };
/** úder: krátky hlboký tón a tupý šum */
const uder = (f, d, s) => spolu([[0, hlas({ d, f: [[0, f * 1.7], [0.3, f], [1, f * 0.8]], F: [[f * 1.2, 90, 1], [420, 260, 0.35]], s, o: [[0, 1], [0.15, 0.7], [1, 0]], ch: [1, 0] })]]);
const skrab = (d, a, b) => hlas({ d, f: 90, F: [[[[0, a], [0.6, b], [1, a]], 900, 1], [b * 1.7, 1300, 0.5]], s: 1, o: [[0, 0], [0.25, 0.8], [0.7, 1], [1, 0]], tr: [r(24, 38), 0.35] });
Object.assign(DR, {
  decko: () => { const f = r(330, 470), u = R(); if (u < 0.35) { const n = 3 + R() * 4 | 0; return spolu(Array.from({ length: n }, (_, i) => [i * 0.17, slab(0.11, [[0, f * (1.25 - i * 0.05)], [1, f * (1 - i * 0.04)]], 0, 1.28), 1 - i * 0.1])); } /* smiech */ if (u < 0.75) return spolu([[0, slab(r(0.14, 0.2), [[0, f], [1, f * 1.15]], R() * 5 | 0, 1.28)], [0.22, slab(r(0.35, 0.6), [[0, f * 1.2], [0.3, f * 1.5], [1, f * 1.1]], R() < 0.5 ? 0 : 1, 1.28)]]); /* zavolanie */ return slab(r(0.4, 0.7), [[0, f * 1.4], [0.35, f * 1.95], [1, f * 1.5]], 3, 1.28); },
  recM: () => rec(r(100, 128), 1), recZ: () => rec(r(185, 225), 1.13), smiech: () => { const z = R() < 0.5, f = z ? 230 : 135, n = 3 + R() * 3 | 0; return spolu(Array.from({ length: n }, (_, i) => [i * 0.2, slab(0.12, [[0, f * 1.15], [1, f * 0.92]], 0, z ? 1.13 : 1), 1 - i * 0.14])); },
  kop: () => uder(r(84, 100), 0.13, 0.35), odraz: () => uder(r(120, 140), 0.1, 0.2), hrable: () => skrab(r(0.4, 0.55), 2600, 3900), /* kladivko vozmajstra: pritlačený klátik znie tupo, voľný klátik drnkne, zdravé koleso zazvoní */ klatik: () => uder(r(300, 360), 0.09, 0.5), volny: () => { const f = r(520, 640); return spolu([[0, uder(f, 0.08, 0.35)], [0.07, uder(f * 1.1, 0.06, 0.3), 0.5], [0.12, uder(f * 1.05, 0.05, 0.3), 0.25]]); }, koleso: () => spolu([[0, hlas({ d: 0.35, f: r(1150, 1500), F: [[1300, 60, 1], [2950, 70, 0.7], [4700, 120, 0.4]], s: 0.15, o: [[0, 1], [0.08, 0.5], [0.4, 0.15], [1, 0]], ch: [1, 0] })]]), lopata: () => skrab(r(0.5, 0.7), 1500, 2700) });
/** dosah v metroch a sila; zámerne slabšie než zvieratá a cesta */
Object.assign(DOSAH, { decko: [105, 0.13, 6], recM: [26, 0.1, 3], recZ: [26, 0.095, 3], smiech: [38, 0.09, 20], kop: [85, 0.13, 0], odraz: [60, 0.1, 0], hrable: [24, 0.045, 0], lopata: [32, 0.06, 0], klatik: [70, 0.09, 0], volny: [70, 0.07, 0], koleso: [70, 0.07, 0] });

export class HlasyLudi {
  /** h = { hlasy (prehrávač HlasyZvierat), dom (PriDomoch), snd, cam } */
  constructor(h) { this.h = h; this.t = 0; h.dom.kop = (x, z, ruky) => this.daj({ x, z }, ruky ? 'odraz' : 'kop', 0.75 + R() * 0.4); }
  daj(q, k, sila = 1) { const { snd, hlasy } = this.h; return snd.c && !snd.mute ? hlasy.ozvi({ x: q.x, z: q.z, m: 1, s: q.h === undefined ? undefined : nah(q.h, 55) }, k, sila) : false; }
  krok(dt) {
    const { snd, dom, cam } = this.h; if (!snd.c || snd.mute || !dom.v.length) return; const p = cam.position;
    for (const q of dom.v) if (q.typ === 6 || q.typ === 8) { const k = Math.floor(q.f / 6.2832); if (q.zk !== undefined && q.zk !== k && Math.hypot(q.x - p.x, q.z - p.z) < 32) this.daj(q, q.typ === 6 ? 'hrable' : 'lopata', 0.8 + R() * 0.3); q.zk = k; }
    if ((this.t -= dt) > 0) return; this.t = 0.3;
    for (const s of dom.A || []) { if (!s.kresli || !s.L.length || (s.hlT = (s.hlT ?? R() * 6) - 0.3) > 0) continue; const D = Math.hypot(s.x - p.x, s.z - p.z), deti = s.L.filter((q) => q.dieta), vel = s.L.filter((q) => !q.dieta);
      if (D < 125 && deti.length && (s.typ === 'ihrisko' || s.typ === 'deti' || s.typ === 'lopta')) { s.hlT = (s.typ === 'ihrisko' ? 3.5 : 7) + R() * 8; this.daj(deti[R() * deti.length | 0], 'decko', 0.7 + R() * 0.4); continue; }
      if (D < 45 && vel.length > 1) { const pole = s.typ === 'pole' || s.typ === 'lopta', q = vel[(s.kto = ((s.kto || 0) + 1) % vel.length)]; s.hlT = pole ? 8 + R() * 14 : 1.7 + R() * 2.6; this.daj(q, R() < 0.07 ? 'smiech' : q.fl & 1 ? 'recZ' : 'recM', 0.8 + R() * 0.3); continue; } s.hlT = 1.5; }
  }
}
