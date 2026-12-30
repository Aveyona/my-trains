// Sdgnss: košový vozeň na cestné návesy. Kolesá návesu stoja v znížených žľaboch koša medzi podvozkami, čap návesu drží sklopná podpera. Rozmery sú z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { hranol } from './laaers.js';
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, SV = 0xd3d0c4, S2 = 0xb7b4a8, S3 = 0x99968b, KO = 0xb35a2b, K2 = 0x8c4522, ZT = 0xe2b51c, OR = 0xd0701f, BI = 0xe9ebe8, CI = 0x17191a, CEL = 9.25, H = 1.175;
/** výška žľabu pre kolesá, poloha čapu návesu a stred návesu pozdĺž vozňa */
const ZLAB = 0.325, CAP = 6.12, STRED = 0.92;
function voz() {
  const b = new Builder();
  for (const s of [-1, 1]) {
    // bočný nosník: nad podvozkami plytký, medzi nimi vysoký
    for (const e of [-1, 1]) { const Z = (P) => (e > 0 ? P : P.map(([z, y]) => [-z, y]).reverse()); hranol(b, s * 1.33, s * 1.44, Z([[6.26, 0.92], [CEL, 0.92], [CEL, H], [6.26, H]]), SV); hranol(b, s * 1.33, s * 1.44, Z([[5.45, 0.56], [6.26, 0.92], [6.26, H], [5.45, H]]), SV); }
    b.box(s * 1.385, 0.62, 0, 0.11, 0.12, 10.9, SV).box(s * 1.385, H - 0.06, 0, 0.11, 0.12, 10.9, SV).box(s * 1.36, 0.86, 0, 0.03, 0.4, 10.9, S2); for (const z of [-5.0, -4.1, -3.1, -1.7, -0.3, 1.1, 2.4, 3.9, 5.0]) b.box(s * 1.39, 0.86, z, 0.1, 0.4, z === 5 || z === -5 ? 0.9 : 0.5, SV); for (const z of [-3.6, -2.4, -1.0, 0.4, 1.75, 3.15]) b.box(s * 1.378, 0.88, z, 0.012, 0.26, 0.6, 0x3a3d3f);
    b.box(s * 1.4, H + 0.004, 0, 0.16, 0.02, 2 * CEL, S2);
    // sklopné úchyty na kontajnery, žlté úchyty na zdvíhanie koša
    for (const z of [8.92, 5.99, 3.2, 2.92, 1.7, 0.14, -0.14, -1.7, -2.92, -3.2, -5.99, -8.92]) b.box(s * 1.42, H + 0.04, z, 0.17, 0.09, 0.2, S2).box(s * 1.4, H + 0.1, z, 0.08, 0.05, 0.09, ZT);
    for (const z of [3.93, -0.94]) { for (const k of [-0.2, 0.2]) b.box(s * 1.45, 1.36, z + k, 0.07, 0.38, 0.06, ZT); b.box(s * 1.45, 1.52, z, 0.1, 0.07, 0.52, ZT).box(s * 1.45, 1.3, z, 0.05, 0.05, 0.4, ZT); b.box(s * 1.47, 0.86, z, 0.012, 0.5, 0.07, 0xc4261d); }
    // žlté záves brzdového ťahadla, ručná brzda, tabuľky, schránka
    { const x = s * 1.5, z = s * 4.75, T = (i) => [x, 0.84 + Math.sin(i / 18 * 6.2832) * 0.24, z + Math.cos(i / 18 * 6.2832) * 0.24]; for (let i = 0; i < 18; i++) b.rod(T(i), T(i + 1), 0.016, OR, 6); for (const i of [2, 8, 14]) b.rod([x, 0.84, z], T(i), 0.013, OR, 5); b.rod([s * 1.43, 0.84, z], [s * 1.51, 0.84, z], 0.028, DK, 8); }
    b.box(s * 1.446, 1.0, -s * 5.55, 0.012, 0.26, 0.3, 0x2b2f31).box(s * 1.446, 0.86, -s * 4.95, 0.012, 0.3, 0.5, BI).box(s * 1.446, 0.86, s * 5.45, 0.012, 0.3, 0.34, 0x2b2f31); for (const e of [-1, 1]) b.box(s * 1.45, 0.88, e * 7.1, 0.05, 0.1, 0.2, ZT);
    // kôš: žľab pre kolesá z priečnych roštov, šikmý bok, pozdĺžnik
    b.box(s * 0.84, ZLAB - 0.03, 0, 0.8, 0.03, 9.0, K2); for (let i = 0; i < 60; i++) b.box(s * 0.84, ZLAB - 0.006, -4.42 + i * 0.15, 0.78, 0.022, 0.05, i % 2 ? KO : 0xc7c2b6); b.box(s * 0.42, 0.33, 0, 0.05, 0.13, 9.3, KO).box(s * 1.3, 0.41, 0, 0.06, 0.28, 9.4, KO);
    { const A = [[s * 1.24, 0.3, 4.5], [s * 1.24, 0.3, -4.5], [s * 1.318, 1.08, -4.7], [s * 1.318, 1.08, 4.7]]; b.quad(...A, KO); b.quad(...A.slice().reverse(), KO); } for (const e of [-1, 1]) b.box(s * 0.84, 0.46, e * 4.56, 0.7, 0.26, 0.09, KO, 0, e * 0.5).box(s * 0.84, 0.44, e * 4.3 , 0.5, 0.2, 0.16, 0xa14d24, 0, 0);
  }
  for (let i = -4; i <= 4; i++) b.box(0, 0.32, i * 1.12, 0.84, 0.1, 0.12, KO); for (const e of [-1, 1]) b.box(0, 0.6, e * 4.74, 2.66, 0.5, 0.06, KO).box(0, 0.86, e * 4.95, 2.66, 0.5, 0.16, SV).box(0, 1.02, e * 5.35, 2.66, 0.22, 0.12, SV);
  // plošina nad podvozkami s výrezmi, stredný nosník, vzduchojemy
  for (const e of [-1, 1]) { const Q = (x, z, w, d, c = S2) => b.box(x, H - 0.02, e * z, w, 0.03, d, c); Q(0, 8.95, 2.66, 0.6); Q(0, 7.05, 0.66, 3.2, S3); Q(0, 7.1, 2.66, 0.7, S3); for (const s of [-1, 1]) Q(s * 1.05, 8.2, 0.56, 1.0); b.box(0, 0.98, e * 7.3, 0.56, 0.32, 3.9, S3).box(0, 0.98, e * 7.1, 2.66, 0.24, 0.5, S3); for (const s of [-1, 1]) b.rod([s * 0.55, 0.86, e * 5.52], [s * 1.25, 0.86, e * 5.52], 0.13, 0x6e4a3c, 16); }
  // podpera čapu: dve modrosivé koľajničky, sedlo so šikmými nohami, ozubená tyč
  for (const s of [-1, 1]) { b.box(s * 0.3, H + 0.02, CAP, 0.12, 0.06, 2.4, 0x3f5563); for (const k of [-1, 1]) b.rod([s * 0.3, H + 0.04, CAP + k * 0.42], [s * 0.34, 1.44, CAP + k * 0.12], 0.045, DK, 8); } b.box(0, H + 0.03, CAP, 0.07, 0.05, 2.3, CI).box(0, 1.46, CAP, 0.95, 0.07, 0.8, 0x2f3437).rod([0, 1.42, CAP], [0, 1.5, CAP], 0.16, CI, 18);
  b.box(0.55, 0.86, -5.12, 0.34, 0.3, 0.4, PO).rod([-0.5, 0.86, -5.0], [-0.5, 0.86, -5.3], 0.12, OC, 14);
  for (const e of [-1, 1]) { const z = e * CEL; b.box(0, 1.02, z, 2.88, 0.32, 0.1, SV); for (const s of [-1, 1]) { b.rod([s * 0.875, 1.035, z], [s * 0.875, 1.035, e * 9.8], 0.11, S2, 16).box(s * 0.875, 1.035, e * 9.84, 0.46, 0.36, 0.06, OR).box(s * 0.875, 1.035, e * 9.872, 0.2, 0.14, 0.004, 0x3b4043).box(s * 0.875, 1.035, z + e * 0.06, 0.34, 0.32, 0.06, S2); b.rod([s * 1.36, 1.1, z - e * 0.08], [s * 1.36, 1.95, z - e * 0.08], 0.02, ZT, 8); }
    b.box(0, 1.02, z + e * 0.05, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * 9.91], 0.045, DK, 8).rod([0, 1.0, e * 9.86], [0, 0.6, e * 9.83], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 0.98, z], [x * 0.95, 0.6, e * 9.69], 0.026, DK, 6);
    { const x = -e * 1.2, q = z + e * 0.1; b.box(x, 0.5, q, 0.36, 0.03, 0.3, S3); for (const k of [-0.14, 0.14]) b.rod([x + k, 0.5, q], [x + k, 0.92, z], 0.02, S3, 6); b.rod([e * 1.1, 0.78, z + e * 0.02], [e * 1.1, 0.78, z + e * 0.16], 0.016, ZT, 6).rod([e * 1.1, 0.78, z + e * 0.16], [e * 0.7, 0.78, z + e * 0.16], 0.016, ZT, 6); } }
  return b;
}
/** trojnápravový náves položený v koši; ch = chladiarenský (biely, s agregátom na čele), inak plachtový. Kolesá stoja vo výške ZLAB, spodok korby je 1,48 m nad koľajnicou */
function naves(b, ch) {
  const y0 = 1.48, y1 = 3.82, z1 = 7.72, z0 = -5.88, zc = (z0 + z1) / 2, l = z1 - z0, W = 1.24, F = ch ? 0xeef0ee : 0x2c5f9e, F2 = ch ? 0xd9dcda : 0x244f86, RA = ch ? 0x3a3e41 : 0x8a2f28, HL = 0xb9bdbb;
  // rám: dva nosníky, vpredu nízke, vzadu vyššie; priečky, čap
  for (const s of [-1, 1]) { hranol(b, s * 0.4, s * 0.54, [[z0 + 0.15, 0.98], [3.6, 0.98], [4.9, 1.34], [z1 - 0.3, 1.34], [z1 - 0.3, y0], [z0 + 0.15, y0]], RA); }
  for (let z = z0 + 0.5; z < z1 - 0.3; z += 0.85) b.box(0, y0 - 0.05, z, 2.4, 0.08, 0.07, RA); b.box(0, 1.5, CAP, 1.2, 0.04, 1.2, DK);
  // nápravy s dvojicou plášťov
  for (const z of [-0.29, -1.6, -2.91]) { b.rod([-0.95, ZLAB + 0.5, z], [0.95, ZLAB + 0.5, z], 0.075, DK, 10); for (const s of [-1, 1]) { b.rod([s * 0.83, ZLAB + 0.5, z], [s * 1.21, ZLAB + 0.5, z], 0.5, CI, 26).rod([s * 1.21, ZLAB + 0.5, z], [s * 1.214, ZLAB + 0.5, z], 0.31, 0xc3c7c8, 20).rod([s * 1.2, ZLAB + 0.5, z], [s * 1.225, ZLAB + 0.5, z], 0.12, 0x5b6063, 14); b.box(s * 0.5, ZLAB + 0.72, z + 0.2, 0.1, 0.14, 0.7, DK).box(s * 1.02, 1.4, z, 0.4, 0.03, 1.1, CI); } }
  // sklopené nohy, bočné zábrany, nádrž na vzduch, paletový kôš
  for (const s of [-1, 1]) { b.box(s * 0.72, 1.24, 4.35, 0.14, 0.46, 0.14, HL).box(s * 0.72, 1.0, 4.35, 0.26, 0.03, 0.26, HL); for (const y of [1.2, 1.36]) b.box(s * 1.22, y, 1.9, 0.03, 0.08, 3.4, HL); for (const z of [0.6, 1.9, 3.2]) b.box(s * 1.18, 1.32, z, 0.04, 0.34, 0.06, HL); } b.box(0, 1.2, 2.2, 1.7, 0.36, 1.6, 0x4a4e50).rod([-0.3, 1.2, 3.35], [0.5, 1.2, 3.35], 0.13, 0x5b6063, 14);
  // korba
  if (ch) { b.box(0, (y0 + y1) / 2, zc, 2 * W, y1 - y0, l, F); for (const s of [-1, 1]) { for (const y of [y0 + 0.04, y1 - 0.03]) b.box(s * (W + 0.004), y, zc, 0.02, 0.084, l, HL); for (let i = 1; i < 11; i++) b.box(s * (W + 0.001), (y0 + y1) / 2, z0 + i * l / 11, 0.004, y1 - y0 - 0.2, 0.014, F2); b.box(s * (W + 0.003), y0 + 0.62, zc, 0.004, 0.16, l - 0.6, 0x2f8a5b).box(s * (W + 0.004), y0 + 0.5, zc, 0.004, 0.05, l - 0.6, 0x7fc49a); }
    b.box(0, y1 - 0.72, z1 + 0.17, 1.9, 1.2, 0.34, 0xe3e6e4).box(0, y1 - 0.42, z1 + 0.35, 1.6, 0.36, 0.02, 0x2b2f31).box(0, y1 - 1.0, z1 + 0.35, 1.5, 0.3, 0.02, 0x54595b); for (let i = 0; i < 5; i++) b.box(0, y1 - 0.56 + i * 0.07, z1 + 0.362, 1.56, 0.018, 0.012, 0x8d9394); }
  else { b.box(0, (y0 + y1) / 2, zc, 2 * W - 0.05, y1 - y0 - 0.06, l - 0.06, F2); b.box(0, y1 - 0.02, zc, 2 * W, 0.04, l, 0xc9ccc9);
    for (const s of [-1, 1]) { const n = 45, p = (l - 0.24) / n, X = [W - 0.012, W + 0.012]; for (let i = 0; i < n; i++) { const a = z0 + 0.12 + i * p, A = [[s * X[i % 2], y0 + 0.16, a], [s * X[i % 2], y1 - 0.12, a], [s * X[1 - i % 2], y1 - 0.12, a + p], [s * X[1 - i % 2], y0 + 0.16, a + p]]; if (s > 0) b.quad(...A, i % 2 ? F : F2); else b.quad(...A.reverse(), i % 2 ? F : F2); }
      b.box(s * W, y0 + 0.08, zc, 0.05, 0.16, l, HL).box(s * W, y1 - 0.07, zc, 0.05, 0.13, l, HL); for (let i = 0; i < 18; i++) { const z = z0 + 0.5 + i * (l - 1) / 17; b.box(s * (W + 0.018), y0 + 0.24, z, 0.008, 0.36, 0.045, 0xe8e6de).box(s * (W + 0.024), y0 + 0.14, z, 0.02, 0.1, 0.06, DK); } b.box(s * (W + 0.02), y0 + 1.25, zc, 0.006, 0.1, l - 0.5, BI); for (const e of [z0 + 0.05, z1 - 0.05]) b.box(s * (W - 0.01), (y0 + y1) / 2, e, 0.07, y1 - y0, 0.1, HL); } b.box(0, (y0 + y1) / 2, z1 - 0.01, 2 * W - 0.1, y1 - y0 - 0.1, 0.04, HL); }
  // zadné dvere s tyčami, svetlá, nárazník, tabuľky, blatníky
  for (const s of [-1, 1]) { b.box(s * 0.6, (y0 + y1) / 2, z0 - 0.012, 1.16, y1 - y0 - 0.12, 0.03, ch ? F : HL); for (const x of [0.28, 0.86]) { b.rod([s * x, y0 + 0.05, z0 - 0.05], [s * x, y1 - 0.08, z0 - 0.05], 0.016, 0x7d8387, 7); b.box(s * x, y0 + 0.55, z0 - 0.055, 0.2, 0.05, 0.02, 0x7d8387); } for (let i = 0; i < 4; i++) b.box(s * 1.2, y0 + 0.3 + i * 0.58, z0 - 0.03, 0.09, 0.09, 0.05, DK); b.box(s * 0.9, 1.22, z0 + 0.02, 0.52, 0.16, 0.07, 0xb8201a).box(s * 1.1, 1.22, z0 - 0.018, 0.1, 0.12, 0.01, OR).box(s * 0.8, 1.42, z0 - 0.03, 0.5, 0.1, 0.01, ZT); b.box(s * 0.98, 0.72, -3.55, 0.42, 0.5, 0.02, CI); }
  b.box(0, 1.0, z0 + 0.1, 2.36, 0.11, 0.09, HL).box(0, 1.22, z0 - 0.0, 0.52, 0.11, 0.02, BI);
}
const urob = (ch) => () => { const b = voz(), nk = (b.nk = new Builder()); naves(nk, ch); nk.casti = [nk.p.length / 3]; return b; };
const TX = (c) => [[`31 56 4506 ${c}   Sdgnss`, 0.12, 1.06, 7.6, '#23282b', 1.446], ['19,74 m   26,5 t', 0.09, 1.0, -7.6, '#23282b', 1.446]];
export const SDGNSS = {
  SDG: { ...V('SDG', 'Košový vozeň s plachtovým návesom', 'Sdgnss', 19.74, 7.1, 59500, urob(0)), podv: () => y25(), texty: TX('012-2') },
  SDC: { ...V('SDC', 'Košový vozeň s chladiarenským návesom', 'Sdgnss', 19.74, 7.1, 61500, urob(1)), podv: () => y25(), texty: TX('027-0') },
};
export const NAVES = STRED;
