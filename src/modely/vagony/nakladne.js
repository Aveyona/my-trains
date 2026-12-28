// Nákladné vozne: krytý, autá. Do vnútra sa nechodí (nakl), každý má vlastné rozmery (roz).
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { car } from '../../auta.js';
import { nahoda } from './ludia.js';

const DK = 0x24282a, HN = 0x6e3b29, ZL = 0x3f5f4a, SV = 0xb9bdbb, OC = 0x8d9394;
/** rám s nárazníkmi, spriahadlom a stúpadlami */
export function ram(L, col, sirka = 2.7) {
  const b = new Builder(), K = L / 2 - 0.62; b.box(0, 1.05, 0, 0.5, 0.34, 2 * K, DK).box(0, 1.13, 0, sirka, 0.1, 2 * K, DK);
  for (const s of [-1, 1]) { b.box(s * (sirka / 2 - 0.06), 1.08, 0, 0.12, 0.26, 2 * K, col); for (const e of [-1, 1]) { b.rod([s * 0.875, 1.05, e * K], [s * 0.875, 1.05, e * (L / 2 - 0.07)], 0.09, DK, 12).rod([s * 0.875, 1.05, e * (L / 2 - 0.07)], [s * 0.875, 1.05, e * (L / 2 - 0.01)], 0.23, 0x3b4043, 16); b.box(s * (sirka / 2 - 0.12), 0.62, e * (K - 0.35), 0.3, 0.03, 0.36, DK).box(s * (sirka / 2 - 0.02), 0.8, e * (K - 0.35), 0.03, 0.4, 0.03, DK); } }
  for (const e of [-1, 1]) { b.box(0, 1.05, e * K, sirka, 0.36, 0.1, col); b.rod([0, 1.0, e * K], [0, 0.95, e * (L / 2 + 0.05)], 0.05, DK, 8).rod([0, 1.0, e * (L / 2)], [0, 0.6, e * (L / 2 - 0.02)], 0.035, DK, 8); b.rod([0.4, 0.98, e * K], [0.36, 0.6, e * (L / 2 - 0.1)], 0.028, DK, 6); }
  b.box(0.7, 0.75, 0.8, 0.5, 0.3, 0.7, 0x33383a).rod([-0.5, 0.72, -0.9], [-0.5, 0.72, 0.5], 0.17, 0x4a5053, 12); return b;
}
/** hromada sypkého nákladu */
export function hromada(b, w, l, y, vys, col, r) {
  const nx = 9, nz = Math.round(l / 0.55), h = [], c = new THREE.Color(col); for (let j = 0; j <= nz; j++) { h.push([]); for (let i = 0; i <= nx; i++) { const u = Math.abs(i / nx * 2 - 1), v = Math.abs(j / nz * 2 - 1); h[j].push(y + vys * (1 - u * u) * (1 - v ** 6) * (0.72 + 0.28 * Math.sin(j * 0.9) ** 2) + (r() - 0.5) * 0.16); } }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const X = (k) => -w / 2 + w * k / nx, Z = (k) => -l / 2 + l * k / nz, a = [X(i), h[j][i], Z(j)], q = [X(i + 1), h[j][i + 1], Z(j)], d = [X(i + 1), h[j + 1][i + 1], Z(j + 1)], e = [X(i), h[j + 1][i], Z(j + 1)], f = (k) => c.clone().multiplyScalar(k).getHex(); b.tri(a, e, d, f(0.75 + r() * 0.5)); b.tri(a, d, q, f(0.75 + r() * 0.5)); }
}
/** dutá skriňa krytého vozňa: otvor dverí po oboch stranách od −o do o, podlaha, strop, čelá; vnútro svetlé drevo */
export function skrina2(b, l, y0, y1, w, col, o, hor = 3.28) {
  const DR = 0xa58258; b.box(0, y0 + 0.02, 0, 2 * w - 0.04, 0.04, l, 0x6b5136).box(0, y1 - 0.03, 0, 2 * w - 0.04, 0.05, l, 0xb99a6e); for (const e of [-1, 1]) b.box(0, (y0 + y1) / 2, e * (l / 2 - 0.03), 2 * w, y1 - y0, 0.06, col).box(0, (y0 + y1) / 2, e * (l / 2 - 0.07), 2 * w - 0.1, y1 - y0, 0.02, DR);
  for (const s of [-1, 1]) { const S = (z0, z1, a, c) => b.box(s * (w - 0.02), (a + c) / 2, (z0 + z1) / 2, 0.04, c - a, z1 - z0, col).box(s * (w - 0.05), (a + c) / 2, (z0 + z1) / 2, 0.02, c - a, z1 - z0, DR); if (!o) continue; S(-l / 2, -o, y0, y1); S(o, l / 2, y0, y1); if (hor < y1) S(-o, o, hor, y1); }
}
/** paleta s krabicami vo fólii */
export function paleta(b, x, y, z, ot = 0) { const c = Math.cos(ot), s = Math.sin(ot), B = (dx, dy, dz, w, h, d, f) => b.box(x + dx * c + dz * s, y + dy, z - dx * s + dz * c, w, h, d, f, ot); for (const k of [-0.36, 0, 0.36]) B(k, 0.06, 0, 0.1, 0.1, 1.1, 0xa8834f); B(0, 0.13, 0, 0.84, 0.03, 1.16, 0xc09a63); B(0, 0.63, 0, 0.78, 0.96, 1.1, 0xb98d57); B(0, 0.47, 0, 0.79, 0.02, 1.11, 0x8a6538); B(0, 0.8, 0, 0.79, 0.02, 1.11, 0x8a6538); B(0, 1.12, 0, 0.8, 0.03, 1.12, 0xdfe6e8); }
/** palety v dvoch radoch na miestach z, od koncov vozňa k dverám */
export function palety(b, Z, y) { const n = b.nk = new Builder(); n.casti = []; for (const z of Z) for (const x of [0.62, -0.62]) { paleta(n, x, y, z); n.casti.push(n.p.length / 3); } }
/** po = čo sa dostavia pred dverami; dvere musia byť posledné, aby ich hra vedela posúvať */
export function kryty(L = 16.5, col = HN, dv = SV, vetr = 5.2, po) {
  const b = ram(L, col), l = L - 1.3, y0 = 1.18, y1 = 3.42; skrina2(b, l, y0, y1, 1.39, col, 1.8); if (po) po(b); { const Z = []; for (let z = l / 2 - 0.75; z > 0.6; z -= 1.25) Z.push(z, -z); palety(b, Z, y0 + 0.04); } const N = 10; for (let i = 0; i < N; i++) { const A = (k) => { const a = k / N * Math.PI; return [Math.cos(a) * 1.44, y1 + Math.sin(a) * 0.62]; }, p = A(i), q = A(i + 1); b.quad([p[0], p[1], l / 2 + 0.05], [p[0], p[1], -l / 2 - 0.05], [q[0], q[1], -l / 2 - 0.05], [q[0], q[1], l / 2 + 0.05], 0xa9adab); for (const e of [-1, 1]) { const T = [[0, y1, e * l / 2], [p[0], p[1], e * (l / 2 + 0.03)], [q[0], q[1], e * (l / 2 + 0.03)]]; b.tri(...(e > 0 ? T : [T[0], T[2], T[1]]), col); } }
  for (const s of [-1, 1]) { for (let z = -l / 2 + 0.1; z < l / 2; z += 0.3) if (Math.abs(z) > 1.85) b.box(s * 1.4, (y0 + y1) / 2, z, 0.05, y1 - y0 - 0.12, 0.13, col); for (const k of [-1, 1]) { b.box(s * 1.42, 3.05, k * vetr, 0.05, 0.4, 0.9, 0x3a2a22); for (let i = 0; i < 5; i++) b.box(s * 1.45, 2.9 + i * 0.075, k * vetr, 0.03, 0.03, 0.86, 0x7a4a38); } b.box(s * 1.48, 3.38, 0, 0.06, 0.06, 7.4, DK).box(s * 1.48, 1.22, 0, 0.06, 0.06, 7.4, DK).rod([s * 1.52, 1.9, 0], [s * 1.52, 2.8, 0], 0.025, DK, 8); }
  for (const e of [-1, 1]) for (const x of [-0.95, -0.35, 0.35, 0.95]) b.box(x, 2.3, e * (l / 2 + 0.03), 0.09, 2.2, 0.06, 0x5a2f20);
  b.kryty = { od: b.p.length / 3, typ: 'dvere', krok: 1.84, P: [] }; for (const s of [-1, 1]) for (const k of [-1, 1]) { const n0 = b.p.length / 3; b.box(s * 1.44, 2.3, k * 0.92, 0.07, 2.1, 1.8, dv); for (let i = -3; i <= 3; i++) b.box(s * 1.48, 2.3, k * 0.92 + i * 0.25, 0.02, 2.0, 0.04, dv === SV ? 0x9da1a0 : col); b.kryty.P.push({ n: b.p.length / 3 - n0, s, k }); } return b;
}
/** farby lakov a smer predku modelu auta: znamienko z predných svetiel */
export const NOS = (g) => { const m = g.attributes.mt, P = g.attributes.position; if (!m) return -1; let s = 0; for (let i = 0; i < m.count; i++) if (m.getX(i) > 2.5 && m.getX(i) < 3.5) s += P.getZ(i); return Math.sign(s) || -1; };
function autovozen() {
  const L = 26.4, CE = 0xa23a45, SE = 0x7d8488, b = ram(L, CE, 2.7), r = nahoda(91), l = L - 1.3, G = car(false), P = G.attributes.position, N = G.attributes.normal, C = G.attributes.color, F = [[0.75, 0.08, 0.06], [0.1, 0.22, 0.5], [0.82, 0.82, 0.8], [0.06, 0.06, 0.07], [0.35, 0.38, 0.4], [0.1, 0.36, 0.2]], H = 3.55 / 2, RO = 4.1, Y0 = 1.42, Y1 = 2.62;
  b.box(0, 1.2, 0, 2.76, 0.05, l, 0x55595b).box(0, 2.98, 0, 2.76, 0.06, l, 0x6d7478); for (let i = 0; i <= 12; i++) b.box(0, 2.9, -l / 2 + 0.1 + (l - 0.2) * i / 12, 2.7, 0.1, 0.09, SE);
  for (const s of [-1, 1]) {
    const x = s * 1.42, stena = (z0, z1, y0, y1, c) => b.box(x, (y0 + y1) / 2, (z0 + z1) / 2, 0.07, y1 - y0, z1 - z0, c); for (const [z0, z1, c] of [[-l / 2, -8.3, SE], [-8.3, 8.3, CE], [8.3, l / 2, SE]]) stena(z0, z1, 0.95, Y0, c).box(x, 3.0, (z0 + z1) / 2, 0.07, 0.76, z1 - z0, c);
    for (let i = 0; i < 6; i++) { const z = (i - 2.5) * RO, c = i % 5 ? CE : SE; // šesť otvorov so skosenými rohmi, výplň z drôtov
      for (const e of [-1, 1]) for (const [y, q] of [[Y0, 1], [Y1, -1]]) { const A = [z + e * H, y], B = [z + e * (H - 0.26), y], D = [z + e * H, y + q * 0.26]; for (const w of [1.385, 1.455]) { const T = [A, B, D].map(([a, h]) => [s * w, h, a]); b.tri(T[0], T[1], T[2], c); b.tri(T[0], T[2], T[1], c); } }
      for (const y of [1.75, 2.1, 2.4]) b.rod([x, y, z - H], [x, y, z + H], 0.007, 0x55595b, 4); for (let k = -5; k <= 5; k++) b.rod([x, Y0, z + k * 0.31], [x, Y1, z + k * 0.31], 0.006, 0x55595b, 4); }
    for (let i = 0; i <= 6; i++) { const a = Math.max(-l / 2, (i - 3) * RO - RO / 2 + RO / 2 - (RO / 2 - H)), q = Math.min(l / 2, (i - 3) * RO + (RO / 2 - H)); stena(a, q, Y0, Y1, i === 0 || i === 6 ? SE : CE); }
    for (const y of [0.2, 0.42]) b.rod([x, 3.38 + y, -l / 2 + 0.2], [x, 3.38 + y, l / 2 - 0.2], 0.014, 0xc9a81e, 6); for (let i = 0; i <= 10; i++) b.rod([x, 3.36, (i - 5) * (l - 0.4) / 10], [x, 3.8, (i - 5) * (l - 0.4) / 10], 0.016, 0xc9a81e, 6);
    for (const e of [-1, 1]) for (let y = 1.0; y < 3.3; y += 0.3) b.rod([x + s * 0.06, y, e * (l / 2 - 0.12)], [x + s * 0.06, y, e * (l / 2 - 0.45)], 0.012, DK, 5); b.box(s * 1.459, 1.18, 0, 0.004, 0.02, 1.6, 0xf1ece0);
  }
  const nk = b.nk = new Builder(), ot = NOS(G) > 0 ? -1 : 1; nk.casti = []; nk.farby = []; for (const y of [3.01, 1.225]) for (let i = 0; i < 5; i++) { const z = -l / 2 + l * (i + 0.5) / 5, t = F[r() * 6 | 0]; nk.farby.push(t); for (let k = 0; k < P.count; k++) { nk.p.push(ot * P.getX(k), P.getY(k) + y, ot * P.getZ(k) + z); nk.n.push(ot * N.getX(k), N.getY(k), ot * N.getZ(k)); const w = C.getX(k) > 0.5 && Math.abs(C.getX(k) - C.getZ(k)) < 0.05; nk.c.push(...(w ? t : [C.getX(k), C.getY(k), C.getZ(k)])); } nk.casti.push(nk.p.length / 3); } return b;
}
/** prázdne hmotnosti v kg: Eanos, Gbqs, Hbis, Hadgs, Taes, Rilns, Uacs, Zans, Falls, Falns, Snps, Res, Eas, Eamos, Zaes, Zas, Sgnss, Laaers, Habbillns a Hbbillns podľa skutočných vozňov, ostatné sú odhad */
const TARA = { EAS: 22700, EAM: 20800, FAL: 26800, FAN: 26500, ZAS: 23700, ZAE: 26000, GAG: 24500, SGS: 19800, RES: 25000, RIS: 25000, LAD: 26200, FAC: 23000, UAD: 23000, AUT: 27000, LAA: 31000, LAS: 31000, EAN: 24400, EAD: 24900, ES: 13000, GBQ: 15000, HBI: 15500, HAD: 25000, HIR: 30750, HEI: 47400, HAB: 28800, HBB: 16000, SGM: 29500, SNP: 25000, SPS: 26500, SDG: 26500, SDC: 26500, TAE: 24400, RIL: 26000, SHI: 21500, SHB: 23700, UAC: 25000, ZAC: 21400, TDS: 14500 };
/** f = skladačka vozňa; f().nk = náklad zvlášť (casti = hranice kusov, nh = o koľko klesne sypký náklad, keď je vozeň prázdny) */
export const V = (id, nazov, napis, len, bogie, mass, f) => ({ id, tara: TARA[id], nazov, napis: ['', napis], nakl: true, obsad: 0, roz: { len, bogie, wheel: 0.46, mass }, exterier: () => { const b = f(), k = b.nk; let naklad; if (k) { naklad = k.build(); Object.assign(naklad.userData, { casti: k.casti, farby: k.farby, nh: b.nh || 0, uz: b.uz, dl: b.dl, deli: k.deli, posch: k.posch }); } const telo = b.build(); if (b.cela) telo.userData.cela = b.cela; return { telo, naklad, kryty: b.kryty, deli: b.deli }; } });
export const NAKLADNE = {
  GAG: V('GAG', 'Krytý vozeň', 'Gags', 16.5, 5.5, 60000, kryty),
  // DDm ZSSK (rad 51 56 98-70 001 a 002, 1969), 160 km/h; dĺžka a hmotnosť sú odhad podľa bežných autovozňov tejto stavby
  AUT: { ...V('AUT', 'Autovozeň DDm na autá cestujúcich', 'DDm', 26.4, 9.5, 41000, autovozen), texty: [['SK-ZSSK  DDm  51 56 98-70 002-5', 0.14, 1.27, 3.4, '#f1ece0', 1.466], ['160 km/h', 0.1, 1.27, -3.2, '#f1ece0', 1.466]] },
};
