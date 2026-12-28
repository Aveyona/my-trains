// Vozeň Bdmpz ZSSK (rad 50 56 22-70 100 až 116, ŽOS Vrútky 2021 až 2023): 26,4 m, 48 t, 84 miest a 9 sklopných, 6 bicyklov, 160 km/h, klimatizácia.
// Zadný koniec (+z) je otvorená miestnosť na bicykle a kočíky: vľavo šesť sklopných sedadiel a držiaky bicyklov, vpravo tri sedadlá a skriňa. Za priečkou veľký oddiel 2 + 2, na prednom konci dve WC.
import { skrina, vnutro, okna, F, HW } from './spolocne.js';
import { podvozokSF, doplnky, koniec, strop, svetlaPas, oknoWC, CER, SIV, PAS } from './bmpz.js';
import { znakBicykla } from './bdghmeer.js';
import { nahoda } from './ludia.js';
import * as THREE from 'three';

const D = 0.95, ZP = 7.75, OR = 0xf26a1b, LAT = 0x201d22, SKR = 0x7b8287, STE = 0xeae4d8, CI = 0x17191b, ORT = 0xe8622a, ZLT = 0xe8d21c, FARBY = [0xe07a34, 0x8f9aa6, 0x4f78b8, 0xe07a34, 0x9c5a4a];
const VET = [1, 3, 6], W8 = okna(0, 7, 1.3, undefined, undefined, (i) => 6.55 - i * 1.98).map((o, i) => [...o, VET.includes(i) ? 0.27 : 0]).sort((a, c) => a[0] - c[0]), uz = (z, h = 0) => [z - 0.38, z + 0.38, 2.06, 2.98, h];
const P = [uz(-9.13), ...W8, uz(8.9, 0.27)], L = [uz(-9.13), ...W8, uz(8.55), uz(9.95)];

/** sedadlo s oranžovou hlavou, tmavou látkou s farebnými čiarkami a sivou škrupinou; d = +1 pozerá na +z */
function sed(b, x, z, d, r) {
  const w = 0.45, t = -d * 0.15, C = Math.cos(t), S = Math.sin(t), yc = F + 0.78, zc = z - d * 0.23; b.box(x, F + 0.41, z + d * 0.02, w, 0.11, 0.47, LAT).box(x, yc, zc, w, 0.64, 0.08, LAT, 0, t).box(x, F + 1.2, z - d * 0.29, w - 0.04, 0.26, 0.085, OR, 0, t).box(x, F + 0.86, z - d * 0.295, w + 0.02, 0.86, 0.03, SKR, 0, t).box(x, F + 0.84, z - d * 0.316, w - 0.1, 0.3, 0.02, 0x686f74, 0, t);
  const q = (f, a, v, l, c) => { const p = [[a, v], [a + l, v], [a + l, v + 0.011], [a, v + 0.011]].map(([u, k]) => f(u, k)); b.quad(...(d > 0 ? p : p.reverse()), c); }, op = (a, v) => [x + a, yc + v * C - d * 0.0435 * S, zc + v * S + d * 0.0435 * C], se = (a, v) => [x + a, F + 0.4675, z + d * (0.02 - v)];
  for (let i = 0; i < 12; i++) q(op, -0.2 + r() * 0.28, -0.29 + i * 0.05, 0.05 + r() * 0.07, FARBY[r() * 5 | 0]); for (let i = 0; i < 7; i++) q(se, -0.2 + r() * 0.28, -0.2 + i * 0.056, 0.05 + r() * 0.07, FARBY[r() * 5 | 0]);
}
export function dvojica(b, s, z, d, r, S) { const m = s * 0.82; for (const x of [s * 0.58, s * 1.06]) { sed(b, x, z, d, r); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); } b.box(m, F + 0.32, z, 0.92, 0.05, 0.4, 0x5b6165).rod([s * 0.66, F, z + d * 0.02], [s * 0.72, F + 0.3, z], 0.04, SKR, 8).box(s * 1.3, F + 0.3, z, 0.06, 0.06, 0.4, 0x5b6165); for (const x of [s * 0.335, s * 1.3]) b.box(x, F + 0.65, z + d * 0.02, 0.035, 0.03, 0.36, 0x4b5155).box(x, F + 0.55, z - d * 0.15, 0.025, 0.2, 0.04, 0x4b5155); }
/** bicykel opretý pozdĺž steny, zc = stred */
function bicykel(b, x, zc, c) {
  const p = (y, z) => [x, F + y, zc + z], A = p(0.34, -0.5), B = p(0.34, 0.5), k = p(0.32, -0.06), s = p(0.84, -0.2), h = p(0.86, 0.32), r = p(1.02, 0.28); for (const q of [A, B]) b.geo(new THREE.TorusGeometry(0.32, 0.018, 6, 22), CI, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(...q));
  for (const [u, v] of [[A, k], [A, s], [k, s], [s, h], [k, h], [h, B], [h, r]]) b.rod(u, v, 0.015, c, 6); b.box(x, F + 0.88, zc - 0.22, 0.13, 0.05, 0.24, CI).rod([x - 0.17, r[1], r[2]], [x + 0.17, r[1], r[2]], 0.012, CI, 6);
}
/** sklopené sedadlo pri stene */
export function sklopne(b, s, z) { b.box(s * 1.27, F + 0.5, z, 0.09, 0.42, 0.44, SKR).box(s * 1.222, F + 0.5, z, 0.012, 0.2, 0.05, 0x2c3033).box(s * 1.24, F + 0.75, z, 0.16, 0.09, 0.43, LAT).box(s * 1.31, F + 0.84, z, 0.04, 0.14, 0.43, LAT); for (let i = 0; i < 4; i++) b.box(s * 1.24, F + 0.797, z - 0.15 + i * 0.09, 0.012, 0.003, 0.06, FARBY[i]); }

