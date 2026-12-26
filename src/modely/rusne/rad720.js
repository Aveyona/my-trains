// Rad 720 „Malý Hektor“ (ČKD Praha, T 435.0, 1958–1961): menší kapotový posunovací rušeň s vysokou kapotou a kabínou na konci. Vlastný model podľa rozmerov a fotografií skutočných rušňov.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { plocha, lano } from './plast.js';
import { podvozok } from './rad75x.js';
import { stanoviste, B as S } from './rad721.js';
import { CI, CH, AL, F, kapota, zaluzia, zabradlie, spodok, pisar, kabinaVonku, zloz, reflektor, vnutro, kruznica } from './kapota.js';

const L = 5.6, Y = 1.6, H = 0.81, ZN = 4.98, PIV = 3.15; // polovica rámu, výška ochodze, polovica šírky kapoty, čelo kapoty, otočný čap
const P = [[H, Y], [H, 3.68], [0.77, 3.84], [0.64, 3.95], [0, 4.0]], PAS = [2.2, 2.34], HB = 3.46;
const KAB = { vmax: 60, pristr: 0.45, os: -3.9, HK: 1.05, X: 1.47, H, YS: 3.36, YT: 3.6, plne: -1, pasy: PAS, okna: { bok: [[-4.62, -3.22, 2.7, 3.24, 0.05, 1]], celo: [[0.9, 1.37, 2.68, 3.24]], plne: [[-1.34, -0.46, 2.7, 3.24], [-0.24, 0.24, 2.66, 3.24], [0.46, 1.34, 2.7, 3.24]] }, celo: [[0.48, 1.32, 2.7, 3.24], [0.9, 1.37, 2.68, 3.24]] };
const plosina = (b, z, ZA) => { const e = Math.sign(z); for (const s of [-1, 1]) lano(b, [[1.42, 1.3, 5.44], [1.42, 2.42, 5.44], [1.4, 2.5, 5.46], [1.32, 2.52, 5.48], [0.02, 2.52, 5.48]].map(([x, y, q]) => [s * x, y, e * q]), 0.018, ZA, 9); b.rod([-1.4, 2.06, e * 5.47], [1.4, 2.06, e * 5.47], 0.015, ZA, 8); for (const x of [-0.5, 0.5]) b.rod([x, Y, e * 5.48], [x, 2.52, e * 5.48], 0.015, ZA, 8); };

