// MUV 69: dvojnápravový motorový vozík na údržbu trate. Vlastný model podľa rozmerov a fotografií skutočných vozíkov (dĺžka 6,76 m, rázvor 4,2 m, výška 2,9 m).
// Nemá nárazníky, vo vlaku je zavesený na tuhej tyči, preto je dĺžka v súprave o tyče väčšia.
import * as THREE from 'three';
import { Builder } from '../../build.js';

const CI = 0x1f2224, SV = 0xb9bdbb, D = 6.76, YP = 1.12, Z0 = 0.52, Z1 = 3.22, X = 1.14, YO = 1.98, YH = 2.66, ZS = 3.08; // kabína: zadná stena, čelo, bok, spodok a vrch okien, čelo hore
export const DLZKA_MUV = 7.9;
const os2 = (b, a, c, d, e, col) => { b.quad(a, c, d, e, col); b.quad(e, d, c, a, col); };
/** rám s plošinou a spodkom; prives = bez kabíny a pohonu */
export function ramMuv(b, { ramF, plosF, pruhy }, prives) {
  const K = D / 2;
  // rám, plošina s plechmi, tyče spriahadla, spodok
  for (const s of [-1, 1]) { b.box(s * 1.2, 0.98, 0, 0.1, 0.24, D, ramF).box(s * 0.62, 0.86, 0, 0.1, 0.2, D - 0.3, CI); for (const z of [-2.1, 2.1]) { b.box(s * 0.98, 0.52, z, 0.2, 0.26, 0.28, 0x2d3234).rod([s * 1.08, 0.48, z], [s * 1.12, 0.48, z], 0.09, 0x8a8f91, 12); for (let i = 0; i < 5; i++) b.box(s * 0.98, 0.68 + i * 0.022, z, 0.09, 0.02, 1.15 - i * 0.2, i % 2 ? 0x3a3e40 : 0x2b2e30); for (const e of [-1, 1]) b.rod([s * 0.98, 0.7, z + e * 0.55], [s * 0.98, 0.88, z + e * 0.6], 0.025, CI, 6); } }
  for (const e of [-1, 1]) { b.box(0, 0.98, e * (K - 0.05), 2.5, 0.24, 0.1, ramF).box(0, 0.92, e * (K + 0.02), 0.34, 0.2, 0.08, CI).rod([0, 0.95, e * K], [0, 0.97, e * (DLZKA_MUV / 2 + 0.02)], 0.04, 0x3a3e40, 10).rod([-0.09, 0.95, e * (K + 0.07)], [0.09, 0.95, e * (K + 0.07)], 0.03, 0xc4261d, 8); for (const s of [-1, 1]) { b.box(s * 0.55, 1.0, e * (K + 0.012), 0.24, 0.12, 0.03, CI); b.rod([s * 0.3, 0.94, e * (K + 0.02)], [s * 0.16, 0.78, e * (K + 0.06)], 0.014, 0x8d9294, 6).rod([s * 0.16, 0.78, e * (K + 0.06)], [0, 0.74, e * (K + 0.07)], 0.014, 0x8d9294, 6); } }
  b.box(0, YP - 0.02, (Z0 - K) / 2 + 0.004, 2.484, 0.05, K + Z0 - 0.008, plosF).box(0, YP - 0.04, (Z0 + K) / 2 - 0.002, 2.484, 0.03, K - Z0 - 0.012, 0x33383a); for (const z of [-2.1, -0.8]) b.box(0, YP + 0.008, z, 2.46, 0.004, 0.018, CI); b.box(0, YP + 0.008, -1.5, 0.018, 0.004, 3.7, CI); for (const s of [-1, 1]) for (const z of [-2.75, -1.45, -0.15]) b.box(s * 1.255, 0.98, z, 0.03, 0.14, 0.1, CI);
  if (pruhy) for (const s of [-1, 1]) for (const [z0, z1] of [[-3.2, -1.7], [-1.2, 0.3], [0.9, 2.4]]) b.box(s * 1.252, 1.0, (z0 + z1) / 2, 0.012, 0.05, z1 - z0, 0xe3c02c); if (pruhy) for (const e of [-1, 1]) for (const s of [-1, 1]) b.geo(new THREE.BoxGeometry(0.5, 0.06, 0.012), 0xe3c02c, new THREE.Matrix4().makeRotationZ(s * 0.35).setPosition(s * 0.92, 0.99, e * (K + 0.004)));
  if (prives) { b.box(0, YP - 0.02, (Z0 + K) / 2 - 0.002, 2.49, 0.05, K - Z0 - 0.002, plosF); for (const s of [-1, 1]) for (const z of [-3.1, 0, 3.1]) b.box(s * 1.2, YP + 0.2, z, 0.07, 0.42, 0.07, ramF); return; }
  b.box(0.1, 0.72, 0.5, 0.7, 0.34, 1.4, 0x33383a).rod([0.1, 0.5, 0.5], [0.1, 0.5, 2.0], 0.05, 0x55595b, 10).box(-0.72, 0.78, -0.4, 0.4, 0.3, 0.9, 0x3a4043).rod([0.75, 0.76, -1.2], [0.75, 0.76, -0.2], 0.14, 0x4a5053, 14).rod([-0.9, 0.55, 1.2], [-0.9, 0.55, 1.9], 0.05, 0x5a3a2a, 8);
}
function kabinaMuv(b, sk, { telo, hore, stier }) {
  // kabína: plné spodné steny, stĺpiky, nadokenný pás, strecha s okapom
  const pas = (y0, y1, col) => { for (const s of [-1, 1]) { const zt = (y) => (y <= YO ? Z1 : Z1 + (ZS - Z1) * (y - YO) / (YH - YO)); os2(b, [s * X, y0, Z0], [s * X, y0, zt(y0)], [s * X, y1, zt(y1)], [s * X, y1, Z0], col); } };
  const celo = (x0, x1, y0, y1, col, o = 0) => { const z = (y) => (y <= YO ? Z1 : Z1 + (ZS - Z1) * (y - YO) / (YH - YO)) + o; os2(b, [x0, y0, z(y0)], [x1, y0, z(y0)], [x1, y1, z(y1)], [x0, y1, z(y1)], col); };
  pas(YP - 0.02, YO, telo); celo(-X, X, YP - 0.02, YO, telo); pas(YH, 2.8, hore); celo(-X, X, YH, 2.8, hore); os2(b, [-X, YP - 0.02, Z0], [X, YP - 0.02, Z0], [X, YO, Z0], [-X, YO, Z0], telo); os2(b, [-X, YH, Z0], [X, YH, Z0], [X, 2.8, Z0], [-X, 2.8, Z0], hore);
  for (const s of [-1, 1]) { for (const [z, w] of [[Z0 + 0.05, 0.1], [1.42, 0.12], [2.32, 0.09]]) b.box(s * (X - 0.01), (YO + YH) / 2, z, 0.05, YH - YO, w, hore); b.box(s * (X - 0.02), (YO + YH) / 2, (Z1 + ZS) / 2 - 0.07, 0.06, 0.72, 0.09, hore, 0, -0.203); b.box(s * 0.02, (YO + YH) / 2, (Z1 + ZS) / 2 - 0.03, 0.06, 0.72, 0.06, hore, 0, -0.203).box(s * 0.04, (YO + YH) / 2, Z0, 0.1, YH - YO, 0.05, hore); b.box(s * (X + 0.005), YO, (Z0 + Z1) / 2, 0.02, 0.03, Z1 - Z0, hore); }
  b.box(0, YO, Z1 + 0.005, 2 * X, 0.03, 0.02, hore).box(0, 2.83, (Z0 + ZS) / 2, 2.42, 0.06, ZS - Z0 + 0.22, hore).box(0, 2.865, (Z0 + ZS) / 2, 2.2, 0.03, ZS - Z0, SV);
  // sklá s gumou
  const okno = (P) => { sk.quad(...P, 0xffffff); for (let i = 0; i < 4; i++) b.rod(P[i], P[(i + 1) % 4], 0.014, CI, 5); }, zc = (y) => Z1 + (ZS - Z1) * (y - YO) / (YH - YO) + 0.004;
  for (const s of [-1, 1]) { const [y0, y1] = [YO + 0.04, YH - 0.03]; for (const [a, c] of [[Z0 + 0.12, 1.34], [1.5, 2.26], [2.39, 2.98]]) okno([[s * X, y0, a], [s * X, y0, c + (c > 2.9 ? 0.1 : 0)], [s * X, y1, c], [s * X, y1, a]]); okno([[s * 0.07, y0, zc(y0)], [s * 1.06, y0, zc(y0)], [s * 1.06, y1, zc(y1)], [s * 0.07, y1, zc(y1)]]); okno([[s * 0.11, y0, Z0 - 0.03], [s * 1.02, y0, Z0 - 0.03], [s * 1.02, y1, Z0 - 0.03], [s * 0.11, y1, Z0 - 0.03]]);
    if (!stier) b.rod([s * 0.62, YH, zc(YH) + 0.03], [s * 0.42, YO + 0.2, zc(YO + 0.2) + 0.03], 0.011, CI, 5);
    // dvere, madlo, stupienok
    for (const z of [1.44, 2.32]) b.box(s * (X + 0.0045), 1.95, z, 0.015, 1.6, 0.016, CI); b.box(s * (X + 0.02), 1.85, 1.56, 0.03, 0.03, 0.12, SV).rod([s * (X + 0.05), 1.5, 2.4], [s * (X + 0.05), 2.4, 2.4], 0.012, SV, 7).box(s * 1.24, 0.62, 1.88, 0.2, 0.03, 0.5, 0x3a3e40).box(s * 1.24, 0.76, 1.66, 0.02, 0.28, 0.02, 0x3a3e40).box(s * 1.24, 0.76, 2.1, 0.02, 0.28, 0.02, 0x3a3e40);
    // reflektory a červené svetlá na streche vpredu aj vzadu
    b.rod([s * 0.98, 2.86, ZS], [s * 0.98, 2.98, ZS], 0.015, CI, 6).rod([s * 0.98, 3.02, ZS - 0.05], [s * 0.98, 3.02, ZS + 0.06], 0.085, SV, 18).rod([s * 0.98, 3.02, ZS + 0.06], [s * 0.98, 3.02, ZS + 0.066], 0.072, 0xfbf6e2, 18).rod([s * 0.78, 2.94, ZS - 0.02], [s * 0.78, 2.94, ZS + 0.05], 0.05, 0xb3221a, 14); b.rod([s * 0.98, 2.95, Z0 + 0.04], [s * 0.98, 2.95, Z0 - 0.06], 0.075, SV, 16).rod([s * 0.98, 2.95, Z0 - 0.06], [s * 0.98, 2.95, Z0 - 0.066], 0.062, 0xfbf6e2, 16); }
  b.rod([0, 2.86, 2.2], [0, 3.02, 2.2], 0.07, 0x55595b, 12).rod([0, 3.0, 2.2], [0, 3.13, 2.2], 0.06, 0xe2661a, 12);
  // chladič v skrinke na čele
  b.box(0, 1.5, Z1 + 0.06, 0.74, 0.74, 0.14, telo).box(0, 1.89, Z1 + 0.08, 0.82, 0.05, 0.2, telo).box(0, 1.49, Z1 + 0.132, 0.6, 0.6, 0.01, 0x2a2523); for (let i = 0; i < 11; i++) b.box(-0.27 + i * 0.054, 1.49, Z1 + 0.14, 0.008, 0.6, 0.006, 0x8d8a80).box(0, 1.22 + i * 0.054, Z1 + 0.14, 0.6, 0.008, 0.006, 0x8d8a80); b.rod([0, 1.32, Z1 + 0.13], [0, 1.32, Z1 + 0.18], 0.1, SV, 18).rod([0, 1.32, Z1 + 0.18], [0, 1.32, Z1 + 0.186], 0.085, 0xfbf6e2, 18);
  // vnútro viditeľné cez sklá: kapota motora, dva pulty, sedadlá
  b.box(0, YP + 0.01, (Z0 + Z1) / 2, 2.2, 0.02, Z1 - Z0 - 0.06, 0x3a3836).box(0, 1.44, 2.2, 0.84, 0.66, 1.84, 0x7d7c74); for (const e of [1, -1]) { const z = (v) => 1.87 + e * v; b.box(-e * 0.7, 1.82, z(1.12), 0.8, 0.28, 0.3, 0x8b8a80).box(-e * 0.78, 1.52, z(0.42), 0.46, 0.12, 0.42, 0x4a4540).box(-e * 0.78, 1.84, z(0.17), 0.46, 0.56, 0.08, 0x4a4540).box(-e * 0.78, 1.3, z(0.42), 0.3, 0.34, 0.3, CI).box(e * 0.72, 1.52, z(0.75), 0.6, 0.12, 0.5, 0x5a2a2c); }
}
function nadstavba(b, { ramF, ruka }) {
  if (ruka) { // hydraulická ruka za kabínou, zložená nad plošinou, s podperami
    const ZL = 0xe8b81c, z = 0.12; b.box(0, YP + 0.1, z, 2.44, 0.2, 0.5, ramF).box(0, YP + 0.32, z, 0.9, 0.28, 0.4, ZL).rod([0, YP + 0.2, z], [0, 2.55, z], 0.13, ZL, 18).rod([-0.75, YP + 0.42, z - 0.05], [0.75, YP + 0.42, z - 0.05], 0.07, ZL, 14); for (const s of [-1, 1]) b.box(s * 1.16, 1.0, z, 0.15, 0.95, 0.17, ZL).rod([s * 1.16, 0.3, z], [s * 1.16, 0.6, z], 0.045, SV, 10).box(s * 1.16, 0.29, z, 0.24, 0.03, 0.24, CI);
    b.geo(new THREE.BoxGeometry(1.25, 0.2, 0.2), ZL, new THREE.Matrix4().makeRotationZ(-0.1).setPosition(0.5, 2.82, z - 0.06)).geo(new THREE.BoxGeometry(0.17, 1.6, 0.17), ZL, new THREE.Matrix4().makeRotationZ(0.09).setPosition(1.08, 2.0, z - 0.06)); for (let i = 0; i < 6; i++) b.geo(new THREE.BoxGeometry(0.178, 0.1, 0.178), CI, new THREE.Matrix4().makeRotationZ(0.45).setPosition(1.02 + i * 0.022, 2.6 - i * 0.24, z - 0.06)); b.rod([0.12, 2.3, z - 0.18], [0.78, 2.7, z - 0.18], 0.045, SV, 10).rod([0.1, 2.25, z - 0.18], [0.4, 2.44, z - 0.18], 0.065, ZL, 12); for (let i = 0; i < 4; i++) b.rod([-0.42 + i * 0.09, YP + 0.46, z - 0.22], [-0.44 + i * 0.09, YP + 0.72, z - 0.26], 0.012, CI, 6).rod([-0.44 + i * 0.09, YP + 0.7, z - 0.26], [-0.44 + i * 0.09, YP + 0.75, z - 0.265], 0.02, 0xc4261d, 8); b.rod([1.13, 1.2, z - 0.06], [1.13, 1.05, z - 0.3], 0.03, CI, 8); }
  else { b.box(0.62, YP + 0.17, -0.2, 0.8, 0.32, 0.5, 0x2b62a0).box(0.62, YP + 0.34, -0.2, 0.84, 0.03, 0.54, 0x24508a); for (let i = 0; i < 4; i++) b.box(-0.75 + i * 0.24, YP + 0.09, -1.7, 0.2, 0.16, 2.3, i % 2 ? 0x8a6a46 : 0x7a5b3a); b.rod([0.7, YP + 0.06, -2.9], [0.75, YP + 0.06, -1.1], 0.025, 0xa8834f, 8).rod([0.9, YP + 0.06, -2.9], [0.88, YP + 0.06, -1.1], 0.025, 0xa8834f, 8); }
}
/** celý vozík; kabína je na konci +z */
export function vozik(f) { const b = new Builder(), sk = new Builder(); ramMuv(b, f); kabinaMuv(b, sk, f); nadstavba(b, f); return { telo: b.build(), sklo: sk.build() }; }
/** len to, čo vidno z kabíny: plošina s nákladom alebo rukou */
export const zadok = (b, f) => { ramMuv(b, f); nadstavba(b, f); };
export const FARBY_MUV = { cerveny: { telo: 0xc01f24, hore: 0xe9e8e2, ramF: 0x232628, plosF: 0x7a6a58, pruhy: true }, zlty: { telo: 0xdf9a1e, hore: 0xdf9a1f, ramF: 0xd8551f, plosF: 0x86725c, ruka: true } };
export const textyMuv = (cislo, farba) => [['ŽSR', 0.17, 1.78, 0.98, farba, 1.152], [cislo, 0.13, 1.5, 0.98, farba, 1.152], ['MTH', 0.13, 0.97, 3.1, '#f0e6cc', 1.262], ['7,48 t   6,76 m', 0.09, 0.93, -0.45, '#f0e6cc', 1.262]];

