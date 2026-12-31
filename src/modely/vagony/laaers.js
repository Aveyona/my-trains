// Laaers: dvojposchodový vozeň na nové autá z dvoch nakrátko spojených článkov, každý má dve vlastné nápravy.
// Rozmery sú odmerané z verejných výkresov výrobcu a opravovne: 31 m cez nárazníky, rázvor článku 10 m, ložná dĺžka 30,55 m hore a 30,07 m dole.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { car } from '../../auta.js';
import { nahoda } from './ludia.js';
import { naprava } from './spolocne.js';
import { V, NOS } from './nakladne.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe2b51c, L2 = 15.5, KON = 14.88, VON = 12.58, DNU = 2.58;
const LAKY = [[0.75, 0.08, 0.06], [0.1, 0.22, 0.5], [0.82, 0.82, 0.8], [0.06, 0.06, 0.07], [0.35, 0.38, 0.4], [0.1, 0.36, 0.2], [0.62, 0.64, 0.66]];
/** výška dolnej plošiny [vzdialenosť od stredu vozňa, výška]: uprostred článku znížená, nad nárazníkmi vyššia */
const DOLE = [[0, 0.93], [9.19, 0.93], [12.0, 1.17], [KON, 1.28], [L2 + 2, 1.28]], HORE = 3.05;
/** výška plošiny v mieste z od stredu vozňa; pl 0 = horná, 1 = dolná */
export const plosina = (z, pl) => { if (!pl) return HORE; z = Math.abs(z); let i = 1; while (i < DOLE.length - 1 && DOLE[i][0] < z) i++; const [a, p] = DOLE[i - 1], [b, q] = DOLE[i]; return p + (q - p) * Math.max(0, Math.min(1, (z - a) / (b - a))); };
/** miesta áut na jednej plošine od predného konca */
export const MIESTA = [-12.75, -7.72, -2.7, 2.7, 7.72, 12.75];

