// Reštauračný vozeň WRRmeer ZSSK (rad 61 56 88-70, ŽOS Vrútky 2007 až 2009, prestavba vozňov z Bautzenu): 26,4 m, reštaurácia s 24 miestami, kuchyňa, bar a bistro s 18 miestami.
// Reštaurácia je pri prednom konci (−z), tam sú aj jediné nástupné dvere. Na konci pri bistre je záchod a rozvádzač, cez prechod sa ide do ďalšieho vozňa. Chodbička okolo kuchyne je vpravo.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { skrina, vnutro, wc, polica, F, HW, OC, STROP } from './spolocne.js';
import { nahoda } from './ludia.js';

const D = 0.95, RZ = 1.9, w = (i) => (i - 5) * RZ, okno = (z, s, k) => [z - s / 2, z + s / 2, 2.06, 2.98, undefined, k], O11 = (k) => Array.from({ length: 11 }, (_, i) => okno(w(i), 1.24, k && i > 3 && i < 7 ? 1 : 0));
const L = [okno(-11.05, 0.6, 1), ...O11(1)], P = O11(0), DV = { typ: 'posuv', z: [-11.2 - D] };
const ZR = -10.42, ZK = -2.6, ZB = 2.3, ZE = 10.36, X = 0.42; // priečky: vestibul, kuchyňa, bar, koniec bistra; stena chodbičky
const CER = 0xc4161c, BIE = 0xe6e7e4, SIV = 0x8d9294, CI = 0x17191b, STE = 0xeedfb6, RAM = 0xb4b7b6, BOR = 0x7a1a30, BO2 = 0x631226, DR = 0xc79a5c, STOL = 0x4b342a, PRES = 0xe4d8c6, MOD = 0x1c3c86, MO2 = 0x16306e, GRA = 0xb3aea8, NER = 0x9aa1a4, NE2 = 0x7d8487;

