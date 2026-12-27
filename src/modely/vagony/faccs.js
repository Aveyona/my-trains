// Faccs: výsypný vozeň na štrk, vápenec a rudu, a Uaddgs: ten istý vozeň so zakrytou násypkou na sypké substráty. Násypka má šikmé čelá, materiál vypadáva dvomi výpustmi na každý bok. Rozmery sú odmerané z verejného katalógu dopravcu.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { hranol } from './laaers.js';
import { hromada, V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { naprava } from './spolocne.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe2b51c, CV = 0xc4261d, BI = 0xe9ebe8, CEL = 5.75, MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.25 });
/* prstence násypky zhora nadol [výška, polovica šírky, polovica dĺžky] */
const PR = [[4.0, 0.8, 4.2], [3.68, 1.15, 4.16], [3.25, 1.53, 3.72], [2.68, 1.55, 2.95], [2.42, 1.24, 2.62]];
let PG = null;
/** starší podvozok 26-2.8 s plechovou bočnicou a listovými pružinami, rázvor 2 m */
export function podvozok26() {
  if (!PG) { const b = new Builder(), C = 0x34393b; for (const s of [-1, 1]) { hranol(b, s * 0.98, s * 1.06, [[-1.5, 0.66], [1.5, 0.66], [1.34, 0.86], [-1.34, 0.86]], C); hranol(b, s * 0.98, s * 1.06, [[-0.4, 0.36], [0.4, 0.36], [0.66, 0.67], [-0.66, 0.67]], C); b.rod([s * 1.0, 0.58, 0], [s * 1.068, 0.58, 0], 0.15, 0x1a1d1e, 18).box(s * 1.02, 0.36, 0, 0.14, 0.03, 0.84, C).box(s * 1.02, 0.87, 0, 0.14, 0.03, 2.7, C);
      for (const e of [-1, 1]) { b.box(s * 1.04, 0.46, e, 0.2, 0.24, 0.28, 0x2d3234).rod([s * 1.14, 0.46, e], [s * 1.18, 0.46, e], 0.1, OC, 12); for (let i = 0; i < 4; i++) b.box(s * 1.05, 0.6 + i * 0.024, e, 0.1, 0.02, 0.4 + i * 0.13, i % 2 ? 0x55595b : 0x3b4043); for (const k of [-0.42, 0.42]) b.box(s * 1.05, 0.72, e + k, 0.08, 0.14, 0.06, DK); } }
    b.box(0, 0.7, 0, 1.96, 0.22, 0.44, C); for (const e of [-1, 1]) b.box(0, 0.72, e * 1.42, 1.96, 0.12, 0.08, C); PG = b.build(); }
  const B = new THREE.Group(), m = new THREE.Mesh(PG, MAT), w = []; m.castShadow = true; B.add(m); for (const z of [-1, 1]) { const q = naprava(); q.position.z = z; w.push(...q.userData.wheels); B.add(q); } B.userData.wheels = w; return B;
}
function faccs(U) {
  const COL = U ? 0x7e352e : 0x97403a, TM = U ? 0x54231f : 0x672b26, VN = U ? 0x5e2f29 : 0x80463f, b = new Builder(), obe = (A, c, ci = c) => { b.quad(...A, c); b.quad(...A.slice().reverse(), ci); }, R = (P, c = TM, r = 0.02) => { for (let i = 1; i < P.length; i++) b.rod(P[i - 1], P[i], r, c, 7); };
  // násypka: štyri steny z pásov, zosilnený lem, rebrá a priečky vnútri
  for (let i = 1; i < PR.length; i++) { const [y1, x1, z1] = PR[i - 1], [y0, x0, z0] = PR[i]; for (const s of [-1, 1]) { const A = [[s * x0, y0, s * z0], [s * x0, y0, -s * z0], [s * x1, y1, -s * z1], [s * x1, y1, s * z1]]; b.quad(...A, COL); b.quad(...A.slice().reverse(), VN); const E = [[-s * x0, y0, s * z0], [s * x0, y0, s * z0], [s * x1, y1, s * z1], [-s * x1, y1, s * z1]]; b.quad(...E, COL); b.quad(...E.slice().reverse(), VN); for (const z of [-1.85, 0, 1.85]) b.rod([s * (x1 + 0.004), y1, z], [s * (x0 + 0.004), y0, z], 0.014, TM, 5); } }
  { const [y, x, z] = PR[0]; R([[x, y, z], [x, y, -z], [-x, y, -z], [-x, y, z], [x, y, z]], COL, 0.045); } for (const z of [-1.85, 1.85]) b.box(0, 3.3, z, 2.9, 0.3, 0.05, VN);
  // sedlo podlahy, ktoré delí materiál na oba boky, a spodné plechy násypky
  for (const s of [-1, 1]) { obe([[0, 2.3, -1.85], [0, 2.3, 1.85], [s * 0.62, 1.3, 1.85], [s * 0.62, 1.3, -1.85]], VN, TM); for (const e of [-1, 1]) obe([[s * 1.24, 2.42, e * 2.62], [0, 2.42, e * 2.62], [0, 1.9, e * 1.86], [s * 1.24, 1.9, e * 1.86]], VN, COL); }
  // bočné nosné štíty s trojuholníkovým otvorom, stredný stĺp, hriadele ovládania
  for (const s of [-1, 1]) { const x0 = s * 1.2, x1 = s * 1.28; for (const e of [-1, 1]) { const H = (P) => hranol(b, x0, x1, P.map(([z, y]) => [e * z, y]), COL); H([[1.86, 2.42], [3.4, 2.42], [3.25, 2.16], [1.86, 2.16]]); H([[1.86, 1.25], [2.5, 1.25], [2.72, 2.17], [1.86, 2.17]]); H([[2.5, 1.25], [4.0, 1.25], [3.92, 1.5], [2.44, 1.5]]); H([[3.36, 1.49], [3.93, 1.49], [3.42, 2.42], [3.05, 2.17]]); b.box(s * 1.3, 1.84, e * 1.9, 0.12, 1.2, 0.08, COL); hranol(b, s * 0.62, s * 1.24, [[e * 1.84, 1.25], [e * 1.9, 1.25], [e * 1.9, 2.42], [e * 1.84, 2.42]], TM); }
    b.box(s * 1.28, 1.82, 0, 0.12, 1.24, 0.56, COL); for (const z of [-0.2, 0, 0.2]) b.box(s * 1.35, 1.95, z, 0.03, 0.9, 0.04, TM); b.box(s * 1.27, 2.36, 0, 0.1, 0.14, 3.7, COL); b.rod([s * 1.4, 1.86, -4.1], [s * 1.4, 1.86, 4.1], 0.045, COL, 10); for (const z of [-1.8, -0.3, 0.3, 1.8]) b.rod([s * 1.4, 1.86, z - 0.05], [s * 1.4, 1.86, z + 0.05], 0.075, TM, 12).box(s * 1.34, 1.72, z, 0.05, 0.36, 0.06, TM);
    for (const e of [-1, 1]) { const zz = [e * 0.3, e * 1.85], [za, zb] = zz[0] < zz[1] ? zz : [zz[1], zz[0]]; obe([[s * 0.5, 1.28, za], [s * 0.5, 1.28, zb], [s * 1.12, 0.4, zb], [s * 1.12, 0.4, za]], COL, TM); for (const z of [za, zb]) { b.tri([s * 0.5, 1.28, z], [s * 1.12, 0.4, z], [s * 1.2, 0.98, z], COL); b.tri([s * 0.5, 1.28, z], [s * 1.2, 0.98, z], [s * 1.12, 0.4, z], TM); } } } // výpuste pod rámom
  // rám, brzda a plošiny
  for (const s of [-1, 1]) { b.box(s * 1.3, 1.09, 0, 0.1, 0.26, 2 * CEL, COL).box(s * 1.35, 1.215, 0, 0.12, 0.02, 2 * CEL, TM).box(s * 1.35, 0.965, 0, 0.12, 0.02, 2 * CEL, TM); for (const e of [-1, 1]) b.box(s * 1.38, 0.92, e * 3.9, 0.07, 0.18, 0.12, ZT).rod([s * 1.39, 0.82, e * 3.9 - 0.08], [s * 1.39, 0.82, e * 3.9 + 0.08], 0.03, ZT, 7); b.box(s * 1.36, 1.09, s * -2.6, 0.012, 0.18, 0.24, BI); }
  for (const e of [-1, 1]) b.box(0, 1.04, e * 3.9, 0.42, 0.28, 3.7, TM); b.rod([0, 1.04, -2.1], [0, 1.04, 2.1], 0.12, PO, 14).rod([-0.5, 1.55, 3.4], [0.5, 1.55, 3.4], 0.2, COL, 18).rod([-0.5, 1.55, -3.4], [0.4, 1.55, -3.4], 0.2, COL, 18);
  for (const e of [-1, 1]) { const z = e * CEL, n = CEL + 0.62, Q = (x, y, d, w, h, t, c) => b.box(x, y, z + e * d, w, h, t, c); Q(0, 1.09, 0, 2.7, 0.36, 0.1, COL); b.box(0, 1.23, e * 5.0, 2.62, 0.03, 1.5, PO); for (let i = 1; i < 9; i++) b.box(-1.3 + i * 0.29, 1.25, e * 5.0, 0.02, 0.012, 1.46, OC);
    for (const s of [-1, 1]) { R([[s * 1.3, 1.22, z], [s * 1.3, 2.2, z], [s * 0.62, 2.2, z], [s * 0.62, 1.22, z]], COL, 0.024); R([[s * 1.3, 1.75, z], [s * 0.62, 1.75, z]], COL); R([[s * 1.3, 1.22, e * 4.5], [s * 1.3, 2.2, e * 4.5], [s * 1.3, 2.2, e * 4.85], [s * 1.3, 1.22, e * 4.85]], COL, 0.024);
      R([[s * 1.16, 1.22, e * 4.95], [s * 0.76, 3.9, e * 4.24]], COL, 0.055); // šikmá vzpera k hornému lemu
      Q(s * 0.98, 1.55, 0.03, 0.2, 0.26, 0.012, BI); b.tri([s * 0.88, 1.42, z + e * 0.04], [s * 1.08, 1.42, z + e * 0.04], [s * 0.98, 1.55, z + e * 0.04], CV); b.tri([s * 1.08, 1.42, z + e * 0.04], [s * 0.88, 1.42, z + e * 0.04], [s * 0.98, 1.55, z + e * 0.04], CV); b.tri([s * 0.88, 1.68, z + e * 0.04], [s * 1.08, 1.68, z + e * 0.04], [s * 0.98, 1.55, z + e * 0.04], CV); b.tri([s * 1.08, 1.68, z + e * 0.04], [s * 0.88, 1.68, z + e * 0.04], [s * 0.98, 1.55, z + e * 0.04], CV);
      b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * (n - 0.09)], 0.1, COL, 14).box(s * 0.875, 1.06, e * (n - 0.03), 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.07, 0.34, 0.32, 0.06, TM); b.box(s * 1.24, 0.5, z - e * 0.1, 0.34, 0.03, 0.34, DK); for (const k of [-0.15, 0.15]) b.rod([s * 1.24, 0.5, z - e * 0.1 + k], [s * 1.24, 0.98, z - e * 0.1 + k], 0.018, DK, 5); }
    for (const x of [-0.2, 0.2]) R([[x, 1.24, e * 5.0], [x, 4.0, e * 4.3]], COL, 0.022); for (let i = 1; i < 10; i++) { const u = i / 10; b.rod([-0.2, 1.24 + 2.76 * u, e * (5.0 - 0.7 * u)], [0.2, 1.24 + 2.76 * u, e * (5.0 - 0.7 * u)], 0.014, COL, 6); }
    b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * (n + 0.04)], 0.045, DK, 8).rod([0, 1.02, e * n], [0, 0.6, e * (n - 0.03)], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * (n - 0.17)], 0.026, DK, 6); }
  for (const x of [-0.75, -0.55]) b.rod([x, 1.24, -4.35], [x, 3.0, -4.3], 0.02, TM, 7).rod([x, 2.7, -4.31], [x, 3.0, -4.3], 0.028, CV, 7); // páky výsypu
  { b.rod([0.75, 1.24, 4.4], [0.75, 2.4, 4.4], 0.028, OC, 8); const C = (i) => [0.75 + Math.cos(i / 14 * 6.2832) * 0.2, 2.4, 4.4 + Math.sin(i / 14 * 6.2832) * 0.2]; for (let i = 0; i < 14; i++) b.rod(C(i), C(i + 1), 0.015, CV, 6); b.rod(C(0), C(7), 0.012, CV, 5); } // ručná brzda
  if (U) { // strecha s tromi okrúhlymi násypnými otvormi, lávkou a madlom
    for (const x of [-1, 1]) { const A = [[x * 0.8, 4.0, 4.2], [x * 0.8, 4.0, -4.2], [0, 4.13, -4.2], [0, 4.13, 4.2]]; if (x < 0) A.reverse(); b.quad(...A, COL); b.quad(...A.slice().reverse(), VN); } for (const e of [-1, 1]) { const A = [[-0.8, 4.0, e * 4.2], [0.8, 4.0, e * 4.2], [0, 4.13, e * 4.2]]; b.tri(...(e > 0 ? A : A.slice().reverse()), COL); }
    for (const z of [-2.2, 0, 2.2]) { b.rod([0, 4.08, z], [0, 4.22, z], 0.33, COL, 24).rod([0, 4.22, z], [0, 4.255, z], 0.37, TM, 24).rod([0, 4.255, z], [0, 4.27, z], 0.12, OC, 12).box(0.42, 4.2, z, 0.16, 0.05, 0.1, TM).rod([-0.36, 4.24, z], [-0.5, 4.3, z], 0.018, OC, 6); b.box(-0.6, 4.09, z, 0.36, 0.03, 1.1, OC); } b.rod([0.55, 4.16, -3.9], [0.55, 4.16, 3.9], 0.018, TM, 6); for (let z = -3.9; z < 4; z += 1.3) b.rod([0.55, 4.03, z], [0.55, 4.16, z], 0.014, TM, 5); }
  hromada(b.nk = new Builder(), 2.76, 7.2, 3.28, 0.42, U ? 0x3d2a1e : 0x9a958c, nahoda(699)); b.nh = 1.1; b.uz = 0.36; b.dl = 7.2;
  // klapky výpustí musia byť posledné, hra nimi otáča okolo horného závesu
  b.kryty = { od: b.p.length / 3, typ: 'klapky', krok: 0.55, tok: 1, P: [] };
  for (const s of [-1, 1]) for (const e of [-1, 1]) { const n0 = b.p.length / 3, z = e * 1.07, h = 0.74, A = [[s * 1.22, 2.26, z + s * h], [s * 1.22, 2.26, z - s * h], [s * 0.72, 1.32, z - s * h], [s * 0.72, 1.32, z + s * h]]; b.quad(...A, TM); b.quad(...A.slice().reverse(), COL); for (const [y, x] of [[2.0, 1.1], [1.6, 0.89]]) b.box(s * x, y, z, 0.05, 0.07, 2 * h, COL); b.kryty.P.push({ n: b.p.length / 3 - n0, s, z, X: s * 1.22, Y: 2.26 }); }
  return b;
}
const NAP = (cislo, rad, vaha) => [['31 56', 0.12, 3.14, -2.0], [cislo, 0.12, 2.98, -2.0], [rad, 0.12, 2.82, -2.0], ['12,74 m   38 m³', 0.09, 3.1, 0.9], [vaha, 0.09, 2.96, 0.9], ['31 56 ' + cislo, 0.07, 1.09, 0.4]].map(([t, h, y, z], i) => [t, h, y, z, '#f2f4f4', i > 4 ? 1.418 : 1.556]);
export const FAC = { ...V('FAC', 'Výsypný vozeň s násypkou', 'Faccs', 12.74, 3.75, 80000, () => faccs()), podv: podvozok26, texty: NAP('6996 041-3', 'Faccs', '23,0 t') };
export const UAD = { ...V('UAD', 'Zakrytý výsypný vozeň na substrát', 'Uaddgs', 12.74, 3.75, 57000, () => faccs(1)), podv: podvozok26, texty: NAP('9348 537-9', 'Uaddgs', '23,0 t') };
