// Vozeň Bdghmeer ZSSK (rad 61 56 28-70, ŽOS Trnava 2009 až 2014, prestavba služobných vozňov z Bautzenu): 26,4 m, 47 miest vrátane štyroch sklopných.
// Poradie od predného konca (−z): oddiel pre vozíčkarov, bezbariérové WC, nakladacie dvere so zdvíhacou plošinou a miestnosť na bicykle, veľký oddiel s 12 miestami, služobný oddiel, štyri oddiely po 6 miest a detský s 5 miestami. Chodbička je vpravo.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { skrina, vnutro, okna, F, HW, OC, STROP } from './spolocne.js';
import { bicykel } from './pripojny.js';
import { nahoda } from './ludia.js';

const D = 0.95, KR = 1.9, SO = 1.02, sr = (i) => SO + i * KR, Z0 = -11.5, ZW = -9.25, ZP = -7.0, ZB = -3.6, ZS = 0.07, Z1 = 11.5, DV = -5.3; // stredy oddielov, priečky a stred nakladacích dverí
const X = 0.6, XW = 0.42, XB = 0.17; // stena chodbičky pri oddieloch, pri WC a pri bicykloch
const velke = okna(0, 5, 1.36, undefined, undefined, sr), okno = (z, w) => [z - w / 2, z + w / 2, 2.06, 2.98], DVV = { typ: 'posuv', z: [-11.2 - D, 11.2 + D, DV], nakl: DV };
const L = [okno(-10.37, 1.36), [...okno(-8.2, 1.36), undefined, 1], okno(-2.8, 0.97), okno(-1.08, 1.36), ...velke];
const CER = 0xc4161c, BIE = 0xe6e7e4, SIV = 0x8d9294, CI = 0x17191b, ZLT = 0xe8bd1c, STE = 0xe3e1dc, RAM = 0xb4b7b6, MOD = 0x1c3c86, MO2 = 0x16306e, OPI = 0xd9d7d0, STOL = 0xd9a263, PRU = 0x2350a8;