export const bdmpz = {
  id: 'BDZ', nazov: 'Vozeň Bdmpz 2. triedy s miestom na bicykle', napis: ['', ''], novy: true, obsad: 0.55, zad: [[-0.42, 0.42], [-0.42, 0.42]], priecky: [[0, 0.84, -9.7, 0.8], [0, 0.84, ZP, 0.8]], wc: [-1, 1].map((q) => ({ x: q * 0.42, s: -q, h: 0.92, z: -(9.95 + D) })), podv: podvozokSF, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 48000, bv: 76 },
  texty: [['SK-ZSSK  Bdmpz  50 56 22-70 100-9', 0.085, 1.065, 2.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, -3.4, '#23282b', HW + 0.006], ['2', 0.3, 2.82, 10.75, '#f4f4f0', HW + 0.006], ['2', 0.3, 2.82, -10.03, '#f4f4f0', HW + 0.006], ['6×', 0.11, 1.8, 9.98, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L, P, d: D, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: [[0.96, 1.17, SIV], ...PAS.slice(1)], znak(b, s) { doplnky(b, s); oknoWC(b, s, -10.75); znakBicykla(b, s * (HW + 0.006), 9.5); } }), svetla: svetlaPas,
  interier() {
    const r = nahoda(2271), S = [], b = vnutro({ d: D, L, P, zad: [[-0.42, 0.42], [-1.34, 1.34]], koberec: 0, podlaha: 0x59636a, zaves: 0, steny: STE, spodok: 0xdcd6ca }); koniec(b, -1, 0, { dub: STE, wc2: 1 }); strop(b, r, 7.5, [-6.4, -2.2, 2.2, 6], -9.4);
    // 21 radov na každej strane: d = +1 od predného konca po štvoricu, za ňou opačne; vľavo je štvorica bližšie k miestnosti na bicykle, vpravo v strede
    const PR = 0.808, Z0 = -9.62; for (const s of [-1, 1]) { const n = s < 0 ? 19 : 11; let z = Z0 + 0.38; for (let i = 0; i < 21; i++) { dvojica(b, s, z, i < n ? 1 : -1, r, S); if (i === n - 1) { b.box(s * 1.17, F + 0.72, z + 0.62, 0.32, 0.03, 0.34, 0xf1f0ea).box(s * 1.3, F + 0.62, z + 0.62, 0.06, 0.2, 0.2, 0x5b6165); z += 1.24; } else z += PR; } }
    // --- priečka s dverami, pohľad z oboch strán
    for (const s of [-1, 1]) b.box(s * 0.88, 2.35, ZP, 0.92, 2.22, 0.06, STE).box(s * 0.43, 2.3, ZP, 0.05, 2.1, 0.09, 0x3c4144); b.box(0, 3.4, ZP, 0.88, 0.14, 0.06, STE).box(0, 3.4, ZP - 0.036, 0.6, 0.1, 0.01, CI).box(-0.1, 3.4, ZP - 0.043, 0.2, 0.05, 0.004, 0x2a9a52).box(0.16, 3.4, ZP - 0.043, 0.16, 0.05, 0.004, 0xc4261d).box(0.75, F + 1.5, ZP - 0.036, 0.16, 0.5, 0.012, 0xb9bfc0).box(-0.75, F + 1.2, ZP - 0.036, 0.26, 0.3, 0.02, 0xc4261d).box(0.85, F + 1.75, ZP + 0.036, 0.36, 0.26, 0.012, 0xf2f2ee);
    // --- miestnosť na bicykle: vľavo šesť, vpravo tri sklopné sedadlá, čierne držiaky pod oknami, pruh a znak na podlahe
    for (let i = 0; i < 6; i++) sklopne(b, -1, 8.06 + i * 0.48); for (let i = 0; i < 3; i++) sklopne(b, 1, 8.35 + i * 0.48);
    for (const z of [8.55, 9.95]) for (const y of [F + 1.32, F + 1.62]) b.rod([-1.24, y, z - 0.6], [-1.24, y, z + 0.6], 0.018, CI, 8); for (let i = 0; i < 6; i++) { const z = 8.06 + i * 0.47; b.box(-1.18, F + 1.47, z, 0.08, 0.38, 0.06, 0x2c3033).rod([-1.2, F + 1.6, z], [-1.04, F + 1.42, z], 0.012, CI, 6); } bicykel(b, -0.9, 8.68, 0x2459a6); bicykel(b, -0.9, 10.38, 0xc4261d);
    b.box(-0.44, F + 0.006, 9.25, 0.06, 0.006, 2.8, 0xaab2b6).box(0.05, F + 0.007, 8.4, 0.62, 0.01, 0.86, 0x26282a);
    // --- skriňa pri dverách s obrazovkou, tiesňovým volaním a košmi, oranžové držadlá a žlté hrany schodov
    b.box(0.98, 2.33, 10.85, 0.72, 2.16, 1.3, 0xeceae4); const x = 0.614; b.box(x, F + 1.5, 10.95, 0.012, 0.26, 0.34, CI).box(x, F + 1.5, 10.6, 0.01, 0.34, 0.12, 0xb9bfc0).box(x - 0.006, F + 1.44, 10.6, 0.006, 0.04, 0.06, ZLT).box(x, F + 1.82, 11.1, 0.02, 0.12, 0.2, 0xc4261d).box(x, F + 1.8, 10.6, 0.008, 0.16, 0.26, 0xc4261d).box(x - 0.02, 2.33, 11.51, 0.03, 2.1, 0.03, 0xb9bfc0); [[0x2459a6, 0.72, 11.1], [0x3a3e40, 0.72, 10.7], [0x2f9a5a, 0.4, 11.1], [0xe8b01e, 0.4, 10.7]].forEach(([c, y, z]) => b.box(x, F + y + 0.08, z, 0.01, 0.1, 0.18, 0x6d7375).box(x, F + y - 0.03, z, 0.008, 0.05, 0.14, c));
    for (const s of [-1, 1]) { const xt = s < 0 ? -1.12 : 0.56; b.rod([xt, F + 0.06, 11.42], [xt, 3.42, 11.42], 0.018, ORT, 8).rod([s * 0.66, F + 0.5, 11.62], [s * 0.66, F + 1.3, 11.62], 0.016, ORT, 8); for (const e of [-1, 1]) b.box(s * 0.8, F + 0.013, e * 12.15, 0.05, 0.004, 0.86, ZLT); } b.rod([0.56, 3.32, 8.0], [0.56, 3.32, 11.4], 0.016, ORT, 8);
    return { b, S };
  },
  os: [[-12.85, 0], [-11.9, 0], [11.9, 0], [12.85, 0]], chodba: [[-0.2, 0.2, -11.85, 11.85], [-0.24, 0.24, -11.85, -9.6], [-0.3, 0.4, 7.9, 11.7]],
};
