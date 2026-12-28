// Vozeň ARpeer ZSSK (rad 61 56 85-70 001 až 003, ŽOS Vrútky 2001): 24,5 m, 45 t, 24 miest 1. triedy a bistro so 17 miestami, 160 km/h, klimatizácia.
// Od predného konca (−z): nástup, WC, oddiel 1. triedy 1 + 2, kuchyňa s chodbičkou vľavo a bistro s oblúkovými lavicami a barovým pultom. Na konci pri bistre nie sú nástupné dvere.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { skrina, vnutro, wc, polica, F, HW, OC, STROP } from './spolocne.js';
import { box, priecka } from './wrrmeer.js';
import { kreslo, stol1, celna, skrinka, lampy, CER, SIV, BIE, CI, RO } from './apeer.js';
import { nahoda } from './ludia.js';

const KZ = -9.33, ZK = -0.98, ZC = -0.2, ZB = 4.3, ZE = 10.94, X = -0.42, w = (i) => -8.24 + i * RO, B3 = [9.86, 7.96, 6.06], STE = 0xe9e4d6, NER = 0x9aa1a4, NE2 = 0x7d8487;
const ok = (z, s, k = 0.3, y0 = 2.06) => [z - s / 2, z + s / 2, y0, 2.98, k], S4 = [0, 1, 2, 3].map((i) => ok(w(i), 1.2)), L = [...S4, ok(0.6, 1.2), ok(2.7, 1.2), ...B3.map((z) => ok(z, 1.2)).reverse()], P = [...S4, ok(1.9, 1.3, 0.24, 2.5), ...B3.map((z, i) => ok(z, i ? 1.2 : 1.05, i === 1 ? 0.3 : 0)).reverse()], DV = { typ: 'posuv', z: [-11.2] };