function kapoty(b, f) {
  const { HO, PA, ZA, HN } = f, zk = KAB.os + KAB.HK, X = H + 0.004, SK = 0x123c2c, farba = (y) => (y > HB || (y > PAS[0] && y < PAS[1]) ? PA : HO);
  kapota(b, P, zk, ZN, [...PAS, HB], farba, [0, 1]);
  for (const s of [-1, 1]) {
    // zelený pruh v bielej hornej časti pri čele, tabuľka so starým číslom
    b.box(s * (H + 0.002), 3.6, 4.0, 0.012, 0.1, 1.9, HO); b.box(s * (H + 0.01), 3.62, 4.05, 0.012, 0.17, 0.62, 0x17191a).box(s * (H + 0.014), 3.62, 4.05, 0.012, 0.145, 0.595, 0xe9eae6);
    // dvierka motora s malými žalúziami hore, kľučky, škáry
    const D = [-2.68, -2.06, -1.44, -0.82, -0.2, 0.42, 1.04, 1.66, 2.28]; for (const z of [...D, 2.6, 4.42]) for (const [y0, y1] of [[Y + 0.05, 2.18], [2.36, 3.42]]) b.box(s * X, (y0 + y1) / 2, z, 0.006, y1 - y0, 0.012, SK); for (const y of [Y + 0.05, 3.42]) b.box(s * X, y, -0.04, 0.006, 0.012, 5.2, SK);
    for (let i = 1; i < D.length; i++) { const z = (D[i] + D[i - 1]) / 2; for (const k of [-0.14, 0.14]) zaluzia(b, s, H, z + k - 0.1, z + k + 0.1, 2.98, 3.36, () => HN, 0.045); lano(b, [[0, 2.56], [0.045, 2.58], [0.045, 2.72], [0, 2.74]].map(([o, y]) => [s * (X + o), y, D[i] - 0.06]), 0.01, AL, 6); if (i % 3 === 1) zaluzia(b, s, H, z - 0.12, z + 0.12, 1.74, 2.1, () => HN, 0.05); }
    // veľké žalúzie chladiča v farbe kapoty a mriežka pri čele
    for (const [a, c] of [[2.7, 3.46], [3.56, 4.32]]) zaluzia(b, s, H, a, c, 2.42, 3.4, farba, 0.075); zaluzia(b, s, H, 4.5, 4.84, 1.72, 2.62, () => HN, 0.05); b.rod([s * H, 2.98, 4.68], [s * (H + 0.012), 2.98, 4.68], 0.13, 0xe9eae6, 26).rod([s * H, 2.98, 4.68], [s * (H + 0.016), 2.98, 4.68], 0.11, 0xb3261f, 26).rod([s * H, 2.98, 4.68], [s * (H + 0.02), 2.98, 4.68], 0.07, 0xe9eae6, 22);
    zabradlie(b, s, zk + 0.14, 4.6, 6, Y, 2.52, 1.42, ZA); lano(b, [[1.42, 2.52, 4.6], [1.42, 2.46, 4.7], [1.42, 1.35, 4.7]].map(([x, y, z]) => [s * x, y, z]), 0.017, ZA, 8);
  }
  plosina(b, 1, ZA);
}