/** stolička z dvojice alebo jednotlivá: d = +1 pozerá na +z */
export function kreslo(b, x, z, d, S) {
  const t = -d * 0.12; b.box(x, F + 0.42, z + d * 0.02, 0.48, 0.12, 0.48, BOR).box(x, F + 0.35, z + d * 0.01, 0.44, 0.03, 0.44, SIV).box(x, F + 0.74, z - d * 0.24, 0.48, 0.5, 0.09, BOR, 0, t).box(x, F + 1.03, z - d * 0.275, 0.42, 0.12, 0.085, BO2, 0, t).box(x, F + 0.8, z - d * 0.292, 0.46, 0.58, 0.02, SIV, 0, t);
  for (const s of [-1, 1]) { b.box(x + s * 0.255, F + 0.64, z + d * 0.0, 0.05, 0.035, 0.34, DR).rod([x + s * 0.255, F + 0.62, z - d * 0.12], [x + s * 0.235, F + 0.36, z - d * 0.1], 0.013, SIV, 7); } b.rod([x, F + 0.02, z - d * 0.05], [x, F + 0.35, z], 0.03, SIV, 10).rod([x, F, z - d * 0.05], [x, F + 0.02, z - d * 0.05], 0.13, SIV, 18); S.push({ x, z, ry: d > 0 ? Math.PI : 0 });
}
/** stôl pri okne: s = strana, sir = šírka od steny; prestieranie, lampa, stojanček s jedálnym lístkom */
export function stol(b, z, s, sir, xs) {
  const xm = s * (1.34 - sir / 2), kr = s * (1.34 - sir), y = F + 0.74; b.box(xm, y, z, sir, 0.03, 0.72, STOL).box(xm, y, z - 0.367, sir - 0.06, 0.04, 0.016, SIV).box(xm, y, z + 0.367, sir - 0.06, 0.04, 0.016, SIV).box(kr, y, z, 0.016, 0.04, 0.66, SIV); for (const k of [-1, 1]) b.rod([kr + s * 0.035, y - 0.02, z + k * 0.332], [kr + s * 0.035, y + 0.02, z + k * 0.332], 0.043, SIV, 14);
  b.rod([kr + s * 0.13, F, z], [kr + s * 0.13, y, z], 0.028, SIV, 12).rod([kr + s * 0.13, F, z], [kr + s * 0.13, F + 0.015, z], 0.08, SIV, 16); for (const x of xs) for (const k of [-1, 1]) b.box(x, y + 0.0165, z + k * 0.21, 0.4, 0.003, 0.27, PRES).box(x + 0.17, y + 0.02, z + k * 0.21, 0.014, 0.004, 0.18, 0xc9cdd0).box(x - 0.17, y + 0.02, z + k * 0.21, 0.018, 0.004, 0.18, 0xc9cdd0);
  const lx = s * 1.24; b.rod([lx, y + 0.015, z - 0.05], [lx, y + 0.03, z - 0.05], 0.055, OC, 16).rod([lx, y + 0.03, z - 0.05], [lx, y + 0.2, z - 0.05], 0.009, OC, 8).geo(new THREE.CylinderGeometry(0.022, 0.075, 0.12, 20, 1, true), 0xffe9bd, new THREE.Matrix4().makeTranslation(lx, y + 0.22, z - 0.05)).geo(new THREE.CylinderGeometry(0.075, 0.022, 0.12, 20, 1, true).rotateX(Math.PI), 0xffe9bd, new THREE.Matrix4().makeTranslation(lx, y + 0.22, z - 0.05));
  b.box(lx - s * 0.06, y + 0.09, z + 0.12, 0.02, 0.15, 0.11, 0xb8552c, 0.3).box(lx - s * 0.13, y + 0.045, z + 0.1, 0.05, 0.06, 0.09, DR); for (const k of [0.07, 0.12]) b.rod([lx - s * 0.13, y + 0.05, z + k], [lx - s * 0.13, y + 0.1, z + k], 0.016, 0xf2f2ee, 9);
}
/** oblúk z krátkych dosiek pozdĺž bodov C = [[x, z]…] vo výškach y0 až y1 */
export function pas(b, C, y0, y1, h, col) { for (let i = 1; i < C.length; i++) { const [x0, z0] = C[i - 1], [x1, z1] = C[i], l = Math.hypot(x1 - x0, z1 - z0); b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, l + h * 0.35, y1 - y0, h, col, Math.atan2(-(z1 - z0), x1 - x0)); } }
/** box v bistre: dve oblúkové lavice proti sebe, okrúhly stolík; s = strana vozňa, K = [látka, tmavšia látka, doska, vzor, vzor] */
export function box(b, z, S, r, s = 1, K = [MOD, MO2, GRA, 0x86a9ee, 0xe08a4a]) {
  const [MOD, MO2, GRA] = K;
  for (const d of [-1, 1]) { const zz = z - d * 0.82, C = [[1.33, zz], [0.98, zz], [0.72, zz + d * 0.02], [0.52, zz + d * 0.08], [0.38, zz + d * 0.18], [0.31, zz + d * 0.33]].map(([x, q]) => [s * x, q]), sed = C.map(([x, q], i) => [x + s * (i > 3 ? 0.1 : 0), q + d * (i > 3 ? 0.14 : 0.2)]);
    pas(b, C, F + 0.05, F + 1.08, 0.07, MOD); pas(b, C, F + 1.07, F + 1.11, 0.08, MO2); pas(b, sed.slice(0, 5), F + 0.36, F + 0.48, 0.4, MOD); pas(b, sed.slice(0, 4), F + 0.02, F + 0.36, 0.32, MO2); const [ex, ez] = C[5]; b.rod([ex, F + 1.0, ez + d * 0.03], [ex, F + 0.95, ez + d * 0.13], 0.014, OC, 9).rod([ex, F + 0.95, ez + d * 0.13], [ex, F + 0.1, ez + d * 0.13], 0.014, OC, 9);
    for (let i = 0; i < 40; i++) { const k = 1 + (i % 3), [x0, z0] = C[k - 1], [x1, z1] = C[k], u = r(), y = F + 0.55 + r() * 0.5, n = d * 0.037; for (const g of [1, -1]) if (r() < 0.6) b.box(x0 + (x1 - x0) * u, y, z0 + (z1 - z0) * u + g * n, 0.016, 0.012, 0.004, i % 3 ? K[3] : K[4], 0, 0); }
    for (const x of [1.06, 0.58]) S.push({ x: s * x, z: z - d * 0.52, ry: d > 0 ? Math.PI : 0 }); }
  b.geo(new THREE.CylinderGeometry(1, 1, 0.035, 34).scale(0.44, 1, 0.27), GRA, new THREE.Matrix4().makeTranslation(s * 0.9, F + 0.73, z)).rod([s * 0.9, F, z], [s * 0.9, F + 0.72, z], 0.035, OC, 12).rod([s * 0.9, F, z], [s * 0.9, F + 0.02, z], 0.16, OC, 22).box(s * 1.27, F + 0.73, z, 0.13, 0.034, 0.3, GRA); if (r() < 0.7) b.rod([s * 0.82, F + 0.75, z + 0.08], [s * 0.82, F + 0.83, z + 0.08], 0.032, 0xfbfaf5, 14);
}
/** priečka naprieč vozňom s otvorom x0 až x1, krídlo je zasunuté */
export function priecka(b, z, x0, x1, tl = 1, STE = 0xeedfb6) { b.box((-1.34 + x0) / 2, 2.35, z, x0 + 1.34, 2.22, 0.05, STE).box((x1 + 1.34) / 2, 2.35, z, 1.34 - x1, 2.22, 0.05, STE).box((x0 + x1) / 2, 3.38, z, x1 - x0, 0.17, 0.05, STE).box((x0 + x1) / 2, 3.27, z, x1 - x0, 0.06, 0.08, RAM).box((x0 + x1) / 2, F + 0.006, z, x1 - x0, 0.012, 0.08, OC); for (const x of [x0, x1]) b.box(x, 2.27, z, 0.05, 2.04, 0.08, RAM); if (tl) for (const k of [-1, 1]) b.rod([x1 + 0.1, F + 1.02, z + k * 0.026], [x1 + 0.1, F + 1.02, z + k * 0.036], 0.022, 0x2fa65c, 12).box(x1 + 0.1, F + 1.16, z + k * 0.028, 0.06, 0.06, 0.004, 0x2459a6); }

