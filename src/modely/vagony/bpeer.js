// Vozeň Bpeer ZSSK (rad 61 56 20-70 001 až 014, Győr, prestavba ŽOS Vrútky a Dunakeszi): 24,5 m, 43 t, 76 miest, 160 km/h.
// Jeden oddiel 2 + 2: v strede štvorice pri bielych stoloch, inak sedadlá za sebou. Na každom konci jedno WC, krížom oproti sebe, pri priečkach regály na kufre.
import { skrina, vnutro, polica, okna, F, HW, OC } from './spolocne.js';
import { dvojica } from './bmpeer.js';
import { celna, skrinka, lampy, CER, SIV, BIE } from './apeer.js';
import { nahoda } from './ludia.js';

const KZ = 9.33, OK = okna(0, 9, 1.24).map((o, i) => [...o, i % 3 === 1 ? 0.3 : 0]), SED = { LAT: 0x1b3a9a, MOD: 0x5e8fc0 }, STE = 0xe9e4d8;
export const bpeer = {
  id: 'BPE', nazov: 'Vozeň Bpeer 2. triedy', napis: ['', ''], novy: true, obsad: 0.6, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 43000, bv: 65 }, zad: [[-0.42, 1.34], [-1.34, 0.42]], priecky: [[0, 0.84, -KZ, 0.8], [0, 0.84, KZ, 0.8]], wc: [{ x: -0.42, s: 1, h: 0.92, z: -9.95 }, { x: 0.42, s: -1, h: 0.92, z: 9.95 }],
  texty: [['SK-ZSSK  Bpeer  61 56 20-70 001-8', 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, -4.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.32, 2.74, e * 9.32, '#f1f1ec', HW + 0.006])],
  exterier: () => skrina({ L: OK, P: OK, novy: true, anteny: true, celo: CER, dvereF: CER, pas: [[0.96, 1.12, SIV], [1.12, 1.92, BIE], [1.92, 3.34, CER]], cire: [[1, -1], [-1, 1]] }), svetla: () => lampy(-9.2, 9.2, [-11.2, -10, 10, 11.2]),
  interier() {
    const r = nahoda(2001), S = [], b = vnutro({ L: OK, P: OK, zad: [[-0.42, 1.34], [-1.34, 0.42]], koberec: 0, podlaha: 0x4a4540, zaves: 0x7d7b78, steny: STE, spodok: 0xdad4c6 }); celna(b, -KZ, -1, STE); celna(b, KZ, 1, STE); skrinka(b, 1, -9.95); skrinka(b, -1, 9.95); for (const s of [-1, 1]) polica(b, s, -9.25, 9.25, r);
    for (const s of [-1, 1]) for (const e of [-1, 1]) {
      const n = s === e ? 8 : 9; dvojica(b, s, e * 0.42, e, r, S, 0, SED); for (let i = 0; i < n; i++) dvojica(b, s, e * (1.72 + i * 0.84), -e, r, S, 0, SED);
      b.box(s * 0.86, F + 0.74, e * 1.07, 0.92, 0.035, 0.5, 0xf2f1ec).rod([s * 0.56, F, e * 1.07], [s * 0.56, F + 0.73, e * 1.07], 0.026, OC, 10).rod([s * 0.56, F, e * 1.07], [s * 0.56, F + 0.015, e * 1.07], 0.075, OC, 14); if (r() < 0.5) b.rod([s * 1.1, F + 0.76, e * 1.07], [s * 1.1, F + 0.94, e * 1.07], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10);
      if (n === 8) { const z = e * 8.8; for (const y of [0.1, 0.78, 1.4]) b.box(s * 0.86, F + y, z, 0.88, 0.025, 0.62, 0x9aa0a1); for (const x of [0.43, 1.28]) for (const k of [-0.3, 0.3]) b.rod([s * x, F, z + k], [s * x, F + 1.85, z + k], 0.013, OC, 8); for (const [x, y, w, h, c] of [[0.64, 0.12, 0.36, 0.52, 0x2c4f70], [1.06, 0.12, 0.36, 0.58, 0x33302e], [0.84, 0.8, 0.6, 0.38, 0x7a2a24]]) b.kufor(s * x, F + y + h / 2, z, w, h, 0.42, c); }
    }
    for (const z of [-4.2, 4.2]) b.box(0, 3.36, z, 0.5, 0.12, 0.06, 0x17191b).box(0, 3.36, z + 0.032, 0.4, 0.045, 0.004, 0xf0a030).box(0, 3.36, z - 0.032, 0.4, 0.045, 0.004, 0xf0a030); return { b, S };
  },
  os: [[-11.9, 0], [11.9, 0]], chodba: [[-0.2, 0.2, -9.3, 9.3], [-0.24, 0.24, -10.8, -9.1], [-0.24, 0.24, 9.1, 10.8]],
};
