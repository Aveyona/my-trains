// Vozeň BDsheer ZSSK (rad 61 56 82-70 101 až 106, Győr, prestavba ŽOS Vrútky): 24,5 m, 45 t, 26 miest a 2 sklopné, 25 bicyklov, 160 km/h.
// Poradie od predného konca (−z): bezbariérové WC, oddiel pre vozíčkarov, nakladacie dvere so zdvíhacou plošinou a veľká miestnosť na bicykle, štyri oddiely po 6 miest, WC. Chodbička je vpravo.
import { Builder } from '../../build.js';
import { skrina, vnutro, F, HW, OC, STROP } from './spolocne.js';
import { rad, brana, sklena, polica, priecka, stolik, preVozik, stlpiky, znakBicykla } from './bdghmeer.js';
import { posun, miesta } from './posun.js';
import { bicykel } from './pripojny.js';
import { nahoda } from './ludia.js';

const KR = 1.9, ZS = 1.7, Z1 = ZS + 4 * KR, ZP = -6.1, ZW = -8.35, ZK = -10.6, DV = -4.4, X = 0.6, XW = 0.42, XB = 0.17, sr = (i) => ZS + (i + 0.5) * KR; // sr = stredy oddielov
const okno = (z, w, v) => [z - w / 2, z + w / 2, 2.06, 2.98, v], DVV = { typ: 'posuv', z: [-11.2, 11.2, DV], nakl: DV }, VELKE = [okno(-7.2, 1.3, 0.4), okno(-2.1, 1.3), okno(0.1, 1.24), ...[0, 1, 2, 3].map((i) => okno(sr(i), 1.24, i > 1 ? 0.4 : undefined))];
const L = [[...okno(-9.4, 0.72, 0.4), 1], ...VELKE], P = [okno(-9.7, 0.72, 0.4), ...VELKE, okno(9.95, 0.72, 0.4)];
const CER = 0xc4161c, BIE = 0xe9ebea, SIV = 0x8d9294, CI = 0x17191b, STE = 0xeae6dc, ORA = 0xe2571c, SED = { MOD: 0x1d468e, MO2: 0xc2203a }, TMA = 0x2c3134, TRU = 0xaab0b2, XS = [-1.045, -0.48, 0.085];