/** bar: oblý pult s doskou a mosadzným madlom, chladnička, kávovar */
export function barPult(b, { GRA: D2 = GRA, ST = 0xf0e2ba } = {}) {
    // --- bar: oblý pult so žulovou doskou a mosadzným madlom
    { const C = [[-1.33, 3.98]]; for (let i = 0; i <= 12; i++) { const a = i / 12 * Math.PI / 2; C.push([-0.55 + Math.sin(a) ** 0.8 * 0.95, 2.98 + Math.cos(a) ** 0.8 * 1.0]); } C.push([0.4, 2.36]); pas(b, C, F + 0.12, F + 1.06, 0.05, ST); pas(b, C, F, F + 0.12, 0.05, NER); const M = C.map(([x, z]) => [x * 0.96 - 0.02, z - 0.1]); pas(b, M, F + 1.06, F + 1.1, 0.36, D2); const V = C.slice(1, -1).map(([x, z], i) => [x + Math.sin(i / 12 * 1.571) * 0.07, z + Math.cos(i / 12 * 1.571) * 0.07]); for (let i = 1; i < V.length; i++) b.rod([V[i - 1][0], F + 1.0, V[i - 1][1]], [V[i][0], F + 1.0, V[i][1]], 0.014, 0xd1b06a, 8);
      b.box(-1.08, F + 0.8, 2.62, 0.5, 1.6, 0.52, 0xf0f0ec).box(-1.08, F + 0.85, 2.885, 0.42, 1.36, 0.012, 0x1b262b); for (let y = 0; y < 4; y++) for (let i = 0; i < 5; i++) b.rod([-1.24 + i * 0.08, F + 0.24 + y * 0.32, 2.9], [-1.24 + i * 0.08, F + 0.42 + y * 0.32, 2.9], 0.026, [0x2f6b3a, 0xc4261d, 0xe0a020, 0x9fc4d0, 0x7a3a1c][(i + y * 2) % 5], 9); // presklená chladnička
      b.box(-1.1, F + 0.44, 3.4, 0.42, 0.88, 0.9, ST === 0xf0e2ba ? 0xe4d6ae : ST).box(-1.1, F + 0.9, 3.4, 0.46, 0.03, 0.94, NER).box(-1.12, F + 1.1, 3.25, 0.36, 0.38, 0.4, 0xaab0b3).box(-0.935, F + 1.18, 3.25, 0.012, 0.1, 0.32, CI).box(-0.92, F + 1.0, 3.25, 0.06, 0.03, 0.2, CI).rod([-0.9, F + 0.92, 3.25], [-0.9, F + 0.98, 3.25], 0.028, 0xffffff, 12); for (let i = 0; i < 8; i++) b.rod([-1.2 + (i % 4) * 0.075, F + 0.915, 3.62 + (i >> 2) * 0.08], [-1.2 + (i % 4) * 0.075, F + 1.02, 3.62 + (i >> 2) * 0.08], 0.028, 0xdbe7ea, 10); // kávovar a poháre
      b.box(0.13, F + 1.2, 2.72, 0.2, 0.2, 0.26, 0x2a2d2f, -0.3).box(-0.2, F + 1.14, 3.72, 0.24, 0.07, 0.17, 0xc4261d); for (let i = 0; i < 5; i++) b.box(-0.28 + i * 0.045, F + 1.2, 3.72, 0.02, 0.1, 0.11, [0xe8d06a, 0xb8552c, 0x5f8f3a, 0xf0e6cc, 0x7a3a1c][i]); }

}
/** bistro: barový pult pri oknách so stoličkami a tri oblúkové boxy so stredmi Z */
export function bistro(b, S, r, { K, Z = [8, 9, 10].map(w) } = {}) {
  const [M1, M2, D2, V1, V2] = K || [MOD, MO2, GRA, 0x86a9ee, 0xe08a4a];
    // --- bistro: vľavo barový pult pri oknách so stoličkami, vpravo tri oblúkové boxy
    b.box(-1.19, F + 1.06, 7.2, 0.3, 0.035, 6.2, D2).rod([-1.0, F + 0.98, 4.12], [-1.0, F + 0.98, 10.28], 0.016, 0xd1b06a, 10); for (let z = 4.5; z < 10.3; z += 1.9) b.box(-1.24, F + 0.96, z - 0.05, 0.18, 0.16, 0.025, OC); b.box(-1.325, F + 0.1, 7.3, 0.03, 0.2, 6, 0x3b3f41);
    for (let i = 0; i < 6; i++) { const z = 4.95 + i * 0.96, x = -0.74; b.rod([x, F, z], [x, F + 0.03, z], 0.16, 0xd6d8d6, 26).rod([x, F + 0.03, z], [x, F + 0.7, z], 0.027, 0xd6d8d6, 12).rod([x, F + 0.7, z], [x, F + 0.79, z], 0.175, M1, 28).rod([x, F + 0.79, z], [x, F + 0.795, z], 0.16, M2, 28); b.geo(new THREE.TorusGeometry(0.1, 0.011, 8, 22).rotateX(Math.PI / 2), OC, new THREE.Matrix4().makeTranslation(x - 0.12, F + 0.32, z)).rod([x, F + 0.3, z], [x, F + 0.34, z], 0.036, OC, 12); for (let k = 0; k < 9; k++) { const a = k * 2.4, q = 0.03 + (k * 0.037) % 0.12; b.box(x + Math.cos(a) * q, F + 0.797, z + Math.sin(a) * q, 0.016, 0.003, 0.012, k % 3 ? V1 : V2); } S.push({ x: x + 0.02, z, ry: Math.PI / 2, y: F + 0.31 }); if (r() < 0.5) b.rod([-1.14, F + 1.08, z + 0.1], [-1.14, F + 1.19, z + 0.1], 0.03, 0xd9a53a, 12); }
    for (const z of Z) box(b, z, S, r, 1, K); for (const s of [-1, 1]) polica(b, s, 4.5, ZE - 0.1, r, 0.3);

}
/** koniec pri bistre: záchod a skriňa s rozvádzačom */
export function koniec(b, ST = 0xe6d09b) {
    // --- koniec pri bistre: záchod a skriňa s rozvádzačom
    wc(b, -1.34, -0.42, 10.96); b.box(0.92, 2.35, 10.96, 0.84, 2.22, 1.16, ST); for (const [z, y, h] of [[10.68, 2.85, 1.0], [11.24, 2.85, 1.0], [10.68, 1.8, 0.98], [11.24, 1.8, 0.98]]) b.box(0.494, y, z, 0.012, h, 0.53, ST === 0xe6d09b ? 0xf0dcab : 0xf2efe6).box(0.484, y - h * 0.3, z + 0.18, 0.012, 0.1, 0.05, 0x8d9294); b.box(0.484, 3.0, 10.68, 0.006, 0.13, 0.13, 0xe8c21c).rod([0.95, 1.5, 12.76], [0.95, 1.95, 12.76], 0.07, 0xc4261d, 12); b.box(-0.92, 1.95, 12.6, 0.6, 1.3, 0.4, ST);
}

