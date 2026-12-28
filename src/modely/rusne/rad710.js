// Rad 710 „Rosnička“ (T 334.0, ČKD Praha, SMZ Dubnica a TS Martin, 1961–1973): trojnápravový posunovací rušeň s hydrodynamickým prenosom. Vlastný model podľa rozmerov a fotografií skutočných rušňov.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { plocha, lano } from './plast.js';
import { podvozokM } from './podvozok.js';
import { stanoviste, B as S } from './rad721.js';
import { CI, F, AL, kapota, zaluzia, zabradlie, spodok, pisar, kabinaVonku, zloz, reflektor, vnutro } from './kapota.js';

const L = 4.11, LB = 4.72, Y = 1.28, H = 1.0, ZC = 3.9, RN = 2.0, RAMY = [[1.36, 1.43], [1.51, 1.58], [2.6, 2.72]]; // polovica rámu a dĺžky, ochodza, polovica šírky kapoty, čelo kapoty, rozstup náprav, krémové linky
const P = [[H, Y], [H, 2.78], [0.92, 2.92], [0.66, 2.98], [0, 3.0]];
const KAB = { vmax: 60, os: -0.42, HK: 1.18, X: 1.47, H, YS: 3.54, YT: 3.66, plne: 2, pasy: [...RAMY.flat(), 2.66], sk: { y: 2.7, x: 0.16, z: -0.2 }, okna: { bok: [[-1.44, -1.14, 2.76, 3.46], [-1.04, 0.2, 2.76, 3.46, 0.05, 1], [0.3, 0.6, 2.76, 3.46]], celo: [], plne: [[-1.22, -0.3, 3.03, 3.47], [0.3, 1.22, 3.03, 3.47]] }, celo: [[0.3, 1.22, 3.03, 3.47]] };
const linka = (y) => RAMY.some(([a, c]) => y > a && y < c);

