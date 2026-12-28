// Vozeň Bdgteer ZSSK (rad 61 56 20-00 101 až 150, ŽOS Trnava 2010 až 2015, prestavba vozňov Bdt a Bdtee): 24,5 m, 80 miest a 5 sklopných, 120 km/h.
// Zadný koniec (+z): miestnosť na päť bicyklov hneď pri dverách, vpravo sklopné sedadlá pod oknami, vľavo skriňa s rozvádzačom a služobný oddiel. Za presklenou priečkou veľký oddiel 2 + 2 bez stolíkov, na prednom konci dve WC.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { skrina, vnutro, okna, polica, F, HW, OC, STROP } from './spolocne.js';
import { znakBicykla } from './bdghmeer.js';
import { nahoda } from './ludia.js';

export const RO = 1.69, sr = (i) => 6.75 - i * RO, SZ = RO / 2 - 0.31, ZP = 7.64, XS = -0.4, ZK = 9.72; // stredy okien, priečka, stena služobného oddielu a jeho koniec pri dverách
export const VET = [0, 3, 4, 9], uzke = [8.5, 10.05].map((z) => [z - 0.31, z + 0.31, 2.02, 3.0, 0]), VELKE = okna(0, 9, 1.22, undefined, undefined, sr).map((o, i) => (VET.includes(i) ? [...o, 0.26] : [...o, 0])).sort((a, c) => a[0] - c[0]);
const P = [...VELKE, ...uzke], L = [...VELKE, [8.2, 9.1, 2.02, 3.0, 0.26]];
export const CER = 0xc4161c, SIV = 0x8d9294, BIE = 0xe9ebea, STE = 0xe6e5e0, RAM = 0xb4b7b6, CI = 0x17191b, LAT = 0x1b3580, SVE = 0x3f86cf, OPI = 0xd4d6d4, ZLT = 0xe8bd1c;

/** sedadlo: tmavomodrá látka s bodkami, svetlomodrá koženka hore, svetlé opierky, noha na podlahe; d = +1 pozerá na +z */
function sed(b, x, z, d, r) {
  const w = 0.46, t = -d * 0.13, C = Math.cos(t), Q = Math.sin(t), yc = F + 0.78, zc = z - d * 0.25; b.box(x, F + 0.4, z + d * 0.02, w, 0.13, 0.47, LAT).box(x, yc, zc, w, 0.66, 0.1, LAT, 0, t).box(x, F + 1.2, z - d * 0.305, w - 0.02, 0.24, 0.115, SVE, 0, t);
  const bod = (f, u, v, c) => { const p = [[u, v], [u + 0.026, v + 0.006], [u + 0.02, v + 0.022], [u - 0.004, v + 0.016]].map(([q, k]) => f(q, k)); b.quad(...(d > 0 ? p : p.reverse()), c); }, op = (u, v) => [x + u, yc + v * C - d * 0.0535 * Q, zc + v * Q + d * 0.0535 * C], se = (u, v) => [x + u, F + 0.4675, z + d * (0.02 - v)];
  for (let i = 0; i < 9; i++) bod(op, -0.19 + ((i * 0.137 + r() * 0.05) % 0.36), -0.28 + i * 0.06, i % 3 ? 0x6fa4f0 : 0xd0604a); for (let i = 0; i < 4; i++) bod(se, -0.19 + ((i * 0.171 + r() * 0.05) % 0.36), -0.18 + i * 0.09, i % 3 ? 0x6fa4f0 : 0xd0604a);
}
/** dvojica sedadiel so spoločnou nohou a opierkami */
function dvojica(b, xs, z, d, r, S) { const m = (xs[0] + xs[1]) / 2; for (const x of xs) { sed(b, x, z, d, r); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); } b.box(m, F + 0.31, z, 0.92, 0.05, 0.42, OPI).box(m, F + 0.145, z - d * 0.03, 0.2, 0.29, 0.3, OPI); for (const x of [m - 0.475, m, m + 0.475]) b.box(x, F + 0.64, z + d * 0.02, 0.04, 0.035, 0.38, OPI).box(x, F + 0.54, z - d * 0.17, 0.03, 0.22, 0.05, OPI); }
/** bicykel zavesený za predné koleso pod stropom, stojí kolmo na bočnú stenu */
export function zaveseny(b, z, c) {
  const T = (x, y) => b.geo(new THREE.TorusGeometry(0.33, 0.018, 6, 22), CI, new THREE.Matrix4().makeTranslation(x, y, z)), p = [0.92, F + 1.62, z], q = [0.92, F + 0.56, z], k = [0.9, F + 1.0, z], s = [0.42, F + 0.86, z], h = [0.5, F + 1.42, z]; T(p[0], p[1]); T(q[0], q[1]);
  for (const [a, e] of [[p, h], [h, k], [h, s], [s, k], [k, q], [q, s]]) b.rod(a, e, 0.015, c, 6); b.box(0.34, F + 0.84, z, 0.05, 0.22, 0.1, CI).rod([0.4, F + 1.46, z - 0.22], [0.4, F + 1.46, z + 0.22], 0.012, CI, 6);
}