export const bdsheer = {
  id: 'BDH', nazov: 'Vozeň BDsheer pre bicykle a vozíčkarov', napis: ['', ''], novy: true, obsad: 0.55, zad: [[-1.34, 1.34], [0.5, 1.34]], priecky: [], wc: [{ x: 0.5, s: 1, h: 1.84, z: 9.95 }], roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 45000, bv: 72 },
  texty: [['SK-ZSSK  BDsheer  61 56 82-70 101-1', 0.085, 1.03, 1.2, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, 6.0, '#23282b', HW + 0.006], ['2', 0.32, 2.72, -8.45, '#f1f1ec', HW + 0.006], ['2', 0.3, 2.78, 9.33, '#f1f1ec', HW + 0.006], ['25×', 0.11, 1.82, -2.1, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L, P, dv: DVV, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, 1]], pas: [[0.96, 1.12, SIV], [1.12, 1.92, BIE], [1.92, 3.34, CER]],
    nastup(b, gl, s) {
      const x = s * (HW + 0.006); for (const e of [-1, 1]) { const z = e * 11.2; b.rod([s * 1.46, 1.45, z + e * 0.52], [s * 1.46, 2.75, z + e * 0.52], 0.015, OC); for (const [y, q] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * q, y, z, 0.26, 0.035, 0.76, 0x24282a); for (const k of [-0.38, 0.38]) b.box(s * 1.25, 0.72, z + k, 0.1, 0.5, 0.02, 0x24282a); }
      if (s < 0) b.box(s * (HW - 0.004), 2.52, -9.4, 0.012, 0.9, 0.7, 0xcfd8da); znakBicykla(b, x, -2.1); // mliečne sklo WC
      for (const [z, h] of [[8.1, 0.46], [8.3, 0.28], [8.5, 0.42]]) b.box(x, 1.3 + h * 0.4, z, 0.008, h * 0.8, 0.12, CI).rod([x - s * 0.004, 1.36 + h * 0.9, z], [x + s * 0.004, 1.36 + h * 0.9, z], 0.05, CI, 14).box(x, 1.3 + h * 0.62, z, 0.008, 0.035, 0.24, CI); // rodinný znak
    } }),
  svetla() { const o = new Builder(), T = 0xfff3d6; for (let i = 0; i < 4; i++) o.box(-0.38, STROP - 0.03, sr(i), 0.16, 0.03, 0.9, T).box(0.97, STROP - 0.05, sr(i), 0.1, 0.03, 1.1, T); for (const [x, z, l] of [[0.8, -9.5, 1.2], [0.8, -7.2, 1.2], [-0.45, -9.5, 0.9], [-0.45, -7.2, 1.1], [0.75, -4.4, 0.9], [-0.6, -4.4, 1.2], [0.75, -1.9, 1.2], [-0.6, -1.9, 1.2], [0.75, 0.4, 1.2], [-0.6, 0.4, 1.2]]) o.box(x, STROP - 0.03, z, 0.14, 0.03, l, T); for (const e of [-1, 1]) o.box(0, STROP - 0.03, e * 11.2, 0.3, 0.03, 0.3, T); return o.build(); },
  interier() {
    const r = nahoda(8270), S = [], Q = [], b = vnutro({ dv: DVV, L, P, zad: [[-1.34, 1.34], [0.5, 1.34]], koberec: 0, podlaha: 0x4a5257, zaves: 0x8f8a86, steny: STE, spodok: 0xdcd7ca });
    // predok: WC a oddiel pre vozíčkarov sú otočené oproti vozňu Bdghmeer, WC je na konci
    preVozik(posun(b, -17.6, 1, -1), Q, r, { HL: 0xeadfc4, HO: 0xf0e8d4, TM: ORA, SKR_: 0xe4d8ba, more: 0, sed: SED, RAMS: TMA, TRU }); miesta(S, Q, -17.6, 1, -1); stlpiky(posun(b, DV + 5.3));
    brana(b, ZK, XW); brana(b, ZP, XW); brana(b, ZS, XW); for (const z of [ZK, ZW, ZP, ZS]) priecka(b, z, XW, STE); b.box((XW + X) / 2, 2.35, ZS + 0.03, X - XW, 2.22, 0.05, STE); for (let i = 1; i <= 4; i++) priecka(b, ZS + i * KR, X, STE);
    // miestnosť na bicykle: oranžový rám pri dverách, dve skupiny bicyklov v držiakoch, pracovný pult a skriňa
    { const o0 = -5.1, o1 = -3.7, p0 = -0.9, p1 = 0.3; for (const [a, c] of [[ZP, o0], [o1, p0], [p1, ZS]]) b.box(XB, 2.35, (a + c) / 2, 0.05, 2.22, c - a, STE); for (const [a, c] of [[o0, o1], [p0, p1]]) { b.box(XB, 3.36, (a + c) / 2, 0.05, 0.2, c - a, STE).box(XB, F + 0.006, (a + c) / 2, 0.1, 0.012, c - a, OC); for (const k of [a, c]) b.box(XB, 2.27, k, 0.07, 2.04, 0.05, ORA); b.box(XB + 0.045, 2.24, c + (c - a) / 2 + 0.03, 0.028, 1.98, c - a, 0xd9dad6); }
      [0x2459a6, 0xc4261d, 0x2f8a4a, 0xe0a020, 0x3a3e40].forEach((c, i) => { bicykel(b, -1.18 + i * 0.27, F + 0.38, ZS - 0.4, c); if (i % 2 === 0) bicykel(b, -1.18 + i * 0.27, F + 0.38, -1.75, [0xc4261d, 0, 0x2459a6, 0, 0x55808a][i]); }); for (const z of [ZS - 0.05, -2.62]) b.box(-0.62, F + 1.8, z, 1.4, 0.06, 0.05, 0x7d8385); b.box(-0.62, F + 0.9, -2.67, 1.42, 1.8, 0.03, 0xcfd2cf);
      b.box(-1.0, F + 0.95, ZP + 0.2, 0.62, 1.9, 0.34, 0xd2d0c8).box(-0.68, F + 0.95, ZP + 0.375, 0.02, 0.12, 0.012, OC).rod([-0.4, F + 0.02, ZP + 0.14], [-0.4, F + 0.5, ZP + 0.14], 0.075, 0xc4261d, 12); }
    // štyri oddiely po šesť miest s presklenou stenou v tmavom ráme
    for (let i = 0; i < 4; i++) { const z = sr(i), a = z - KR / 2; sklena(b, X, a + 0.025, a + KR - 0.025, z - 0.34, z + 0.34, TMA); for (const d of [-1, 1]) { rad(b, XS, z - d * 0.6, d, S, r, SED); polica(b, z - d * 0.08, d, -1.3, X - 0.05, r, TRU); } stolik(b, z); b.box(X + 0.03, 3.36, z, 0.01, 0.1, 0.24, 0x2350a8); if (r() < 0.5) b.rod([-1.12, F + 0.737, z + 0.1], [-1.12, F + 0.93, z + 0.1], 0.03, 0x6fb4d8, 10); }
    b.rod([1.27, 1.98, ZS + 0.12], [1.27, 1.98, Z1], 0.017, OC, 8).rod([1.27, 1.98, -2.9], [1.27, 1.98, ZS - 0.12], 0.017, OC, 8);
    for (const e of [-1, 1]) for (const s of [-1, 1]) for (let k = 0; k < 6; k++) b.box(s * 0.79, F + 0.013, e * 11.2 - 0.3 + k * 0.12, 0.04, 0.003, 0.06, k % 2 ? CI : 0xe8bd1c); return { b, S };
  },
  os: [[-11.9, 0], [-11.0, 0.2], [-10.5, 0.9], [-6.2, 0.9], [-5.9, 0.7], [1.0, 0.7], [1.35, 0.96], [10.4, 0.96], [10.9, 0.1], [11.9, 0]],
  vozik: { vpravo: [[0.95, DV - 0.55], [0.82, -5.7], [0.87, -6.2], [0.87, -6.72], [0.05, -6.72], [-0.1, -7.2]], vlavo: [[-0.75, DV - 0.5], [-0.35, -4.46], [0.72, -4.46], [0.82, -5.7], [0.87, -6.2], [0.87, -6.72], [0.05, -6.72], [-0.1, -7.2]], ry: Math.PI / 2 }, // cesta vozíka od plošiny do oddielu
  chodba: [[0.62, 1.16, -10.85, -6.0], [0.62, 0.98, -6.3, -3.0], [0.35, 0.98, -5.1, -3.0], [0.35, 1.16, -3.0, 1.45], [0.78, 1.18, 1.3, 10.85], [0, 0.7, -6.98, -6.68], [-0.35, 0.25, -7.35, -6.68], [0.0, 0.7, -10.1, -9.5], [-0.75, 0.25, -9.98, -9.3], [-0.95, 0.5, -5.0, -3.9], [-0.95, 0.5, -0.75, 0.15], ...[0, 1, 2, 3].flatMap((i) => [[0.35, 0.85, sr(i) - 0.18, sr(i) + 0.18], [-0.65, 0.45, sr(i) - 0.16, sr(i) + 0.16]])],
};
