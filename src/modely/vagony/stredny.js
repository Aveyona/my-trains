// Regionálny vozeň Bdtmee (rad 22-44, Bautzen): dvojkrídlové dvere v tretinách vozňa, tri oddiely s 3 + 6 + 3 oknami, 96 miest na laviciach 2 + 2.
import { skrina, vnutro, svetla, okna, wc, F, OC, HW as SW, NOVY } from './spolocne.js';
import { lavica, priecka, bicykel } from './pripojny.js';
import { znakBicykla } from './bdghmeer.js';
import { dvojica } from './bmpeer.js';
import { nahoda } from './ludia.js';

const D = 0.95, R1 = 1.577, R2 = 1.55, DV = 5.7, WC = 7.2, P1 = 4.77, P2 = 7.81, HW = 1.41, IW = 1.34;
const HNE = 0x6a4327, HNE2 = 0x553419, KOV = 0x7d8385, DK = 0x24282a, RUB = 0x141516, SV = 0xd3d2c6;
const STR = Array.from({ length: 6 }, (_, i) => [(i - 2.5) * R1, R1]), KON = [8.65, 10.2, 11.75].map((z) => [z, R2]), MIESTA = [...STR, ...KON, ...KON.map(([z, r]) => [-z, r])];
/** okná: delené v polovici, v každom oddiele jedno pevné; malé okno je pri WC a pri bicykloch */
const VELKE = MIESTA.map(([z], i) => [z - 0.6, z + 0.6, 2.06, 2.98, i === 3 || i === 7 || i === 10 ? 0 : 0.46]);
const DVE = { typ: 'dvoj', z: [-DV, DV] };
/** WC je na jednom konci vľavo a na druhom vpravo, oproti nemu je miesto na bicykle s malým čírym oknom */
const BIC = (s) => [[s * WC - 0.24, s * WC + 0.24, 2.06, 2.98]], L = [...VELKE, ...BIC(1)], P = [...VELKE, ...BIC(-1)];

