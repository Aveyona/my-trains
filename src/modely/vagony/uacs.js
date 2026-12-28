// Uacs („Raj“, typ 451.1, Vagónka Poprad): štvornápravový vozeň na cement so štyrmi nádobami po 13 m³. Dĺžka 14,45 m, šírka 3,08 m, výška 4,63 m. Nosník nádob zakrýva potrubie, na jednom konci je brzdárska plošina.
import * as THREE from 'three';
import { ram, V } from './nakladne.js';
import { hranol } from './laaers.js';
import { podvozok26 } from './faccs.js';

const DK = 0x24282a, OC = 0x8d9394, ZT = 0xe2b51c, MO = 0x2458b4, MO2 = 0x1d4896, BI = 0xe4e6e4, Z = [-4.42, -1.27, 1.88, 5.03], R = 1.47;
function uacs() {
  const L = 14.45, b = ram(L, MO2, 2.5), C = (r0, r1, y0, y1, c, z) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, 36, 1, true), c, new THREE.Matrix4().makeTranslation(0, (y0 + y1) / 2, z));
  // nádoby: kužeľ dole, valec, klenuté veko, poklop, zvary a nápis výrobcu
  for (const z of Z) { C(0.3, R, 1.15, 2.72, 0xc9ccca, z); C(R, R, 2.72, 3.66, BI, z); C(R, 1.3, 3.66, 3.98, BI, z); C(1.3, 0.8, 3.98, 4.2, BI, z); C(0.8, 0.3, 4.2, 4.28, 0xd3d6d4, z); b.rod([0, 4.2, z], [0, 4.44, z], 0.3, OC, 22).rod([0, 4.44, z], [0, 4.49, z], 0.34, DK, 22).box(0.28, 4.5, z, 0.2, 0.03, 0.05, OC); for (const y of [2.72, 3.66]) for (let i = 0; i < 36; i++) { const A = (j) => [Math.cos(j / 36 * 6.2832) * (R + 0.005), y, z + Math.sin(j / 36 * 6.2832) * (R + 0.005)]; b.rod(A(i), A(i + 1), 0.016, 0xb4b8b5, 4); } }
  // nosník nádob: šikmé bočnice s okrúhlymi otvormi, vrchná doska s golierom pri každej nádobe
  for (const s of [-1, 1]) { hranol(b, s * 1.36, s * 1.42, [[-5.55, 1.12], [6.15, 1.12], [6.55, 1.98], [-5.95, 1.98]], MO); hranol(b, s * 1.2, s * 1.36, [[-3.3, 0.72], [3.9, 0.72], [4.5, 1.12], [-3.9, 1.12]], MO2); b.box(s * 1.4, 2.0, 0.3, 0.12, 0.05, 12.5, MO2); for (const z of [-0.65, 0.3, 1.25]) { const y = z === 0.3 ? 1.72 : 1.42; b.rod([s * 1.415, y, z], [s * 1.426, y, z], 0.13, 0x0d1420, 22); } for (let i = 0; i < 6; i++) b.box(s * 1.425, 1.55, -5.1 + i * 2.16 + (i > 2 ? 0.6 : 0), 0.012, 0.8, 0.05, MO2);
    b.rod([s * 1.36, 1.38, 0.3], [s * 1.52, 1.38, 0.3], 0.055, OC, 12).rod([s * 1.52, 1.38, 0.3], [s * 1.56, 1.38, 0.3], 0.075, 0xc4261d, 14).rod([s * 1.47, 1.45, 0.3], [s * 1.47, 1.62, 0.42], 0.012, 0xc4261d, 6); }
  b.box(0, 2.0, 0.3, 2.74, 0.04, 12.4, MO); for (const z of Z) b.rod([0, 1.98, z], [0, 2.06, z], 0.98, MO2, 30); for (const e of [-1, 1]) hranol(b, -1.36, 1.36, e > 0 ? [[6.12, 1.12], [6.18, 1.12], [6.58, 1.98], [6.52, 1.98]] : [[-5.52, 1.12], [-5.58, 1.12], [-5.98, 1.98], [-5.92, 1.98]], MO);
  // horná lávka so zábradlím, rebríky a brzdárska plošina
  for (const x of [-0.62, 0.62]) b.box(x, 4.3, 0.3, 0.24, 0.03, 11.6, OC); for (const s of [-1, 1]) { b.rod([s * 0.76, 4.62, -5.4], [s * 0.76, 4.62, 6.0], 0.015, ZT, 6); for (const z of [-5.4, -2.85, 0.3, 3.45, 6.0]) b.rod([s * 0.76, 4.3, z], [s * 0.76, 4.62, z], 0.014, ZT, 6); }
  for (const k of [-0.2, 0.2]) b.rod([k, 1.3, -6.02], [k, 4.4, -5.94], 0.018, OC, 6); for (let y = 1.55; y < 4.35; y += 0.3) b.rod([-0.2, y, -6.0], [0.2, y, -6.0], 0.012, OC, 5);
  b.box(0, 1.24, -6.35, 2.6, 0.04, 0.72, 0x55595b); for (const s of [-1, 1]) { b.rod([s * 1.24, 1.24, -6.66], [s * 1.24, 2.25, -6.66], 0.02, ZT, 7).rod([s * 1.24, 1.24, -6.06], [s * 1.24, 2.25, -6.06], 0.02, ZT, 7); for (const y of [1.75, 2.25]) b.rod([s * 1.24, y, -6.66], [s * 1.24, y, -6.06], 0.016, ZT, 6); } for (const y of [1.75, 2.25]) b.rod([-1.24, y, -6.68], [1.24, y, -6.68], 0.016, ZT, 6);
  { const P = (i) => [0.7 + Math.cos(i / 16 * 6.2832) * 0.2, 2.1, -6.42 + Math.sin(i / 16 * 6.2832) * 0.2]; for (let i = 0; i < 16; i++) b.rod(P(i), P(i + 1), 0.014, 0xc4502a, 6); b.rod([0.7, 1.24, -6.42], [0.7, 2.1, -6.42], 0.022, DK, 7); for (const i of [0, 5, 11]) b.rod([0.7, 2.1, -6.42], P(i), 0.012, 0xc4502a, 5); } return b;
}
export const UACS = { ...V('UAC', 'Vozeň na cement Uacs', 'Uacs', 14.45, 4.2, 80000, uacs), podv: podvozok26, texty: [['83 RIV', 0.13, 1.8, -4.4], ['56 SK', 0.13, 1.63, -4.4], ['9305 015-4', 0.13, 1.46, -4.4], ['Uacs', 0.13, 1.29, -4.4], ['4 × 13 m³', 0.12, 1.6, 4.6], ['25,7 t', 0.12, 1.42, 4.6]].map(([t, h, y, z]) => [t, h, y, z, '#f2f4f4', 1.432]) };
