// Hbis: dvojnápravový krytý vozeň s dvoma posuvnými stenami na každej strane. Heirrs: tri takéto dvojnápravové kryté vozne nakrátko spriahnuté do jednej jednotky, 3 × 14,02 m, rázvor 3 × 8 m, na každej strane šesť posuvných stien. Rozmery sú z verejného katalógu dopravcu.
// Jednotka sa láme na dvoch miestach: b.deli = [kde v sieti končí zadný vozeň, kde prostredný], za ním je predný.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { palety, paleta, V } from './nakladne.js';
import { hranol } from './laaers.js';
import { naprava } from './spolocne.js';

const DK = 0x202427, RA = 0x2f3336, PO = 0x3a3f42, OC = 0x8d9394, MO = 0x215c86, MT = 0x1b4c70, SM = 0x86a6b5, CE = 0x8c948f, C2 = 0x747d78, NO = 0x59625c, ZT = 0xe2b51c, CV = 0xc4261d, BI = 0xe9e6df, S = 14.02, K = 6.405, l = 6.43, W = 6.36, Y0 = 1.15;
/** obrys skrine od spodku steny po strešný nosník */
const O = [[1.5, Y0], [1.5, 3.2], [1.34, 3.66], [1.07, 3.93], [0.6, 4.17]];
const pridaj = (b, q, dz) => { for (let i = 0; i < q.p.length; i += 3) { b.p.push(q.p[i], q.p[i + 1], q.p[i + 2] + dz); b.n.push(q.n[i], q.n[i + 1], q.n[i + 2]); b.c.push(q.c[i], q.c[i + 1], q.c[i + 2]); } };

