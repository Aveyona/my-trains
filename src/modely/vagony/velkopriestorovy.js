// Veľkopriestorové vozne: 2. trieda 2 + 2 (80 miest), 1. trieda 2 + 1 (60 miest), stolíky pri oknách.
import { skrina, vnutro, svetla, sedadlo, polica, okna, okno, F, OC, R, CR, NOVY, NOVY1 } from './spolocne.js';
import { barKuchyna, personal } from './restauracny.js';
import * as THREE from 'three';
import { nahoda } from './ludia.js';

const OK = okna(), BL = [...okna(0, 6), ...okna(7, 9, 0.8, 2.5, 2.98)];
/** doplnky moderného vozňa: obrazovky, zásuvky, svetelné pásy, stojany na bicykle, bistro stolíky */
function moderne(b, N, RAD, r, S) {
  for (const z of [-8.9, N.bar ? 0.1 : -0.2]) b.box(0, 3.2, z, 0.72, 0.36, 0.05, 0x17191a).box(0, 3.2, z - 0.028, 0.66, 0.3, 0.01, 0x1f4f8a).box(0, 3.2, z + 0.028, 0.66, 0.3, 0.01, 0x1f4f8a).box(0, 3.4, z, 0.06, 0.1, 0.04, OC); for (const s of [-1, 1]) for (let i = 0; i < RAD; i++) { b.box(s * 1.325, F + 0.66, okno(i) + 0.35, 0.02, 0.09, 0.16, 0xf0f2f1).box(s * 1.312, F + 0.66, okno(i) + 0.35, 0.01, 0.05, 0.05, 0x24282a); for (const d of [-1, 1]) b.rod([s * 0.34, F + 1.12, okno(i) - d * 0.92], [s * 0.42, F + 1.12, okno(i) - d * 0.92], 0.014, 0xf0c81e, 6); }
  if (N.bic) { const T = (x, y, z) => b.geo(new THREE.TorusGeometry(0.33, 0.018, 6, 22), 0x17181a, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(x, y, z)); for (const [x, c] of [[-1.08, 0x2f8a4a], [-0.86, 0xc4261d], [1.08, 0x2459a6]]) { const z = okno(RAD) - 0.52, p = [x, F + 0.36, z], q = [x, F + 0.36, z + 1.05], s = [x, F + 0.85, z + 0.35], h = [x, F + 0.85, z + 0.85], k = [x, F + 0.36, z + 0.45]; T(...p); T(...q); for (const [a, e] of [[p, k], [p, s], [k, s], [s, h], [k, h], [h, q]]) b.rod(a, e, 0.015, c, 6); b.box(x, F + 0.93, z + 0.32, 0.08, 0.05, 0.22, 0x151515).rod([x - 0.05, F + 0.98, z + 0.83], [x + 0.05, F + 0.98, z + 0.83], 0.012, 0x222222, 6); } for (const s of [-1, 1]) { b.rod([s * 1.3, F + 1.05, okno(RAD) - 0.7], [s * 1.3, F + 1.05, okno(RAD) + 0.7], 0.018, 0xf0c81e, 8); for (const k of [-0.7, 0, 0.7]) b.rod([s * 1.34, F + 1.05, okno(RAD) + k], [s * 1.2, F + 1.05, okno(RAD) + k], 0.014, 0xf0c81e, 6); } }
  if (N.bar) { for (const [x, i] of [[-0.98, 5], [1.02, 5], [-0.98, 6]]) { const z = okno(i); b.rod([x, F, z], [x, F + 1.02, z], 0.035, OC, 12).rod([x, F, z], [x, F + 0.03, z], 0.2, 0x55595b, 20).rod([x, F + 1.02, z], [x, F + 1.05, z], 0.3, 0x6a4a32, 26); for (const d of [-1, 1]) { const q = z + d * 0.56; b.rod([x, F, q], [x, F + 0.7, q], 0.028, OC, 10).rod([x, F, q], [x, F + 0.025, q], 0.17, 0x55595b, 18).rod([x, F + 0.7, q], [x, F + 0.77, q], 0.17, 0x8c2f34, 20); } b.rod([x + 0.1, F + 1.05, z], [x + 0.1, F + 1.14, z], 0.035, 0xf0eee6, 12).rod([x - 0.08, F + 1.05, z + 0.08], [x - 0.08, F + 1.22, z + 0.08], 0.026, 0x6fb4d8, 10); } for (const s of [-1, 1]) b.box(s * 0.95, 1.95, 0.1, 0.78, 1.4, 0.04, 0xd9dbda).box(s * 0.95, 2.95, 0.1, 0.78, 0.6, 0.02, 0xb9c9ce); barKuchyna(b); }
}
/** N = moderný klimatizovaný vozeň: { rad = koľko radov okien má sedadlá, bic = stojany na bicykle, bar = bistro } */
function vozen(prva, N) {
  const RAD = N && N.rad || 10, barZ = N && N.bar;
  const os = prva ? -0.18 : 0, L = prva ? [-0.92] : [-0.54, -1.04], P = prva ? [0.4, 1.0] : [0.54, 1.04], w = prva ? 0.56 : 0.47;
  return {
    zad: [[-0.42, 0.42], barZ ? [0.5, 1.34] : [-0.42, 0.42]], exterier: () => skrina({ L: barZ ? BL : OK, P: OK, novy: !!N, pas: N ? (prva ? NOVY1 : NOVY) : prva && [[0.96, 1.92, R], [1.92, 3.12, CR], [3.12, 3.2, 0xe8bd2c], [3.2, 3.34, R]] }), svetla: () => svetla([-0.35, 0.35], -9, barZ ? 2.8 : 9),
    interier() {
      const r = nahoda(prva ? 11 : 7), b = vnutro({ L: barZ ? BL : OK, P: OK, zad: [[-0.42, 0.42], barZ ? [0.5, 1.34] : [-0.42, 0.42]], koberec: N ? [prva ? 0x4a2a34 : 0x39414c, os] : prva ? [0x5a2030, os] : 0x3a4652, zaves: N ? (prva ? 0x7a2230 : 0) : prva ? 0x7a2230 : 0x2f5a78, steny: N ? 0xeef0ee : prva ? 0xe9e0cd : 0xe2dccb, ...(N && { spodok: 0xc9cdcc, podlaha: 0x4a4f54 }) }), S = [];
      for (let i = 0; i < RAD; i++) for (const s of [-1, 1]) { for (const d of [-1, 1]) for (const x of s < 0 ? L : P) { const z = okno(i) - d * 0.62; sedadlo(b, x, z, d, N ? (prva ? 0x7a1f2c : 0x2a4a86) : prva ? 0x8a2a38 : 0x2f5f86, w); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); }
        b.box(s * 1.05, F + 0.72, okno(i), 0.56, 0.03, 0.4, prva ? 0x7a4a2a : 0xc9b48c).box(s * 1.28, F + 0.5, okno(i), 0.05, 0.42, 0.06, 0x7d8385); if (prva) b.rod([s * 1.22, F + 0.735, okno(i)], [s * 1.22, F + 0.9, okno(i)], 0.01, 0xc9a24a, 8).rod([s * 1.22, F + 0.88, okno(i)], [s * 1.22, F + 0.98, okno(i)], 0.05, 0xffdf9a, 14); if (r() < 0.45) b.rod([s * 1.0, F + 0.735, okno(i) + 0.08], [s * 1.0, F + 0.93, okno(i) + 0.08], 0.032, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); if (r() < 0.3) b.box(s * 0.95, F + 0.74, okno(i) - 0.06, 0.21, 0.012, 0.28, 0xeeeae0, r()); }
      if (N) moderne(b, N, RAD, r, S);
      for (const s of [-1, 1]) polica(b, s, -9.25, barZ ? okno(RAD - 1) + 0.9 : 9.25, r); for (const e of barZ ? [-1] : [-1, 1]) for (const s of [-1, 1]) b.box(s * 0.88, 2.35, e * 9.33, 0.92, 2.2, 0.04, 0xd9d2bf);
      return { b, S, ...(barZ && { stoja: personal }) };
    },
    os: barZ ? [[-11.9, 0], [-9.6, 0], [-9.0, os], [-0.2, os], [0.4, 0.2], [2.4, 0.22], [3.2, 0.96], [10.5, 0.96], [10.9, 0.1], [11.9, 0]] : [[-11.9, 0], [-9.6, 0], [-9.0, os], [9.0, os], [9.6, 0], [11.9, 0]], chodba: barZ ? [[os - 0.2, os + 0.2, -9.5, 0.3], [-0.24, 0.2, -10.8, -9.2], [-0.45, 0.5, 0.0, 3.45], [0, 1.2, 2.5, 3.45], [0.74, 1.2, 2.6, 10.8]] : [...(N && N.bic ? [[-0.6, 0.6, 7.6, 9.2]] : []), [os - 0.2, os + 0.2, -9.5, 9.5], [-0.24, 0.2, -10.8, -9.2], [-0.24, 0.2, 9.2, 10.8]],
  };
}
export const velkopriestorovy = { id: 'B', nazov: 'Veľkopriestorový vozeň 2. triedy', napis: ['2', 'B  2. trieda'], obsad: 0.6, ...vozen(false) };
export const prvaVelko = { id: 'AP', nazov: 'Veľkopriestorový vozeň 1. triedy', napis: ['1', 'A  1. trieda'], obsad: 0.45, ...vozen(true) };
export const novyVelko = { id: 'BDT', nazov: 'Klimatizovaný veľkopriestorový vozeň 2. triedy', napis: ['2', 'Bdteer  bicykle, Wi-Fi'], novy: true, obsad: 0.6, ...vozen(false, { rad: 9, bic: true }) };
export const novyPrva = { id: 'APE', nazov: 'Klimatizovaný vozeň 1. triedy', napis: ['1', 'Apeer  1. trieda'], novy: true, obsad: 0.45, ...vozen(true, { rad: 10 }) };
export const bistro = { id: 'ARP', nazov: 'Vozeň 1. triedy s bistrom', napis: ['1', 'ARpeer  bistro'], novy: true, obsad: 0.45, ...vozen(true, { rad: 5, bar: true }) };
