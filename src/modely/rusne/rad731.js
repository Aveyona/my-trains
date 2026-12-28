// Rad 731 (ČKD Praha, T 457.1, 1988–1992): kapotový dieselelektrický rušeň s vežovou kabínou na posun a manipulačné vlaky. Vlastný model podľa rozmerov a fotografií skutočných rušňov.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { plocha, lano } from './plast.js';
import { podvozokM } from './podvozok.js';
import { pult742, B as S } from './rad742.js';
import { CI, F, BG, kapota, zaluzia, zabradlie, spodok, pisar, kabinaVonku, zloz, reflektor, vnutro, vyssie, zdvihni } from './kapota.js';

const L = 7.0, LB = 7.64, Y = 1.43, H = 0.9, ZC = 6.72, D = 0.45, PAS = [2.1, 2.72]; // polovica rámu a dĺžky, ochodza, polovica šírky kapoty, čelo kapoty, o koľko je kabína vyššie než pri rade 742, žltý pás
const P = [[H, Y], [H, 3.22], [0.84, 3.33], [0.62, 3.38], [0, 3.4]];
/** tvar kabíny v súradniciach spoločného základu, celý sa posunie o D vyššie */
const KAB = { vmax: 80, os: -3.13, HK: 1.12, X: 1.47, H, YS: 3.5, YT: 3.64, plne: 2, pasy: [PAS[0] - D, PAS[1] - D], sk: { y: 2.7, x: 0.2, z: -0.08 }, okna: { bok: [[-4.1, -3.22, 2.74, 3.42, 0.05, 1], [-3.08, -2.74, 2.74, 3.42], [-2.6, -2.16, 2.74, 3.42]], celo: [], plne: [[-1.2, -0.08, 2.97, 3.43], [0.08, 1.2, 2.97, 3.43]] }, celo: [[0.08, 1.2, 2.97, 3.43]] };

