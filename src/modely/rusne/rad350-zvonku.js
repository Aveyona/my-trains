// Rad 350, podrobné diely zvonku (úroveň 2, len počítač): svetlomety s objímkou a sklom, kľučky a pánty dverí, odkvapy, skrutky krytov, nárazníky, skrutkovka s hákom, brzdové hadice,
// vinuté pružiny a ložiskové domce podvozkov, potrubia pod rámom, výzbroj strechy. Všetko sú siete navyše nad pôvodným modelom, od 90 m sa nekreslia. Farby dielov skrine sú tie isté konštanty ako v rad350.js,
// aby ich depo vedelo prefarbiť. Tvary sú vlastné podľa fotografií radu 350 (vlaky.net, Wikimedia Commons) a typového výkresu, drobné diely sú odhad.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { lenZblizka, hadica, pruzina, veniec } from '../podrobnost.js';

const CHROM = 0xc9cdd0, OCEL = 0x8f9497, TM = 0x1f2224, GUMA = 0x151718, BG = 0x3b3f42;
const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
/** diely skrine; F = { R, CR, KA, RAM, GY } farby náteru, mat = materiál skrine. Vráti [sieť dielov, sieť skiel svetlometov] zabalené pre pohľad zblízka. */
export function skrina350(F, mat) {
  const d = new Builder(), sk = new Builder();
  for (const e of [-1, 1]) {
    // svetlomety: chrómová objímka, tienidlo vnútri, vypuklé sklo; horný reflektor tiež
    for (const s of [-1, 1]) { for (const [x, y, z] of [[0.78, 1.66, 7.992], [1.02, 1.66, 7.992], [0.125, 3.86, 7.43]]) { d.geo(new THREE.TorusGeometry(0.1, 0.011, 8, 28), CHROM, T(s * x, y, e * (z + 0.004))); sk.geo(new THREE.SphereGeometry(0.095, 20, 6, 0, Math.PI * 2, 0, Math.PI / 2).rotateX(e * Math.PI / 2).scale(1, 1, 0.22), 0xffffff, T(s * x, y, e * (z + 0.008))); for (const k of [-1, 1]) d.rod([s * x + k * 0.075, y + 0.075, e * (z + 0.012)], [s * x + k * 0.075, y + 0.075, e * (z + 0.02)], 0.007, OCEL, 6); } }
    // nárazníky: príruba so skrutkami, objímka puzdra, rebro; stúpačka a madlo pod nárazníkom
    for (const s of [-1, 1]) { const x = s * 0.875; d.box(x, 1.05, e * 7.8, 0.34, 0.34, 0.03, 0x4b5155); for (const p of [-1, 1]) for (const q of [-1, 1]) d.rod([x + p * 0.135, 1.05 + q * 0.135, e * 7.81], [x + p * 0.135, 1.05 + q * 0.135, e * 7.835], 0.016, OCEL, 6); for (const z of [7.9, 8.18]) d.rod([x, 1.05, e * z], [x, 1.05, e * (z + 0.03)], 0.125, 0x2b2f31, 16); d.rod([x, 1.05, e * 8.21], [x, 1.05, e * 8.3], 0.085, CHROM, 14).box(x, 1.05, e * 8.368, 0.5, 0.26, 0.004, 0x2a2c2e);
      d.box(s * 1.3, 0.86, e * 7.86, 0.24, 0.02, 0.16, 0x25292b).box(s * 1.3, 0.875, e * 7.935, 0.24, 0.02, 0.012, 0xd9b21f).rod([s * 1.38, 1.3, e * 7.8], [s * 1.38, 1.62, e * 7.8], 0.012, 0xdfe2e0, 6); }
    // ťahadlový hák a skrutkovka: hák, dva strmene, vreteno s rukoväťou zavesené nadol
    { const z = (v) => e * v; let p = null; for (const q of [[0, 1.1, 7.86], [0, 1.1, 8.08], [0, 1.13, 8.16], [0, 1.2, 8.2], [0, 1.25, 8.16], [0, 1.24, 8.1]]) { const v = [q[0], q[1], z(q[2])]; if (p) d.rod(p, v, 0.035, BG, 8); p = v; }
      for (const s of [-1, 1]) d.rod([s * 0.05, 1.08, z(8.02)], [s * 0.05, 0.78, z(8.1)], 0.014, TM, 6).rod([s * 0.05, 0.6, z(8.1)], [s * 0.05, 0.36, z(8.08)], 0.014, TM, 6); d.rod([-0.07, 1.08, z(8.02)], [0.07, 1.08, z(8.02)], 0.018, OCEL, 6).rod([0, 0.8, z(8.1)], [0, 0.58, z(8.1)], 0.024, OCEL, 8).rod([-0.07, 0.78, z(8.1)], [0.07, 0.78, z(8.1)], 0.02, TM, 6).rod([-0.07, 0.6, z(8.1)], [0.07, 0.6, z(8.1)], 0.02, TM, 6).rod([0, 0.69, z(8.1)], [0.16, 0.6, z(8.12)], 0.01, OCEL, 5).geo(new THREE.SphereGeometry(0.028, 8, 6), TM, T(0.16, 0.6, z(8.12))).rod([-0.06, 0.36, z(8.08)], [0.06, 0.36, z(8.08)], 0.016, TM, 6);
      // brzdové hadice so spojkovými hlavicami a kohútmi, zásuvky káblov na čele
      for (const x of [-0.58, -0.42, 0.42, 0.58]) { hadica(d, [x, 0.96, z(7.86)], [x * 1.04, 0.62, z(8.06)], -0.05, 0.026, GUMA, 6); d.rod([x * 1.04, 0.62, z(8.06)], [x * 1.04, 0.56, z(8.1)], 0.034, OCEL, 8).rod([x - 0.05, 1.0, z(7.84)], [x + 0.05, 1.0, z(7.84)], 0.008, Math.abs(x) > 0.5 ? 0xd8b01e : 0xc4261d, 5); }
      for (const s of [-1, 1]) d.box(s * 1.2, 1.33, z(7.79), 0.14, 0.12, 0.05, 0x4b5155).rod([s * 1.2, 1.33, z(7.8)], [s * 1.2, 1.33, z(7.84)], 0.045, TM, 10).box(s * 1.2, 1.39, z(7.83), 0.11, 0.012, 0.05, OCEL); }
    // strecha nad kabínou: anténa, madlá; lišta odkvapu nad čelným oknom
    d.box(0.45, 4.09, e * 5.6, 0.012, 0.1, 0.12, 0x1d2022).rod([0.45, 4.03, e * 5.6], [0.45, 4.05, e * 5.6], 0.03, 0x2b2f31, 8); for (const s of [-1, 1]) d.rod([s * 0.95, 4.09, e * 5.4], [s * 0.95, 4.09, e * 5.9], 0.012, 0xdfe2e0, 6).rod([s * 0.95, 4.03, e * 5.4], [s * 0.95, 4.09, e * 5.4], 0.012, 0xdfe2e0, 5).rod([s * 0.95, 4.03, e * 5.9], [s * 0.95, 4.09, e * 5.9], 0.012, 0xdfe2e0, 5);
    // dvere: kľučka s rozetou, zámok, tri pánty, odkvap nad dverami, okopový plech
    for (const s of [-1, 1]) { const z = e * 6.62, x = s * 1.47; d.rod([x, 1.98, z + 0.26], [x + s * 0.03, 1.98, z + 0.26], 0.03, CHROM, 10).rod([x + s * 0.035, 1.98, z + 0.26], [x + s * 0.04, 1.97, z + 0.14], 0.011, CHROM, 6).rod([x, 1.88, z + 0.26], [x + s * 0.012, 1.88, z + 0.26], 0.016, OCEL, 8);
      for (const y of [1.85, 2.55, 3.3]) d.rod([x + s * 0.012, y - 0.05, z - 0.355], [x + s * 0.012, y + 0.05, z - 0.355], 0.014, F.CR, 6); d.box(x + s * 0.03, 3.6, z, 0.06, 0.015, 0.86, F.KA, 0, 0).box(x + s * 0.055, 3.585, z, 0.012, 0.04, 0.86, F.KA).box(x + s * 0.004, 1.76, z, 0.012, 0.16, 0.62, OCEL); }
  }
  for (const s of [-1, 1]) {
    // potrubia a káble pod rámom, príchytky; zdvíhacie oká na ráme; zvary plechov skrine
    for (const [y, x, r, c] of [[0.9, 1.36, 0.022, 0x6a7073], [0.84, 1.39, 0.014, 0x2b2f31], [0.97, 1.33, 0.016, 0x8a6a3a]]) { d.rod([s * x, y, -5.2], [s * x, y, -2.55], r, c, 6).rod([s * x, y, 2.55], [s * x, y, 5.2], r, c, 6); for (const z of [-4.9, -4.0, -3.1, 3.1, 4.0, 4.9]) d.box(s * x, y, z, 0.05, r * 2.6, 0.03, TM); }
    for (const z of [-5.7, -2.7, 2.7, 5.7]) { d.box(s * 1.485, 1.02, z, 0.03, 0.12, 0.16, 0x3a3f42); d.rod([s * 1.48, 1.0, z], [s * 1.52, 1.0, z], 0.035, TM, 10); }
    for (const z of [-4.02, -2.0, 2.0, 4.02]) d.box(s * 1.4725, 2.62, z, 0.006, 1.7, 0.012, 0x8e0e13);
    // skrutky okolo bieleho krytu a vetracích krytov
    for (const p of [-1, 1]) for (const q of [-1, 0, 1]) d.rod([s * 1.505, 1.245 + p * 0.2, 0.05 + q * 0.76], [s * 1.513, 1.245 + p * 0.2, 0.05 + q * 0.76], 0.011, OCEL, 6);
  }
  // strecha: hlavný vypínač a bleskoistka na izolátoroch, poklopy s madlami, priečne lišty plechov
  { const IZ = 0x5a2a1c; for (const [x, z] of [[-0.2, 1.2], [-0.2, -1.2]]) { for (let y = 4.46; y < 4.74; y += 0.06) d.rod([x, y, z], [x, y + 0.025, z], 0.06, IZ, 10); d.rod([x, 4.44, z], [x, 4.76, z], 0.03, IZ, 8).box(x, 4.79, z, 0.16, 0.06, 0.3, OCEL); } d.rod([-0.2, 4.8, -1.05], [-0.2, 4.8, 1.05], 0.014, 0xb87333, 5);
    for (const e of [-1, 1]) { d.box(-0.6, 4.28, e * 3.1, 0.5, 0.02, 0.5, 0x7e8689).rod([-0.75, 4.32, e * 3.1], [-0.45, 4.32, e * 3.1], 0.01, 0xdfe2e0, 5); for (const z of [2.45, 3.45, 5.55]) d.box(0, 4.037, e * z, 2.26, 0.012, 0.03, 0x666c6f); hadica(d, [0, 4.4, e * 4.4], [0.62, 4.4, e * 5.35], 0.06, 0.016, 0xb87333, 6); } }
  const m = new THREE.Mesh(d.build(), mat), s = new THREE.Mesh(sk.build(), new THREE.MeshStandardMaterial({ color: 0xdfe8ea, transparent: true, opacity: 0.32, roughness: 0.03, metalness: 0.6, depthWrite: false })); s.renderOrder = 5; return [lenZblizka(m), lenZblizka(s, 60)];
}
/** diely jedného podvozku (osi kolies v z = ±1,6, stred kolesa 0,625 m nad koľajnicou): vinuté pružiny, viečka ložísk so skrutkami, káble snímačov, oká tlmičov, piesočníky s hadicou */
export function podvozok350(mat) {
  const f = new Builder();
  for (const s of [-1, 1]) {
    for (const z of [-1.6, 1.6]) { for (const k of [-0.4, 0.4]) { pruzina(f, s * 1.12, z + k, 0.66, 0.96, 0.07, 4.5, 0.014, 0x6d7376); f.rod([s * 1.12, 0.64, z + k], [s * 1.12, 0.66, z + k], 0.09, 0x33373a, 10).rod([s * 1.12, 0.96, z + k], [s * 1.12, 0.98, z + k], 0.09, 0x33373a, 10); }
      veniec(f, [s * 1.24, 0.625, z], s, 0.1, 6, 0.013, 0.012, 0xc9cdd0); f.rod([s * 1.24, 0.625, z], [s * 1.275, 0.625, z], 0.055, 0x7a8184, 12).rod([s * 1.275, 0.625, z], [s * 1.285, 0.625, z], 0.03, 0xd8b01e, 8); hadica(f, [s * 1.27, 0.66, z], [s * 1.16, 0.88, z + Math.sign(z) * -0.3], 0.06, 0.009, 0x151718, 6); }
    for (const k of [-0.22, 0.22]) { pruzina(f, s * 1.16, k, 0.32, 0.86, 0.11, 5.5, 0.02, 0x7d8386, 10); f.rod([s * 1.16, 0.3, k], [s * 1.16, 0.32, k], 0.135, 0x33373a, 12); }
    for (const k of [-1, 1]) { for (const [y, z] of [[0.98, 0.62], [0.42, 0.5]]) f.rod([s * 1.2, y, k * z], [s * 1.28, y, k * z], 0.03, 0x9ea3a4, 8); f.box(s * 1.13, 0.98, k * 2.2, 0.16, 0.04, 0.18, 0x8f9497).rod([s * 1.13, 1.0, k * 2.2], [s * 1.13, 1.03, k * 2.2], 0.045, 0xd8b01e, 8); hadica(f, [s * 0.86, 0.47, k * 2.27], [s * 0.78, 0.1, k * 2.3], -0.03, 0.02, 0x151718, 5); for (const z of [0.3, 1.0, 1.9]) veniec(f, [s * 1.13, 0.78, k * z], s, 0.05, 4, 0.012, 0.01, 0x8f9497); }
  }
  const m = new THREE.Mesh(f.build(), mat); return lenZblizka(m, 70);
}
