// Es: dvojnápravový otvorený vozeň s oceľovými stenami, dvojkrídlovými dverami v strede a čelnými klapkami, náklad cukrová repa. Rozmery sú odmerané z verejného katalógu dopravcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { hromada, V } from './nakladne.js';
import { os2 } from './nakladne2.js';
import { nahoda } from './ludia.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, CV = 0xc02a20, COL = 0x7c3b34, TM = 0x552823, VN = 0x6f6560, CEL = 4.38, POD = 1.24, TOP = 2.74, DNO = 0.91, OS = 3.0;
function es() {
  const b = new Builder(), l = 2 * CEL, ym = (DNO + TOP) / 2, obe = (A, c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), c); }; os2(b, OS);
  for (const s of [-1, 1]) {
    b.box(s * 1.41, ym, 0, 0.03, TOP - DNO - 0.02, l - 0.02, COL); { const x = s * 1.392; obe([[x, POD, -CEL + 0.04], [x, POD, CEL - 0.04], [x, TOP - 0.03, CEL - 0.04], [x, TOP - 0.03, -CEL + 0.04]], VN); }
    b.box(s * 1.435, DNO + 0.02, 0, 0.09, 0.04, l, TM).box(s * 1.432, POD - 0.1, 0, 0.02, 0.03, l, TM); for (const e of [-1, 1]) b.box(s * 1.455, TOP - 0.05, e * (CEL + 0.98) / 2, 0.11, 0.1, CEL - 0.9, COL); // spodný nosník a horný lem mimo dverí
    for (const z of [-3.26, -2.12, 2.16, 3.28]) b.box(s * 1.455, (DNO + TOP) / 2 - 0.03, z, 0.075, TOP - DNO - 0.1, 0.075, COL).box(s * 1.46, 1.12, z, 0.09, 0.36, 0.045, TM); for (const z of [-0.96, 0.96]) b.box(s * 1.46, ym, z, 0.09, TOP - DNO, 0.1, COL); for (const e of [-1, 1]) b.box(s * 1.455, ym, e * (CEL - 0.05), 0.1, TOP - DNO, 0.11, COL);
    // dvere: dve krídla s lisovanými poľami, závesy, priečna závora s kľukou
    for (const e of [-1, 1]) { const z = e * 0.455, P = (y0, y1, z0, z1) => { const h = 0.03, x = s * 1.447; b.box(x, y0, z + (z0 + z1) / 2, 0.02, h, z1 - z0, COL).box(x, y1, z + (z0 + z1) / 2, 0.02, h, z1 - z0, COL).box(x, (y0 + y1) / 2, z + z0, 0.02, y1 - y0, h, COL).box(x, (y0 + y1) / 2, z + z1, 0.02, y1 - y0, h, COL); };
      b.box(s * 1.43, (POD + TOP) / 2 + 0.01, z, 0.025, TOP - POD - 0.05, 0.88, 0x84413a); P(2.44, 2.63, -0.33, 0.33); P(1.36, 2.32, -0.33, 0.33); b.rod([s * 1.46, 2.55, z - 0.06], [s * 1.46, 2.55, z + 0.06], 0.012, TM, 5);
      for (const y of [1.5, 2.56]) b.rod([s * 1.5, y - 0.07, e * 0.9], [s * 1.5, y + 0.07, e * 0.9], 0.026, TM, 7).box(s * 1.47, y, e * 0.82, 0.03, 0.06, 0.16, TM); }
    b.box(s * 1.45, (POD + TOP) / 2, 0, 0.03, TOP - POD - 0.06, 0.06, TM).box(s * 1.47, 1.26, 0, 0.08, 0.16, 0.12, TM).box(s * 1.47, 2.68, 0, 0.07, 0.1, 0.1, TM); { const k = s; b.box(s * 1.485, 2.375, k * 0.02, 0.022, 0.05, 0.98, TM).rod([s * 1.46, 2.375, k * 0.47], [s * 1.53, 2.375, k * 0.47], 0.045, TM, 10).rod([s * 1.52, 2.375, k * 0.47], [s * 1.52, 1.86, k * 0.53], 0.016, TM, 6).rod([s * 1.52, 1.86, k * 0.53], [s * 1.52, 1.82, k * 0.7], 0.016, TM, 6); }
    // výstužný rám medzi nápravami
    { const x = s * 1.18, R = [[-1.88, 0.92], [-0.98, 0.46], [0.98, 0.46], [1.88, 0.92]]; for (let i = 1; i < 4; i++) { const [z0, y0] = R[i - 1], [z1, y1] = R[i]; b.box(x, (y0 + y1) / 2, (z0 + z1) / 2, 0.08, 0.075, Math.hypot(z1 - z0, y1 - y0) + 0.05, TM, 0, -Math.atan2(y1 - y0, z1 - z0)); } for (const z of [-0.98, 0.98]) b.box(x, 0.69, z, 0.07, 0.46, 0.07, TM); }
    b.box(s * 1.432, 1.7, -3.72, 0.02, 0.26, 0.3, TM).box(s * 1.445, 1.7, -3.72, 0.008, 0.2, 0.24, 0xdfe3e0).box(s * 1.43, 1.72, -2.6, 0.012, 0.07, 0.07, CV); // rámik na listy a výstražný štvorček
    for (const e of [-1, 1]) b.box(s * 1.45, 0.86, e * 3.72, 0.07, 0.16, 0.12, TM).rod([s * 1.46, 0.78, e * 3.72 - 0.08], [s * 1.46, 0.78, e * 3.72 + 0.08], 0.028, TM, 7).rod([s * 1.47, 1.0, e * 1.62 - 0.12], [s * 1.47, 1.0, e * 1.62 + 0.12], 0.014, TM, 5);
  }
  b.box(0, POD - 0.02, 0, 2.79, 0.04, l - 0.04, 0x74685a); for (let z = -CEL + 0.3; z < CEL; z += 0.3) b.box(0, POD + 0.003, z, 2.74, 0.006, 0.014, 0x4c4238);
  b.box(0, 0.99, 0, 0.44, 0.3, l, TM); for (const z of [-3.9, -2.1, -0.98, 0, 0.98, 2.1, 3.9]) b.box(0, 1.08, z, 2.76, 0.2, 0.1, TM);
  b.rod([-0.55, 0.72, -0.55], [-0.55, 0.72, 0.4], 0.17, PO, 18).rod([0.5, 0.72, 0.15], [0.5, 0.72, 0.65], 0.12, OC, 14).box(0.5, 0.74, -0.5, 0.32, 0.28, 0.36, PO).rod([0.15, 0.66, -2.3], [0.15, 0.66, 2.3], 0.02, DK, 6);
  for (const e of [-1, 1]) { const z = e * CEL, Q = (x, y, dz, w, h, d, c) => b.box(x, y, z + e * dz, w, h, d, c), n = CEL + 0.62; Q(0, 1.06, 0, 2.86, 0.32, 0.1, COL);
    // čelná klapka: tri polia, závesy dole, držadlo a odrazové štvorčeky
    Q(0, (POD + TOP) / 2, -0.02, 2.78, TOP - POD, 0.035, COL); Q(0, (POD + TOP) / 2, -0.042, 2.74, TOP - POD - 0.06, 0.01, VN); Q(0, TOP - 0.05, 0.02, 2.8, 0.1, 0.08, COL); Q(0, POD + 0.05, 0.02, 2.7, 0.07, 0.07, COL); for (const x of [-1.3, -0.42, 0.42, 1.3]) Q(x, (POD + TOP) / 2, 0.03, 0.075, TOP - POD - 0.08, 0.08, COL); for (const x of [-0.95, -0.42, 0.42, 0.95]) Q(x, POD - 0.01, 0.075, 0.12, 0.1, 0.06, TM);
    b.rod([-e * 0.72, 2.3, z + e * 0.06], [-e * 1.0, 2.3, z + e * 0.06], 0.013, TM, 6); for (const s of [-1, 1]) { Q(s * 0.95, 1.5, 0.002, 0.07, 0.07, 0.012, CV); Q(s * 1.42, 1.62, 0.06, 0.07, 0.34, 0.09, TM); b.rod([s * 1.42, 1.46, z + e * 0.1], [s * 1.34, 1.34, z + e * 0.13], 0.026, TM, 7); }
    for (const s of [-1, 1]) { b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * (n - 0.09)], 0.1, TM, 14).rod([s * 0.875, 1.06, e * (n - 0.07)], [s * 0.875, 1.06, e * n], 0.23, 0x3b4043, 20).box(s * 0.875, 1.06, z + e * 0.07, 0.34, 0.3, 0.06, TM); }
    b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * (n + 0.04)], 0.045, DK, 8).rod([0, 1.02, e * n], [0, 0.6, e * (n - 0.03)], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * (n - 0.17)], 0.026, DK, 6);
    { const x = -e * 1.26, q = z + e * 0.16; b.box(x, 0.52, q, 0.32, 0.03, 0.3, DK); for (const k of [-0.13, 0.13]) b.rod([x + k, 0.52, q], [x + k, 0.98, z + e * 0.02], 0.018, DK, 5); b.rod([-e * 1.36, 1.3, z + e * 0.14], [-e * 1.36, 1.95, z + e * 0.14], 0.017, TM, 6); for (const y of [1.3, 1.95]) b.rod([-e * 1.36, y, z], [-e * 1.36, y, z + e * 0.14], 0.017, TM, 6); } }
  // cukrová repa
  const nk = b.nk = new Builder(), r = nahoda(405); b.nh = 1.15; hromada(nk, 2.74, l - 0.1, TOP - 0.28, 0.55, 0xa88d66, r); for (let i = 0; i < 160; i++) { const x = (r() - 0.5) * 2.2, z = (r() - 0.5) * (l - 0.8); nk.geo(new THREE.SphereGeometry(0.075 + r() * 0.04, 7, 5), [0xc2a67c, 0xb0946a, 0x9c825c][r() * 3 | 0], new THREE.Matrix4().makeScale(1, 0.8, 1.3).setPosition(x, TOP - 0.2 + 0.5 * (1 - (x / 1.37) ** 2) + r() * 0.05, z)); } return b;
}
const T = (t, H, y, z) => [t, H, y, z, '#f2f4f4', 1.432];
export const ES = { ...V('ES', 'Dvojnápravový vozeň s repou', 'Es', 10.0, OS, 39000, es), naprava: true, texty: [T('21 56', 0.13, 2.45, -3.8), T('5556 243-1', 0.13, 2.26, -3.8), T('Es', 0.13, 2.07, -3.8), T('10,00 m   36 m³', 0.085, 2.45, -2.69), T('13,0 t', 0.085, 2.31, -2.69), T('21 56 5556 243-1', 0.055, 1.04, -3.8)] };
