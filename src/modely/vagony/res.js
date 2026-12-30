// Res 3947: plošinový vozeň s nízkymi stenami, drevenou podlahou a 16 zosilnenými klanicami. Rozmery sú odmerané z verejného katalógu dopravcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, CV = 0x8e2f28, C2 = 0x6b221d, SI = 0x9aa0a2, OC = 0x8d9394, CEL = 9.4, H = 1.25;
/** spodná hrana pozdĺžnika [z, y] */
const SP = [[CEL, 0.93], [5.5, 0.91], [2.9, 0.54], [0, 0.54]];
/** stredy balíkov pozdĺž vozňa, v každom mieste sú dve vrstvy po dva balíky */
const BALIKY = [7.05, 2.35, -2.35, -7.05];

/** balík reziva 1,3 × 0,72 × 4,3 m so stredom v (x, y, z): dosky, prekladky a pásky */
export function balik(b, x, y, z, r) {
  const T = [0xd8b579, 0xcfa968, 0xe0c08a, 0xc99f5e], n = 9, h = 0.64 / n, w = 1.28, l = 2.13; b.box(x, y, z, w - 0.04, 0.6, 2 * l - 0.06, 0x9c7a45);
  for (let i = 0; i < n; i++) { const yy = y - 0.32 + (i + 0.5) * h; for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.02), yy, z + (r() - 0.5) * 0.03, 0.04, h - 0.012, 2 * l, T[r() * 4 | 0]); for (const e of [-1, 1]) for (let k = 0; k < 7; k++) b.box(x - w / 2 + (k + 0.5) * w / 7, yy, z + e * (l - 0.02 + r() * 0.02), w / 7 - 0.014, h - 0.012, 0.04, T[r() * 4 | 0]); }
  for (let k = 0; k < 7; k++) b.box(x - w / 2 + (k + 0.5) * w / 7, y + 0.312, z, w / 7 - 0.014, 0.02, 2 * l, T[r() * 4 | 0]);
  for (const q of [-1.4, 0, 1.4]) { b.box(x, y - 0.36, z + q, w, 0.08, 0.1, 0xb08d55); b.box(x, y + 0.326, z + q * 0.8, w + 0.02, 0.006, 0.03, DK); for (const s of [-1, 1]) b.box(x + s * (w / 2 + 0.004), y, z + q * 0.8, 0.006, 0.66, 0.03, DK); }
}
function res() {
  const b = new Builder(), r = nahoda(39), Z = [...SP, ...SP.slice(0, -1).reverse().map(([z, y]) => [-z, y])], obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); };
  for (const s of [-1, 1]) {
    for (let i = 1; i < Z.length; i++) { const [z0, y0] = Z[i - 1], [z1, y1] = Z[i], x = s * 1.38, l = Math.hypot(z0 - z1, y0 - y1) + 0.02; obe([[x, 1.22, z0], [x, y0, z0], [x, y1, z1], [x, 1.22, z1]], CV, C2); b.box(s * 1.32, (y0 + y1) / 2, (z0 + z1) / 2, 0.18, 0.02, l, C2, 0, -Math.atan2(y0 - y1, z0 - z1)); }
    b.box(s * 1.36, 1.215, 0, 0.12, 0.04, 2 * CEL, CV); for (const z of [-4.02, 4.02, 0]) b.box(s * 1.3875, 0.86, z, 0.009, z ? 0.5 : 0.62, 0.03, C2);
    // sklopná bočná stena s lisovanými vreckami, medzi klanicami po dieloch
    const G = [-9.3, -7.04, -5.03, -3.015, -1.005, 1.005, 3.015, 5.03, 7.04, 9.3]; for (let i = 1; i < G.length; i++) { const a = G[i - 1] + 0.08, c = G[i] - 0.08, m = (a + c) / 2, l = c - a; b.box(s * 1.41, 1.41, m, 0.03, 0.32, l, CV).box(s * 1.42, 1.555, m, 0.06, 0.03, l, CV).box(s * 1.42, 1.265, m, 0.06, 0.03, l, CV); const n = Math.round(l / 0.29); for (let k = 0; k < n; k++) b.box(s * 1.432, 1.41, a + (k + 0.5) * l / n, 0.02, 0.13, 0.17, C2); for (const q of [-0.6, 0.6]) b.box(s * 1.43, 1.2, m + q, 0.05, 0.08, 0.1, C2); }
    // klanice: dole červené, hore sivé
    for (const k of [1.005, 3.015, 5.03, 7.04]) for (const e of [-1, 1]) { const z = e * k; b.box(s * 1.455, 1.135, z, 0.1, 0.87, 0.11, CV).box(s * 1.455, 2.12, z, 0.085, 1.1, 0.095, SI).box(s * 1.455, 2.675, z, 0.09, 0.012, 0.1, 0x7d8385).box(s * 1.42, 0.98, z, 0.1, 0.12, 0.22, C2).rod([s * 1.4, 2.5, z], [s * 1.4, 2.42, z], 0.03, DK, 6); }
    { const x = s * 1.42, z = 2.35, T = (i) => [x, 0.86 + Math.sin(i / 16 * 6.2832) * 0.17, z + Math.cos(i / 16 * 6.2832) * 0.17]; for (let i = 0; i < 16; i++) b.rod(T(i), T(i + 1), 0.015, DK, 6); for (const i of [0, 4, 8, 12]) b.rod([x, 0.86, z], T(i), 0.012, DK, 5); b.rod([s * 1.37, 0.86, z], [s * 1.44, 0.86, z], 0.03, DK, 8); }
    b.box(s * 1.3, 0.74, -s * 6.0, 0.05, 0.24, 0.3, DK).box(s * 1.33, 0.74, -s * 6.0, 0.012, 0.18, 0.24, 0xe9ebe8);
  }
  // drevená podlaha z priečnych dosiek
  { const F = [0xb7a78a, 0xa89878, 0xc2b395, 0x9d8d70], n = 84; for (let i = 0; i < n; i++) b.box(0, 1.225, -9.3 + (i + 0.5) * 18.6 / n, 2.74, 0.05, 18.6 / n - 0.012, F[r() * 4 | 0]); b.box(0, 1.19, 0, 2.7, 0.02, 18.6, 0x4a3f30); }
  b.box(0, 0.98, 0, 0.42, 0.36, 2 * CEL, C2); for (let z = -8.4; z <= 8.4; z += 1.4) b.box(0, 1.08, z, 2.6, 0.18, 0.12, C2);
  b.rod([-0.6, 0.74, 0.5], [-0.6, 0.74, 1.6], 0.18, PO, 18).box(0.5, 0.74, 0.9, 0.34, 0.3, 0.42, PO).rod([0.5, 0.74, -0.4], [0.5, 0.74, 0.1], 0.12, OC, 14).rod([0.2, 0.68, -6.0], [0.2, 0.68, 6.0], 0.022, DK, 6); for (const s of [-1, 1]) b.box(s * 0.9, 0.66, -s * 4.95, 0.6, 0.22, 0.75, PO);
  // čelá: stena vysoká 0,59 m s dvoma výstuhami, nárazníky, hák, stúpačky
  for (const e of [-1, 1]) { const z = e * CEL; b.box(0, 1.08, z, 2.768, 0.3, 0.1, CV).box(0, 1.545, z - e * 0.03, 2.86, 0.59, 0.05, CV).box(0, 1.85, z - e * 0.02, 2.86, 0.04, 0.09, CV); for (const s of [-1, 1]) { b.box(s * 0.6, 1.5, z + e * 0.03, 0.12, 0.74, 0.08, CV).box(s * 1.4, 1.5, z, 0.09, 0.72, 0.12, CV).box(s * 1.05, 1.62, z + e * 0.004, 0.1, 0.1, 0.02, C2);
      b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * 9.94], 0.1, DK, 14).box(s * 0.875, 1.06, e * 9.99, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.06, 0.36, 0.32, 0.06, C2); }
    b.box(0, 1.04, z + e * 0.05, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * 10.06], 0.045, DK, 8).rod([0, 1.02, e * 10.01], [0, 0.6, e * 9.98], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * 9.84], 0.026, DK, 6);
    { const x = -e * 1.24, q = z - e * 0.25; b.box(x, 0.5, q, 0.34, 0.03, 0.34, DK); for (const k of [-0.15, 0.15]) b.rod([x, 0.5, q + k], [x, 0.95, q + k], 0.018, DK, 5); const T = [[x - e * 0.08, 1.62, z + e * 0.02], [x - e * 0.08, 1.62, z + e * 0.1], [x + e * 0.16, 1.62, z + e * 0.1], [x + e * 0.16, 1.62, z + e * 0.02]]; for (let i = 1; i < 4; i++) b.rod(T[i - 1], T[i], 0.016, 0xe9ebe8, 6); } }
  const nk = (b.nk = new Builder()); nk.casti = []; for (const z of BALIKY) for (const v of [0, 1]) for (const x of [0.66, -0.66]) { balik(nk, x, H + 0.4 + v * 0.74, z, r); nk.casti.push(nk.p.length / 3); }
  return b;
}
export const RES = { ...V('RES', 'Plošinový vozeň s rezivom', 'Res', 20.04, 7.3, 57000, res), podv: () => y25(), texty: [['31 56 3947 012-1   Res', 0.12, 1.06, -2.0, '#f2f4f4', 1.392], ['20,04 m   25,0 t', 0.09, 0.86, -2.0, '#f2f4f4', 1.392], ['R 75 m', 0.09, 1.04, 8.2, '#f2f4f4', 1.392], ['55 t', 0.09, 1.04, -6.0, '#f2f4f4', 1.392]] };