export function salon(b, S, r) {
  // --- veľký oddiel: desať okien, pri každom dve dvojice oproti sebe na oboch stranách
  for (let i = 0; i < 10; i++) { const z = sr(i); for (const d of [-1, 1]) for (const xs of [[-1.06, -0.58], [0.58, 1.06]]) dvojica(b, xs, z - d * SZ, d, r, S); for (const s of [-1, 1]) { b.box(s * 1.318, 1.92, z, 0.05, 0.03, 0.5, OPI).box(s * 1.325, F + 0.56, z + 0.36, 0.02, 0.09, 0.09, 0xf2f2ec); if (r() < 0.22) b.rod([s * 1.3, 1.935, z + 0.14], [s * 1.3, 2.13, z + 0.14], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); } }
  for (const s of [-1, 1]) { polica(b, s, -9.25, ZP - 0.08, r); b.box(s * 0.88, 2.35, -9.33, 0.92, 2.2, 0.04, STE); }
}
export function stenaZP(b) {
  // --- priečka: posuvné dvere s modrobielymi pruhmi na skle kreslí vlak.js, vpravo okno a zákaz stúpania na plošinu
  b.box((-1.34 - 0.4) / 2, 2.35, ZP, 0.94, 2.22, 0.05, STE).box(0.02, 3.4, ZP, 0.84, 0.14, 0.05, STE); for (const x of [-0.37, 0.41]) b.box(x, 2.29, ZP, 0.05, 2.08, 0.09, RAM); { const a = 0.435, c = 1.34, m = (a + c) / 2, w = c - a; b.box(m, 1.85, ZP, w, 1.2, 0.05, STE).box(m, 3.33, ZP, w, 0.26, 0.05, STE); for (const x of [a + 0.03, c - 0.03]) b.box(x, 2.82, ZP, 0.06, 0.78, 0.05, STE); for (const y of [2.46, 3.19]) b.box(m, y, ZP, w - 0.12, 0.02, 0.06, CI);
  b.geo(new THREE.TorusGeometry(0.15, 0.022, 10, 34), 0xc4261d, new THREE.Matrix4().makeTranslation(m, F + 0.72, ZP + 0.035)).geo(new THREE.CylinderGeometry(0.15, 0.15, 0.008, 34).rotateX(Math.PI / 2), 0xf4f4f0, new THREE.Matrix4().makeTranslation(m, F + 0.72, ZP + 0.029)).rod([m - 0.1, F + 0.82, ZP + 0.04], [m + 0.1, F + 0.62, ZP + 0.04], 0.018, 0xc4261d, 8).box(m - 0.12, 3.33, ZP + 0.028, 0.3, 0.13, 0.006, 0xc4261d); } b.box(0.02, 3.4, ZP + 0.03, 0.4, 0.07, 0.01, 0x2459a6).box(0.02, 3.4, ZP - 0.03, 0.44, 0.09, 0.02, CI).box(0.02, 3.4, ZP - 0.042, 0.34, 0.04, 0.004, 0xf0a030);
}
/** päť sklopných sedadiel pod oknami miestnosti na bicykle */
export function sklopne(b) {
  for (let i = 0; i < 5; i++) { const z = 7.98 + i * 0.46; b.box(1.27, F + 0.5, z, 0.07, 0.42, 0.42, 0x8d9294).box(1.225, F + 0.52, z, 0.035, 0.4, 0.4, LAT).box(1.29, F + 0.86, z, 0.05, 0.3, 0.42, LAT); for (let k = 0; k < 5; k++) b.box(1.205, F + 0.38 + k * 0.07, z - 0.14 + ((k * 0.13 + i * 0.05) % 0.3), 0.004, 0.014, 0.018, k % 3 ? 0x6fa4f0 : 0xd0604a); } b.rod([1.2, F + 0.1, 7.75], [1.2, F + 0.1, 10.3], 0.035, OPI, 10);
}
/** háky pod stropom a zavesené bicykle */
export function haky(b) {
  for (const x of [0.86, 1.06]) b.rod([x, 3.24, ZP + 0.05], [x, 3.24, 10.4], 0.016, OC, 8); for (let i = 0; i < 5; i++) { const z = 7.98 + i * 0.52; b.rod([1.06, 3.24, z], [0.86, 3.24, z], 0.012, OC, 7).rod([0.86, 3.24, z], [0.86, 3.19, z], 0.012, OC, 7); } zaveseny(b, 8.5, 0x2459a6); zaveseny(b, 9.54, 0xc4261d);
}
/** žltočierne hrany schodov */
export function hrany(b) {
  for (const e of [-1, 1]) for (const s of [-1, 1]) for (let k = 0; k < 6; k++) b.box(s * 0.79, F + 0.013, e * 11.2 - 0.3 + k * 0.12, 0.04, 0.003, 0.06, k % 2 ? CI : ZLT);
}
export function svetla24(sluz) { const o = new Builder(), T = 0xfff3d6; for (let i = 0; i < 10; i++) for (const x of [-0.35, 0.35]) o.box(x, STROP - 0.03, sr(i), 0.14, 0.03, 1.15, T); for (const z of [8.3, 9.5]) o.box(0.35, STROP - 0.03, z, 0.3, 0.03, 0.3, T); if (sluz) o.box(-0.85, STROP - 0.03, 8.65, 0.14, 0.03, 0.8, T); for (const e of [-1, 1]) o.box(0, STROP - 0.03, e * 11.2, 0.3, 0.03, 0.3, T); return o.build(); }