function exterier(M) {
  const b = new Builder(), sk = new Builder(), { HO, PA, KS, RAM, POD, HR, ZA } = M.f, { os, HK, X, YS } = KAB, zp = os - HK, zk = os + HK, SK = 0x123c2c;
  spodok(b, { L, LB: M.spec.len / 2, Y, y0: 1.2, RAM, HR, pruhy: [0xe0a51c, 0xb3261f], vys: 1.05 }); kapoty(b, M.f); kabinaVonku(b, sk, KAB, Y, (y) => (y > PAS[0] && y < PAS[1] ? PA : HO), 0x4aa585, 0x2a8a68);
  // strecha kabíny skosená k bokom aj dozadu, s previsom
  { const xo = X + 0.13, z0 = zp - 0.2, z1 = zk + 0.05, zt = zp + 0.62, T = [[0.8, 3.86], [0.62, 3.95], [0, 4.0]], c = [0, 2.6, os], y0 = YS - 0.03, Q = (q, n = c) => plocha(b, q, KS, n); for (const s of [-1, 1]) { Q([[s * xo, y0, z0], [s * xo, y0, z1], [s * T[0][0], T[0][1], z1], [s * T[0][0], T[0][1], zt]]); for (let k = 1; k < 3; k++) { Q([[s * T[k - 1][0], T[k - 1][1], zt], [s * T[k - 1][0], T[k - 1][1], z1], [s * T[k][0], T[k][1], z1], [s * T[k][0], T[k][1], zt]]); Q([[s * T[k - 1][0], T[k - 1][1], zt], [s * T[k][0], T[k][1], zt], [0, T[0][1], zt]], [0, 3.8, os + 2]); } Q([[0, y0, z0], [s * xo, y0, z0], [s * T[0][0], T[0][1], zt], [0, T[0][1], zt]], [0, 2, os + 2]); Q([[s * xo, y0, z1], [s * T[0][0], T[0][1], z1], [s * T[0][0], y0, z1]], [0, 3, os]);
      b.box(s * (xo - 0.006), y0 - 0.02, (z0 + z1) / 2, 0.025, 0.06, z1 - z0, KS).box(s * (X + 0.035), y0 + 0.002, os, 0.17, 0.012, 2 * HK, KS); } b.box(0, y0 - 0.02, z0 + 0.006, 2 * xo, 0.06, 0.025, KS).box(0, y0 + 0.002, (z0 + zp) / 2 + 0.1, 2 * xo - 0.03, 0.012, 0.46, KS); }
  // zadné čelo kabíny s dverami, svetlá, plošina
  { const z = zp - 0.006; for (const x of [-0.33, 0.33]) b.box(x, 2.45, z, 0.014, 1.64, 0.01, SK); b.box(0, 3.27, z, 0.67, 0.014, 0.01, SK).box(0.24, 2.36, z - 0.015, 0.05, 0.13, 0.03, CI); for (const s of [-1, 1]) { lano(b, [[0.39, 1.9, 0], [0.39, 1.9, 0.06], [0.39, 2.56, 0.06], [0.39, 2.56, 0]].map(([x, y, o]) => [s * x, y, z - o]), 0.012, ZA, 7); reflektor(b, s * 0.98, 1.9, zp, -1, 0.115, HO, 0.05); } plosina(b, -1, ZA); reflektor(b, 0, 3.68, zp - 0.02, -1, 0.19, KS, 0.12); b.box(0, 3.6, zp + 0.14, 0.28, 0.2, 0.42, KS); }
  for (const s of [-1, 1]) { const z = zk + 0.006; for (const x of [0.86, 1.43]) b.box(s * x, 2.45, z, 0.014, 1.64, 0.01, SK); b.box(s * 1.145, 3.27, z, 0.58, 0.014, 0.01, SK).box(s * 0.94, 2.36, z + 0.02, 0.05, 0.13, 0.03, CI); b.box(s * (X + 0.012), 2.0, os, 0.014, 0.17, 0.62, 0xc9cdcc).box(s * (X + 0.015), 2.0, os, 0.014, 0.145, 0.59, M.tab); }
  // čelo kapoty: biele pole rozšírené nahor, hviezda, úzke dvere, svetlá, veľký reflektor
  { const z = ZN + 0.004, N = [[0.3, Y + 0.03], [0.33, 2.3], [0.5, 2.9], [0.79, HB]]; for (let i = 1; i < N.length; i++) { const [[a, y0], [c, y1]] = [N[i - 1], N[i]]; plocha(b, [[-a, y0, z], [a, y0, z], [c, y1, z], [-c, y1, z]], PA, [0, 2.5, 0]); } b.box(0, 3.62, z, 1.56, 0.1, 0.008, HO); for (const s of [-1, 1]) b.box(s * 0.57, 2.05, z, 0.46, 0.07, 0.008, PA); for (const x of [-0.24, 0.24]) b.box(x, 2.36, z + 0.004, 0.012, 1.4, 0.008, 0xa9aaa4); for (const y of [1.66, 3.06]) b.box(0, y, z + 0.004, 0.49, 0.012, 0.008, 0xa9aaa4); lano(b, [[0.17, 2.5, 0], [0.17, 2.5, 0.05], [0.17, 2.7, 0.05], [0.17, 2.7, 0]].map(([x, y, o]) => [x, y, z + o]), 0.01, AL, 6);
    for (const [r, c, o] of [[0.12, 0x8e1a1d, 0.006], [0.1, 0xd42a2e, 0.01]]) { const G = kruznica(10, (a) => a).slice(0, 10).map((a, i) => { const q = i % 2 ? r * 0.42 : r; return [Math.sin(a) * q, 3.26 + Math.cos(a) * q]; }); G.forEach((p, i) => { const n = G[(i + 1) % 10]; plocha(b, [[0, 3.26, z + o], [p[0], p[1], z + o], [n[0], n[1], z + o]], c, [0, 3.26, 0]); }); }
    for (const s of [-1, 1]) reflektor(b, s * 0.6, 1.86, ZN, 1, 0.12, HO, 0.05); reflektor(b, 0, 3.7, ZN - 0.02, 1, 0.21, PA, 0.12); }
  for (const e of [-1, 1]) b.box(0, 1.46, e * (L + 0.008), 0.86, 0.19, 0.02, 0xc9cdcc).box(0, 1.46, e * (L + 0.012), 0.83, 0.165, 0.02, M.tab);
  // strecha kapoty: otvor chladiča, výfuk, poklopy, húkačky, anténa
  b.box(0, 4.0, 3.5, 1.2, 0.09, 1.66, PA).box(0, 4.05, 3.5, 1.08, 0.01, 1.52, 0x121314); for (let k = 0; k < 12; k++) b.box(0, 4.06, 2.82 + k * 0.124, 1.08, 0.012, 0.07, 0x55504c, 0, 0.5); b.rod([-0.34, 3.96, 1.2], [-0.34, 4.12, 1.2], 0.17, 0x2b2825, 24).rod([-0.34, 4.12, 1.2], [-0.34, 4.125, 1.2], 0.14, 0x0c0b0a, 22); for (const z of [-2.0, -0.7, 0.4]) b.box(0, 4.005, z, 0.84, 0.03, 0.95, PA); for (const z of [-2.7, -1.35, 0, 2.4]) for (const s of [-1, 1]) for (let k = 2; k < P.length; k++) b.rod([s * P[k - 1][0], P[k - 1][1] + 0.003, z], [s * P[k][0], P[k][1] + 0.003, z], 0.011, 0xb9bab4, 5);
  for (const e of [-1, 1]) { const x = e * 0.14, z = zk - 0.25; b.rod([x, 3.98, z], [x, 4.12, z], 0.014, CI, 7).geo(new THREE.CylinderGeometry(0.08, 0.026, 0.3, 20, 1, true).rotateX(e * Math.PI / 2), CI, new THREE.Matrix4().makeTranslation(x, 4.12, z + e * 0.1)).rod([x, 4.12, z + e * 0.2], [x, 4.12, z + e * 0.205], 0.065, 0x141516, 16); } b.rod([0.45, 3.9, -3.7], [0.45, 4.3, -3.7], 0.012, 0x2a62a8, 7);
  // rám a palivová nádrž s batériami
  for (const s of [-1, 1]) { for (const z of [-PIV, PIV]) b.rod([s * 1.44, 1.4, z], [s * 1.51, 1.4, z], 0.12, HR, 22); for (const z of [-2.0, 0, 2.0]) b.box(s * 1.495, 1.4, z, 0.014, 0.12, 0.2, HR); b.box(s * 1.08, 0.86, 0, 0.5, 0.6, 1.7, 0x24282a); for (const z of [-0.42, 0.42]) b.box(s * 1.335, 0.86, z, 0.014, 0.5, 0.74, 0x3a3f42); lano(b, [[s * 1.36, 1.16, -4.6], [s * 1.36, 1.16, 4.6]], 0.022, 0x3a3e40, 8); } b.box(0, 0.8, 0, 1.7, 0.6, 1.9, 0x1d2022);
  const R = zloz(b, sk, [{ b: [[0.98, 1.9, zp - 0.066, 0.088], [0, 3.68, zp - 0.156, 0.16]], c: [[0.98, 1.9, zp - 0.066, 0.088]] }, { b: [[0.6, 1.86, ZN + 0.066, 0.093], [0, 3.7, ZN + 0.116, 0.18]], c: [[0.6, 1.86, ZN + 0.066, 0.093]] }]), { napisy, label } = pisar(R.g);
  for (const s of [-1, 1]) { const r = s * Math.PI / 2; label(M.cislo, 0.54, 0.115, s * (X + 0.0235), 2.0, os, r); label('T 435.0145', 0.54, 0.11, s * (H + 0.0215), 3.62, 4.05, r, null, '#17191a'); label('ČKD', 0.13, 0.06, s * (H + 0.0225), 2.98, 4.68, r, null, '#b3261f'); label('12,44 m', 0.42, 0.075, s * 1.5, 1.4, 1.1, r, 'ram'); label('Hmot. 61 t   60 km/h', 1.05, 0.075, s * 1.5, 1.4, -1.0, r, 'ram'); } label(M.cislo, 0.78, 0.14, 0, 1.46, L + 0.0235, 0); label(M.cislo, 0.78, 0.14, 0, 1.46, -L - 0.0235, Math.PI);
  return { body: R.g, head: R.head, bogies: [-1, 1].map(() => podvozok(POD)), lamps: R.lamps, spots: R.spots, napisy, dym: [-0.34, 4.2, 1.2], ziara: { biela: [[-0.6, 1.86, 5.16], [0.6, 1.86, 5.16], [0, 3.7, 5.2]], cervena: [[-0.6, 1.86, 5.16], [0.6, 1.86, 5.16]] } };
}