/** trojica (n miest) sedadiel so spoločným sedákom, bočnými opierkami hlavy a farebnými bodkami; d = +1 pozerá na +z */
export function rad(b, xs, z, d, S, r, { MOD: MOD_ = MOD, MO2: MO2_ = MO2 } = {}) {
  const w = 0.55, a = xs[0] - w / 2, c = xs[xs.length - 1] + w / 2, m = (a + c) / 2, t = -d * 0.13, C = Math.cos(t), Q = Math.sin(t), yc = F + 0.8, zc = z - d * 0.25;
  b.box(m, F + 0.4, z + d * 0.03, c - a, 0.13, 0.5, MOD_).box(m, F + 0.31, z, c - a - 0.04, 0.05, 0.44, 0x5c5f61); for (const x of [a + 0.12, c - 0.12]) b.box(x, F + 0.145, z - d * 0.02, 0.05, 0.29, 0.36, OPI);
  for (const x of xs) { b.box(x, yc, zc, w - 0.03, 0.68, 0.1, MOD_, 0, t).box(x, F + 1.24, z - d * 0.31, w - 0.05, 0.27, 0.11, MO2_, 0, t); for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.055), F + 1.24, z - d * 0.24, 0.06, 0.25, 0.1, MO2_, 0, t); S.push({ x, z, ry: d > 0 ? Math.PI : 0 });
    // bodky na látke: operadlo a sedák
    const bod = (f, u, v, col, h = 0.012) => { const p = [[u, v], [u + 0.016, v + 0.004], [u + 0.013, v + h], [u - 0.003, v + h - 0.003]].map(([q, k]) => f(q, k)); b.quad(...(d > 0 ? p : p.reverse()), col); }, op = (u, v) => [x + u, yc + v * C - d * 0.0535 * Q, zc + v * Q + d * 0.0535 * C], se = (u, v) => [x + u, F + 0.4675, z + d * (0.03 - v)];
    for (let i = 0; i < 9; i++) bod(op, -0.22 + ((i * 0.137 + r() * 0.04) % 0.42), -0.3 + i * 0.066, i % 3 ? 0x86a9ee : 0xe08a4a); for (let i = 0; i < 6; i++) bod(se, -0.22 + ((i * 0.171 + r() * 0.04) % 0.42), -0.2 + i * 0.066, i % 3 ? 0x86a9ee : 0xe08a4a); }
  for (let i = 0; i <= xs.length; i++) { const x = i ? xs[i - 1] + w / 2 : a; b.box(x, F + 0.62, z + d * 0.02, 0.045, 0.045, 0.38, 0x4f78b8).box(x, F + 0.56, z - d * 0.16, 0.035, 0.3, 0.05, OPI); }
}
/** jednoduchá rybka nalepená na skle v rovine x: dĺžka l, farba c, pruhy p */
const rybka = (b, x, y, z, l, c, p) => { b.geo(new THREE.CylinderGeometry(0.5, 0.5, 0.006, 16).rotateZ(Math.PI / 2).scale(1, 0.55 * l, l), c, new THREE.Matrix4().makeTranslation(x, y, z)); const q = [[x, y, z + l * 0.42], [x, y + l * 0.24, z + l * 0.72], [x, y - l * 0.24, z + l * 0.72]]; b.tri(...q, c); b.tri(q[0], q[2], q[1], c); if (p) b.box(x, y, z + l * 0.05, 0.009, l * 0.46, l * 0.09, p); b.rod([x - 0.006, y + l * 0.07, z - l * 0.3], [x + 0.006, y + l * 0.07, z - l * 0.3], l * 0.045, 0x111111, 8); };
/** priečka cez oddiely od okna po stenu chodbičky */
export const priecka = (b, z, x1, col = STE) => b.box((-1.34 + x1) / 2, 2.35, z, x1 + 1.34, 2.22, 0.05, col);
/** rám posuvných dverí v chodbičke, krídlo je zasunuté v stene; tl = zelené tlačidlo */
export function brana(b, z, x0) { b.box(x0 + 0.028, 2.27, z, 0.064, 2.06, 0.09, RAM).box(1.3, 2.27, z, 0.08, 2.06, 0.09, RAM).box((x0 + 1.34) / 2, 3.38, z, 1.34 - x0, 0.17, 0.05, STE).box((x0 + 1.34) / 2 - 0.002, 3.27, z, 1.344 - x0, 0.06, 0.09, RAM).box((x0 + 1.34) / 2, F + 0.006, z, 1.34 - x0, 0.012, 0.09, OC); for (const w of [-1, 1]) b.rod([1.3, F + 1.05, z + w * 0.044], [1.3, F + 1.05, z + w * 0.052], 0.02, 0x2fa65c, 12).box(1.3, F + 1.17, z + w * 0.047, 0.05, 0.05, 0.004, 0x2459a6).box((x0 + 1.34) / 2, 3.38, z + w * 0.027, 0.44, 0.08, 0.006, CI).box((x0 + 1.34) / 2, 3.38, z + w * 0.031, 0.34, 0.035, 0.004, 0xf0a030); }
/** presklená stena oddielu do chodbičky v rovine x: z0, z1 = kraje, o0, o1 = otvor dverí; krídlo je odsunuté pred sklo */
export function sklena(b, x, z0, z1, o0, o1, RAM = 0xb4b7b6) {
  for (const [a, c] of [[z0, o0], [o1, z1]]) { const m = (a + c) / 2, w = c - a; if (w < 0.08) { b.box(x, 2.35, m, 0.05, 2.22, w, RAM); continue; } b.box(x, F + 0.2, m, 0.05, 0.4, w, STE).box(x, 3.33, m, 0.05, 0.26, w, RAM); for (const k of [a + 0.025, c - 0.025]) b.box(x, 2.42, k, 0.05, 1.56, 0.05, RAM); for (const y of [F + 0.41, 3.19]) b.box(x, y, m, 0.055, 0.02, w - 0.08, CI); }
  const w = o1 - o0, m = (o0 + o1) / 2, c = o1 + w / 2 + 0.02, k = x + 0.05; b.box(x, 3.36, m, 0.05, 0.2, w, RAM).box(x, F + 0.006, m, 0.1, 0.012, w, OC);
  b.box(k, F + 0.1, c, 0.028, 0.2, w, RAM).box(k, 3.2, c, 0.028, 0.12, w, RAM); for (const e of [-1, 1]) b.box(k, 2.3, c + e * (w / 2 - 0.03), 0.028, 1.72, 0.06, RAM); for (const y of [F + 0.88, F + 1.24]) b.rod([k, y, o1 + 0.06], [k + 0.06, y, o1 + 0.06], 0.012, OC, 7); b.rod([k + 0.06, F + 0.88, o1 + 0.06], [k + 0.06, F + 1.24, o1 + 0.06], 0.014, OC, 9);
}
/** batožinová polica: modré rúrky a priehľadné priečky */
export function polica(b, z, d, x0, x1, r, PRU = 0x2350a8) { for (const y of [2.98, 3.2]) { b.rod([x0, y + 0.03, z - d * 0.42], [x1, y + 0.03, z - d * 0.42], 0.02, PRU, 8).rod([x0, y, z - d * 0.78], [x1, y, z - d * 0.78], 0.012, OC, 6); for (let x = x0 + 0.05; x <= x1; x += (x1 - x0 - 0.1) / 3) b.box(x, y, z - d * 0.62, 0.025, 0.022, 0.4, OC); } b.box((x0 + x1) / 2, 2.88, z - d * 0.835, x1 - x0, 0.1, 0.008, PRU); for (let k = 0; k < 3; k++) if (r() < 0.4) b.kufor(x0 + 0.32 + k * 0.52, 3.08, z - d * 0.64, 0.38, 0.13, 0.28, [0x2c4f70, 0x7a2a24, 0x33302e, 0x37553a][r() * 4 | 0]); }
/** rozkladací stolík pri okne na nohe */
export const stolik = (b, z, w = 0.62) => { b.box(-1.34 + w / 2, F + 0.72, z, w, 0.03, 0.34, STOL).box(-1.34 + w / 2, F + 0.738, z, w, 0.004, 0.008, 0xa9773d).box(-1.34 + w * 0.7, F + 0.738, z, 0.008, 0.004, 0.34, 0xa9773d).box(-1.3, F + 0.68, z, 0.07, 0.06, 0.36, 0x6d6f70).rod([-1.34 + w - 0.14, F, z], [-1.34 + w - 0.14, F + 0.7, z], 0.024, OC, 10).box(-1.27, F + 0.42, z, 0.11, 0.24, 0.24, 0x8d9294).box(-1.33, F + 0.6, z + 0.3, 0.012, 0.09, 0.09, 0xf2f2ec); };
/** znak bicykla na boku vozňa so zelenou čiarou pod ním */
export function znakBicykla(b, x, z) { const K = (z, y, r) => b.geo(new THREE.TorusGeometry(r, 0.011, 6, 30).rotateY(Math.PI / 2).scale(0.4, 1, 1), CI, new THREE.Matrix4().makeTranslation(x, y, z)), R = (A, B) => b.rod([x, A[1], A[0]], [x, B[1], B[0]], 0.011, CI, 6); K(z - 0.2, 1.42, 0.13); K(z + 0.2, 1.42, 0.13); for (const [A, B] of [[[z - 0.2, 1.42], [z - 0.12, 1.63]], [[z - 0.12, 1.63], [z + 0.1, 1.63]], [[z - 0.12, 1.6], [z, 1.42]], [[z, 1.42], [z + 0.1, 1.63]], [[z, 1.42], [z + 0.2, 1.42]], [[z + 0.2, 1.42], [z + 0.1, 1.63]], [[z - 0.12, 1.63], [z - 0.14, 1.7]], [[z - 0.14, 1.7], [z - 0.08, 1.72]], [[z + 0.1, 1.63], [z + 0.12, 1.68]], [[z + 0.07, 1.69], [z + 0.17, 1.69]]]) R(A, B); b.box(x, 1.275, z, 0.008, 0.016, 0.62, 0x2fa65c); }
const XS = [-1.045, -0.48, 0.085];