function nastup(b, gl, s) {
  for (const e of [-1, 1]) {
    const z = e * DV;
    b.box(s * (HW + 0.02), 3.225, z, 0.05, 0.05, 1.75, DK);
    for (const [y, u] of [[0.55, 1.36], [0.84, 1.3]]) b.box(s * u, y, z, 0.28, 0.035, 1.42, 0x5f6568); for (const k of [-0.72, 0.72]) b.box(s * 1.26, 0.74, z + k, 0.2, 0.46, 0.02, DK); for (const k of [-0.98, 0.98]) { b.box(s * (HW + 0.004), 1.75, z + k, 0.012, 0.9, 0.09, DK); b.rod([s * (HW + 0.03), 1.35, z + k], [s * (HW + 0.03), 2.15, z + k], 0.014, OC, 8); }
    if (e !== -s) { b.box(s * (HW + 0.004), 2.52, e * WC, 0.01, 0.92, 0.48, 0xc7d0d2); for (const k of [-0.24, 0.24]) b.box(s * HW, 2.52, e * WC + k, 0.03, 0.95, 0.035, OC); for (const y of [2.06, 2.98]) b.box(s * HW, y, e * WC, 0.03, 0.035, 0.51, OC); }
  }
}
/** priečna polica nad operadlami s batožinou */
function polica(b, s, z, r) {
  const x = s * 0.87, y = F + 1.76; for (const k of [-0.24, -0.12, 0, 0.12, 0.24]) b.rod([x - 0.42, y, z + k], [x + 0.42, y, z + k], 0.011, OC, 6); for (const k of [-0.42, 0.42]) b.box(x + k, y - 0.01, z, 0.03, 0.03, 0.54, KOV); b.box(s * 1.32, y - 0.07, z, 0.03, 0.14, 0.4, KOV); b.rod([s * 0.45, y, z], [s * 0.45, 3.44, z], 0.012, OC, 6);
  if (r() < 0.55) { const h = 0.17 + r() * 0.08; b.kufor(x + (r() - 0.5) * 0.3, y + 0.015 + h / 2, z, 0.44, h, 0.3, [0x7a2a24, 0x2c4f70, 0x37553a, 0x33302e, 0x8a6a3a][r() * 5 | 0]); }
}
/** K = odchýlky od pôvodného vozňa: hl = hlavička, ext = skriňa, miesto(b, s, stred, rozstup, r, S) nakreslí štvoricu miest po svojom */
export const vozenBautzen = (K = {}) => ({
  id: 'BDM', nazov: 'Regionálny vozeň 2. triedy s dverami v tretinách', napis: ['2', 'Bdtmee  bicykle'], napisF: ['#ffffff', '#55595c'], napisZ: 7.67 - D, novy: false, ...K.hl, obsad: 0.5, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 40000, bv: 59 },
  zad: [[-0.42, 0.42], [-0.42, 0.42]], dvere: [-DV, DV], priecky: [P1, P2], wc: [{ x: -0.42, s: 1, h: 0.92, z: -WC }, { x: 0.42, s: -1, h: 0.92, z: WC }],
  exterier: () => skrina({ d: D, L, P, pas: K.pas || NOVY, celo: 0xb0151b, linka: false, ...K.ext, nastup, dv: DVE }),
  svetla: () => svetla([-0.35, 0.35], -3.94, 4, D, [-11.75, -10.2, -8.65, -7.2, -DV, DV, 7.2, 8.65, 10.2, 11.75]),
  interier() {
    const r = nahoda(31), b = vnutro({ d: D, L, P, zad: [[-0.42, 0.42], [-0.42, 0.42]], koberec: 0, zaves: K.zaves || 0, steny: K.steny || 0xe4e0d0, spodok: K.spodok || 0xc4b48e, podlaha: K.podlaha || 0x565a57, stred: true, dv: DVE }), S = [];
    for (const [c, roz] of MIESTA) for (const s of [-1, 1]) {
      if (K.miesto && K.miesto(b, s, c, roz, r, S)) continue;
      for (const q of [-1, 1]) { const z = c - q * (roz / 2 - 0.31); lavica(b, s * 0.8, z, q, HNE, HNE2); for (const x of [0.55, 1.05]) S.push({ x: s * x, z, ry: q > 0 ? Math.PI : 0 }); }
      b.box(s * 1.2, F + 0.72, c, 0.26, 0.025, 0.34, 0xc9b48c).box(s * 1.27, F + 0.55, c, 0.12, 0.24, 0.22, 0x4a4d4f); if (r() < 0.3) b.rod([s * 1.18, F + 0.735, c + 0.06], [s * 1.18, F + 0.93, c + 0.06], 0.032, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10);
    }
    for (const s of [-1, 1]) { for (let i = -2; i <= 2; i++) polica(b, s, i * R1, r); for (const e of [-1, 1]) { for (const z of [9.425, 10.975]) polica(b, s, e * z, r); b.box(s * (IW - 0.02), F + 0.09, e * 10.2, 0.05, 0.16, 4.6, 0x4a4d4f); } b.box(s * (IW - 0.02), F + 0.09, 0, 0.05, 0.16, 9.4, 0x4a4d4f); }
    for (const e of [-1, 1]) {
      const w = e, v = -e; // strana WC a strana s bicyklami
      priecka(b, e * P1); priecka(b, e * P2); wc(b, w < 0 ? -IW : 0.42, w < 0 ? -0.42 : IW, e * WC);
      for (const s of [-1, 1]) { const z = e * DV; for (const k of [-0.86, 0.86]) { b.box(s * (IW - 0.03), 2.3, z + k, 0.06, 2.1, 0.05, KOV); b.rod([s * 1.24, F + 0.6, z + k], [s * 1.24, F + 1.6, z + k], 0.015, 0xf0c81e, 8); } b.box(s * 1.06, F + 0.006, z, 0.5, 0.012, 1.5, 0x34383a).box(s * 0.82, F + 0.008, z, 0.03, 0.014, 1.5, 0xf0c81e); }
      for (const x of [-0.5, 0.5]) b.rod([x, 3.3, e * 4.95], [x, 3.3, e * 6.5], 0.014, OC, 8); // stropné držadlá
      if (e > 0) { bicykel(b, v * 0.72, F + 0.38, 7.44, 0x2f8a4a); bicykel(b, v * 1.08, F + 0.38, 7.44, 0xc4261d); }
      for (const z of e > 0 ? [6.84] : [-6.95, -7.4]) b.box(v * 1.29, F + 0.62, z, 0.05, 0.4, 0.38, K.skl || HNE).box(v * 1.31, F + 0.42, z, 0.04, 0.05, 0.34, KOV);
      b.box(v * 0.88, F + 2.05, e * (P2 - 0.025), 0.34, 0.16, 0.03, 0x2459a6).box(v * 0.88, F + 2.05, e * (P2 - 0.042), 0.22, 0.03, 0.006, 0xffffff); b.rod([v * 1.22, F + 0.3, e * 4.9], [v * 1.22, F + 0.75, e * 4.9], 0.07, 0xc4261d, 12);
    }
    return { b, S };
  },
  os: [[-12.85, 0], [12.85, 0]], chodba: [[-0.22, 0.22, -12.6, 12.6], [-1.1, 1.1, 4.98, 6.45], [-1.1, 1.1, -6.45, -4.98], [-0.45, 0.22, 6.4, 6.9], [-0.22, 0.95, -7.6, -6.4]],
});
export const stredny = vozenBautzen();
// Bdgtmee (rad 50 56 22-44, Bautzen 1989 a 1990, prestavba ŽOS Trnava a OV Cargo 2007 a 2008): 26,4 m, 40 t, 96 miest a osem bicyklov, 140 km/h. Modré sedadlá so svetlomodrou hlavou, svetlé steny.
export const bdgtmee = vozenBautzen({
  hl: { id: 'BGT', nazov: 'Regionálny vozeň Bdgtmee s dverami v tretinách', napis: ['', ''], novy: true, obsad: 0.55, texty: [['SK-ZSSK  Bdgtmee  50 56 22-44 003-8', 0.085, 1.03, 1.2, '#23282b', SW + 0.006], ['140 km/h', 0.07, 1.03, -3.6, '#23282b', SW + 0.006], ['2', 0.3, 2.78, 4.55, '#f1f1ec', SW + 0.006], ['2', 0.3, 2.78, -4.55, '#f1f1ec', SW + 0.006]] },
  ext: { novy: true, anteny: true, celo: 0xc4161c, dvereF: 0xc4161c, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], znak(b, s) { znakBicykla(b, s * (SW + 0.006), -s * 7.95); } }, skl: 0x182a63, steny: 0xe9e8e2, spodok: 0xd9d8d1, podlaha: 0x4b5156,
  miesto(b, s, c, roz, r, S) { for (const q of [-1, 1]) dvojica(b, s, c - q * (roz / 2 - 0.31), q, r, S, 0, { MOD: 0x3f86cf, ten: 1 }); b.box(s * 1.19, F + 0.74, c, 0.28, 0.028, 0.32, 0xf0efea).box(s * 1.3, F + 0.62, c, 0.06, 0.2, 0.2, 0x6d7375); return true; },
});