export const arpeer = {
  id: 'ARP', nazov: 'Vozeň ARpeer 1. triedy s bistrom', napis: ['', ''], novy: true, obsad: 0.5, zad: [[-1.34, 1.34], [-1.34, 1.34]], priecky: [[0, 0.84, KZ, 0.8]], wc: [{ x: -0.42, s: 1, h: 0.92, z: -9.95 }], dvere: [-11.2, -11.2], roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 45000, bv: 72 },
  texty: [['SK-ZSSK  ARpeer  61 56 85-70 001-0', 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, -4.4, '#23282b', HW + 0.006], ['BISTRO', 0.34, 1.5, 6.4, '#2459a6', HW + 0.006], ['1', 0.32, 2.74, -9.26, '#f1f1ec', HW + 0.006]],
  exterier: () => skrina({ L, P, dv: DV, novy: true, anteny: true, celo: CER, dvereF: CER, pas: [[0.96, 1.12, SIV], [1.12, 1.92, BIE], [1.92, 3.34, CER]],
    nastup(b, gl, s) {
      const z = -11.2, x = s * (HW + 0.006), T = (y, q, h, l, c = 0xf1f1ec) => b.box(x, y, q, 0.008, h, l, c); b.rod([s * 1.46, 1.45, z - 0.52], [s * 1.46, 2.75, z - 0.52], 0.015, OC).rod([s * 1.46, 1.35, 11.7], [s * 1.46, 2.1, 11.7], 0.015, OC); for (const [y, q] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * q, y, z, 0.26, 0.035, 0.76, 0x24282a); for (const k of [-0.38, 0.38]) b.box(s * 1.25, 0.72, z + k, 0.1, 0.5, 0.02, 0x24282a);
      if (s < 0) { b.box(s * (HW + 0.004), 2.52, -9.95, 0.01, 0.8, 0.5, 0xc7d0d2); for (const k of [-0.25, 0.25]) b.box(s * (HW + 0.01), 2.52, -9.95 + k, 0.02, 0.84, 0.04, OC); for (const y of [2.12, 2.92]) b.box(s * (HW + 0.01), y, -9.95, 0.02, 0.04, 0.54, OC); }
      T(3.24, (-10.6 + ZK) / 2, 0.08, ZK + 10.6, 0xf0c81e); // žltý pás len nad prvou triedou
      T(2.68, 10.95, 0.13, 0.13); T(2.58, 10.95, 0.09, 0.016); T(2.54, 10.95, 0.016, 0.1); // pohár
      if (s > 0) b.box(s * (HW - 0.004), 2.74, 1.9, 0.012, 0.46, 1.28, 0xb9c4c8);
    } }),
  svetla() { const o = new Builder(), T = 0xfff3d6; for (const x of [-0.42, 0.42]) { for (let i = 0; i < 4; i++) o.box(x, STROP - 0.03, w(i), 0.13, 0.03, 1.5, T); for (const z of B3) o.box(x, STROP - 0.03, z, 0.13, 0.03, 1.4, T); } for (const z of [0.4, 2.6]) o.box(0.42, STROP - 0.03, z, 0.3, 0.03, 0.9, T).box(-0.86, STROP - 0.03, z, 0.18, 0.03, 0.5, T); for (const z of [-11.2, -10, 11.4]) o.box(0, STROP - 0.03, z, 0.3, 0.03, 0.3, T); return o.build(); },
  interier() {
    const r = nahoda(8570), S = [], b = vnutro({ dv: DV, L, P, stred: 1, zad: [[-1.34, 1.34], [-1.34, 1.34]], koberec: 0, podlaha: 0x34393c, zaves: 0x7a7f86, steny: 0xeae3d2, spodok: 0xdfd6c2 });
    wc(b, -1.34, -0.42, -9.95); skrinka(b, 1, -9.95); for (const s of [-1, 1]) b.box(s * 1.05, F + 0.006, -11.2, 0.5, 0.012, 0.7, 0x3b3f41); b.rod([1.1, 1.5, -11.8], [1.1, 1.95, -11.8], 0.07, 0xc4261d, 12);
    // --- prvá trieda: štyri okná, vľavo jednotlivé kreslá, vpravo dvojice
    celna(b, KZ, -1); for (let i = 0; i < 4; i++) { const z = w(i); stol1(b, -1.03, 0.58, z, r); stol1(b, 0.84, 0.96, z, r); for (const d of [-1, 1]) for (const x of [-1.0, 0.48, 1.03]) kreslo(b, x, z - d * 0.66, d, S); } for (const s of [-1, 1]) polica(b, s, KZ + 0.1, ZK - 0.1, r, 0.5); priecka(b, ZK, -0.62, 0.08, 0, STE);
    // --- kuchyňa: nerezové pulty pri oknách aj pri stene chodbičky, sporák, drez, chladnička
    { const zm = (ZC + ZB) / 2, l = ZB - ZC - 0.05; b.box((X + 1.34) / 2, 2.35, ZC, 1.34 - X, 2.22, 0.05, STE).box(0.46, F + 1.5, ZC - 0.03, 0.6, 0.42, 0.012, 0xb86a3a); b.box(X, 2.35, zm, 0.05, 2.22, l, STE).box(1.04, F + 0.45, zm - 0.2, 0.58, 0.9, l - 0.5, NER).box(1.03, F + 0.92, zm - 0.2, 0.62, 0.04, l - 0.46, 0xc3c8ca).box(-0.12, F + 0.45, 1.1, 0.54, 0.9, 2.45, NER).box(-0.11, F + 0.92, 1.1, 0.58, 0.04, 2.47, 0xc3c8ca).box(-0.2, F + 1.72, 1.1, 0.34, 0.5, 2.45, NER).box(-0.08, F + 0.95, 2.75, 0.6, 1.9, 0.66, 0xb9bfc1).box(1.0, F + 1.95, zm, 0.6, 0.3, l - 0.6, NE2);
      for (let i = 0; i < 5; i++) b.box(0.744, F + 0.45, 0.3 + i * 0.72, 0.01, 0.8, 0.68, 0x8d9497).rod([0.73, F + 0.78, 0.18 + i * 0.72], [0.73, F + 0.78, 0.42 + i * 0.72], 0.008, OC, 6); b.box(1.03, F + 0.95, 0.65, 0.5, 0.02, 0.62, 0x2a2d2f).rod([0.95, F + 0.96, 0.51], [0.95, F + 1.1, 0.51], 0.11, 0xaab0b3, 18).rod([1.1, F + 0.96, 0.81], [1.1, F + 1.0, 0.81], 0.12, 0x1b1c1e, 18).box(1.05, F + 0.945, 1.7, 0.4, 0.012, 0.5, 0x6d7578).rod([1.27, F + 0.95, 1.7], [1.2, F + 1.2, 1.7], 0.013, OC, 8); }
    // --- výdaj: pult s oblým rohom pri chodbičke, okno do kuchyne, výčap a presklená vitrína
    b.box(0.5, F + 0.52, ZB, 1.68, 1.04, 0.1, 0xe2e0d8).box(0.5, F + 1.06, ZB + 0.06, 1.68, 0.04, 0.42, 0x55595b).rod([X + 0.08, F, ZB], [X + 0.08, 3.46, ZB], 0.13, 0xe2e0d8, 18).box(0.5, 3.24, ZB, 1.68, 0.44, 0.1, STE).box(1.1, 2.7, ZB, 0.48, 0.7, 0.1, STE).box(0.42, 3.26, ZB + 0.055, 0.7, 0.2, 0.01, 0x2459a6).box(1.1, 2.7, ZB + 0.06, 0.3, 0.44, 0.01, 0x2a5a3a); for (const x of [-0.24, 0.86]) b.box(x, 2.68, ZB + 0.03, 0.03, 0.7, 0.08, OC);
    b.rod([0.1, F + 1.08, ZB + 0.08], [0.1, F + 1.32, ZB + 0.08], 0.03, OC, 12).rod([-0.06, F + 1.32, ZB + 0.08], [0.26, F + 1.32, ZB + 0.08], 0.035, OC, 12); for (const k of [-0.02, 0.1, 0.22]) b.rod([k, F + 1.33, ZB + 0.08], [k, F + 1.46, ZB + 0.08], 0.013, CI, 7); b.box(0.68, F + 1.22, ZB, 0.36, 0.28, 0.34, 0x8a6238).box(0.68, F + 1.22, ZB + 0.172, 0.32, 0.22, 0.006, 0xd8e2e4); for (let i = 0; i < 5; i++) b.box(0.56 + i * 0.06, F + 1.17, ZB + 0.178, 0.045, 0.1, 0.004, [0xe8b01e, 0xc4261d, 0x2f8a4a, 0x7a3a1c, 0x2459a6][i]);
    // --- bistro: vľavo tri boxy s oblúkovými lavicami, vpravo úzky pult pri oknách a päť barových stoličiek
    for (const z of B3) box(b, z, S, r, -1, [0x8e1a34, 0x731329, 0xe6d9cf, 0xb03a52, 0xa02c46]); b.box(1.2, F + 1.06, 7.9, 0.28, 0.035, 5.3, 0xe0d3c4).rod([1.03, F + 0.98, 5.3], [1.03, F + 0.98, 10.5], 0.016, OC, 10); for (let i = 0; i < 4; i++) b.box(1.25, F + 0.96, 5.5 + i * 1.6, 0.18, 0.16, 0.025, OC);
    for (let i = 0; i < 5; i++) { const z = 5.75 + i * 1.08, x = 0.76; b.rod([x, F, z], [x, F + 0.03, z], 0.17, 0xd6d8d6, 24).rod([x, F + 0.03, z], [x, F + 0.7, z], 0.027, 0xd6d8d6, 12).rod([x, F + 0.7, z], [x, F + 0.79, z], 0.175, 0x8e1a34, 24).geo(new THREE.TorusGeometry(0.1, 0.011, 6, 18).rotateX(Math.PI / 2), OC, new THREE.Matrix4().makeTranslation(x + 0.12, F + 0.32, z)); S.push({ x: x - 0.02, z, ry: -Math.PI / 2, y: F + 0.31 }); if (r() < 0.5) b.rod([1.14, F + 1.08, z + 0.1], [1.14, F + 1.19, z + 0.1], 0.03, 0xd9a53a, 12); }
    for (const s of [-1, 1]) polica(b, s, ZB + 0.5, ZE - 0.1, r, 0.2); priecka(b, ZE, -0.4, 0.36, 1, STE); for (const s of [-1, 1]) b.box(s * 0.9, 2.35, 11.4, 0.84, 2.2, 0.8, 0xe2e0d8); b.rod([-1.28, 1.98, ZC + 0.2], [-1.28, 1.98, ZB - 0.2], 0.016, OC, 8);
    return { b, S, stoja: [[0.32, 3.75, Math.PI, { hore: 0xf4f2ec, dole: 0x18191c, zena: false, vlasy: 0x3a2618 }], [0.45, 1.3, -Math.PI / 2, { hore: 0xf6f5f0, dole: 0x55595c, zastera: 1, zena: true, vlasy: 0x6b4a2c }]] };
  },
  os: [[-11.9, 0], [-9.9, 0], [-9.0, -0.27], [-0.65, -0.27], [-0.3, -0.8], [0.2, -0.86], [4.0, -0.86], [5.0, 0.16], [10.4, 0.16], [11.2, 0], [11.9, 0]],
  chodba: [[-1.1, 1.1, -11.6, -10.75], [-0.24, 0.24, -10.9, -9.45], [-0.3, 0.08, -9.6, -9.0], [-0.44, -0.08, -9.2, -0.35], [-1.12, -0.08, -0.8, -0.38], [-1.12, -0.62, -0.8, 4.7], [-1.12, 0.3, 4.62, 4.8], [-0.1, 0.42, 4.65, 10.6], [-0.22, 0.18, 10.3, 11.9]],
};