/** hranol: mnohouholník [z, y] vytiahnutý od x0 po x1 */
export function hranol(b, x0, x1, P, c) {
  let S = 0; P.forEach(([z, y], i) => { const [u, v] = P[(i + 1) % P.length]; S += z * v - u * y; }); if (S > 0) P = P.slice().reverse(); const [a, d] = x0 < x1 ? [x0, x1] : [x1, x0], n = P.length;
  for (let i = 1; i < n - 1; i++) { const q = (x, k) => [x, P[k][1], P[k][0]]; b.tri(q(d, 0), q(d, i), q(d, i + 1), c); b.tri(q(a, 0), q(a, i + 1), q(a, i), c); }
  for (let i = 0; i < n; i++) { const [z, y] = P[i], [u, v] = P[(i + 1) % n]; b.quad([d, y, z], [a, y, z], [a, v, u], [d, v, u], c); }
}
function clanok(b, e, F) {
  const Z = (P) => P.map(([z, y]) => [e * z, y]), pas = (x0, x1, H, D, c) => { for (let i = 1; i < H.length; i++) hranol(b, x0, x1, Z([H[i - 1], H[i], D[i], D[i - 1]]), c); }, { ram, tma, pod } = F;
  const rod = (a, c, r, col, n = 6) => b.rod([a[0], a[1], e * a[2]], [c[0], c[1], e * c[2]], r, col, n), cesta = (P, r, c) => { for (let i = 1; i < P.length; i++) rod(P[i - 1], P[i], r, c); };
  const TH = [[0.33, 0.93], [9.19, 0.93], [11, plosina(11, 1)], [12.6, plosina(12.6, 1)], [KON, 1.28]], TD = [[0.33, 0.55], [9.19, 0.49], [11, 0.58], [12.6, 0.82], [KON, 0.87]], HH = [[0.17, HORE], [12.5, HORE], [15.3, HORE]], HD = [[0.17, 2.7], [12.5, 2.7], [15.3, 2.92]];
  for (const s of [-1, 1]) {
    pas(s * 1.4, s * 1.48, TH, TD, ram); pas(s * 1.38, s * 1.45, HH, HD, ram); // pozdĺžniky oboch plošín
    for (const [P, y] of [[TH, 0], [HH, 0]]) for (let i = 1; i < P.length; i++) { const [a, p] = P[i - 1], [c, q] = P[i]; hranol(b, s * 1.12, s * 1.24, Z([[a, p + 0.045], [c, q + 0.045], [c, q - 0.01], [a, p - 0.01]]), OC); } // koľajničky na podložné kliny
    // stĺpy so zdvíhacou skrutkou, šikmá vzpera a rebríky
    hranol(b, s * 1.46, s * 1.55, Z([[11.99, 0.74], [12.46, 0.74], [12.42, 3.1], [12.03, 3.1]]), ram); rod([s * 1.505, 3.1, 12.22], [s * 1.505, 3.18, 12.22], 0.07, OC, 10); hranol(b, s * 1.465, s * 1.54, Z([[13.75, 1.22], [13.25, 1.18], [12.3, 2.28], [12.3, 2.72]]), ram);
    hranol(b, s * 1.46, s * 1.55, Z([[1.27, 0.55], [1.77, 0.55], [1.77, 2.67], [1.27, 2.67]]), ram); rod([s * 1.505, 2.67, 1.52], [s * 1.505, 2.86, 1.52], 0.06, OC, 10); hranol(b, s * 1.44, s * 1.5, Z([[1.3, 2.72], [1.74, 2.72], [1.74, 2.92], [1.3, 2.92]]), tma);
    b.box(s * 1.555, 0.98, e * 1.52, 0.01, 0.2, 0.2, ZT).box(s * 1.553, 0.72, e * 1.52, 0.01, 0.14, 0.24, 0x1d2224).box(s * 1.555, 1.35, e * 12.22, 0.01, 0.2, 0.2, 0x1d2224);
    for (const [z, y0, y1] of [[11.52, 1.0, 2.98], [2.2, 0.85, 2.98]]) { for (const k of [-0.24, 0.24]) rod([s * 1.5, y0, z + k], [s * 1.5, y1, z + k], 0.018, tma); for (let y = y0 + 0.15; y < y1; y += 0.29) rod([s * 1.5, y, z - 0.24], [s * 1.5, y, z + 0.24], 0.014, tma); }
    // zábradlie: hore stĺpiky s tromi lankami, dole s dvomi
    { const S = [0.3, 2.1, 3.95, 5.8, 7.65, 9.5, 11.35, 13.2, 15.05], h = (i) => (i % (S.length - 1) ? 0.5 : 0.4); S.forEach((z, i) => { b.box(s * 1.45, HORE + h(i) / 2 - 0.03, e * z, 0.05, h(i) + 0.06, 0.05, tma); if (i) for (const q of [0.36, 0.68, 1]) rod([s * 1.45, HORE + h(i - 1) * q, S[i - 1]], [s * 1.45, HORE + h(i) * q, z], 0.009, DK, 5); }); }
    { const S = [0.42, 2.7, 4.35, 6.0, 7.65, 9.3, 11.0]; S.forEach((z, i) => { const y = plosina(z, 1); b.box(s * 1.45, y + 0.44, e * z, 0.05, 0.9, 0.05, tma); if (i) for (const q of [0.42, 0.87]) rod([s * 1.45, plosina(S[i - 1], 1) + q, S[i - 1]], [s * 1.45, y + q, z], 0.009, DK, 5); }); }
    cesta([[s * 1.46, 1.27, 14.05], [s * 1.46, 2.12, 14.05], [s * 1.46, 2.2, 14.13], [s * 1.46, 2.2, 14.7], [s * 1.46, 2.12, 14.78], [s * 1.46, 1.27, 14.78]], 0.02, s * e > 0 ? ZT : tma); cesta([[s * 1.46, 1.74, 14.05], [s * 1.46, 1.74, 14.78]], 0.016, tma); // madlo pri čele
    // nárazník, stupačka pre posunovača, rozrazníky s listovými pružinami
    rod([s * 0.875, 1.04, KON], [s * 0.875, 1.04, 15.42], 0.1, DK, 14); b.box(s * 0.875, 1.04, e * 15.46, 0.5, 0.36, 0.07, 0x9aa0a2).box(s * 0.875, 1.04, e * (KON + 0.04), 0.36, 0.34, 0.06, DK); cesta([[s * 0.62, 0.86, KON], [s * 0.62, 0.68, 15.05], [s * 1.1, 0.68, 15.05], [s * 1.1, 0.86, KON]], 0.018, ZT);
    for (const [z, r] of [[VON, 0.42], [DNU, 0.365]]) { b.box(s * 1.02, r, e * z, 0.2, 0.24, 0.28, 0x2d3234).rod([s * 1.12, r, e * z], [s * 1.16, r, e * z], 0.095, OC, 12); for (const k of [-1, 1]) { b.box(s * 1.02, r + 0.2, e * z + k * 0.23, 0.05, 0.56, 0.1, DK).box(s * 1.04, r + 0.34, e * z + k * 0.66, 0.1, 0.16, 0.1, DK); } for (let i = 0; i < 4; i++) b.box(s * 1.04, r + 0.16 + i * 0.026, e * z, 0.1, 0.022, 0.72 + i * 0.18, i % 2 ? 0x55595b : 0x3b4043); }
    b.box(s * 1.485, 0.76, e * 10.35, 0.012, 0.14, 0.4, DK).box(s * 1.485, 0.72, e * 2.2, 0.012, 0.14, 0.4, DK); // schránky a oká na uchytenie
  }
  // podlahy a priečniky
  for (let i = 1; i < TH.length; i++) { const [a, p] = TH[i - 1], [c, q] = TH[i]; hranol(b, -1.397, 1.397, Z([[a, p], [c, q], [c, q - 0.03], [a, p - 0.03]]), pod); }
  b.box(0, HORE - 0.015, e * (15.44 + 0.17) / 2, 2.754, 0.03, 15.44 - 0.17, pod).box(0, HORE - 0.05, e * 15.42, 2.86, 0.13, 0.06, ram); for (let z = 0.9; z < 15.2; z += 1.02) b.box(0, HORE - 0.07, e * z, 2.76, 0.09, 0.07, ram);
  for (const z of [0.4, 1.52, 4.4, 5.8, 7.2, 8.6, 10.2, 11.4, 13.9]) { const y = plosina(z, 1); b.box(0, y - 0.11, e * z, 2.8, 0.16, 0.12, ram); } for (const s of [-1, 1]) b.box(s * 0.42, 0.78, e * 6.4, 0.1, 0.22, 7.0, tma);
  b.box(0, 1.07, e * (KON - 0.03), 2.98, 0.4, 0.08, ram).box(0, 1.03, e * (KON + 0.02), 0.34, 0.3, 0.06, PO); rod([0, 1.02, KON], [0, 0.97, 15.56], 0.045, DK, 8); rod([0, 1.0, 15.5], [0, 0.6, 15.47], 0.033, DK, 8); rod([0.4 * e, 0.98, KON], [0.38 * e, 0.6, 15.3], 0.026, DK);
  rod([-0.75 * e, 0.6, 5.2], [-0.75 * e, 0.6, 6.6], 0.17, PO, 16); rod([0.75 * e, 0.62, 7.0], [0.75 * e, 0.62, 7.6], 0.12, OC, 14); b.box(e * 0.72, 0.62, e * 6.2, 0.4, 0.3, 0.44, PO); // vzduchojem, brzdový valec, rozvádzač
  { const x = e * 1.53, K = (i) => [x, 0.75 + Math.sin(i / 16 * 6.2832) * 0.21, 3.95 + Math.cos(i / 16 * 6.2832) * 0.21]; for (let i = 0; i < 16; i++) rod(K(i), K(i + 1), 0.015, ZT); for (const i of [2, 7, 13]) rod([x, 0.75, 3.95], K(i), 0.012, ZT); rod([e * 1.44, 0.75, 3.95], [x, 0.75, 3.95], 0.022, DK); } // ručná brzda
  rod([0, 0.72, 0.6], [0, 0.72, 0], 0.09, DK, 10); // krátke spojenie článkov
}
function laaers(F, sem) {
  const b = new Builder(), r = nahoda(sem), G = car(false), P = G.attributes.position, N = G.attributes.normal, C = G.attributes.color, ot = NOS(G) > 0 ? -1 : 1;
  clanok(b, 1, F); b.box(0, 0.945, 0, 2.6, 0.025, 1.0, F.tma).box(0, HORE + 0.012, 0, 2.6, 0.025, 0.7, F.tma); /* mostíky medzi článkami */ b.deli = b.p.length / 3; clanok(b, -1, F);
  // sklápacie čelá dolnej plošiny: počas jazdy stoja, pri nakládke po nich prechádzajú autá
  b.kryty = { od: b.p.length / 3, typ: 'mostik', volny: 1, krok: 1, os: [1.29, 14.93], P: [] };
  for (const e of [1, -1]) { const n0 = b.p.length / 3, z = e * 14.97; b.box(0, 1.52, z, 2.36, 0.42, 0.05, F.ram); for (const y of [1.36, 1.52, 1.68]) b.box(0, y, z + e * 0.035, 2.36, 0.05, 0.03, F.ram); for (const s of [-1, 1]) b.box(s * 0.9, 1.6, z + e * 0.055, 0.34, 0.05, 0.02, DK); b.kryty.P.push({ n: b.p.length / 3 - n0, s: 0, z, e }); }
  // autá: v sieti najprv zadný a potom predný článok (kvôli lomeniu), na každom hore tri a dole tri; farby sú v poradí nakladania
  const nk = b.nk = new Builder(), T = MIESTA.concat(MIESTA).map(() => LAKY[r() * LAKY.length | 0]); nk.casti = []; nk.farby = T; nk.posch = 3;
  for (const i0 of [3, 0]) for (const pl of [0, 1]) for (let i = i0; i < i0 + 3; i++) { const z = MIESTA[i], t = T[i + pl * 6], y0 = plosina(z - 1.3, pl), y1 = plosina(z + 1.3, pl), a = -Math.atan2(y1 - y0, 2.6), c = Math.cos(a), s = Math.sin(a), y = (y0 + y1) / 2 + 0.005;
    for (let k = 0; k < P.count; k++) { const Y = P.getY(k), Q = ot * P.getZ(k), v = N.getY(k), w = ot * N.getZ(k); nk.p.push(ot * P.getX(k), Y * c - Q * s + y, Y * s + Q * c + z); nk.n.push(ot * N.getX(k), v * c - w * s, v * s + w * c); const l = C.getX(k) > 0.5 && Math.abs(C.getX(k) - C.getZ(k)) < 0.05; nk.c.push(...(l ? t : [C.getX(k), C.getY(k), C.getZ(k)])); } nk.casti.push(nk.p.length / 3); }
  nk.deli = nk.casti[5]; return b;
}
/** dvojkolesie s polomerom r */
const kolesa = (r) => { const B = naprava(), q = B.userData.wheels[0]; q.position.y = r; q.scale.set(1, r / 0.46, r / 0.46); return B; };
const TX = (cislo, f) => [-1, 1].flatMap((e) => [['Laaers 560', 0.15, 0.8, e * 7.6, f, 1.486], [cislo, 0.11, 0.63, e * 7.6, f, 1.486], ['31,00 m   31,0 t', 0.09, 0.8, e * 5.6, f, 1.486], ['33 t', 0.09, 0.66, e * 5.6, f, 1.486]]);
const typ = (id, nazov, F, sem, cislo, f) => ({ ...V(id, nazov, 'Laaers', 31, VON, 51000, () => laaers(F, sem)), autovoz: 1, clanky: DNU, vnutorne: () => kolesa(0.365), podv: () => kolesa(0.42), texty: TX(cislo, f) });
export const LAAERS = {
  LAA: typ('LAA', 'Vozeň na nové autá, červený', { ram: 0xb23a30, tma: 0x7d2a24, pod: 0x8f3a33 }, 91, '25 80 4371 208-6', '#f3efe6'),
  LAS: typ('LAS', 'Vozeň na nové autá, sivý', { ram: 0x8b949b, tma: 0x4a5258, pod: 0x6d757b }, 37, '25 56 4371 046-0', '#1d2224'),
};
/** sklopí (k = 1) alebo zdvihne (k = 0) čelá dolnej plošiny */
export function celaVozna(w, k) { const [y, z] = w.t.kryty.os; w.kr.forEach((m, i) => { const e = w.t.kryty.P[i].e, a = e * k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), Z = e * z; m.rotation.x = a; m.position.set(0, y - (y * c - Z * s), Z - (y * s + Z * c)); }); }
/** počas nakládky hornej plošiny stoja na dolnej autá zo susednej súpravy; pl = práve plnená plošina */
export function lenDole(w, on) { const d = w.nk.userData.d, q = d.casti[0]; w.nk.geometry.setDrawRange(3 * q, on ? 3 * q : 0); w.nk2.geometry.setDrawRange(d.deli + 3 * q, on ? 3 * q : 0); }