const C = { dole: 0x2a8a68, hore: 0x4aa585, strop: 0x9fcab8, lem: 0x1f6a50, podl: 0x7a4430, skr: 0x3f9878, skr2: 0x2a8a68, sed: 0x3a3436 };
const PULT = { id: '720', ZE: 0x2a9470, ZE2: 0x1f7a5b, VB: 0x3a9f7c, vb: ['#3a9f7c', ['#43a885', '#339572']], panel: ['#2f8f6c', ['#379975', '#288462']], kotuc: 0xd6352a, hlava: 0xb9bdbb, rucka: 0xb8743a, hi: 80, vmax: 60 };
const f = { HO: 0x1e8059, PA: 0xe9e8de, KS: 0xdfe0d8, RAM: 0x1d2022, HR: 0x2c3032, HN: 0x14402f, ZA: 0xe6dfc4, POD: 0xc22a26 };
const B = { ...S, motor: { ...S.motor, popis: 'Zelené tlačidlo ŠTART pod prepínačmi. Šesťvalec bez turbodúchadla sa ustáli na 300 otáčkach.' }, chlad: { ...S.chlad, popis: 'Prepínač CHLAD. otvorí veľké žalúzie pri čele kapoty a pustí ventilátor.' } };
const spec = { mass: 61000, motor: 551000, power: 412000, force: 160000, vmax: 60, bv: 38, len: 12.44, bogie: PIV, wheel: 0.5, floor: F, electric: false, ot: [300, 775] }, M = { cislo: '720 145-2', tab: 0x9a1f1f, f, spec };
export const rad720 = { id: '720', nazov: 'Rad 720 „Malý Hektor“', cislo: M.cislo, popis: 'Menší posunovací rušeň, motor 551 kW, 61 ton, len 60 km/h. Hodí sa na posun a krátke manipulačné vlaky', tlak: 8,
  start: [B.bat, B.maz, B.cerp, B.motor, B.olej, B.chlad, B.komp, B.zab, B.brz, B.svet, B.vys, B.nav, B.smer, B.odch], spec,
  farby: [{ id: 'hlavna', nazov: 'Kapota a kabína', diely: [f.HO] }, { id: 'pas', nazov: 'Pásy a horná časť', diely: [f.PA] }, { id: 'zaluzie', nazov: 'Žalúzie', diely: [f.HN] }, { id: 'kabina', nazov: 'Strecha kabíny', diely: [f.KS] }, { id: 'ram', nazov: 'Rám', diely: [f.RAM, f.HR] }, { id: 'zabradlie', nazov: 'Zábradlie', diely: [f.ZA] }, { id: 'podvozok', nazov: 'Podvozky', diely: [f.POD] }],
  exterier: () => exterier(M), interier: () => vnutro(KAB, C, (v) => { v.box(0, Y - 0.045, 0, 2.94, 0.034, 10.9, 0x2c2e2f); kapoty(v, f); plosina(v, -1, f.ZA); }, stanoviste(PULT)) };
