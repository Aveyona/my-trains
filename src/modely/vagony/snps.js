// Snps: štvornápravový vozeň na guľatinu s deviatimi pármi pevných klaníc a čelnými stenami. Rozmery sú odmerané z verejného katalógu dopravcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, SV = 0xcfd1cb, S2 = 0xb2b5b0, PL = 0xc2bda8, OC = 0x8d9394, CEL = 9.8, H = 1.2;
/** spodná hrana pozdĺžnika [z, y]: nad podvozkami nízky, medzi nimi hlboký */
const SP = [[CEL, 0.94], [5.93, 0.94], [4.3, 0.51], [0, 0.51]];
/** stredy štyroch hromád guľatiny pozdĺž vozňa */
export const HROMADY = [7.1, 2.45, -2.45, -7.1];

/** kmeň so svetlými čelami, bez zbytočných plôch */
export function kmen(b, x, y, z, l, R, c, n = 7) {
  const P = (i, e, k = 1) => { const a = i / n * 6.2832; return [x + Math.cos(a) * R * k, y + Math.sin(a) * R * k, z + e * l]; }, C = new THREE.Color(c), t = (k) => C.clone().multiplyScalar(k).getHex();
  for (let i = 0; i < n; i++) { b.quad(P(i, 1), P(i, -1), P(i + 1, -1), P(i + 1, 1), t(0.82 + (i * 5 % 7) * 0.05)); b.tri([x, y, z + l], P(i, 1), P(i + 1, 1), i % 2 ? 0xd9b888 : 0xcfab78); b.tri([x, y, z - l], P(i + 1, -1), P(i, -1), i % 2 ? 0xd9b888 : 0xcfab78); }
}
function snps() {
  const b = new Builder(), r = nahoda(83), Z = [...SP, ...SP.slice(0, -1).reverse().map(([z, y]) => [-z, y])];
  const obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); };
  for (const s of [-1, 1]) {
    for (let i = 1; i < Z.length; i++) { const [z0, y0] = Z[i - 1], [z1, y1] = Z[i], x = s * 1.35, l = Math.hypot(z0 - z1, y0 - y1) + 0.02; obe([[x, H, z0], [x, y0, z0], [x, y1, z1], [x, H, z1]], SV, S2); b.box(s * 1.27, (y0 + y1) / 2, (z0 + z1) / 2, 0.2, 0.02, l, S2, 0, -Math.atan2(y0 - y1, z0 - z1)); }
    b.box(s * 1.27, H, 0, 0.22, 0.03, 2 * CEL, SV); for (let i = 0; i < 9; i++) { const z = 7.35 - i * 2.1 + 1.05; if (Math.abs(z) < 9.5) b.box(s * 1.3575, (H + (Math.abs(z) > 5 ? 0.96 : 0.55)) / 2, z - 1.05, 0.012, H - (Math.abs(z - 1.05) > 5 ? 0.96 : 0.55), 0.03, S2); }
    b.box(s * 1.362, 0.98, -s * 5.35, 0.012, 0.28, 0.24, 0x1c1f20); // tabuľka na sprievodný list
    { const x = s * 1.4, z = 3.15, T = (i) => [x, 0.86 + Math.sin(i / 16 * 6.2832) * 0.24, z + Math.cos(i / 16 * 6.2832) * 0.24]; for (let i = 0; i < 16; i++) b.rod(T(i), T(i + 1), 0.016, 0xb8241c, 6); for (const i of [2, 7, 13]) b.rod([x, 0.86, z], T(i), 0.013, 0xb8241c, 5); b.rod([s * 1.35, 0.86, z], [s * 1.42, 0.86, z], 0.03, DK, 8); } // ručná brzda
  }
  // rošt, plechy podlahy s medzerami, priečniky pod klanicami
  b.box(0, 0.98, 0, 0.42, 0.34, 2 * CEL, S2); for (let i = -9; i <= 9; i++) { const z = i * 1.05, kl = i % 2 === 0; if (Math.abs(z) > 9.5) continue; b.box(0, 1.1, z, 2.5, 0.2, kl ? 0.2 : 0.1, SV); if (kl) b.box(0, 1.24, z, 2.62, 0.08, 0.14, SV); }
  for (let i = -9; i < 9; i++) { const z = (i + 0.5) * 1.05, kraj = Math.abs(z) > 6.4; for (const x of kraj ? [-0.86, 0.86] : [0]) { b.box(x, 1.2, z, kraj ? 0.74 : 2.16, 0.02, 0.78, PL); for (const k of [-0.24, 0, 0.24]) b.box(x, 1.213, z + k, kraj ? 0.66 : 2.04, 0.008, 0.03, S2); } if (kraj) b.box(0, 1.2, z, 0.5, 0.02, 0.7, PL); }
  for (const e of [-1, 1]) b.box(0, 1.19, e * 9.66, 2.6, 0.04, 0.28, PL);
  // klanice: dvojica stĺpikov spojená priečkami, dole objímka a napínač reťaze
  for (let i = -4; i <= 4; i++) for (const s of [-1, 1]) { const z = i * 2.1, x = s * 1.4; for (const k of [-0.17, 0.17]) { b.box(x, H + 1.0, z + k, 0.13, 2.1, 0.12, SV).box(s * 1.42, 1.08, z + k, 0.13, 0.26, 0.17, S2); b.rod([s * 1.48, 1.08, z + k], [s * 1.5, 1.08, z + k], 0.04, DK, 8); } for (let j = 0; j < 6; j++) b.box(x, 1.5 + j * 0.33, z, 0.07, 0.06, 0.24, S2); b.box(s * 1.335, H + 1.0, z, 0.02, 2.0, 0.1, S2); b.rod([s * 1.4, 1.34, z], [s * 1.4, 3.18, z], 0.014, DK, 5); b.box(s * 1.38, 0.9, z, 0.08, 0.1, 0.18, PO); }
  // brzda a čelá
  b.rod([-0.6, 0.76, 1.2], [-0.6, 0.76, 2.2], 0.18, PO, 18).box(0.5, 0.74, 0.6, 0.34, 0.3, 0.42, PO).rod([0.5, 0.74, -0.6], [0.5, 0.74, -0.1], 0.12, OC, 14).rod([0.2, 0.7, -6.4], [0.2, 0.7, 6.4], 0.022, DK, 6);
  for (const e of [-1, 1]) { const z = e * CEL; b.box(0, 1.05, z, 2.708, 0.3, 0.1, SV); for (const s of [-1, 1]) { b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * 10.34], 0.1, DK, 14).box(s * 0.875, 1.06, e * 10.39, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.05, 0.32, 0.3, 0.06, DK); }
    b.box(0, 1.04, z + e * 0.04, 0.34, 0.27, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * 10.46], 0.045, DK, 8).rod([0, 1.02, e * 10.41], [0, 0.6, e * 10.38], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * 10.24], 0.026, DK, 6);
    { const x = -e * 1.22, q = z - e * 0.2; b.box(x, 0.5, q, 0.36, 0.03, 0.34, DK); for (const k of [-0.15, 0.15]) b.rod([x, 0.5, q + k], [x, 0.95, q + k], 0.018, DK, 5); const T = [[x - e * 0.18, 1.25, z + e * 0.06], [x - e * 0.18, 2.05, z + e * 0.06], [x + e * 0.12, 2.05, z + e * 0.06], [x + e * 0.12, 1.2, z + e * 0.06]]; for (let i = 1; i < 4; i++) b.rod(T[i - 1], T[i], 0.018, 0xe2b51c, 6); } }
  // čelné steny sú posledné, prekladací vozeň pri bagri stojí bez nich
  b.cela = b.p.length / 3;
  for (const e of [-1, 1]) { const z = e * 9.74, B = (x0, y0, x1, y1, w = 0.09) => { const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); b.geo(new THREE.BoxGeometry(w, l + w * 0.6, 0.08), SV, new THREE.Matrix4().makeRotationZ(-Math.atan2(dx, dy)).setPosition((x0 + x1) / 2, (y0 + y1) / 2, z)); }; for (const s of [-1, 1]) { B(s * 1.38, H, s * 1.38, 3.35); B(s * 1.38, 3.35, s * 0.58, 3.98); B(s * 0.55, H, s * 0.55, 3.98); b.rod([s * 0.55, 3.7, z], [s * 0.55, 1.25, z + e * 0.04 - e * 0.0], 0.03, S2, 6); } B(-0.6, 3.98, 0.6, 3.98); B(-1.38, 3.29, 1.38, 3.29, 0.07); B(-1.38, 2.2, 1.38, 2.2, 0.07); }
  // guľatina: štyri hromady po štyri metre, zvrchu užšie
  const nk = (b.nk = new Builder()), KO = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f, 0x73563f]; nk.casti = []; for (const zc of HROMADY) { let y = 1.45; [7, 8, 7, 8, 7, 8, 6, 5].forEach((n, row) => { for (let i = 0; i < n; i++) { const R = 0.15 + r() * 0.025, x = (i - (n - 1) / 2) * 0.332 + (r() - 0.5) * 0.02; kmen(nk, x, y + (r() - 0.5) * 0.03, zc + (r() - 0.5) * 0.16, 1.98 + r() * 0.08, R, KO[r() * 5 | 0]); nk.casti.push(nk.p.length / 3); } y += 0.292; }); }
  return b;
}
export const SNP = { ...V('SNP', 'Vozeň na guľatinu', 'Snps', 20.84, 7.9, 82000, snps), podv: () => y25(), texty: [['31 56 4723 002-0   Snps', 0.12, 1.06, -3.1, '#23282b', 1.364], ['20,84 m   25,0 t', 0.1, 0.86, -3.1, '#23282b', 1.364], ['20,84 m   25,0 t', 0.1, 0.9, 1.0, '#23282b', 1.364]] };
