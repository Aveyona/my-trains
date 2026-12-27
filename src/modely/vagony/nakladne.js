// Nákladné vozne: uhlie, štrk, cisterna, krytý, kontajnery, drevo, autá. Do vnútra sa nechodí (nakl), každý má vlastné rozmery (roz).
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
function otvoreny(L, col, vys, naklad, kopa) {
  const r = nahoda(L * 100 | 0), b = ram(L, col), l = L - 1.3, y0 = 1.18, y1 = y0 + vys; b.box(0, y0, 0, 2.7, 0.06, l, 0x3a2a22);
  for (const s of [-1, 1]) { b.box(s * 1.4, (y0 + y1) / 2, 0, 0.05, vys, l, col).box(s * 1.43, y1, 0, 0.12, 0.1, l + 0.06, col); for (let i = 0; i <= 9; i++) b.box(s * 1.45, (y0 + y1) / 2, -l / 2 + l * i / 9, 0.09, vys, 0.09, col); for (const k of [-0.22, 0.22]) for (const h of [0.25, 0.6]) b.box(s * 1.46, y0 + vys * h, k * l, 0.05, 0.05, l * 0.21, 0x2c2f30); }
  for (const e of [-1, 1]) { b.box(0, (y0 + y1) / 2, e * l / 2, 2.84, vys, 0.05, col).box(0, y1, e * l / 2, 2.9, 0.1, 0.1, col); for (const x of [-0.9, -0.3, 0.3, 0.9]) b.box(x, (y0 + y1) / 2, e * (l / 2 + 0.05), 0.08, vys, 0.07, col); }
  hromada(b.nk = new Builder(), 2.74, l - 0.06, y1 - 0.3, kopa, naklad, r); b.nh = vys - 0.35; return b;
}
function cisterna(plast, pas) {
  const L = 14.5, b = ram(L, DK, 2.5), l = 11.6, y = 2.72, R = 1.42, M = (z, s) => new THREE.Matrix4().makeScale(R, R, 0.42).setPosition(0, y, z * s); b.geo(new THREE.CylinderGeometry(R, R, l, 40, 1, true), plast, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, y, 0)); for (const s of [-1, 1]) b.geo(new THREE.SphereGeometry(1, 32, 16), plast, M(l / 2, s));
  b.geo(new THREE.CylinderGeometry(R + 0.012, R + 0.012, 0.5, 40, 1, true), pas, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, y, 0)); for (const z of [-4.4, -2.1, 2.1, 4.4]) { b.geo(new THREE.CylinderGeometry(R + 0.02, R + 0.02, 0.07, 40, 1, true), OC, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, y, z)); } for (const z of [-4.4, 4.4]) for (const s of [-1, 1]) b.box(s * 0.85, 1.42, z, 0.5, 0.5, 0.5, DK, 0).box(s * 0.62, 1.3, z, 0.9, 0.24, 0.4, DK);
  b.rod([0, y + R - 0.1, 0], [0, y + R + 0.2, 0], 0.34, plast, 22).rod([0, y + R + 0.2, 0], [0, y + R + 0.25, 0], 0.38, OC, 22); b.box(0, y + R + 0.03, 1.4, 0.7, 0.03, 1.9, OC).box(0, y + R + 0.03, -1.4, 0.7, 0.03, 1.9, OC); for (const s of [-1, 1]) { b.rod([s * 0.35, y + R + 0.5, -2.3], [s * 0.35, y + R + 0.5, 2.3], 0.018, OC, 6); for (const z of [-2.3, 0.9, -0.9, 2.3]) b.rod([s * 0.35, y + R, z], [s * 0.35, y + R + 0.5, z], 0.016, OC, 6); }
  for (const s of [-1, 1]) { for (const k of [-0.2, 0.2]) b.rod([s * 1.52, 1.2, s * 0.6 + k], [s * 0.45, y + R + 0.1, s * 0.6 + k], 0.018, OC, 6); for (let i = 0; i < 9; i++) { const t = i / 9; b.rod([s * (1.52 - 1.07 * t), 1.2 + (y + R - 1.1) * t, s * 0.6 - 0.2], [s * (1.52 - 1.07 * t), 1.2 + (y + R - 1.1) * t, s * 0.6 + 0.2], 0.013, OC, 6); } b.box(s * 1.43, y, 2.9, 0.02, 0.42, 0.42, 0xe8731c).box(s * 1.443, y, 2.9, 0.01, 0.03, 0.4, 0x111111); } b.rod([0, 0.95, 0], [0, 1.3, 0], 0.12, OC, 12).rod([-1.2, 0.95, 0], [1.2, 0.95, 0], 0.07, OC, 10); return b;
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
/** dvadsaťstopový kontajner farby c so stredom v z */
export function kontajner(b, z, c) {
  const y = 1.2 + 1.3, d = new THREE.Color(c).multiplyScalar(0.72).getHex(); b.box(0, y, z, 2.34, 2.5, 6.0, c); for (const s of [-1, 1]) { for (let i = 0; i < 20; i++) b.box(s * 1.19, y, z - 2.8 + i * 0.295, 0.05, 2.28, 0.15, c); for (const h of [-1.24, 1.24]) b.box(s * 1.2, y + h, z, 0.09, 0.13, 6.06, d); for (const e of [-1, 1]) b.box(s * 1.18, y, z + e * 3.0, 0.12, 2.6, 0.12, d); b.box(s * 1.222, y + 0.7, z + 1.6, 0.012, 0.36, 1.7, 0xf2f0ea); for (const x of [0.3, 0.75]) b.rod([s * x, y - 1.15, z + 3.04], [s * x, y + 1.15, z + 3.04], 0.02, 0xc9cdcf, 6); } for (let i = 0; i < 8; i++) b.box(-1.0 + i * 0.29, y, z - 3.01, 0.15, 2.3, 0.04, c); b.box(0, y, z + 3.02, 0.03, 2.4, 0.03, d);
}
function kontajnery() {
  const L = 19.74, R0 = ram(L, ZL, 2.5), b = R0.nk = new Builder(), r = nahoda(77), F = [0x1f5f9a, 0xb3301f, 0x2f7a4a, 0xd98a1e, 0x8a8f92, 0x7a2a5a]; let p = r() * 6 | 0; b.casti = []; for (const z of [-8.9, -3.2, 3.2, 8.9]) R0.box(0, 1.19, z, 2.44, 0.05, 0.3, 0x2c2f30);
  for (const z of [6.15, 0, -6.15]) { kontajner(b, z, F[p = (p + 1 + (r() * 4 | 0)) % 6]); b.casti.push(b.p.length / 3); } return R0;
}
function drevo() {
  const L = 19.9, b = ram(L, HN), r = nahoda(31), KO = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f], nk = b.nk = new Builder(); nk.casti = []; b.box(0, 1.2, 0, 2.7, 0.06, L - 1.3, 0x4a3a2c); for (const zc of [4.6, -4.6]) { for (const s of [-1, 1]) for (const k of [-3.4, -1.2, 1.2, 3.4]) b.box(s * 1.36, 2.2, zc + k, 0.09, 2.1, 0.12, 0x3b4043); let y = 1.42, n = 7; for (let row = 0; row < 6; row++) { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.37 + (r() - 0.5) * 0.04, R = 0.165 + r() * 0.035, l = 4.05 + r() * 0.25, c = KO[r() * 4 | 0], o = (r() - 0.5) * 0.2; nk.rod([x, y, zc - l + o], [x, y, zc + l + o], R, c, 9); for (const e of [-1, 1]) nk.rod([x, y, zc + e * l + o], [x, y, zc + e * (l + 0.012) + o], R * 0.93, 0xd9b888, 9); nk.casti.push(nk.p.length / 3); } y += 0.325; n = row % 2 ? 7 : 6; } } return b;
}
/** farby lakov a smer predku modelu auta: znamienko z predných svetiel */
export const NOS = (g) => { const m = g.attributes.mt, P = g.attributes.position; if (!m) return -1; let s = 0; for (let i = 0; i < m.count; i++) if (m.getX(i) > 2.5 && m.getX(i) < 3.5) s += P.getZ(i); return Math.sign(s) || -1; };
function autovozen() {
  const L = 20.4, b = ram(L, 0x9aa0a2, 2.7), r = nahoda(91), l = L - 1.3, G = car(false), P = G.attributes.position, N = G.attributes.normal, C = G.attributes.color, F = [[0.75, 0.08, 0.06], [0.1, 0.22, 0.5], [0.82, 0.82, 0.8], [0.06, 0.06, 0.07], [0.35, 0.38, 0.4], [0.1, 0.36, 0.2]];
  b.box(0, 1.2, 0, 2.7, 0.05, l, 0x55595b).box(0, 2.98, 0, 2.7, 0.06, l, 0x9aa0a2); for (const s of [-1, 1]) { for (let i = 0; i <= 6; i++) b.box(s * 1.36, 2.2, -l / 2 + l * i / 6, 0.09, 2.1, 0.12, 0x9aa0a2); for (const y of [2.98, 3.4]) b.box(s * 1.38, y, 0, 0.05, 0.1, l, 0x9aa0a2); }
  const nk = b.nk = new Builder(), ot = NOS(G) > 0 ? -1 : 1; nk.casti = []; nk.farby = []; for (const y of [3.01, 1.225]) for (let i = 0; i < 4; i++) { const z = -l / 2 + l * (i + 0.5) / 4, t = F[r() * 6 | 0]; nk.farby.push(t); for (let k = 0; k < P.count; k++) { nk.p.push(ot * P.getX(k), P.getY(k) + y, ot * P.getZ(k) + z); nk.n.push(ot * N.getX(k), N.getY(k), ot * N.getZ(k)); const w = C.getX(k) > 0.5 && Math.abs(C.getX(k) - C.getZ(k)) < 0.05; nk.c.push(...(w ? t : [C.getX(k), C.getY(k), C.getZ(k)])); } nk.casti.push(nk.p.length / 3); } return b;
}
/** prázdne hmotnosti v kg: Eanos, Gbqs, Hbis, Hadgs, Taes, Rilns, Uacs a Zacns podľa skutočných vozňov, ostatné sú odhad */
const TARA = { EAS: 22500, FAL: 26000, ZAS: 22500, ZAE: 23000, GAG: 24500, SGS: 20000, RES: 24500, LAA: 27000, EAN: 25000, ES: 11700, GBQ: 15000, HBI: 15500, HAD: 25000, HIR: 30750, SGM: 29500, TAE: 24400, RIL: 24000, SHI: 22500, UAC: 25000, ZAC: 22900, TDS: 12900 };
/** f = skladačka vozňa; f().nk = náklad zvlášť (casti = hranice kusov, nh = o koľko klesne sypký náklad, keď je vozeň prázdny) */
export const V = (id, nazov, napis, len, bogie, mass, f) => ({ id, tara: TARA[id], nazov, napis: ['', napis], nakl: true, obsad: 0, roz: { len, bogie, wheel: 0.46, mass }, exterier: () => { const b = f(), k = b.nk; let naklad; if (k) { naklad = k.build(); Object.assign(naklad.userData, { casti: k.casti, farby: k.farby, nh: b.nh || 0, deli: k.deli }); } return { telo: b.build(), naklad, kryty: b.kryty, deli: b.deli }; } });
export const NAKLADNE = {
  EAS: V('EAS', 'Vysokostenný vozeň s uhlím', 'Eas', 14.04, 4.5, 78000, () => otvoreny(14.04, HN, 1.95, 0x1c1c1e, 0.5)),
  FAL: V('FAL', 'Výsypný vozeň so štrkom', 'Falls', 12.54, 3.8, 80000, () => otvoreny(12.54, ZL, 1.5, 0x9a958c, 0.75)),
  ZAS: V('ZAS', 'Cisterna', 'Zas', 14.5, 4.7, 76000, () => cisterna(0xc9cccb, 0x2459a6)),
  ZAE: V('ZAE', 'Cisterna, čierna', 'Zaes', 14.5, 4.7, 78000, () => cisterna(0x26292b, 0xe8731c)),
  GAG: V('GAG', 'Krytý vozeň', 'Gags', 16.5, 5.5, 60000, kryty),
  SGS: V('SGS', 'Plošinový vozeň s kontajnermi', 'Sgnss', 19.74, 7.1, 74000, kontajnery),
  RES: V('RES', 'Plošinový vozeň s drevom', 'Roos', 19.9, 7.45, 72000, drevo),
  LAA: V('LAA', 'Vozeň na autá', 'Laaers', 20.4, 7.3, 38000, autovozen),
};