/** jeden vozeň okolo počiatku bez posuvných stien; von = [je vonkajší koniec na strane −z, +z] */
function vozen(von) {
  const b = new Builder();
  // rám: stredný nosník, pozdĺžniky, priehradová výstuha medzi nápravami, podlaha s krajnými plechmi
  b.box(0, 0.98, 0, 0.5, 0.3, 2 * K, DK).box(0, 1.08, 0, 2.6, 0.06, 2 * K, DK).box(0, Y0 + 0.01, 0, 2.06, 0.05, 2 * l - 0.1, 0x5d4a38); for (const s of [-1, 1]) b.box(s * 1.2375, Y0 + 0.012, 0, 0.415, 0.05, 2 * l - 0.1, 0x4a5053); for (let i = 1; i < 40; i++) b.box(0, Y0 + 0.037, -l + i * 0.3215, 2.04, 0.004, 0.014, 0x3a2d22);
  for (const s of [-1, 1]) {
    b.box(s * 1.27, 1.0, 0, 0.1, 0.2, 2 * K, RA).box(s * 1.47, Y0 - 0.05, 0, 0.1, 0.07, 2 * l, NO); for (const z of [-5.6, -3.3, -1.1, 1.1, 3.3, 5.6]) b.box(s * 1.42, 1.02, z, 0.14, 0.12, 0.22, RA);
    hranol(b, s * 1.2, s * 1.28, [[-1.6, 0.46], [1.6, 0.46], [1.6, 0.56], [-1.6, 0.56]], RA); for (const e of [-1, 1]) { hranol(b, s * 1.2, s * 1.28, e > 0 ? [[1.6, 0.46], [2.85, 0.92], [2.7, 0.94], [1.55, 0.56]] : [[-1.6, 0.46], [-1.55, 0.56], [-2.7, 0.94], [-2.85, 0.92]], RA); b.box(s * 1.24, 0.74, e * 1.55, 0.07, 0.4, 0.09, RA); } b.box(s * 1.24, 0.74, 0, 0.07, 0.4, 0.09, RA);
    // rázsochy, ložiská a listové pružiny
    for (const q of [-4, 4]) { b.box(s * 1.0, 0.48, q, 0.2, 0.28, 0.3, 0x2d3234).rod([s * 1.1, 0.48, q], [s * 1.15, 0.48, q], 0.105, OC, 14); for (const k of [-1, 1]) b.box(s * 1.0, 0.7, q + k * 0.25, 0.05, 0.6, 0.12, DK).box(s * 1.02, 0.9, q + k * 0.8, 0.1, 0.14, 0.1, DK); for (let i = 0; i < 6; i++) b.box(s * 1.02, 0.66 + i * 0.027, q, 0.12, 0.022, 0.6 + i * 0.2, i % 2 ? 0x55595b : 0x3b4043); }
    // ručná brzda, žltý odbrzďovač, schodíky na rohoch
    { const x = s * 1.42, z = -s * 2.0, T = (i) => [x, 0.76 + Math.sin(i / 16 * 6.2832) * 0.18, z + Math.cos(i / 16 * 6.2832) * 0.18]; for (let i = 0; i < 16; i++) b.rod(T(i), T(i + 1), 0.014, CV, 6); for (const i of [2, 7, 13]) b.rod([x, 0.76, z], T(i), 0.012, CV, 5); b.rod([s * 1.24, 0.76, z], [s * 1.43, 0.76, z], 0.02, DK, 6); } b.rod([s * 1.34, 0.72, 5.1], [s * 1.34, 0.9, 5.1], 0.014, ZT, 6).rod([s * 1.34, 0.72, 5.02], [s * 1.34, 0.72, 5.18], 0.014, ZT, 6);
    // stredný stĺpik medzi stenami prechádza oblúkom do strechy
    for (let i = 1; i < O.length; i++) { const p = O[i - 1], q = O[i], h = 0.13, A = [[s * (p[0] - 0.05), p[1] - 0.02, h], [s * (p[0] - 0.05), p[1] - 0.02, -h], [s * (q[0] - 0.05), q[1] - 0.03, -h], [s * (q[0] - 0.05), q[1] - 0.03, h]]; if (s < 0) A.reverse(); b.quad(...A, 0xa89a86); b.quad(...A.slice().reverse(), 0x7d766b); }
  }
  b.rod([-0.55, 0.72, -0.9], [-0.55, 0.72, 0.4], 0.18, PO, 16).box(0.55, 0.74, 0.9, 0.36, 0.3, 0.44, PO).rod([0.5, 0.72, -0.9], [0.5, 0.72, -0.3], 0.12, OC, 14).rod([0.15, 0.68, -3.4], [0.15, 0.68, 3.4], 0.022, OC, 6);
  b.box(0, 4.225, 0, 1.24, 0.09, 2 * l + 0.04, C2).box(0, 4.11, 0, 0.9, 0.16, 2 * l - 0.1, NO); for (const s of [-1, 1]) b.box(s * 0.62, 4.2, 0, 0.05, 0.146, 2 * l + 0.048, NO); // strešný nosník s vodidlami stien
  for (const e of [-1, 1]) {
    // čelo: plech, rebrá, dva zužujúce sa nosníky od rámu po strechu, šikmé vzpery k rohom, páky zatvárania
    const z = e * (l - 0.05), T = [...O.map(([x, y]) => [x, y + 0.01]), ...O.slice().reverse().map(([x, y]) => [-x, y + 0.01])], Q = (x, y, d, w, h, t, c) => b.box(x, y, z + e * d, w, h, t, c), N = (P, r, c) => { for (let i = 1; i < P.length; i++) b.rod(P[i - 1], P[i], r, c, 7); };
    for (let j = 0; j < T.length; j++) { const p = T[j], q = T[(j + 1) % T.length]; for (const k of [1, -1]) { const A = [[0, 2.6, z + k * e * 0.03], [p[0], p[1], z + k * e * 0.03], [q[0], q[1], z + k * e * 0.03]]; b.tri(...(e * k > 0 ? A : [A[0], A[2], A[1]]), k > 0 ? CE : 0x9aa39f); } if (j < T.length - 1) b.rod([p[0], p[1], z], [q[0], q[1], z], 0.05, C2, 6); }
    for (const y of [1.62, 2.12, 2.66, 3.2]) Q(0, y, 0.05, y > 3.1 ? 2.9 : 2.94, 0.06, 0.04, C2);
    for (const s of [-1, 1]) { const A = [s * 0.72, 1.0, z + e * 0.13], B = [s * 0.4, 4.2, z + e * 0.13]; b.geo(new THREE.BoxGeometry(0.17, Math.hypot(B[0] - A[0], B[1] - A[1]), 0.13), CE, new THREE.Matrix4().makeRotationZ(Math.atan2(A[0] - B[0], B[1] - A[1])).setPosition((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, A[2]));
      N([[s * 0.46, 4.12, z + e * 0.2], [s * 1.3, 2.95, z + e * 0.16], [s * 1.36, 2.6, z + e * 0.1]], 0.022, OC); Q(s * 1.36, 2.56, 0.08, 0.14, 0.2, 0.07, DK); Q(s * 1.38, 1.5, 0.08, 0.12, 0.26, 0.07, DK); N([[s * 1.38, 2.5, z + e * 0.1], [s * 1.38, 1.6, z + e * 0.1]], 0.016, OC); N([[s * 1.2, 1.25, z + e * 0.03], [s * 1.2, 1.25, z + e * 0.12], [s * 1.2, 2.0, z + e * 0.12], [s * 1.2, 2.0, z + e * 0.03]], 0.016, C2); }
    Q(0, 4.17, 0.13, 0.96, 0.12, 0.13, CE); b.box(0, 1.02, e * K, 2.6, 0.32, 0.1, RA);
    if (von[e > 0 ? 1 : 0]) { const H = e * K, n = e * 7.01; for (const s of [-1, 1]) { b.rod([s * 0.875, 1.05, H], [s * 0.875, 1.05, n - e * 0.07], 0.1, DK, 14).box(s * 0.875, 1.05, n - e * 0.035, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.05, H + e * 0.05, 0.34, 0.3, 0.06, DK); }
      b.box(0, 1.03, H + e * 0.05, 0.34, 0.28, 0.06, PO).rod([0, 1.02, H], [0, 0.98, n + e * 0.04], 0.045, DK, 8).rod([0, 1.0, n], [0, 0.6, n - e * 0.03], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 0.98, H], [x * 0.95, 0.58, n - e * 0.18], 0.026, DK, 6); { const x = -e * 1.15; b.box(x, 0.5, H + e * 0.1, 0.38, 0.03, 0.3, DK); for (const k of [-0.15, 0.15]) b.rod([x + k, 0.5, H + e * 0.1], [x + k, 0.92, H], 0.018, DK, 5); } }
    else { /* krátke spriahlo: tyč s dvoma tlmičmi a prevesená hadica */ const H = e * K, n = e * 7.01; b.box(0, 1.0, H + e * 0.06, 0.4, 0.3, 0.08, PO).rod([0, 1.0, H], [0, 1.0, n], 0.06, DK, 12); for (const s of [-1, 1]) { b.rod([s * 0.62, 1.05, H], [s * 0.62, 1.05, n - e * 0.02], 0.1, DK, 14).rod([s * 0.62, 1.05, n - e * 0.05], [s * 0.62, 1.05, n - e * 0.005], 0.17, 0x3b4043, 16); } N([[0.3, 0.96, H], [0.3, 0.72, H + e * 0.15], [0.3, 0.5, H + e * 0.4], [0.3, 0.44, n]], 0.024, DK); }
  }
  return b;
}
function heirrs() {
  const b = new Builder(); pridaj(b, vozen([0, 1]), S); b.deli = [b.p.length / 3]; pridaj(b, vozen([0, 0]), 0); b.deli.push(b.p.length / 3); pridaj(b, vozen([1, 0]), -S);
  const Z = [], R = 10; for (const c of [S, 0, -S]) for (let i = 0; i < R; i++) Z.push(c + (R - 1) / 2 * 1.25 - i * 1.25); palety(b, Z, Y0 + 0.05); b.nk.deli = [b.nk.casti[R * 2 - 1], b.nk.casti[R * 4 - 1]];
  return steny(b, [S, 0, -S], { bok: MO, lista: MT, lem: SM, oblk: [SM, 0x8fafbd, 0x7c9cab], vn: 0x2a4a86, vyst: 0x1d3a6a, velka: 0x3f9cc8, mala: 0x86a9b4 });
}
/** posuvné steny vozňov so stredmi C, F = farby; musia byť posledné, aby ich hra vedela posúvať */
function steny(b, C, F) {
  b.kryty = { od: b.p.length / 3, typ: 'steny', krok: W, napisy: 1, P: [] };
  for (const s of [-1, 1]) for (const c of C) for (const k of [1, -1]) { const n0 = b.p.length / 3, z = c + k * (W / 2 + 0.03), o = k > 0 ? 0.04 : 0, w = W - 0.05, P = O.map(([x, y]) => [s * (x + o), y + o * 0.6]), X = s * (O[0][0] + o);
    for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], A = [[p[0], p[1], z + w / 2], [p[0], p[1], z - w / 2], [q[0], q[1], z - w / 2], [q[0], q[1], z + w / 2]]; if (s < 0) A.reverse(); b.quad(...A, i === 1 ? F.bok : F.oblk[i - 2]); b.quad(...A.slice().reverse(), F.vn); }
    // zvislé lemy, spodná lišta, výstuhy zvnútra
    for (const q of [-1, 1]) { b.box(X, 2.15, z + q * (w / 2 - 0.035), 0.03, 1.98, 0.07, F.lem); for (let i = 2; i < P.length; i++) b.rod([P[i - 1][0], P[i - 1][1], z + q * (w / 2 - 0.02)], [P[i][0], P[i][1], z + q * (w / 2 - 0.02)], 0.022, 0xa3b6be, 5); } b.box(X, Y0 + 0.05, z, 0.04, 0.1, w, F.lista).box(X, 3.19, z, 0.026, 0.05, w, F.lista); for (let i = 1; i < 6; i++) b.box(X - s * 0.02, 2.15, z - w / 2 + w * i / 6, 0.03, 1.96, 0.04, F.vyst);
    b.box(X + s * 0.02, 1.35, z - k * (w / 2 - 0.14), 0.05, 0.3, 0.06, OC).rod([X + s * 0.05, 1.3, z - k * (w / 2 - 0.14)], [X + s * 0.05, 1.85, z - k * (w / 2 - 0.14)], 0.014, OC, 6);
    { const x = X + s * 0.006, q = z + 0.1; b.rod([x, 1.72, q], [x + s * 0.01, 1.72, q], 0.2, CV, 24).rod([x, 1.72, q], [x + s * 0.013, 1.72, q], 0.165, BI, 24).box(x + s * 0.013, 1.72, q, 0.006, 0.07, 0.18, DK).rod([x + s * 0.016, 1.6, q - 0.12], [x + s * 0.016, 1.84, q + 0.12], 0.012, CV, 6); }
    if (k > 0) b.box(X + s * 0.004, 1.75, z + k * (w / 2 - 0.62), 0.012, 1.02, 1.0, F.mala); else b.box(X + s * 0.004, 2.2, z + k * (w / 2 - 0.62), 0.012, 1.86, 1.0, F.velka);
    b.kryty.P.push({ n: b.p.length / 3 - n0, s, z, sm: -k }); }
  return b;
}
/** samostatný Hbis: rovnaká skriňa, tri rady paliet */
function hbis() {
  const b = new Builder(); pridaj(b, vozen([1, 1]), 0); const n = (b.nk = new Builder()); n.casti = []; for (let i = 0; i < 10; i++) for (const x of [0.92, 0, -0.92]) { paleta(n, x, Y0 + 0.045, (4.5 - i) * 1.235); n.casti.push(n.p.length / 3); }
  return steny(b, [0], { bok: 0x2468a4, lista: 0x1d548a, lem: 0x4d86b4, oblk: [0xa3aba9, 0xaab0ac, 0x9ba19c], vn: 0x2358b0, vyst: 0x1c478f, velka: 0x7f8578, mala: 0x98a19f });
}
export const HBI = { ...V('HBI', 'Dvojnápravový vozeň s posuvnými stenami', 'Hbis', 14.02, 4.0, 40000, hbis), naprava: true, texty: [['21 RIV', 0.13, 2.94], ['56 SK', 0.13, 2.76], ['2245 669-1', 0.13, 2.58], ['Hbis', 0.13, 2.4], ['14,02 m', 0.085, 2.0], ['15,5 t', 0.085, 1.86], ['98 m³', 0.085, 1.72], ['35 EUR paliet', 0.085, 1.58]].map((q) => [...q, -W + 0.615, '#f4f5f0', 1.56]) };
const TX = [S, 0, -S].flatMap((c, i) => [['21 RIV', 0.14, 2.92], ['56 SK', 0.14, 2.72], ['2918 004-7', 0.13, 2.52], ['Heirrs ' + 'ACB'[i], 0.14, 2.3], ['3x 14,02 m', 0.09, 2.02], ['47,4 t', 0.1, 1.85], ['3x 98 m³', 0.09, 1.68]].map((q) => [...q, c - W + 0.615, '#f2f4f4', 1.56]));
export const HEI = { ...V('HEI', 'Trojitý vozeň s posuvnými stenami', 'Heirrs', 42.06, S, 107900, heirrs), troj: 7.01, stred: 1, texty: TX,
  podv: () => { const B = new THREE.Group(), w = []; for (const z of [-4, 4]) { const q = naprava(); q.position.z = z; w.push(...q.userData.wheels); B.add(q); } B.userData.wheels = w; return B; } };