export const bdgteer = {
  id: 'BDE', nazov: 'Vozeň Bdgteer 2. triedy pre bicykle', napis: ['', ''], novy: true, obsad: 0.55, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 41000, bv: 60 }, zad: [[-0.42, 0.42], [-0.42, 0.42]], priecky: [[0, 0.84, -10.6, -0.79], [0.02, 0.72, ZP, 0.72]], wc: [{ x: -0.42, s: 1, h: 0.92, z: -9.95 }, { x: 0.42, s: -1, h: 0.92, z: -9.95 }],
  texty: [['SK-ZSSK  Bdgteer  61 56 20-00 101-1', 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['120 km/h', 0.07, 1.03, -5.4, '#23282b', HW + 0.006], ['2', 0.32, 2.74, 9.28, '#f1f1ec', HW + 0.006], ['2', 0.25, 2.84, -9.3, '#f1f1ec', HW + 0.006], ['5×', 0.1, 1.76, 9.12, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L, P, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, 1], [-1, 1]], pas: [[0.96, 1.12, SIV], [1.12, 1.92, BIE], [1.92, 3.34, CER]], znak(b, s) { znakBicykla(b, s * (HW + 0.006), 8.75); if (s > 0) { b.box(HW + 0.004, 1.56, 0.9, 0.01, 0.5, 0.44, 0xc9ccca); for (let i = 0; i < 8; i++) b.box(HW + 0.011, 1.37 + i * 0.054, 0.9, 0.01, 0.016, 0.4, SIV); } } }),
  svetla: () => svetla24(1),
  interier() {
    const r = nahoda(56), S = [], b = vnutro({ L, P, zad: [[-0.42, 0.42], [-1.34, 1.34]], koberec: 0, podlaha: 0x4a4e51, zaves: 0, steny: STE, spodok: 0xcfd1ce });
    salon(b, S, r); stenaZP(b);
    sklopne(b); haky(b);
    // --- služobný oddiel s presklenými dverami, okno, stolík, dve sedadlá a šatník
    { const a = ZP + 0.025, o0 = 8.5, o1 = 9.14; b.box(XS, 2.35, (a + o0) / 2, 0.05, 2.22, o0 - a, STE).box(XS, 2.35, (o1 + ZK) / 2, 0.05, 2.22, ZK - o1, STE).box(XS, 3.38, (o0 + o1) / 2, 0.05, 0.16, o1 - o0, STE).box((-1.34 + XS) / 2, 2.35, ZK, 1.34 + XS, 2.22, 0.05, STE); const m = (o0 + o1) / 2, x = XS + 0.012; b.box(x, F + 0.42, m, 0.03, 0.8, o1 - o0 - 0.02, RAM).box(x, 3.22, m, 0.03, 0.16, o1 - o0 - 0.02, RAM); for (const k of [o0 + 0.05, o1 - 0.05]) b.box(x, 2.3, k, 0.03, 1.9, 0.08, RAM); for (let i = 0; i < 4; i++) b.box(x + 0.018, F + 0.1 + i * 0.035, m, 0.004, 0.012, 0.4, CI); b.box(x + 0.04, F + 0.98, o0 + 0.06, 0.03, 0.03, 0.12, OC).box(x + 0.02, 3.22, m, 0.004, 0.06, 0.24, 0xffffff);
      b.box(-0.98, F + 0.72, 8.5, 0.6, 0.03, 0.46, 0xeceeec).rod([-0.8, F, 8.5], [-0.8, F + 0.7, 8.5], 0.025, OC, 10); sed(b, -1.02, ZK - 0.42, -1, r); b.box(-1.02, F + 0.17, ZK - 0.4, 0.4, 0.34, 0.36, OPI); b.box(-0.98, F + 1.0, ZP + 0.2, 0.66, 2.0, 0.32, 0xeceeec).box(-0.98, F + 1.35, ZP + 0.365, 0.6, 1.2, 0.006, 0x6d7274).box(-1.1, F + 1.3, ZP + 0.4, 0.24, 0.8, 0.09, 0x23304e); // uniforma v šatníku
      b.box(XS + 0.03, F + 1.62, 9.44, 0.006, 0.42, 0.26, 0xf4f4f0).box(XS + 0.034, F + 1.75, 9.44, 0.004, 0.14, 0.26, 0xc4261d); [[0xc4261d, 1.0], [0xe8bd1c, 0.78], [0x2fa65c, 0.56]].forEach(([c, y]) => b.box(XS + 0.03, F + y, 9.44, 0.012, 0.19, 0.24, 0xe9eae6).box(XS + 0.038, F + y, 9.44, 0.004, 0.06, 0.06, c)); }
    // --- skriňa s elektrickým rozvádzačom pri nástupe a nástupy so žltou hranou
    b.box(-0.93, 2.33, 10.12, 0.8, 2.16, 0.74, 0xd9dbd8).box(-0.525, F + 1.35, 10.12, 0.008, 0.34, 0.42, CI).box(-0.52, F + 1.42, 10.02, 0.006, 0.08, 0.1, 0xf4f4f0).box(-0.52, F + 1.42, 10.18, 0.006, 0.08, 0.1, 0xf4f4f0); for (let i = 0; i < 8; i++) b.box(-0.519, F + 1.24 + (i >> 2) * 0.05, 9.98 + (i % 4) * 0.08, 0.006, 0.02, 0.03, [0x2fa65c, 0xe8bd1c, 0xc4261d, 0xdddddd][i % 4]); b.box(-0.522, F + 0.98, 10.12, 0.006, 0.012, 0.72, 0x8d9294).box(-0.52, F + 1.75, 10.12, 0.006, 0.07, 0.08, ZLT);
    hrany(b);
    return { b, S };
  },
  os: [[-11.9, 0], [-9.6, 0], [7.4, 0], [7.9, 0.02], [10.3, 0.02], [11.9, 0]],
  chodba: [[-0.2, 0.2, -9.5, 7.6], [-0.24, 0.2, -10.8, -9.2], [-0.12, 0.16, 7.3, 8.0], [-0.14, 0.2, 7.8, 10.8], [0.0, 0.95, 8.86, 9.16], [0, 1.0, 9.95, 10.5]],
};