/** kapoty, výfuk pri kabíne a zábradlie; kreslia sa zvonku aj v pohľade z kabíny */
function kapoty(b, f) {
  const { HO, PA, ST, ZA, MR } = f, zp = KAB.os - KAB.HK, zk = KAB.os + KAB.HK, X = H + 0.004, SK = 0x3a0f16, farba = (y) => (y > PAS[0] && y < PAS[1] ? PA : y > 3.34 ? ST : HO);
  kapota(b, P, -ZC, zp, PAS, farba, [1, 0]); kapota(b, P, zk, ZC, PAS, farba, [0, 1]);
  for (const s of [-1, 1]) {
    const pl = (Q, c, o = 0) => plocha(b, Q.map(([z, y]) => [s * (X + o), y, z]), c, [0, 2.5, Q[0][0]]); pl([[0.6, 2.72], [1.3, 2.72], [1.95, 3.22], [1.25, 3.22]], PA); pl([[0.95, 2.1], [1.12, 2.1], [2.05, 2.72], [1.88, 2.72]], HO, 0.002); pl([[1.2, 1.5], [1.9, 1.5], [2.68, 2.1], [1.98, 2.1]], PA);
    // dvierka: škáry a kľučky
    for (const z of [-1.4, -0.8, -0.2, 0.4, 2.8, 3.3, 4.62, 5.3, 5.98, -4.85, -5.45, -6.05]) b.box(s * X, 2.35, z, 0.006, 1.64, 0.011, SK); for (const [a, c] of [[zk + 0.02, 6.68], [-6.68, zp - 0.02]]) for (const y of [1.5, 3.19]) b.box(s * X, y, (a + c) / 2, 0.006, 0.011, c - a, SK); for (const z of [-0.74, 0.46, 2.86, 5.36, -4.79, -5.39]) b.box(s * (X + 0.012), 2.4, z, 0.02, 0.13, 0.03, 0x17191a);
    // mriežky podľa predlohy: malé pri kabíne, tri vysoké tmavé, chladič, malá pri čele
    zaluzia(b, s, H, -1.3, -0.9, 2.2, 3.05, farba, 0.055); zaluzia(b, s, H, -0.7, -0.3, 2.2, 3.05, farba, 0.055); for (const z of [3.42, 3.82, 4.22]) zaluzia(b, s, H, z, z + 0.32, 1.62, 3.08, () => MR, 0.055); for (const z of [4.72, 5.4]) zaluzia(b, s, H, z, z + 0.5, 2.0, 2.92, farba, 0.06); zaluzia(b, s, H, 6.12, 6.5, 2.3, 2.75, () => MR, 0.05); zaluzia(b, s, H, -6.5, -6.15, 2.2, 2.9, () => MR, 0.05);
    zabradlie(b, s, zk + 0.14, 6.1, 7, Y, 2.5, 1.43, ZA); zabradlie(b, s, -6.1, zp - 0.12, 1, Y, 2.5, 1.43, ZA); for (const e of [-1, 1]) { lano(b, [[1.43, 1.15], [1.43, 2.44], [1.38, 2.52], [1.0, 2.52], [0.95, 2.44], [0.95, Y]].map(([x, y]) => [s * x, y, e * 6.94]), 0.018, ZA, 9); b.rod([s * 0.95, 2.05, e * 6.94], [s * 1.43, 2.05, e * 6.94], 0.016, ZA, 8); }
  }
  // tmavý komín výfuku pred kabínou, poklopy a ventilátor chladiča na kapote
  b.box(0.1, 3.72, zk + 0.36, 0.62, 0.72, 0.5, 0x1b1d1e).box(0.1, 4.1, zk + 0.36, 0.66, 0.05, 0.54, 0x2b2e30).box(0.1, 4.13, zk + 0.36, 0.4, 0.012, 0.3, 0x0a0a0a); for (const [z, l] of [[-0.6, 1.1], [0.8, 1.2], [2.2, 1.1], [-5.4, 1.5]]) b.box(0, 3.415, z, 1.1, 0.03, l, ST).box(0, 3.433, z, 0.02, 0.008, l, 0x23262a);
  b.box(0, 3.43, 4.3, 1.36, 0.08, 1.9, ST); for (const z of [3.85, 4.75]) { b.rod([0, 3.46, z], [0, 3.49, z], 0.42, 0x3a3d3f, 32).rod([0, 3.485, z], [0, 3.495, z], 0.37, 0x121314, 32); for (let k = 0; k < 4; k++) b.box(0, 3.5, z, 0.8, 0.01, 0.02, 0x6d7270, k * 0.7854); }
}
function exterier(M) {
  const b = new Builder(), sk = new Builder(), { HO, KS, PA, ST, RAM, POD, HR, MR } = M.f, KV = { ...vyssie(KAB, D), pasy: PAS }, { os, HK, X } = KAB, YS = KV.YS, zp = os - HK, zk = os + HK, SK = 0x3a0f16, xh = X - KAB.sk.x + 0.07, zh = HK + KAB.sk.z + 0.14; void ST;
  spodok(b, { L, LB, Y, y0: 1.04, RAM, HR, pruhy: [0xd9b21f, 0x1b1d1e] }); kapoty(b, M.f); kabinaVonku(b, sk, KV, Y, (y) => (y > PAS[0] && y < PAS[1] ? PA : HO), 0x5f8472, 0x2c5748);
  for (const e of [-1, 1]) b.box(-e * 0.5, 3.08, os + e * (HK - 0.26), 1.5, 0.12, 0.4, 0x2c5748).box(-e * 0.82, 3.1, os - e * 0.28, 0.44, 0.56, 0.08, 0x31363c);
  // strecha kabíny so skosenými krajmi, húkačky, anténa
  b.box(0, YS + 0.05, os, 2 * xh, 0.12, 2 * zh, KS); { const y = YS + 0.11, y1 = YS + 0.3, x1 = 0.92, z1 = zh - 0.22, c = [0, 3, os]; for (const e of [-1, 1]) { plocha(b, [[-xh, y, os + e * zh], [xh, y, os + e * zh], [x1, y1, os + e * z1], [-x1, y1, os + e * z1]], KS, c); plocha(b, [[e * xh, y, os - zh], [e * xh, y, os + zh], [e * x1, y1, os + z1], [e * x1, y1, os - z1]], KS, c); const x = e * 0.3; b.rod([x, y1, os + e * 0.3], [x, y1 + 0.09, os + e * 0.3], 0.014, CI, 7).geo(new THREE.CylinderGeometry(0.08, 0.026, 0.3, 20, 1, true).rotateX(e * Math.PI / 2), CI, new THREE.Matrix4().makeTranslation(x, y1 + 0.1, os + e * 0.42)).rod([x, y1 + 0.1, os + e * 0.52], [x, y1 + 0.1, os + e * 0.525], 0.065, 0x141516, 16); } plocha(b, [[-x1, y1, os - z1], [x1, y1, os - z1], [x1, y1, os + z1], [-x1, y1, os + z1]], KS, c); b.rod([-0.6, y1, os - 0.5], [-0.6, y1 + 0.35, os - 0.5], 0.012, 0x2a62a8, 7); }
  for (const s of [-1, 1]) { b.box(s * (X + 0.012), 2.42, os - 0.45, 0.014, 0.17, 0.8, 0xc9cdcc).box(s * (X + 0.015), 2.42, os - 0.45, 0.014, 0.145, 0.77, M.tab); for (const u of [-2.68, -2.06]) b.box(s * (X + 0.004), 2.2, u, 0.008, 1.9, 0.011, SK); b.box(s * (X + 0.016), 2.42, -2.62, 0.03, 0.14, 0.04, CI); lano(b, [[X, 1.8], [X + 0.05, 1.8], [X + 0.05, 2.9], [X, 2.9]].map(([x, y]) => [s * x, y, -2.75]), 0.012, 0xd9dcda, 7); }
  // čelá: dve vysoké mriežky, dva reflektory hore, svetlá pri bokoch, tabuľka
  for (const e of [-1, 1]) { const z = e * ZC; for (const s of [-1, 1]) { b.box(s * 0.36, 2.35, z + e * 0.006, 0.42, 1.36, 0.02, 0x17191a); for (let y = 1.72; y < 3.02; y += 0.06) b.box(s * 0.36, y, z + e * 0.02, 0.41, 0.036, 0.008, y > PAS[0] && y < PAS[1] ? 0x8a6a18 : MR, 0, -e * 0.5); reflektor(b, s * 0.13, 3.2, z, e, 0.09, CI, 0.05); reflektor(b, s * 0.72, 1.98, z, e, 0.095, HO); reflektor(b, s * 0.72, 1.76, z, e, 0.085, HO); }
    b.box(0, 3.2, z + e * 0.004, 0.52, 0.22, 0.02, CI).box(0, 1.23, e * (L + 0.008), 0.9, 0.2, 0.02, 0xc9cdcc).box(0, 1.23, e * (L + 0.012), 0.87, 0.175, 0.02, M.tab); }
  // palivová nádrž so šikmými bokmi, vzduchojemy, čapy na ráme
  b.box(0, 0.68, 0, 2.1, 0.66, 2.5, HR); for (const s of [-1, 1]) { b.box(s * 1.2, 0.74, 0, 0.36, 0.5, 2.3, 0x4a4d48); for (const z of [-0.6, 0.6]) b.box(s * 1.386, 0.74, z, 0.014, 0.4, 1.0, RAM).rod([s * 1.38, 0.92, z], [s * 1.43, 0.92, z], 0.055, 0x8d9294, 14); lano(b, [[s * 1.38, 1.0, -5.4], [s * 1.38, 1.0, 5.4]], 0.022, 0x3a3e40, 8); for (const z of [-3.6, 3.6]) b.rod([s * 1.45, 1.24, z], [s * 1.51, 1.24, z], 0.13, BG, 20); for (const z of [-1.9, -0.6, 0.6, 1.9]) b.box(s * 1.497, 1.24, z, 0.012, 0.16, 0.5, HR); }
  const bz = ZC + 0.076, R = zloz(b, sk, [-1, 1].map((e) => ({ b: [[0.13, 3.2, e * (ZC + 0.066), 0.066], [0.72, 1.98, e * bz, 0.07]], c: [[0.72, 1.76, e * bz, 0.06]] }))), { napisy, label } = pisar(R.g);
  for (const s of [-1, 1]) { const r = s * Math.PI / 2; label(M.cislo, 0.72, 0.13, s * (X + 0.0235), 2.42, os - 0.45, r); label('SK-ZSSKC 92 56 1 ' + M.cislo, 2.2, 0.12, s * 1.507, 1.24, 0, r, 'ram'); label('15,28 m', 0.45, 0.08, s * 1.507, 1.24, 2.6, r, 'ram'); label('Hmot. 68 t   80 km/h', 1.1, 0.08, s * 1.507, 1.24, -2.6, r, 'ram'); } for (const e of [-1, 1]) label(M.cislo, 0.82, 0.15, 0, 1.23, e * (L + 0.0235), e > 0 ? 0 : Math.PI);
  return { body: R.g, head: R.head, bogies: [-1, 1].map(() => podvozokM(POD)), lamps: R.lamps, spots: R.spots, napisy, dym: [0.1, 4.2, zk + 0.36], ziara: { biela: [[-0.72, 1.98, 6.9], [0.72, 1.98, 6.9], [0, 3.2, 6.9]], cervena: [[-0.72, 1.76, 6.9], [0.72, 1.76, 6.9]] } };
}
const C = { dole: 0x34594b, hore: 0x4c7564, strop: 0xb4b8b0, lem: 0x24453a, podl: 0x3a3c3e, skr: 0x4c7564, skr2: 0x3c6353, sed: 0x2c3e5c };
const PULT = { id: '731', nazov: 'ČKD  T 457.1', vmax: 80, paka: 1, SI: 0x3c6b5a, SI2: 0x2c5748, ZE: 0x34594b, ZE2: 0x2a4a3e, panel: ['#5d8a86', ['#66938f', '#547f7b'], '#2c5748'] };
const f = { HO: 0x8c1c2c, PA: 0xe6b81c, ST: 0x6d7075, KS: 0x7d1a28, RAM: 0x8b866f, HR: 0x6f6b59, ZA: 0xd9d3b8, POD: 0x98917a, MR: 0x2b2426 };
const B = { ...S, motor: { ...S.motor, popis: 'Zelené tlačidlo ŠTART pod radom veľkých kontroliek. Šesťvalec sa ustáli na 510 otáčkach, kontrolka CHOD svieti nabielo.' }, chlad: { ...S.chlad, popis: 'Prepínač CHLAD. pustí dva ventilátory na dlhej kapote.' }, smer: { ...S.smer, popis: 'Malú páku v strede kontroléra prestav do polohy vpred (alebo R).' }, odch: { ...S.odch, popis: 'Skontroluj zelenú, odbrzdi (W) a pákou kontroléra pridaj (W). Má deväť stupňov.' } };
const M = { cislo: '731 053-5', tab: 0x8e1a1d, f };
export const rad731 = { id: '731', nazov: 'Rad 731 „Špageta“', cislo: M.cislo, popis: 'Kapotový diesel s vežovou kabínou, motor 600 kW, 80 km/h, posun a manipulačné vlaky', tlak: 9,
  start: [B.bat, B.maz, B.cerp, B.motor, B.olej, B.komp, B.chlad, B.zab, B.brz, B.svet, B.vys, B.nav, B.smer, B.odch],
  spec: { mass: 68000, motor: 600000, power: 485000, force: 170000, vmax: 80, bv: 45, len: 2 * LB, bogie: 3.6, wheel: 0.5, floor: F + D, electric: false, ot: [510, 1150] },
  farby: [{ id: 'hlavna', nazov: 'Kapota a kabína', diely: [f.HO] }, { id: 'pas', nazov: 'Pás', diely: [f.PA] }, { id: 'kabina', nazov: 'Strecha kabíny', diely: [f.KS] }, { id: 'strecha', nazov: 'Strecha kapoty', diely: [f.ST] }, { id: 'ram', nazov: 'Rám', diely: [f.RAM, f.HR] }, { id: 'zabradlie', nazov: 'Zábradlie', diely: [f.ZA] }, { id: 'podvozok', nazov: 'Podvozky', diely: [f.POD] }],
  exterier: () => exterier(M), interier: () => zdvihni(vnutro(KAB, C, (v) => { const q = new Builder(); q.box(0, Y - 0.02, 0, 2.94, 0.034, 13.2, 0x2c2e2f); kapoty(q, f); for (let i = 1; i < q.p.length; i += 3) q.p[i] -= D; for (const a of ['p', 'n', 'c']) for (const x of q[a]) v[a].push(x); }, pult742(PULT)), D) };