function kapoty(b, f) {
  const { HO, PA, ZA, HN } = f, zp = KAB.os - KAB.HK, zk = KAB.os + KAB.HK, X = H + 0.004, SK = 0x16382c, farba = (y) => (linka(y) ? PA : HO);
  kapota(b, P, -ZC, zp, RAMY.flat(), farba, [1, 0]); kapota(b, P, zk, ZC, RAMY.flat(), farba, [0, 1]);
  for (const s of [-1, 1]) {
    for (const z of [1.3, 1.82, 2.34, 2.86, 3.38, -2.05, -2.75, -3.45]) b.box(s * X, 2.09, z, 0.006, 1.0, 0.01, SK); for (const [a, c] of [[zk + 0.02, 3.86], [-3.86, zp - 0.02]]) for (const y of [1.61, 2.57]) b.box(s * X, y, (a + c) / 2, 0.006, 0.01, c - a, SK);
    for (const z of [1.38, 1.9, 2.42, 2.94]) { zaluzia(b, s, H, z, z + 0.36, 2.06, 2.5, () => HO, 0.05); lano(b, [[0, 1.76], [0.045, 1.78], [0.045, 1.9], [0, 1.92]].map(([o, y]) => [s * (X + o), y, z + 0.04]), 0.009, AL, 6); } for (const z of [-3.38, -2.68]) zaluzia(b, s, H, z, z + 0.56, 1.72, 2.5, () => HN, 0.055);
    zabradlie(b, s, zk + 0.16, 3.1, 2, Y, 2.1, 1.43, ZA); for (const e of [-1, 1]) lano(b, [[1.43, 1.1], [1.43, 2.1], [1.38, 2.18], [1.14, 2.18], [1.09, 2.1], [1.09, Y]].map(([x, y]) => [s * x, y, e * 4.04]), 0.017, ZA, 9);
  }
  // výfuk a poklopy na dlhšej kapote, veko chladiča na kratšej
  b.rod([0, 2.98, 1.1], [0, 3.42, 1.1], 0.11, 0x2b2825, 22).rod([0, 3.42, 1.1], [0, 3.425, 1.1], 0.085, 0x0c0b0a, 20).box(0, 3.015, 2.5, 1.1, 0.03, 2.0, HO).box(0, 3.01, -2.8, 1.2, 0.04, 1.3, HO).box(0, 3.035, -2.8, 1.0, 0.012, 1.1, 0x17191a); for (let k = 0; k < 9; k++) b.box(0, 3.045, -3.28 + k * 0.12, 1.0, 0.01, 0.07, 0x4a4643, 0, 0.5);
}
/** dvojkolesia v pevnom ráme: stred = 1 pridá aj stredné dvojkolesie, ktoré je bližšie k stredu rušňa */
function napravy(sm) { const G = new THREE.Group(), W = podvozokM().userData.wheels[0], K = (z) => { const m = new THREE.Mesh(W.geometry, W.material); m.position.set(0, 0.5, z); m.castShadow = true; G.add(m); return m; }; G.userData.wheels = [K(0), ...(sm ? [K(sm * RN)] : [])]; return G; }
function exterier(M) {
  const b = new Builder(), sk = new Builder(), { HO, KA, PA, RAM, HR } = M.f, { os, HK, X, YS } = KAB, SK = 0x16382c, xh = X - KAB.sk.x + 0.13, zh = HK + KAB.sk.z + 0.26;
  spodok(b, { L, LB, Y, y0: 0.94, RAM, HR, pruhy: [0xe6e3da, 0xb3261f], vys: 1.05 }); kapoty(b, M.f); kabinaVonku(b, sk, KAB, Y, (y) => (y > 2.66 && y > RAMY[2][1] ? KA : linka(y) ? PA : HO), 0x6f9f86, 0x6d7478);
  // strecha kabíny s presahom, húkačky, anténa
  b.box(0, YS + 0.05, os, 2 * xh, 0.1, 2 * zh, KA); { const y = YS + 0.1, y1 = YS + 0.24, x1 = 0.95, z1 = zh - 0.3, c = [0, 3, os]; for (const e of [-1, 1]) { plocha(b, [[-xh, y, os + e * zh], [xh, y, os + e * zh], [x1, y1, os + e * z1], [-x1, y1, os + e * z1]], KA, c); plocha(b, [[e * xh, y, os - zh], [e * xh, y, os + zh], [e * x1, y1, os + z1], [e * x1, y1, os - z1]], KA, c); const x = e * 0.12, z = os + e * (HK + 0.35); b.rod([x, 3.0, z], [x, 3.14, z], 0.014, CI, 7).geo(new THREE.CylinderGeometry(0.075, 0.024, 0.28, 20, 1, true).rotateX(e * Math.PI / 2), 0xb3261d, new THREE.Matrix4().makeTranslation(x, 3.16, z + e * 0.06)).rod([x, 3.16, z + e * 0.15], [x, 3.16, z + e * 0.155], 0.06, 0x141516, 16); } plocha(b, [[-x1, y1, os - z1], [x1, y1, os - z1], [x1, y1, os + z1], [-x1, y1, os + z1]], KA, c); b.rod([0.5, y1, os + 0.4], [0.5, y1 + 0.35, os + 0.4], 0.012, 0x2a62a8, 7); }
  for (const s of [-1, 1]) { const z = os + s * 0.5; for (const u of [-0.32, 0.32]) b.box(s * (X + 0.004), 1.98, z + u, 0.008, 1.32, 0.011, SK); b.box(s * (X + 0.004), 2.64, z, 0.008, 0.011, 0.64, SK).box(s * (X + 0.016), 2.1, z - 0.24, 0.03, 0.13, 0.035, CI); b.box(s * (X + 0.012), 2.42, os - s * 0.4, 0.014, 0.16, 0.7, 0xc9cdcc).box(s * (X + 0.015), 2.42, os - s * 0.4, 0.014, 0.136, 0.67, M.tab); lano(b, [[X, 1.4], [X + 0.05, 1.4], [X + 0.05, 2.5], [X, 2.5]].map(([x, y]) => [s * x, y, z + 0.4]), 0.012, 0xd9dcda, 7); b.rod([s * (X + 0.002), 2.0, os - s * 0.4], [s * (X + 0.012), 2.0, os - s * 0.4], 0.11, 0xe9eae6, 24).rod([s * (X + 0.002), 2.0, os - s * 0.4], [s * (X + 0.016), 2.0, os - s * 0.4], 0.09, HO, 24); }
  // čelá: veľký reflektor hore, dve svetlá, mriežka chladiča, tabuľka
  for (const e of [-1, 1]) { const z = e * ZC; reflektor(b, 0, 2.8, z - e * 0.02, e, 0.18, e > 0 ? HO : HO, 0.1); for (const s of [-1, 1]) reflektor(b, s * 0.72, 1.76, z, e, 0.11, HO, 0.05); if (e < 0) { b.box(0, 2.02, z - 0.01, 0.94, 0.8, 0.02, 0x17191a); for (let y = 1.66; y < 2.42; y += 0.055) b.box(0, y, z - 0.024, 0.92, 0.036, 0.008, HO, 0, 0.5); } else for (const x of [-0.36, 0.36]) b.box(x, 2.09, z + 0.003, 0.012, 0.98, 0.006, SK); b.box(0, 1.14, e * (L + 0.008), 0.8, 0.17, 0.02, 0xc9cdcc).box(0, 1.14, e * (L + 0.012), 0.77, 0.145, 0.02, M.tab); }
  // pevný rám s rozsochami, listové pružnice, ložiská a brzdové klátiky troch náprav
  for (const s of [-1, 1]) { b.box(s * 1.02, 0.8, 0, 0.05, 0.34, 7.2, RAM); for (const k of [-1, 0, 1]) { const z = k * RN; for (const w of [-0.24, 0.24]) b.box(s * 1.06, 0.52, z + w, 0.1, 0.52, 0.08, RAM); b.box(s * 1.1, 0.5, z, 0.2, 0.28, 0.36, 0x3a3f42).rod([s * 1.19, 0.5, z], [s * 1.23, 0.5, z], 0.12, 0x8d9294, 18); for (let i = 0; i < 6; i++) b.box(s * 1.14, 0.7 + i * 0.022, z, 0.1, 0.018, 0.5 + i * 0.11, i % 2 ? 0x2b2f31 : 0x43494c); b.box(s * 1.14, 0.76, z, 0.13, 0.18, 0.1, 0x33383b); for (const w of [-0.6, 0.6]) b.box(s * 0.77, 0.5, z + w, 0.1, 0.36, 0.07, 0x5a4a3c).rod([s * 1.14, 0.8, z + w * 0.88], [s * 1.14, 0.94, z + w * 0.88], 0.02, 0x55595a, 8); } b.box(s * 1.24, 0.72, RN / 2, 0.26, 0.36, 0.6, 0x2f3335); lano(b, [[s * 1.38, 0.9, -3.2], [s * 1.38, 0.9, 3.2]], 0.02, 0x3a3e40, 8); }
  b.box(0, 0.62, 0, 1.2, 0.16, 6.4, 0x25292b);
  const R = zloz(b, sk, [-1, 1].map((e) => ({ b: [[0, 2.8, e * (ZC + 0.1), 0.15], [0.72, 1.76, e * (ZC + 0.066), 0.084]], c: [[0.72, 1.76, e * (ZC + 0.066), 0.084]] })), 5), { napisy, label } = pisar(R.g);
  for (const s of [-1, 1]) { const r = s * Math.PI / 2; label(M.cislo, 0.62, 0.12, s * (X + 0.0235), 2.42, os - s * 0.4, r); label('ZSSK', 0.13, 0.05, s * (X + 0.018), 2.0, os - s * 0.4, r); label('9,44 m   40 t   60 km/h', 1.3, 0.08, s * 1.507, 1.12, 0, r, 'ram'); } for (const e of [-1, 1]) label(M.cislo, 0.72, 0.13, 0, 1.14, e * (L + 0.0235), e > 0 ? 0 : Math.PI);
  return { body: R.g, head: R.head, bogies: [napravy(M.sm), napravy(0)], lamps: R.lamps, spots: R.spots, napisy, dym: [0, 3.5, 1.1], ziara: { biela: [[-0.72, 1.76, 4.05], [0.72, 1.76, 4.05], [0, 2.8, 4.1]], cervena: [[-0.72, 1.76, 4.05], [0.72, 1.76, 4.05]] } };
}
const C = { dole: 0x73797d, hore: 0x7fb092, strop: 0xb9d2c0, lem: 0x4d6a5a, podl: 0x7a4a30, skr: 0x858b8f, skr2: 0x73797d, sed: 0x3a2f2c };
const PULT = { id: '710', ZE: 0x767c80, ZE2: 0x62686c, VB: 0x858b8f, vb: ['#858b8f', ['#8e9498', '#7b8185']], panel: ['#8a9094', ['#93999d', '#80868a']], kotuc: 0xa9aeb0, hlava: 0xc3c8ca, rucka: 0xc3c8ca, hi: 80, vmax: 60 };
const f = { HO: 0x3f9474, PA: 0xeeebdd, KA: 0xe4e2d6, RAM: 0x232a3a, HR: 0x2f3748, ZA: 0x1f6a4c, HN: 0x2a2f3a };
const B = { ...S, motor: { ...S.motor, popis: 'Zelené tlačidlo ŠTART pod prepínačmi. Dvanásťvalec do V sa ustáli na voľnobehu.' }, chlad: { ...S.chlad, popis: 'Prepínač CHLAD. otvorí žalúzie chladiča na kratšej kapote.' } };
const M = { cislo: '710 070-4', tab: 0x8e1a3a, f, sm: 1 };
export const rad710 = { id: '710', nazov: 'Rad 710 „Rosnička“', cislo: M.cislo, popis: 'Malý trojnápravový posunovač, motor 302 kW, 40 ton, 60 km/h. Hodí sa na posun a krátke vlaky', tlak: 8,
  start: [B.bat, B.maz, B.cerp, B.motor, B.olej, B.chlad, B.komp, B.zab, B.brz, B.svet, B.vys, B.nav, B.smer, B.odch],
  spec: { mass: 40000, motor: 302000, power: 240000, force: 110000, vmax: 60, bv: 25, len: 2 * LB, bogie: RN, wheel: 0.5, floor: F, electric: false, ot: [510, 1100] },
  farby: [{ id: 'hlavna', nazov: 'Kapota a kabína', diely: [f.HO] }, { id: 'pas', nazov: 'Linky', diely: [f.PA] }, { id: 'kabina', nazov: 'Horná časť kabíny', diely: [f.KA] }, { id: 'ram', nazov: 'Rám', diely: [f.RAM, f.HR] }, { id: 'zabradlie', nazov: 'Zábradlie', diely: [f.ZA] }],
  exterier: () => exterier(M), interier: () => vnutro(KAB, C, (v) => { v.box(0, Y - 0.045, 0, 2.94, 0.034, 7.6, 0x2c2e2f); kapoty(v, f); }, stanoviste(PULT)) };
