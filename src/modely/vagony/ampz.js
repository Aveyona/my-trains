// Vozeň Ampz ZSSK (rad 61 56 10-70 001 až 007, ŽOS Vrútky 2020 a 2021): 26,4 m, 49 t, prvá trieda s 52 miestami, 160 km/h, klimatizácia.
// Jeden oddiel 2 + 1: tmavosivá koža s oranžovou hlavou, takmer všade miesta oproti sebe pri stoloch z tmavého dreva, regály na kufre medzi operadlami.
import { skrina, F, HW, OC } from './spolocne.js';
import { OKNA, podvozokSF, doplnky, koniec, strop, svetlaPas, oknoWC, vnutroVR, CER, SIV, BIE, WCB, DVERE, ZAD } from './bmpz.js';
import { nahoda } from './ludia.js';

const D = 0.95, KO = 0x2e343c, HL = 0xdc8c2c, SKR = 0x656c70, CI = 0x17191b, DR = 0x3a241b, ST = 0x5e3022, CIA = 0x8a5030;
/** kožené kreslo: d = +1 pozerá na +z, st = so sklopným stolíkom vzadu */
function kreslo(b, x, z, d, S, st) {
  const w = 0.49, t = -d * 0.16, C = Math.cos(t), Q = Math.sin(t), yc = F + 0.8, zc = z - d * 0.26; b.box(x, F + 0.42, z + d * 0.03, w, 0.13, 0.52, KO).box(x, yc, zc, w - 0.02, 0.68, 0.1, KO, 0, t).box(x, F + 1.24, z - d * 0.32, w - 0.14, 0.24, 0.12, HL, 0, t).box(x, F + 0.9, z - d * 0.335, w + 0.02, 0.9, 0.035, SKR, 0, t);
  for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.03), F + 1.24, z - d * 0.27, 0.07, 0.3, 0.16, CI, 0, t).box(x + s * (w / 2 + 0.005), F + 0.66, z + d * 0.02, 0.055, 0.04, 0.42, CI).box(x + s * (w / 2 + 0.005), F + 0.53, z - d * 0.12, 0.03, 0.24, 0.1, SKR); b.box(x, F + 0.33, z, w - 0.06, 0.06, 0.44, SKR).box(x, F + 0.15, z, 0.26, 0.3, 0.22, 0x7f868a);
  const q = (a, v, c, e) => { const p = [[a, v], [c, v], [c, e], [a, e]].map(([u, k]) => [x + u, yc + k * C - d * 0.0535 * Q, zc + k * Q + d * 0.0535 * C]); b.quad(...(d > 0 ? p : p.reverse()), 0x59616a); }; for (const v of [-0.12, 0.16]) q(-0.17, v, 0.17, v + 0.006); for (const a of [-0.17, 0.164]) q(a, -0.3, a + 0.006, 0.28);
  if (st) b.box(x, F + 0.86, z - d * 0.36, w - 0.12, 0.3, 0.02, 0x4c5256, 0, t); S.push({ x, z, ry: d > 0 ? Math.PI : 0 });
}
/** stôl: širší pri dvojici, užší pri jednotlivých kreslách */
function stolik(b, x, w, z) { const s = Math.sign(x), n = s * (Math.abs(x) - w / 2 + 0.14); b.box(x, F + 0.74, z, w, 0.03, 0.52, 0x8d9395).box(x, F + 0.757, z, w - 0.03, 0.008, 0.49, ST); for (let i = 0; i < 5; i++) b.box(x, F + 0.762, z - 0.19 + i * 0.09, w - 0.05, 0.002, 0.012, i === 2 ? CI : CIA); b.rod([n, F, z], [n, F + 0.73, z], 0.026, OC, 10); for (const q of [-1, 1]) b.rod([x + s * w * 0.3, F + 0.76, z + q * 0.12], [x + s * w * 0.3, F + 0.764, z + q * 0.12], 0.04, 0x2c1a14, 14); }
/** úzky regál na kufre medzi operadlami */
function regal(b, z) { for (const y of [0.12, 0.72, 1.3]) b.box(0.86, F + y, z, 0.92, 0.025, 0.36, 0x3a3e40); for (const k of [-0.17, 0.17]) b.rod([0.42, F, z + k], [0.42, F + 1.75, z + k], 0.014, OC, 8); for (const [x, y, w, h, c] of [[0.68, 0.14, 0.4, 0.5, 0x2c4f70], [1.1, 0.14, 0.34, 0.42, 0x33302e], [0.8, 0.74, 0.5, 0.36, 0x7a2a24], [1.0, 1.32, 0.44, 0.28, 0x37553a]]) b.kufor(x, F + y + h / 2, z, w, h, 0.3, c); }

export const ampz = {
  id: 'APZ', nazov: 'Vozeň Ampz 1. triedy z Vrútok', napis: ['', ''], novy: true, obsad: 0.5, zad: ZAD, priecky: DVERE, wc: WCB, podv: podvozokSF, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 49000, bv: 76 },
  texty: [['SK-ZSSK  Ampz  61 56 10-70 001-0', 0.085, 1.065, 2.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, -3.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['1', 0.32, 2.82, e * 9.98, '#f4f4f0', HW + 0.006])],
  exterier: () => skrina({ L: OKNA, P: OKNA, d: D, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: [[0.96, 1.17, SIV], [1.17, 1.94, BIE], [1.94, 3.2, CER], [3.2, 3.29, 0xf0c81e], [3.29, 3.34, CER]], znak(b, s) { doplnky(b, s); for (const e of [-1, 1]) oknoWC(b, s, e * 10.75); } }), svetla: svetlaPas,
  interier() {
    const r = nahoda(1070), S = [], b = vnutroVR(0x24282d); koniec(b, -1, -1, { dub: DR }); koniec(b, 1, 0, { dub: DR }); strop(b, r, 9.0); for (const e of [-1, 1]) for (const s of [-1, 1]) for (let i = 0; i < 9; i++) b.box(s * 0.88, F + 0.15 + i * 0.24, e * 9.667, 0.88, 0.012, 0.004, 0x573729);
    // vľavo regál a deväť dvojíc kresiel oproti sebe (18 miest), vpravo osem štvoríc, dva regály a jeden rad so stolíkmi v operadle (34 miest)
    for (let i = 0; i < 9; i++) { const z = -7.76 + i * 2.05; stolik(b, -1.0, 0.62, z); for (const d of [-1, 1]) kreslo(b, -0.98, z - d * 0.64, d, S, 0); }
    let z = -9.62; for (let i = 0; i < 8; i++) { if (i === 3 || i === 5) { regal(b, z + 0.2); z += 0.4; } z += 1.03; stolik(b, 0.84, 0.94, z); for (const d of [-1, 1]) for (const x of [0.5, 1.05]) kreslo(b, x, z - d * 0.64, d, S, i === 7 && d < 0); z += 1.03; } for (const x of [0.5, 1.05]) kreslo(b, x, 9.24, -1, S, 0);
    return { b, S };
  },
  os: [[-12.85, 0], [-11.9, 0], [-10.2, 0], [-9.3, -0.22], [9.3, -0.22], [10.2, 0], [11.9, 0], [12.85, 0]], chodba: [[-0.38, -0.04, -9.5, 9.5], [-0.24, 0.24, -11.85, -9.4], [-0.24, 0.24, 9.4, 11.85]],
};
