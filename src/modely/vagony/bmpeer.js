// Vozeň Bmpeer ZSSK (rad 61 56 20-70 201 až 253, ŽOS Vrútky 2007 až 2010): 26,4 m, 48,5 t, 76 miest, 160 km/h, klimatizácia.
// Jeden oddiel 2 + 2 rozdelený v strede oranžovou priečkou s displejom; pri priečke a na koncoch miesta oproti sebe pri sklopných stoloch, inak sedadlá za sebou. Na každom konci WC a regál na kufre.
import { skrina, vnutro, F, HW, OC } from './spolocne.js';
import { OKNA, podvozokSF, doplnky, koniec, strop, svetlaPas, CER, PAS, WCB, DVERE, ZAD, OS, CHODBA } from './bmpz.js';
import { nahoda } from './ludia.js';

const LAT = 0x182a63, MOD = 0x5b8fc4, SKR = 0xc9cfd3, DR = 0xdcb476, ORA = 0xe0662c, ZLT = 0xecca8c, CI = 0x17191b;
/** sedadlo: tmavomodrá látka s bodkami, svetlomodrá hlava s ušami, svetlá škrupina so stolíkom vzadu, držadlo pri uličke; d = +1 pozerá na +z, u = strana uličky */
function sed(b, x, z, d, r, u, st) {
  const w = 0.46, t = -d * 0.15, C = Math.cos(t), Q = Math.sin(t), yc = F + 0.78, zc = z - d * 0.24; b.box(x, F + 0.41, z + d * 0.02, w, 0.13, 0.48, LAT).box(x, yc, zc, w, 0.66, 0.09, LAT, 0, t).box(x, F + 1.22, z - d * 0.3, w - 0.04, 0.27, 0.11, MOD, 0, t).box(x, F + 0.88, z - d * 0.312, w, 0.86, 0.03, SKR, 0, t); for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.03), F + 1.22, z - d * 0.23, 0.05, 0.25, 0.1, MOD, 0, t);
  if (st) b.box(x, F + 0.86, z - d * 0.332, w - 0.08, 0.34, 0.016, 0xb3babf, 0, t); if (u) b.rod([x + u * 0.06, F + 1.42, z - d * 0.34], [x + u * 0.2, F + 1.42, z - d * 0.34], 0.014, 0xe6e8e8, 7);
  const bod = (f, a, v, c) => { const p = [[a, v], [a + 0.026, v + 0.006], [a + 0.02, v + 0.022], [a - 0.004, v + 0.016]].map(([q, k]) => f(q, k)); b.quad(...(d > 0 ? p : p.reverse()), c); }, op = (a, v) => [x + a, yc + v * C - d * 0.0485 * Q, zc + v * Q + d * 0.0485 * C], se = (a, v) => [x + a, F + 0.4775, z + d * (0.02 - v)];
  for (let i = 0; i < 8; i++) bod(op, -0.19 + ((i * 0.137 + r() * 0.05) % 0.36), -0.28 + i * 0.065, i % 3 ? 0x6fa4f0 : 0xe08a4a); for (let i = 0; i < 4; i++) bod(se, -0.19 + ((i * 0.171 + r() * 0.05) % 0.36), -0.18 + i * 0.09, i % 3 ? 0x6fa4f0 : 0xe08a4a);
}
function dvojica(b, s, z, d, r, S, st) { const m = s * 0.82; for (const x of [s * 0.58, s * 1.06]) { sed(b, x, z, d, r, x === s * 0.58 ? -s : 0, st); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); } b.box(m, F + 0.32, z, 0.92, 0.06, 0.4, SKR).box(m, F + 0.15, z - d * 0.02, 0.14, 0.3, 0.26, 0xaab1b5); for (const x of [s * 0.335, m, s * 1.3]) b.box(x, F + 0.66, z + d * 0.02, 0.045, 0.035, 0.36, DR).box(x, F + 0.55, z - d * 0.15, 0.03, 0.22, 0.05, SKR); }
/** stôl so sklopnými krajmi; w = vyklopený naširoko */
function stol(b, s, z, w, r) { b.box(s * 0.84, F + 0.74, z, 0.96, 0.03, w ? 0.62 : 0.32, 0xf0e4c4).box(s * 0.36, F + 0.74, z, 0.012, 0.034, w ? 0.62 : 0.32, DR); for (const k of w ? [-0.15, 0.15] : [0]) b.box(s * 0.84, F + 0.756, z + k, 0.92, 0.003, 0.012, 0x8a7a58); b.rod([s * 0.56, F, z], [s * 0.56, F + 0.73, z], 0.026, OC, 10).rod([s * 0.56, F, z], [s * 0.56, F + 0.015, z], 0.075, OC, 14); if (r() < 0.5) b.box(s * 0.9, F + 0.762, z, 0.22, 0.008, 0.16, [0xc4261d, 0x2459a6, 0xf2efe6][r() * 3 | 0]); }

export const bmpeer = {
  id: 'BMP', nazov: 'Vozeň Bmpeer 2. triedy', napis: ['', ''], novy: true, obsad: 0.6, zad: ZAD, priecky: DVERE, wc: WCB, podv: podvozokSF, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 48460, bv: 76 },
  texty: [['SK-ZSSK  Bmpeer  61 56 20-70 201-4', 0.085, 1.065, 2.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, -3.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.32, 2.82, e * 9.88, '#f4f4f0', HW + 0.006])],
  exterier: () => skrina({ L: OKNA, P: OKNA, d: 0.95, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: PAS, znak: doplnky }), svetla: svetlaPas,
  interier() {
    const r = nahoda(2070), S = [], b = vnutro({ d: 0.95, L: OKNA, P: OKNA, zad: ZAD, koberec: 0, podlaha: 0x1f2f63, zaves: 0xe0703c, steny: ZLT, spodok: 0xe6c184 }); koniec(b, -1, -1, { dub: ORA }); koniec(b, 1, 1, { dub: ORA }); strop(b, r, 9.0, [-5, 5]);
    for (const s of [-1, 1]) for (const e of [-1, 1]) { const n = s === e ? 6 : 7, z0 = 1.74 + n * 0.84; dvojica(b, s, e * 0.42, e, r, S); stol(b, s, e * 1.07, s === e, r); for (let i = 0; i < n; i++) dvojica(b, s, e * (1.72 + i * 0.84), -e, r, S, i < n - 1); dvojica(b, s, e * (z0 - 0.12), e, r, S); stol(b, s, e * (z0 + 0.53), s !== e, r); dvojica(b, s, e * (z0 + 1.18), -e, r, S); }
    for (const s of [-1, 1]) b.box(s * 0.86, 2.34, 0, 0.94, 2.2, 0.07, ORA); b.box(0, 3.32, 0, 0.8, 0.24, 0.07, ORA); for (const k of [-1, 1]) b.box(0, 3.3, k * 0.045, 0.7, 0.14, 0.03, CI).box(0, 3.3, k * 0.062, 0.6, 0.05, 0.004, 0xd8321e); // stredná priečka s displejom
    return { b, S };
  },
  os: OS, chodba: CHODBA,
};