// ---------------------------------------------------------------- prívesné vozíky za MUV
const PR = { ramF: 0x2b2e30, plosF: 0x7a6a58, pruhy: true }, ZL = 0xe9b21a;
function kolajnice(b) { for (let v = 0; v < 2; v++) for (let i = 0; i < 4; i++) { const x = -0.95 + i * 0.22, y = YP + 0.14 + v * 0.2; b.box(x, y, 0, 0.13, 0.03, 6.1, 0x6e3f28).box(x, y + 0.08, 0, 0.03, 0.12, 6.1, 0x6e3f28).box(x, y + 0.15, 0, 0.07, 0.04, 6.1, 0x9a8f86); } for (const z of [-2.2, 0, 2.2]) b.box(-0.6, YP + 0.05, z, 1.0, 0.1, 0.12, 0x7a5b3a); for (const z of [-2, 0, 2]) for (let v = 0; v < 3; v++) for (let i = 0; i < 4; i++) b.box(0.62, YP + 0.1 + v * 0.17, z - 0.48 + i * 0.32, 0.9, 0.15, 0.24, (v + i) % 3 ? 0x7a5b3a : 0x6b4e30); }
function strk(b) { for (const s of [-1, 1]) b.box(s * 1.2, YP + 0.3, 0, 0.05, 0.6, 6.4, ZL).box(0, YP + 0.3, s * 3.2, 2.4, 0.6, 0.05, ZL); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) b.box(s * 1.24, YP + 0.3, -3 + i, 0.05, 0.6, 0.07, 0xb98a12); const h = (x, z) => YP + 0.42 + 0.34 * (1 - (x / 1.18) ** 2) * (0.75 + 0.25 * Math.sin(z * 2.1)) * Math.min(1, (3.2 - Math.abs(z)) * 1.6) + Math.sin(x * 23 + z * 17) * 0.03; for (let i = 0; i < 8; i++) for (let j = 0; j < 20; j++) { const x = (k) => -1.18 + k * 0.295, z = (k) => -3.18 + k * 0.318, q = (u, v) => [x(u), h(x(u), z(v)), z(v)]; b.quad(q(i, j), q(i, j + 1), q(i + 1, j + 1), q(i + 1, j), [0x9a958c, 0x8b867d, 0xa8a399][(i * 7 + j * 5) % 3]); } }
function rebrik(b) { b.box(0, YP + 0.5, -1.9, 1.7, 0.9, 1.7, 0x2b62a0).box(0, YP + 0.97, -1.9, 1.76, 0.04, 1.76, 0x24508a); for (const s of [-1, 1]) { for (const z of [0.2, 2.6]) b.rod([s * 0.75, YP, z], [s * 0.45, 3.1, 1.4], 0.04, ZL, 8); b.rod([s * 0.75, YP + 0.9, 0.62], [s * 0.75, YP + 0.9, 2.18], 0.025, ZL, 6); for (const y of [3.62, 4.0]) b.rod([s * 0.85, y, 0.5], [s * 0.85, y, 2.3], 0.022, ZL, 6); for (const z of [0.5, 1.4, 2.3]) b.rod([s * 0.85, 3.14, z], [s * 0.85, 4.0, z], 0.022, ZL, 6); } b.box(0, 3.12, 1.4, 1.8, 0.07, 1.9, 0xe2661a); for (const z of [0.5, 2.3]) for (const y of [3.62, 4.0]) b.rod([-0.85, y, z], [0.85, y, z], 0.022, ZL, 6); for (let i = 0; i < 8; i++) b.rod([-0.3, YP + 0.2 + i * 0.25, 2.72 - i * 0.13], [0.3, YP + 0.2 + i * 0.25, 2.72 - i * 0.13], 0.018, 0xb9bdbb, 6); }
function naradie(b) { b.box(-0.55, YP + 0.35, -2.2, 1.0, 0.65, 1.3, 0x2f7a4a).box(-0.55, YP + 0.69, -2.2, 1.04, 0.04, 1.34, 0x24603a).box(0.6, YP + 0.3, -2.1, 0.8, 0.55, 1.0, 0xd8551f).rod([0.6, YP + 0.62, -2.3], [0.6, YP + 0.95, -2.3], 0.04, 0x3a3e40, 8); for (let i = 0; i < 4; i++) b.rod([-0.8 + i * 0.42, YP + 0.16, -0.6], [-0.8 + i * 0.42, YP + 0.16, 2.8], 0.13 - i * 0.015, 0x55595b, 12); for (const x of [-0.95, 0.95]) b.box(x, YP + 0.12, 1.1, 0.1, 0.22, 3.2, 0x7a5b3a); b.rod([0.2, YP + 0.5, 0.4], [0.2, YP + 0.5, 0.95], 0.3, 0x17191a, 18).box(0.2, YP + 0.32, 0.68, 0.5, 0.3, 0.7, ZL); }
const PRIVES = (id, nazov, mass, f) => ({ id, nazov, napis: ['', 'príves'], nakl: true, servis: true, naprava: true, obsad: 0, roz: { len: DLZKA_MUV, bogie: 2.1, wheel: 0.46, mass }, texty: [['ŽSR  PRÍVES', 0.09, 0.93, -0.45, '#f0e6cc', 1.262]], exterier: () => { const b = new Builder(); ramMuv(b, PR, true); f(b); return { telo: b.build() }; } });
const MUV = (id, nazov, cislo, farba, f) => ({ id, nazov, napis: ['', 'MUV 69'], nakl: true, servis: true, naprava: true, obsad: 0, roz: { len: DLZKA_MUV, bogie: 2.1, wheel: 0.46, mass: 8400, bv: 6.3 }, texty: textyMuv(cislo, farba), exterier: () => vozik(f) });
export const VOZIKY = {
  UMU: MUV('UMU', 'Motorový vozík MUV 69 (zavesený)', 'MUV 69-905', '#f4f2ea', FARBY_MUV.cerveny),
  UMH: MUV('UMH', 'Motorový vozík MUV 69 s rukou (zavesený)', 'MUV 69-1248', '#26282a', FARBY_MUV.zlty),
  UPK: PRIVES('UPK', 'Prívesný vozík s koľajnicami a podvalmi', 13000, kolajnice), UPP: PRIVES('UPP', 'Prívesný vozík s plošinou na trolej', 6500, rebrik), UPS: PRIVES('UPS', 'Prívesný vozík so štrkom', 14000, strk), UPN: PRIVES('UPN', 'Prívesný vozík s náradím', 7000, naradie),
};
/** súpravy pre servisné misie, ťahá ich MUV 69; poradie: oprava koľaje, trakčné vedenie, podbíjanie, kontrola */
export const SUPRAVY_MUV = [
  { id: 'muvoprava', nazov: 'MUV: koľajnice a náradie, 2 prívesy', voz: ['UPN', 'UPK'] },
  { id: 'muvtrolej', nazov: 'MUV: plošina na trolej, 1 príves', voz: ['UPP'] },
  { id: 'muvstrk', nazov: 'MUV: štrk a náradie, 2 prívesy', voz: ['UPN', 'UPS'] },
  { id: 'muvkontrola', nazov: 'MUV: kontrola trate, 1 príves', voz: ['UPN'] },
];
