// Oddielové vozne A a AB ZSSK (rady 51 56 19-41 a 51 56 39-41, Waggonbau Bautzen 1975 až 1984): 24,5 m, 140 km/h.
// A má deväť oddielov 1. triedy po 6 miest. AB má štyri oddiely 1. triedy po 6 a päť oddielov 2. triedy po 8 miest. Vpravo chodbička.
import { skrina, vnutro, F, HW, OC, STROP } from './spolocne.js';
import { Builder } from '../../build.js';
import { stenaCh, X, CER, PASB, CI } from './bc.js';
import { lavica, police } from './bds.js';
import { nahoda } from './ludia.js';

const KR = 0xe8dfca, RAM = 0x7a7462, DR = 0xb26a2c, BI = 0xf0efe8, ZLT = 0xf0c81e, LAT = 0x47444a, PRU = 0x9c2a30, OBR = 0xf1efe8, K2 = [0x7e1420, 0x8c1a26, 0x6e101c, 0, 0, 0], ZAD = [[0.5, 1.34], [0.5, 1.34]], xm = (X - 1.34) / 2, l = X + 1.34;

/** kreslo 1. triedy: sivý plyš s červeným pruhom, široká hlava s ušami, biely obrúsok; d = +1 pozerá na +z */
function kreslo(b, x, z, d, S, biely) {
  const w = 0.55, t = -d * 0.16; b.box(x, F + 0.41, z + d * 0.04, w, 0.16, 0.56, LAT).box(x, F + 0.494, z + d * 0.04, 0.13, 0.006, 0.54, PRU).box(x, F + 0.8, z - d * 0.25, w - 0.04, 0.68, 0.12, LAT, 0, t).box(x, F + 0.8, z - d * 0.184, 0.12, 0.66, 0.012, PRU, 0, t).box(x, F + 1.27, z - d * 0.32, w - 0.02, 0.28, 0.13, biely ? OBR : LAT, 0, t); if (!biely) b.box(x, F + 1.27, z - d * 0.25, 0.12, 0.26, 0.012, PRU, 0, t);
  for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.04), F + 1.27, z - d * 0.25, 0.07, 0.26, 0.12, biely ? OBR : LAT, 0, t).box(x + s * (w / 2 + 0.012), F + 0.66, z + d * 0.02, 0.07, 0.07, 0.42, 0x3a373c).box(x + s * (w / 2 + 0.012), F + 0.53, z - d * 0.14, 0.05, 0.22, 0.08, 0x3a373c); b.box(x, F + 0.18, z - d * 0.02, w - 0.08, 0.3, 0.42, 0x55595b); S.push({ x, z, ry: d > 0 ? Math.PI : 0 });
}
/** T = zoznam oddielov [trieda, dĺžka] od predného konca */
function vozen(T, { biely, zaves }) {
  const c = T.reduce((a, t) => a + t[1], 0); let z0 = -c / 2; const O = T.map(([t, d]) => { const o = { t, z: z0 + d / 2, h: d / 2 }; z0 += d; return o; }), W = O.map((o) => { const w = o.t === 1 ? 0.68 : 0.62; return [o.z - w, o.z + w, 2.06, 2.98, 0.44]; }), P = [...W, ...[-1, 1].map((e) => [e * 9.95 - 0.36, e * 9.95 + 0.36, 2.06, 2.98, 0.4])], jeden = O.filter((o) => o.t === 1), a1 = jeden[0].z - jeden[0].h, a2 = jeden.at(-1).z + jeden.at(-1).h;
  return {
    zad: ZAD, exterier: () => skrina({ L: W, P, pas: PASB, celo: CER, dvereF: CER, linka: false, cire: [[1, -1], [1, 1]], znak(b, s) { b.box(s * (HW + 0.004), 3.24, (a1 + a2) / 2, 0.012, 0.09, a2 - a1 - 0.04, ZLT); } }), // žltý pás len nad oddielmi 1. triedy
    svetla() { const o = new Builder(); for (const q of O) o.box(xm, STROP - 0.03, q.z, 0.5, 0.03, 0.2, 0xfff3d6).box(0.97, STROP - 0.03, q.z, 0.14, 0.03, 1.1, 0xfff3d6); for (const z of [-11.2, 11.2]) o.box(0, STROP - 0.03, z, 0.3, 0.03, 0.3, 0xfff3d6); return o.build(); },
    interier() {
      const r = nahoda(1941 + T.length + jeden.length), S = [], b = vnutro({ L: W, P, zad: ZAD, koberec: 0, podlaha: 0x5c3a30, zaves, steny: KR, spodok: 0xd9cfb6 }), HR = [O[0].z - O[0].h, ...O.map((o) => o.z + o.h)];
      HR.forEach((z, i) => { b.box(xm, 2.34, z, l, 2.2, 0.05, KR); for (const s of [-1, 1]) if ((i || s > 0) && (i < O.length || s < 0)) { b.box(xm, F + 1.72, z + s * 0.028, l - 0.04, 0.8, 0.008, DR); b.box(xm, F + 1.72, z + s * 0.034, 0.2, 0.3, 0.004, 0x8fa3ab); } });
      for (const { t, z, h } of O) { stenaCh(b, z, KR, RAM, h); for (const d of [-1, 1]) { const q = z - d * (h - 0.33); if (t === 1) for (const x of [-1.0, -0.375, 0.25]) kreslo(b, x, q, d, S, biely); else lavica(b, q, d, r, S, K2); police(b, z - d * (h - 0.93), d, r); b.box(-1.2, F + 0.74, z - d * 0.22, 0.24, 0.025, 0.32, BI); }
        b.box(-1.29, F + 0.6, z, 0.08, 0.24, 0.2, 0x6d7375).box(-1.245, F + 0.62, z, 0.006, 0.07, 0.07, 0x2459a6).box(X - 0.03, 3.3, z, 0.012, 0.15, 0.16, 0xc4261d).box(X + 0.03, F + 1.66, z - 0.6, 0.01, 0.26, 0.2, t === 1 ? ZLT : 0x2459a6).cislo(O.findIndex((o) => o.z === z) + 1, X + 0.036, F + 1.66, z - 0.6, 0.14, t === 1 ? CI : 0xffffff); if (r() < 0.5) b.rod([-1.18, F + 0.755, z + 0.26], [-1.18, F + 0.95, z + 0.26], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); }
      b.rod([1.27, 2.0, -9.2], [1.27, 2.0, 9.2], 0.017, OC, 8); return { b, S };
    },
    os: [[-11.9, 0], [-10.9, 0.1], [-10.5, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]], chodba: [[0.74, 1.2, -10.8, 10.8], ...O.flatMap(({ z }) => [[0.35, 0.8, z - 0.2, z + 0.2], [-0.95, 0.45, z - 0.16, z + 0.16]])],
  };
}
const roz = { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 39000, bv: 58 }, cisla = (n, a, c) => [[`SK-ZSSK  ${n}`, 0.085, 1.02, 1.6, '#23282b', HW + 0.006], ['140 km/h', 0.07, 1.02, -4.4, '#23282b', HW + 0.006], [a, 0.3, 2.72, -9.3, '#f1f1ec', HW + 0.006], [c, 0.3, 2.72, 9.3, '#f1f1ec', HW + 0.006]];
export const a1 = { id: 'A', nazov: 'Oddielový vozeň A 1. triedy', napis: ['', ''], obsad: 0.4, roz, texty: cisla('A  51 56 19-41 072-0', '1', '1'), ...vozen(Array(9).fill([1, 2.067]), { biely: 1, zaves: 0xd6b64c }) };
export const ab = { id: 'AB', nazov: 'Oddielový vozeň AB 1. a 2. triedy', napis: ['', ''], obsad: 0.5, roz, texty: cisla('AB  51 56 39-41 001-5', '1', '2'), ...vozen([...Array(4).fill([1, 2.2]), ...Array(5).fill([2, 1.96])], { zaves: 0 }) };