/** oddiel pre vozíčkarov a bezbariérové WC, z od Z0 po ZP */
export function preVozik(b, S, r, { HL = 0x1667b8, HO = 0x4fb0dc, TM = 0x0f4a94, SKR_ = 0x6fa3c4, more = 1, sed, RAMS, TRU } = {}) {
    // --- oddiel pre vozíčkarov: dve sedadlá pri okne, štyri sklopné, široké presklené dvere
    { const z = (Z0 + ZW) / 2; sklena(b, XW, Z0 + 0.025, ZW - 0.025, -11.36, -10.42, RAMS); for (const [q, d] of [[Z0 + 0.42, 1], [ZW - 0.42, -1]]) rad(b, [XS[0]], q, d, S, r, sed); stolik(b, z, 0.5); for (const [e, zz] of [[1, Z0 + 0.06], [-1, ZW - 0.06]]) for (const x of [-0.36, 0.14]) b.box(x, F + 0.66, zz, 0.42, 0.42, 0.05, sed ? sed.MOD : MOD).box(x, F + 0.44, zz, 0.4, 0.03, 0.05, OPI).box(x, F + 1.12, zz - e * 0.012, 0.42, 0.34, 0.03, sed ? sed.MO2 : MO2); for (const [d, q] of [[1, Z0 + 0.86], [-1, ZW - 0.86]]) polica(b, q, d, -1.3, XW - 0.06, r, TRU); b.box(XW + 0.03, F + 1.9, -10.32, 0.008, 0.16, 0.16, 0x2459a6).box(XW + 0.036, F + 1.92, -10.32, 0.004, 0.06, 0.03, 0xffffff).box(XW + 0.036, F + 1.87, -10.33, 0.004, 0.03, 0.08, 0xffffff); }

    // --- bezbariérové WC s morským motívom
    { const x0 = -1.32, x1 = XW - 0.025, z0 = ZW + 0.027, z1 = ZP - 0.027, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, o0 = -8.32, o1 = -7.3; for (const [z, w] of [[z0, 1], [z1, -1]]) b.box(xm, 2.0, z, x1 - x0, 1.5, 0.006, HL).box(xm, 3.077, z, x1 - x0, 0.646, 0.006, HO).box(xm, F + 0.2, z + w * 0.003, x1 - x0, 0.4, 0.006, TM);
      for (const [a, c] of [[z0, -8.92], [-7.48, z1]]) b.box(x0, 2.35, (a + c) / 2, 0.012, 2.2, c - a, HL); b.box(x0, F + 0.36, zm, 0.014, 0.72, z1 - z0, TM).box(-1.352, 2.52, -8.2, 0.006, 0.92, 1.36, 0xdfe7e8);
      b.box(XW, 2.35, (ZW + o0) / 2, 0.05, 2.22, o0 - ZW, STE).box(XW, 2.35, (o1 + ZP) / 2, 0.05, 2.22, ZP - o1, STE).box(XW, 3.36, (o0 + o1) / 2, 0.05, 0.2, o1 - o0, STE).box(x1 - 0.004, 2.35, (z0 + o0) / 2, 0.006, 2.2, o0 - z0, HL).box(XW, F + 0.006, (o0 + o1) / 2, 0.1, 0.012, o1 - o0, OC); for (const k of [o0, o1]) b.box(XW, 2.27, k, 0.07, 2.04, 0.04, RAM); b.box(XW + 0.045, 2.24, o0 - 0.44, 0.03, 1.98, 0.86, 0xd9dad6).box(XW + 0.062, 2.95, o0 - 0.44, 0.006, 0.13, 0.38, 0x2459a6).rod([XW + 0.058, F + 1.0, o0 - 0.08], [XW + 0.07, F + 1.0, o0 - 0.08], 0.02, 0x2fa65c, 12); // odsunuté krídlo
      for (let i = 0; i < 3; i++) b.box(XW + 0.066, 2.95, o0 - 0.56 + i * 0.12, 0.003, 0.07, i === 1 ? 0.03 : 0.05, 0xffffff);
      // misa v rohu pri okne, madlá, prebaľovací pult, umývadlo so zrkadlom
      const tx = x0 + 0.42, tz = z0 + 0.32; b.box(tx, F + 0.24, z0 + 0.13, 0.66, 0.48, 0.25, SKR_).rod([tx, F, tz + 0.05], [tx, F + 0.38, tz + 0.05], 0.14, 0xb4bbbe, 18).geo(new THREE.CylinderGeometry(0.2, 0.18, 0.06, 26).scale(1, 1, 1.2), 0xb4bbbe, new THREE.Matrix4().makeTranslation(tx, F + 0.41, tz + 0.08)).geo(new THREE.CylinderGeometry(0.2, 0.2, 0.02, 26).scale(1, 1, 1.2), 0xf2f3f0, new THREE.Matrix4().makeTranslation(tx, F + 0.45, tz + 0.08)); b.rod([tx + 0.05, F + 1.02, z0 + 0.004], [tx + 0.05, F + 1.02, z0 + 0.02], 0.035, 0x55595b, 16).rod([x0 + 0.05, F + 0.76, z0 + 0.1], [x0 + 0.05, F + 0.76, z0 + 1.2], 0.017, OC, 9).rod([tx + 0.44, F + 0.76, z0 + 0.02], [tx + 0.44, F + 0.76, z0 + 0.72], 0.017, OC, 9).rod([tx + 0.44, F + 0.76, z0 + 0.72], [tx + 0.44, F + 0.6, z0 + 0.72], 0.017, OC, 9).rod([tx + 0.44, F + 0.6, z0 + 0.72], [tx + 0.44, F + 0.6, z0 + 0.02], 0.017, OC, 9);
      b.box(x1 - 0.32, F + 1.08, z0 + 0.07, 0.5, 0.72, 0.12, 0xdedcd4).box(x1 - 0.32, F + 0.82, z0 + 0.134, 0.24, 0.05, 0.006, 0x55595b).rod([x1 - 0.32, F + 1.2, z0 + 0.128], [x1 - 0.32, F + 1.2, z0 + 0.136], 0.09, 0xf6f6f2, 20);
      const sx = -0.62, sz = z1 - 0.2; b.geo(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 30, 1, false, Math.PI / 2, Math.PI), more ? 0x24408e : 0xf0ead8, new THREE.Matrix4().makeTranslation(sx, F + 0.8, z1 - 0.01)).geo(new THREE.CylinderGeometry(0.17, 0.12, 0.05, 24), 0xc3c8c9, new THREE.Matrix4().makeTranslation(sx, F + 0.812, sz)).rod([sx, F + 0.838, sz], [sx, F + 0.842, sz], 0.13, 0x8e9699, 22).box(sx, F + 1.08, z1 - 0.06, 0.44, 0.36, 0.11, more ? 0x5f9cc4 : 0xf0ead8).box(sx, F + 1.02, z1 - 0.118, 0.2, 0.14, 0.01, 0xc3c8c9).rod([sx, F + 0.95, z1 - 0.1], [sx, F + 0.93, z1 - 0.2], 0.013, OC, 9).box(sx, F + 1.58, z1 - 0.04, 0.44, 0.56, 0.06, more ? 0x5f9cc4 : 0xf0ead8).box(sx, F + 1.58, z1 - 0.072, 0.38, 0.5, 0.006, 0xb4cbd4).box(sx + 0.42, F + 0.34, z1 - 0.13, 0.26, 0.6, 0.22, SKR_);
      // bubliny, riasy a rybky na stenách
      if (more) for (let i = 0; i < 9; i++) { const x = -0.2 + ((i * 0.31) % 0.52), y = F + 0.5 + i * 0.16; b.rod([x, y, z1 - 0.005], [x, y, z1 - 0.009], 0.012 + (i % 3) * 0.009, 0xbfe4f4, 14); } if (more) for (let i = 0; i < 6; i++) { const x = -0.5 + i * 0.06, h = 0.24 + (i * 0.17) % 0.24; b.box(x, F + 0.4 + h / 2, z0 + 0.006, 0.022, h, 0.004, i % 2 ? 0x2f9a6a : 0x3fb87a, 0, 0); } if (more) for (const [z, y, l, c, q] of [[-9.02, 2.5, 0.2, 0xf08a2a, 0xffffff], [-8.72, 2.15, 0.14, 0xf2c62e, 0x2350a8], [-8.6, 2.78, 0.17, 0xd9486a, 0xffd0da]]) rybka(b, x1 - 0.01, y, z, l, c, q); }

}
/** stĺpiky zdvíhacej plošiny a madlá pri nakladacích dverách DV */
export function stlpiky(b) {
    // --- nakladacie dvere: stĺpik zdvíhacej plošiny s ovládaním a žlté madlo; plošinu a krídla kreslí plosina.js a dvere-von.js
    for (const s of [-1, 1]) { const x = s * 1.22; b.box(x, F + 0.6, DV - 1.13, 0.12, 1.2, 0.14, 0x8d9294).box(x, F + 0.02, DV - 1.13, 0.18, 0.04, 0.2, 0x55595b).box(x - s * 0.062, F + 1.05, DV - 1.13, 0.006, 0.16, 0.1, CI); for (const [y, c] of [[1.09, 0x2fa65c], [1.01, 0xc4261d]]) b.rod([x - s * 0.064, F + y, DV - 1.13], [x - s * 0.072, F + y, DV - 1.13], 0.018, c, 12); b.rod([s * 1.24, F, DV + 1.42], [s * 1.24, 3.2, DV + 1.42], 0.02, ZLT, 12); }

}
export const bdghmeer = {
  id: 'BDG', nazov: 'Vozeň Bdghmeer pre bicykle, vozíčkarov a deti', napis: ['', ''], novy: true, obsad: 0.55, zad: [[-1.34, 1.34], [-1.34, 1.34]], priecky: [], wc: [], roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 43000, bv: 65 },
  texty: [['SK-ZSSK  Bdghmeer  61 56 28-70 017-6', 0.085, 1.065, 1.2, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, 6.6, '#23282b', HW + 0.006], ['2', 0.34, 2.72, -6.85, '#f1f1ec', HW + 0.006], ['2', 0.27, 2.84, 11.6, '#f1f1ec', HW + 0.006], ['Bratislava – Košice', 0.085, 1.56, -9.3, '#ffb02a', HW + 0.022], ['5×', 0.12, 1.82, -7.35, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L, P: L, d: D, dv: DVV, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: [[0.96, 1.17, SIV], [1.17, 1.94, BIE], [1.94, 3.34, CER]],
    nastup(b, gl, s) {
      const x = s * (HW + 0.006); for (const e of [-1, 1]) { const z = e * (11.2 + D); b.rod([s * 1.46, 1.45, z + e * 0.52], [s * 1.46, 2.75, z + e * 0.52], 0.015, OC); for (const [y, q] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * q, y, z, 0.26, 0.035, 0.76, 0x24282a); for (const k of [-0.38, 0.38]) b.box(s * 1.25, 0.72, z + k, 0.1, 0.5, 0.02, 0x24282a); }
      if (s < 0) b.box(s * (HW - 0.004), 2.52, -8.2, 0.012, 0.9, 1.34, 0xcfd8da); // mliečne sklo WC
      // znak bicykla a tabuľa so smerom
      znakBicykla(b, x, -7.35);
      b.box(x, 1.56, -9.3, 0.02, 0.27, 1.02, 0xc9ccc9).box(x + s * 0.004, 1.56, -9.3, 0.022, 0.2, 0.92, CI);
    } }),
  svetla() { const o = new Builder(), T = 0xfff3d6; for (let i = 0; i < 6; i++) { o.box(-0.38, STROP - 0.03, sr(i), 0.16, 0.03, 0.9, T); o.box(0.97, STROP - 0.05, sr(i), 0.1, 0.03, 1.1, T); } for (const z of [-2.75, -1.0]) o.box(-0.4, STROP - 0.03, z, 0.16, 0.03, 1.1, T).box(0.85, STROP - 0.03, z, 0.1, 0.03, 1.1, T); for (const [x, z, l] of [[0.75, -5.9, 0.9], [0.75, -4.6, 0.9], [-0.6, -5.3, 1.2], [0.9, -10.3, 1.2], [0.9, -8.1, 1.2], [-0.45, -10.35, 1.1], [-0.45, -8.1, 0.9]]) o.box(x, STROP - 0.03, z, 0.14, 0.03, l, T); for (const e of [-1, 1]) o.box(0, STROP - 0.03, e * 12.15, 0.3, 0.03, 0.3, T); return o.build(); },
  interier() {
    const r = nahoda(287), S = [], b = vnutro({ d: D, dv: DVV, L, P: L, stred: 1, zad: [[-1.34, 1.34], [-1.34, 1.34]], koberec: 0, podlaha: 0x4b4f51, zaves: 0x8a8086, steny: STE, spodok: 0xd3d1cb });
    // nástupy: schodíky, skrinka, hasiaci prístroj, žltočierne hrany
    for (const e of [-1, 1]) { for (const s of [-1, 1]) { b.box(s * 1.05, F + 0.006, e * 12.15, 0.5, 0.012, 0.7, 0x3b3f41); for (let k = 0; k < 6; k++) b.box(s * 0.79, F + 0.013, e * 12.15 - 0.3 + k * 0.12, 0.04, 0.003, 0.06, k % 2 ? CI : ZLT); } b.box(-0.92, 1.95, e * 12.72, 0.4, 1.3, 0.2, 0xcfcdc7).rod([0.95, 1.5, e * 12.76], [0.95, 1.95, e * 12.76], 0.07, 0xc4261d, 12); }
    brana(b, Z0, XW); brana(b, ZP, XW); brana(b, ZB, XW); brana(b, ZS, XW); brana(b, Z1, X);
    priecka(b, Z0, XW); priecka(b, ZW, XW); priecka(b, ZP, XW); priecka(b, ZB, XW); priecka(b, ZS, XW); b.box((XW + X) / 2, 2.35, ZS + 0.03, X - XW, 2.22, 0.05, STE); for (let i = 1; i < 6; i++) priecka(b, ZS + i * KR, X); priecka(b, Z1, X);

    preVozik(b, S, r); stlpiky(b);

    // --- miestnosť na bicykle za posuvnou stenou, dvere sú otvorené
    { const o0 = -6.0, o1 = -4.72, KOV = 0x7d8385; b.box(XB, 2.35, (ZP + o0) / 2, 0.05, 2.22, o0 - ZP, STE).box(XB, 2.35, (o1 + ZB) / 2, 0.05, 2.22, ZB - o1, STE).box(XB, 3.36, (o0 + o1) / 2, 0.05, 0.2, o1 - o0, STE).box(XB, F + 0.006, (o0 + o1) / 2, 0.1, 0.012, o1 - o0, OC); for (const k of [o0, o1]) b.box(XB, 2.27, k, 0.07, 2.04, 0.045, CI); b.box(XB + 0.045, 2.24, o0 - 0.45, 0.028, 1.98, 0.88, 0xd9dad6).box(XB + 0.045, 2.24, o1 + 0.5, 0.028, 1.98, 0.96, 0xd9dad6).box(XB + 0.062, 2.9, o1 + 0.5, 0.005, 0.15, 0.15, 0x2459a6);
      [0x2459a6, 0xc4261d, 0x2f8a4a, 0xe0a020, 0x3a3e40].forEach((c, i) => bicykel(b, -1.19 + i * 0.27, F + 0.38, ZB - 0.37, c)); b.box(-0.6, F + 1.8, ZB - 0.05, 1.42, 0.06, 0.05, KOV); // držiaky
      for (const x of [-1.05, -0.62]) b.box(x, F + 0.66, ZP + 0.06, 0.4, 0.42, 0.05, MOD).box(x, F + 0.44, ZP + 0.06, 0.38, 0.03, 0.05, OPI); b.box(-0.18, F + 0.95, ZP + 0.14, 0.36, 1.9, 0.22, 0xcfcdc7).box(-0.18, F + 1.2, ZP + 0.254, 0.3, 0.02, 0.006, 0x8d9294).box(-0.06, F + 0.95, ZP + 0.258, 0.02, 0.12, 0.012, OC); } // sklopné sedadlá a skriňa na lyže

    // --- veľký oddiel: dvakrát šesť miest pri stole, bez steny k chodbičke
    for (const z of [-2.72, -0.88]) { for (const d of [-1, 1]) rad(b, XS, z - d * 0.52, d, S, r); stolik(b, z, 0.78); } { for (const y of [2.98]) { b.rod([-0.98, y, ZB + 0.05], [-0.98, y, ZS - 0.05], 0.022, PRU, 9).rod([-1.3, y - 0.02, ZB + 0.05], [-1.3, y - 0.02, ZS - 0.05], 0.012, OC, 6); for (let z = ZB + 0.2; z < ZS; z += 0.56) b.box(-1.15, y - 0.01, z, 0.36, 0.022, 0.025, OC); } for (const [z, c] of [[-3.1, 0x7a2a24], [-1.9, 0x2c4f70], [-0.7, 0x37553a]]) b.kufor(-1.14, 3.085, z, 0.28, 0.18, 0.42, c); }

    // --- služobný oddiel: stôl, stolička, skrine a tabuľa; dvere sú zatvorené
    { const z = sr(0), a = ZS + 0.055, c = ZS + KR - 0.025; b.box(X, 2.35, (a + c) / 2, 0.05, 2.22, c - a, STE).box(X + 0.03, 2.25, z, 0.012, 1.98, 0.74, 0xd0d1cd); for (const k of [-0.38, 0.38]) b.box(X + 0.03, 2.25, z + k, 0.016, 2.0, 0.02, CI); b.box(X + 0.04, F + 1.0, z - 0.3, 0.03, 0.03, 0.12, OC).box(X + 0.04, F + 1.62, z, 0.006, 0.12, 0.34, 0x2459a6).box(X + 0.044, F + 1.62, z, 0.004, 0.03, 0.24, 0xffffff); }

    // --- oddiely po šesť miest, posledný je detský s piatimi
    for (let i = 1; i < 6; i++) { const z = sr(i), a = z - KR / 2, dt = i === 5; sklena(b, X, a + 0.025, a + KR - 0.025, z - 0.34, z + 0.34); for (const d of [-1, 1]) { rad(b, dt && d < 0 ? XS.slice(0, 2) : XS, z - d * 0.6, d, S, r); polica(b, z - d * 0.08, d, -1.3, dt && d < 0 ? -0.24 : X - 0.05, r); } stolik(b, z);
      b.box(-0.38, STROP - 0.012, z, 0.5, 0.012, 0.2, 0x3b3e40).box(X + 0.03, 3.36, z, 0.01, 0.1, 0.24, 0x2350a8); if (r() < 0.5) b.rod([-1.12, F + 0.737, z + 0.1], [-1.12, F + 0.93, z + 0.1], 0.03, 0x6fb4d8, 10); if (r() < 0.4) b.box(-0.95, F + 0.742, z - 0.06, 0.2, 0.01, 0.26, 0xeeeae0, r());
      const F1 = [[0xf08a2a, 0xffffff], [0xf2c62e, 0x2350a8], [0x5fb4d8, 0], [0xd9486a, 0xffd0da]]; if (!dt) for (let k = 0; k < 4; k++) { const [c, q] = F1[(i + k) % 4]; rybka(b, X, F + 0.72 + ((k * 0.37 + i * 0.13) % 0.95), z + (k % 2 ? 0.58 : -0.68) + (k > 1 ? 0.12 : 0), 0.13 + (k % 3) * 0.03, c, q); } }
    { // detský kútik namiesto šiesteho sedadla: skrinka, obloha, slnko a kopce
      const z = Z1 - 0.32; b.box(0.23, F + 0.3, z, 0.66, 0.6, 0.58, OPI).box(0.23, F + 0.61, z, 0.68, 0.03, 0.6, 0xc9c7c0).box(0.24, F + 1.32, Z1 - 0.035, 0.66, 1.4, 0.01, 0x7cc8e4).box(0.24, F + 0.78, Z1 - 0.043, 0.66, 0.3, 0.008, 0x6fb84a).rod([0.34, F + 1.75, Z1 - 0.04], [0.34, F + 1.75, Z1 - 0.05], 0.12, 0xf6b02a, 24); for (let k = 0; k < 10; k++) { const q = k * 0.628; b.box(0.34 + Math.cos(q) * 0.165, F + 1.75 + Math.sin(q) * 0.165, Z1 - 0.045, 0.03, 0.03, 0.006, 0xf08a2a, 0, 0); }
      for (const [k, c] of [[0, 0xc4261d], [1, 0x2f8a4a], [2, 0x2350a8]]) { const x = 0.02 + k * 0.2; b.box(x, F + 0.99, Z1 - 0.052, 0.16, 0.1, 0.01, c); for (const q of [-0.045, 0.045]) b.rod([x + q, F + 0.93, Z1 - 0.05], [x + q, F + 0.93, Z1 - 0.062], 0.024, CI, 12); } } // vláčik
    // madlo pri oknách, obrazovky v chodbičke
    b.rod([1.27, 1.98, ZS + 0.12], [1.27, 1.98, Z1 - 0.12], 0.017, OC, 8).rod([1.27, 1.98, ZB + 0.12], [1.27, 1.98, ZS - 0.12], 0.017, OC, 8); for (const z of [-9.29, 5.77 + KR / 2 + 0.02]) b.box(1.318, 2.62, z, 0.03, 0.3, 0.44, CI).box(1.301, 2.62, z, 0.004, 0.24, 0.38, 0xe6eef0).box(1.299, 2.71, z, 0.004, 0.06, 0.38, 0xf08a2a);
    return { b, S };
  },
  os: [[-12.85, 0], [-11.95, 0.2], [-11.4, 0.9], [-7.1, 0.9], [-6.8, 0.7], [-3.8, 0.7], [-3.4, 0.82], [0.0, 0.82], [0.4, 0.96], [11.4, 0.96], [11.9, 0.2], [12.85, 0]],
  vozik: { vpravo: [[0.95, DV - 0.55], [0.82, -6.6], [0.87, -7.1], [0.87, -10.85], [0.05, -10.85], [-0.1, -10.38]], vlavo: [[-0.75, DV - 0.5], [-0.35, -5.36], [0.72, -5.36], [0.82, -6.6], [0.87, -7.1], [0.87, -10.85], [0.05, -10.85], [-0.1, -10.38]], ry: Math.PI / 2 }, // cesta vozíka od plošiny do oddielu
  chodba: [[0.62, 1.16, -11.75, -6.9], [0.62, 0.98, -7.2, -3.4], [0.35, 0.98, -6.7, -3.9], [0.6, 1.18, -3.6, -0.1], [0.78, 1.2, -0.3, 11.75], [0, 0.7, -10.92, -10.62], [-0.35, 0.25, -10.92, -10.25], [0.0, 0.7, -8.1, -7.5], [-0.75, 0.25, -8.3, -7.62], [-0.95, 0.5, -5.85, -4.9], ...[-2.72, -0.88].map((z) => [-0.5, 0.7, z - 0.14, z + 0.14]), ...[1, 2, 3, 4, 5].flatMap((i) => [[0.35, 0.85, sr(i) - 0.18, sr(i) + 0.18], [-0.65, 0.45, sr(i) - 0.16, sr(i) + 0.16]])],
};