export const wrrmeer = {
  id: 'WRM', nazov: 'Reštauračný vozeň WRRmeer s bistrom', napis: ['', ''], novy: true, obsad: 0.5, jedia: true, zad: [[-1.34, 1.34], [-1.34, 1.34]], priecky: [], wc: [{ x: -0.42, s: 1, h: 0.92, z: 10.96 }], dvere: [-11.2 - D, -11.2 - D], roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 46000, bv: 70 },
  casnik: { bar: [0.72, -1.9], ulicka: 0.26, stoly: [0, 1, 2, 3].map(w), z0: -10.1, z1: -3.4, pohlad: 0 },
  texty: [['SK-ZSSK  WRRmeer  61 56 88-70 012-4', 0.085, 1.065, 1.2, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, 6.6, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L, P, d: D, dv: DV, novy: true, anteny: true, celo: CER, dvereF: CER, pas: [[0.96, 1.17, SIV], [1.17, 1.94, BIE], [1.94, 3.34, CER]], cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]],
    nastup(b, gl, s) {
      const x = s * (HW + 0.006), z = -11.2 - D; b.rod([s * 1.46, 1.45, z - 0.52], [s * 1.46, 2.75, z - 0.52], 0.015, OC); for (const [y, q] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * q, y, z, 0.26, 0.035, 0.76, 0x24282a); for (const k of [-0.38, 0.38]) b.box(s * 1.25, 0.72, z + k, 0.1, 0.5, 0.02, 0x24282a);
      b.rod([s * 1.46, 1.35, 12.72], [s * 1.46, 2.1, 12.72], 0.015, OC); // koniec pri bistre nemá dvere, len madlo pre posunovača
      const ram = (zz, y, a) => { for (const k of [-1, 1]) b.box(x, y + k * a, zz, 0.008, 0.014, 2 * a + 0.014, 0xf1f1ec).box(x, y, zz + k * a, 0.008, 2 * a, 0.014, 0xf1f1ec); }, T = (y, zz, h, l) => b.box(x, y, zz, 0.008, h, l, 0xf1f1ec);
      ram(w(0) + 0.95, 2.62, 0.17); T(2.55, w(0) + 0.88, 0.2, 0.016); T(2.68, w(0) + 0.88, 0.02, 0.066); for (const k of [-0.025, 0, 0.025]) T(2.71, w(0) + 0.88 + k, 0.07, 0.01); T(2.54, w(0) + 1.02, 0.18, 0.016); T(2.685, w(0) + 1.02, 0.12, 0.034); // vidlička a nôž
      ram(w(10) - 0.95, 2.62, 0.17); T(2.62, w(10) - 0.96, 0.12, 0.14); T(2.54, w(10) - 0.96, 0.016, 0.24); T(2.65, w(10) - 0.87, 0.016, 0.05); T(2.6, w(10) - 0.87, 0.016, 0.05); T(2.625, w(10) - 0.848, 0.06, 0.014); // šálka
      if (s < 0) { b.box(x, 1.6, -0.95, 0.006, 0.36, 0.5, 0xd9dad6).box(x + s * 0.004, 1.6, -0.72, 0.012, 0.05, 0.03, OC); for (const q of [w(4), w(5), w(6)]) b.box(s * (HW - 0.004), 2.52, q, 0.012, 0.9, 1.22, 0xb9c4c8); } else { b.box(x, 1.45, w(7), 0.008, 0.3, 0.6, 0x55595b); for (let i = 0; i < 6; i++) b.box(x + s * 0.005, 1.33 + i * 0.048, w(7), 0.012, 0.016, 0.58, 0x8d9294); }
    } }),
  svetla() { const o = new Builder(), T = 0xfff3d6; for (const x of [-0.52, 0.52]) { for (let i = 0; i < 4; i++) o.box(x, STROP - 0.03, w(i), 0.13, 0.03, 1.5, T); for (let i = 7; i < 11; i++) o.box(x, STROP - 0.03, w(i) + (i === 7 ? 0.2 : 0), 0.13, 0.03, 1.5, T); } for (const z of [-1.6, 1.1]) o.box(-0.45, STROP - 0.03, z, 0.3, 0.03, 0.7, T).box(0.88, STROP - 0.03, z, 0.18, 0.03, 0.5, T); for (const z of [-12.1, -10.9, 11.0, 12.2]) o.box(0, STROP - 0.03, z, 0.3, 0.03, 0.3, T); return o.build(); },
  interier() {
    const r = nahoda(8870), S = [], b = vnutro({ d: D, dv: DV, L, P, stred: 1, zad: [[-1.34, 1.34], [-1.34, 1.34]], koberec: 0, podlaha: 0x2b3d66, zaves: 0xee8a5e, steny: STE, spodok: 0xe6d09b });
    for (const s of [-1, 1]) { b.box(s * 1.05, F + 0.006, -12.15, 0.5, 0.012, 0.7, 0x3b3f41); for (let k = 0; k < 6; k++) b.box(s * 0.79, F + 0.013, -12.45 + k * 0.12, 0.04, 0.003, 0.06, k % 2 ? CI : 0xe8bd1c); } b.rod([0.95, 1.5, -12.76], [0.95, 1.95, -12.76], 0.07, 0xc4261d, 12); b.box(1.06, F + 0.55, -10.95, 0.54, 1.1, 0.84, 0xd9d6cc); for (const [z, c] of [[-11.2, 0x2f8a4a], [-10.95, 0x2459a6], [-10.7, 0xe0b020]]) b.box(1.06, F + 1.105, z, 0.3, 0.012, 0.15, CI).box(0.785, F + 0.9, z, 0.008, 0.1, 0.12, c); // nádoby na triedený odpad
    priecka(b, ZR, -0.12, 0.68); priecka(b, ZK, X - 0.04, 1.16, 0); priecka(b, ZE, -0.4, 0.36);

    // --- reštaurácia: štyri rady 2 + 1, tmavý behúň
    b.box(0.26, F + 0.004, (ZR + ZK) / 2, 0.8, 0.008, ZK - ZR - 0.1, 0x1f2023); for (let i = 0; i < 4; i++) { const z = w(i); stol(b, z, -1, 1.06, [-1.03, -0.53]); stol(b, z, 1, 0.58, [1.06]); for (const d of [-1, 1]) { for (const x of [-1.06, -0.54]) kreslo(b, x, z - d * 0.62, d, S); kreslo(b, 1.04, z - d * 0.62, d, S); } } for (const s of [-1, 1]) polica(b, s, ZR + 0.1, ZK - 0.1, r, 0.12);

    // --- kuchyňa: nerezové pulty na oboch stranách, sporák, digestor, skrinky, chladnička
    { const z0 = ZK + 0.03, z1 = ZB - 0.03, zm = (z0 + z1) / 2, l = z1 - z0; b.box(X, 2.35, zm, 0.05, 2.22, l, STE).box(X + 0.032, 2.27, 0.9, 0.012, 2.0, 0.72, 0xe4d6ae).box(X + 0.045, F + 1.0, 0.62, 0.03, 0.03, 0.12, OC); for (const k of [-0.37, 0.37]) b.box(X + 0.032, 2.27, 0.9 + k, 0.016, 2.02, 0.02, RAM);
      b.box(-1.04, F + 0.44, zm - 0.1, 0.58, 0.88, l - 0.3, NER).box(-1.03, F + 0.9, zm - 0.1, 0.62, 0.04, l - 0.26, 0xc3c8ca).box(0.11, F + 0.44, -0.9, 0.56, 0.88, 3.3, NER).box(0.1, F + 0.9, -0.9, 0.6, 0.04, 3.32, 0xc3c8ca).box(0.385, F + 1.26, -0.9, 0.02, 0.68, 3.3, NE2);
      for (let i = 0; i < 6; i++) { const z = -2.2 + i * 0.72; if (z < 1.9) b.box(-0.742, F + 0.74, z, 0.012, 0.2, 0.66, 0xaab0b3).rod([-0.725, F + 0.76, z - 0.09], [-0.725, F + 0.76, z + 0.09], 0.008, OC, 7).box(-0.742, F + 0.34, z, 0.012, 0.54, 0.66, 0x8d9497); if (z < 0.6) b.box(-0.178, F + 0.74, z, 0.012, 0.2, 0.66, 0xaab0b3).rod([-0.195, F + 0.76, z - 0.09], [-0.195, F + 0.76, z + 0.09], 0.008, OC, 7).box(-0.178, F + 0.34, z, 0.012, 0.54, 0.66, 0x8d9497); }
      const sz = 0.3; b.box(0.1, F + 0.93, sz, 0.5, 0.02, 0.6, 0x2a2d2f); for (const [x, z] of [[-0.03, -0.15], [-0.03, 0.15], [0.22, -0.15], [0.22, 0.15]]) b.rod([x, F + 0.94, sz + z], [x, F + 0.955, sz + z], 0.07, CI, 16); b.rod([0.22, F + 0.955, sz + 0.15], [0.22, F + 1.0, sz + 0.15], 0.12, 0x1b1c1e, 22).rod([-0.03, F + 0.955, sz - 0.15], [-0.03, F + 1.09, sz - 0.15], 0.1, 0xaab0b3, 22); for (const y of [1.0]) b.rod([-0.17, F + y, sz - 0.3], [-0.17, F + y, sz + 0.3], 0.007, OC, 6);
      b.box(0.17, F + 1.62, sz, 0.42, 0.1, 0.62, NER).box(0.28, F + 1.8, sz, 0.2, 0.28, 0.3, NER).box(0.23, F + 1.72, -1.31, 0.32, 0.5, 2.5, NER); for (let i = 0; i < 4; i++) b.box(0.066, F + 1.72, -2.24 + i * 0.62, 0.01, 0.46, 0.58, 0xaab0b3).rod([0.055, F + 1.55, -2.06 + i * 0.62], [0.055, F + 1.62, -2.06 + i * 0.62], 0.012, OC, 7);
      b.box(0.1, F + 0.93, -0.55, 0.36, 0.02, 0.5, 0xe8d21c).box(0.1, F + 0.945, -0.55, 0.3, 0.012, 0.4, 0xd9b98a); for (let i = 0; i < 6; i++) b.rod([0.12, F + 0.93 + i * 0.012, -1.4], [0.12, F + 0.94 + i * 0.012, -1.4], 0.12, i % 2 ? 0xf0eee6 : 0xffffff, 22);
      b.box(-1.03, F + 0.9, -1.2, 0.4, 0.045, 0.5, 0x6d7578).rod([-1.27, F + 0.92, -1.2], [-1.27, F + 1.14, -1.2], 0.014, OC, 8).rod([-1.27, F + 1.14, -1.2], [-1.1, F + 1.11, -1.2], 0.012, OC, 8).box(-1.05, F + 1.08, 0.5, 0.42, 0.32, 0.5, 0x2a2d2f).box(-0.835, F + 1.08, 0.44, 0.01, 0.24, 0.32, 0x11161a); // drez a mikrovlnka
      b.box(0.08, F + 0.95, 1.55, 0.6, 1.9, 0.62, 0xb9bfc1).box(-0.228, F + 0.95, 1.55, 0.012, 0.012, 0.6, 0x55595b); for (const y of [0.75, 1.15]) b.rod([-0.245, F + y, 1.32], [-0.245, F + y + 0.22, 1.32], 0.012, OC, 8); // chladnička
      b.box(-0.99, 2.35, ZB, 0.7, 2.22, 0.05, STE).box(0.14, 2.35, ZB, 0.56, 2.22, 0.05, STE).box(-0.39, 3.36, ZB, 0.5, 0.2, 0.05, STE); for (const x of [-0.64, -0.14]) b.box(x, 2.27, ZB, 0.05, 2.04, 0.08, RAM); }
    b.box(1.2, F + 0.45, ZK + 0.24, 0.27, 0.9, 0.36, 0xe4d6ae).box(1.2, F + 0.91, ZK + 0.24, 0.29, 0.03, 0.4, 0xf4f2ea); for (let i = 0; i < 4; i++) b.rod([1.2, F + 0.925 + i * 0.012, ZK + 0.24], [1.2, F + 0.935 + i * 0.012, ZK + 0.24], 0.11, 0xffffff, 20); b.rod([1.28, 1.98, -2.0], [1.28, 1.98, 4.0], 0.016, OC, 8); // odkladací stolík v chodbičke a madlo

    barPult(b); bistro(b, S, r); koniec(b);
    return { b, S, stoja: [[-0.42, 3.15, Math.PI, { hore: 0xf4f2ec, dole: 0x18191c, zena: true, vlasy: 0x6b4a2c }], [-0.45, 0.2, -Math.PI / 2, { hore: 0xf6f5f0, dole: 0x55595c, zastera: 1, zena: false, vlasy: 0x2a1c14 }]] };
  },
  os: [[-12.85, 0], [-11.9, 0], [-10.4, 0.28], [-3.3, 0.28], [-2.2, 0.78], [3.2, 0.86], [4.1, 0.42], [4.7, -0.08], [10.4, -0.02], [11.9, 0], [12.85, 0]],
  chodba: [[-1.1, 1.1, -12.55, -11.7], [-0.9, 0.6, -11.9, -10.65], [0.04, 0.5, -10.9, -2.95], [0.12, 0.62, -3.1, -2.85], [0.5, 0.66, -3.05, -2.1], [0.62, 0.94, -2.4, -2.0], [0.62, 1.16, -2.05, 3.2], [0.72, 1.1, 3.0, 4.15], [0.3, 1.0, 3.75, 4.5], [0.1, 0.6, 4.25, 4.6], [-0.42, 0.45, 4.35, 4.65], [-0.42, 0.14, 4.4, 10.2], [-0.22, 0.18, 9.9, 12.0], [-0.4, 0.75, 11.75, 12.4]],
};
