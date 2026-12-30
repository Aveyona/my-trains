// Vozeň Beer ZSSK (rad 61 56 20-70 031 až 065, Waggonbau Bautzen, prestavba ŽOS Vrútky 2003 až 2006): 24,5 m, 45 t, desať oddielov po 6 miest, 160 km/h, klimatizácia.
// Vľavo oddiely s tyrkysovými rámami a presklenými stenami, vpravo svetlá chodbička s tyrkysovým madlom. Modré sedadlá s farebnými bodkami.
import { skrina, vnutro, svetla, F, HW, OC, ROZT } from './spolocne.js';
import { nahoda } from './ludia.js';

const X = 0.6, STE = 0xe7e9e4, BI = 0xeeeeea, SKL = 0x9fb3b8, CER = 0xc4161c, SIV = 0x8d9294, CI = 0x17191b, ZAD = [[0.5, 1.34], [0.5, 1.34]], KON = 9.3;

/** sedadlo z trojice: tmavomodrá látka s bodkami, modrá hlava s ušami; d = +1 pozerá na +z */
function sed(b, x, z, d, r, { LAT, MOD, obrus }) {
  const w = 0.54, t = -d * 0.14, C = Math.cos(t), Q = Math.sin(t), yc = F + 0.79, zc = z - d * 0.25; b.box(x, F + 0.4, z + d * 0.03, w, 0.14, 0.52, LAT).box(x, yc, zc, w, 0.66, 0.11, LAT, 0, t).box(x, F + 1.25, z - d * 0.31, w - 0.04, 0.28, 0.12, MOD, 0, t); for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.045), F + 1.25, z - d * 0.24, 0.06, 0.26, 0.1, MOD, 0, t);
  if (obrus) { b.box(x, F + 1.24, z - d * 0.243, 0.26, 0.3, 0.012, obrus, 0, t); return; }
  const bod = (f, a, v, c) => { const p = [[a, v], [a + 0.028, v + 0.006], [a + 0.02, v + 0.026], [a - 0.004, v + 0.018]].map(([q, k]) => f(q, k)); b.quad(...(d > 0 ? p : p.reverse()), c); }, op = (a, v) => [x + a, yc + v * C - d * 0.0585 * Q, zc + v * Q + d * 0.0585 * C], se = (a, v) => [x + a, F + 0.4725, z + d * (0.03 - v)];
  for (let i = 0; i < 9; i++) bod(op, -0.22 + ((i * 0.147 + r() * 0.05) % 0.42), -0.28 + i * 0.06, i % 3 ? 0x7fb0f0 : 0xe08a4a); for (let i = 0; i < 5; i++) bod(se, -0.22 + ((i * 0.171 + r() * 0.05) % 0.42), -0.2 + i * 0.08, i % 3 ? 0x7fb0f0 : 0xe08a4a);
}
/** K = farby a rozloženie: n oddielov s rozstupom RZ, TYR a TY2 = rámy, MAT = priečky, LAT a MOD = sedadlá, obrus = obrúsok na hlave (bez bodiek), pasik = pás 1. triedy */
function vozen(K) {
  const { id, nazov, cislo, trieda, obsad, sem, n, RZ, TYR, TY2, MAT, MOD, zaves, pas, pasik } = K, okno = (i) => (i - (n - 1) / 2) * RZ, L = Array.from({ length: n }, (_, i) => [okno(i) - 0.62, okno(i) + 0.62, 2.06, 2.98, 0.27]), P = [...L, ...[-1, 1].map((e) => [e * 9.95 - 0.36, e * 9.95 + 0.36, 2.06, 2.98, 0])];
  return {
      id, nazov, napis: ['', ''], novy: true, obsad, zad: ZAD, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 45000, bv: 70 },
    texty: [[cislo, 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, -4.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => [trieda, 0.3, 2.76, e * 9.29, '#f1f1ec', HW + 0.006])],
    exterier: () => skrina({ L, P, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1]], pas, znak(b, s) { if (pasik) b.box(s * (HW + 0.004), 3.25, 0, 0.012, 0.09, 2 * KON + 1.7, pasik); b.box(s * (HW + 0.004), 1.5, 0.93, 0.01, 0.42, 0.62, 0xc9ccca); for (let i = 0; i < 7; i++) b.box(s * (HW + 0.011), 1.34 + i * 0.054, 0.93, 0.01, 0.016, 0.58, SIV); } }),
    svetla: () => svetla([-0.4, 0.97]),
    interier() {
      const r = nahoda(sem), S = [], b = vnutro({ L, P, zad: ZAD, koberec: 0, podlaha: 0x484c50, zaves, steny: STE, spodok: 0xdcdeda }), xm = (-1.34 + X) / 2, l = X + 1.34;
      // priečky medzi oddielmi: mätový panel, nad sedadlami okienko s rámom
      for (let i = 0; i <= n; i++) { const z = (i - n / 2) * RZ; b.box(xm, F + 0.74, z, l, 1.48, 0.05, MAT).box(xm, F + 2.02, z, l, 0.38, 0.05, STE); for (const x of [-1.31, xm, X - 0.03]) b.box(x, F + 1.65, z, 0.06, 0.36, 0.05, MAT); for (const x of [(-1.28 + xm - 0.03) / 2, (xm + X) / 2 - 0.015]) b.box(x, F + 1.655, z, 0.88, 0.35, 0.012, SKL); }
      for (let i = 0; i < n; i++) { const z = okno(i);
        for (const d of [-1, 1]) { const q = z - d * 0.59; for (const x of [-1.045, -0.48, 0.085]) { sed(b, x, q, d, r, K); S.push({ x, z: q, ry: d > 0 ? Math.PI : 0 }); } for (const x of [-1.32, -0.7625, -0.1975, 0.375]) b.box(x, F + 0.63, q + d * 0.02, 0.04, 0.04, 0.38, x < -1.2 ? MOD : BI).box(x, F + 0.54, q - d * 0.15, 0.035, 0.2, 0.05, BI);
          for (const x of [-0.95, 0.0]) b.box(x, F + 0.16, q - d * 0.04, 0.08, 0.32, 0.3, BI);
          // dve police na batožinu nad sebou
          for (const y of [2.94, 3.2]) { b.rod([-1.32, y + 0.02, z - d * 0.46], [X - 0.03, y + 0.02, z - d * 0.46], 0.016, TYR, 7); for (const k of [0.58, 0.7, 0.82]) b.rod([-1.32, y, z - d * k], [X - 0.03, y, z - d * k], 0.009, OC, 5); b.rod([X - 0.03, y + 0.02, z - d * 0.46], [X - 0.03, y, z - d * 0.82], 0.014, OC, 6); for (const x of [-1.2, -0.37, 0.46]) b.box(x, y - 0.015, z - d * 0.67, 0.03, 0.025, 0.44, BI); } for (let k = 0; k < 3; k++) if (r() < 0.45) b.kufor(-1.02 + k * 0.55, 3.05, z - d * 0.68, 0.42, 0.18, 0.32, [0x2c4f70, 0x7a2a24, 0x33302e, 0x37553a][r() * 4 | 0]);
          // stena do chodbičky: tyrkysový rám, dole panel, hore sklo
          const c = z + d * 0.63; b.box(X, F + 0.3, c, 0.05, 0.6, 0.6, TYR).box(X, 3.32, c, 0.05, 0.28, 0.6, STE).box(X, 3.15, c, 0.055, 0.07, 0.6, TYR); for (const k of [-0.275, 0.275]) b.box(X, 2.48, c + k, 0.05, 1.28, 0.05, TYR); for (let k = 0; k < 4; k++) b.box(X + 0.028, F + 0.16 + k * 0.05, c, 0.006, 0.02, 0.42, TY2); }
        b.box(X, 3.32, z, 0.05, 0.28, 0.68, STE).box(X - 0.03, 3.3, z, 0.012, 0.16, 0.62, 0xc3c8c8).box(X - 0.04, 3.3, z - 0.1, 0.006, 0.08, 0.14, 0x6d7375).box(X - 0.042, 3.3, z + 0.16, 0.008, 0.05, 0.05, 0xc4261d).box(X, F + 0.006, z, 0.1, 0.012, 0.66, OC);
        // odsunuté krídlo dverí s tabuľkou miesteniek
        { const c = z + 0.64, x = X + 0.05; b.box(x, F + 0.12, c, 0.028, 0.24, 0.56, TYR).box(x, 3.14, c, 0.028, 0.1, 0.56, TYR); for (const k of [-0.255, 0.255]) b.box(x, 2.24, c + k, 0.028, 1.74, 0.05, TYR); b.box(x + 0.03, F + 1.0, c - 0.25, 0.04, 0.24, 0.03, BI).box(X + 0.03, F + 1.5, z - 0.63, 0.012, 0.24, 0.3, trieda === '1' ? 0xe0b020 : 0xf2f2ec).box(X + 0.037, F + 1.57, z - 0.63, 0.004, 0.03, 0.22, 0x2459a6).cislo(i + 1, X + 0.0375, F + 1.465, z - 0.63, 0.1, 0x23282b); }
        b.box(-1.2, F + 0.72, z, 0.28, 0.03, 0.44, BI).box(-1.27, F + 0.58, z, 0.12, 0.26, 0.24, 0xd5d8d6).box(-1.205, F + 0.55, z, 0.006, 0.07, 0.07, 0x2459a6); if (r() < 0.5) b.rod([-1.18, F + 0.735, z + 0.1], [-1.18, F + 0.93, z + 0.1], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10);
        for (const s of [-1, 1]) for (let k = 0; k < 2; k++) b.box(0.99 + k * 0.0, 3.43, z + s * 0.75, 0.62, 0.05, 0.06, BI); } // rebrá stropu chodbičky
      b.box(1.27, 2.0, 0, 0.03, 0.09, 2 * KON - 0.2, TYR); for (let i = 0; i <= n; i++) b.box(1.305, 2.0, (i - n / 2) * RZ * 0.98, 0.05, 0.06, 0.08, TY2); for (const e of [-1, 1]) b.box(0.95, 3.3, e * (KON - 0.02), 0.6, 0.2, 0.05, CI).box(0.95, 3.3, e * (KON - 0.05), 0.5, 0.05, 0.01, 0xd8321e); return { b, S };
    },
    os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]], chodba: [[0.74, 1.2, -10.8, 10.8], ...L.flatMap((_, i) => [[0.35, 0.8, okno(i) - 0.2, okno(i) + 0.2], [-0.8, 0.45, okno(i) - 0.17, okno(i) + 0.17]])],
  };
}
export const beer = vozen({ id: 'BEE', nazov: 'Oddielový vozeň Beer 2. triedy', cislo: 'SK-ZSSK  Beer  61 56 20-70 059-6', trieda: '2', obsad: 0.6, sem: 2059, n: 10, RZ: ROZT, TYR: 0x4f9c9c, TY2: 0x3d8080, MAT: 0x86bba8, LAT: 0x20317c, MOD: 0x5b77b4, zaves: 0xa9adb0, pas: [[0.96, 1.12, SIV], [1.12, 1.92, 0xe9ebea], [1.92, 3.34, CER]] });
// Aeer (rad 61 56 19-70 031 až 045, Waggonbau Bautzen, prestavba ŽOS Vrútky 2003 až 2005): 24,5 m, 45 t, deväť oddielov 1. triedy po 6 miest, 160 km/h. Fialové rámy, červené kreslá, žltý pás nad oknami.
export const aeer = vozen({ id: 'AP', nazov: 'Oddielový vozeň Aeer 1. triedy', cislo: 'SK-ZSSK  Aeer  61 56 19-70 031-8', trieda: '1', obsad: 0.45, sem: 1931, n: 9, RZ: 2.067, TYR: 0x6a4aa0, TY2: 0x553a85, MAT: 0xb9c6d6, LAT: 0xa3182c, MOD: 0xa81c30, obrus: 0x861428, zaves: 0x6f6872, pasik: 0xe9cf1e, pas: [[0.96, 1.12, CER], [1.12, 1.92, 0xe9ebea], [1.92, 3.34, CER]] });
