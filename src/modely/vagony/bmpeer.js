// Vozeň Bmpeer ZSSK (rad 61 56 20-70 201 až 253, ŽOS Vrútky 2007 až 2010): 26,4 m, 48,5 t, 76 miest, 160 km/h, klimatizácia.
// Jeden oddiel 2 + 2 rozdelený v strede oranžovou priečkou s displejom; pri priečke a na koncoch miesta oproti sebe pri sklopných stoloch, inak sedadlá za sebou. Na každom konci WC a regál na kufre.
import { skrina, vnutro, F, HW, OC } from './spolocne.js';
import { OKNA, podvozokSF, doplnky, koniec, strop, svetlaPas, CER, PAS, WCB, DVERE, ZAD, OS, CHODBA } from './bmpz.js';
import { zaveseny } from './bdgteer.js';
import { znakBicykla } from './bdghmeer.js';
import { nahoda } from './ludia.js';

const LAT = 0x182a63, MOD = 0x5b8fc4, SKR = 0xc9cfd3, DR = 0xdcb476, CI = 0x17191b;
/** sedadlo: tmavomodrá látka s bodkami, svetlomodrá hlava s ušami, svetlá škrupina so stolíkom vzadu, držadlo pri uličke; d = +1 pozerá na +z, u = strana uličky */
function sed(b, x, z, d, r, u, st, { LAT: L_ = LAT, MOD: M_ = MOD, bodky = 1, DRZ = 0xe6e8e8, ten } = {}) {
  const w = 0.46, t = -d * (ten ? 0.04 : 0.15), C = Math.cos(t), Q = Math.sin(t), yc = F + 0.78, zc = z - d * (ten ? 0.225 : 0.24), zh = z - d * (ten ? 0.24 : 0.3); b.box(x, F + 0.41, z + d * 0.02, w, 0.13, 0.48, L_).box(x, yc, zc, w, 0.66, 0.09, L_, 0, t).box(x, F + 1.22, zh, w - 0.04, 0.27, 0.11, M_, 0, t); if (!ten) b.box(x, F + 0.88, z - d * 0.312, w, 0.86, 0.03, SKR, 0, t); for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.03), F + 1.22, zh + d * 0.07, 0.05, 0.25, 0.1, M_, 0, t);
  if (st) b.box(x, F + 0.86, z - d * 0.332, w - 0.08, 0.34, 0.016, 0xb3babf, 0, t); if (u) b.rod([x + u * 0.06, F + 1.42, zh - d * 0.04], [x + u * 0.2, F + 1.42, zh - d * 0.04], 0.014, DRZ, 7);
  const bod = (f, a, v, c) => { const p = [[a, v], [a + 0.026, v + 0.006], [a + 0.02, v + 0.022], [a - 0.004, v + 0.016]].map(([q, k]) => f(q, k)); b.quad(...(d > 0 ? p : p.reverse()), c); }, op = (a, v) => [x + a, yc + v * C - d * 0.0485 * Q, zc + v * Q + d * 0.0485 * C], se = (a, v) => [x + a, F + 0.4775, z + d * (0.02 - v)];
  if (bodky) for (let i = 0; i < 8; i++) bod(op, -0.19 + ((i * 0.137 + r() * 0.05) % 0.36), -0.28 + i * 0.065, i % 3 ? 0x6fa4f0 : 0xe08a4a); if (bodky) for (let i = 0; i < 4; i++) bod(se, -0.19 + ((i * 0.171 + r() * 0.05) % 0.36), -0.18 + i * 0.09, i % 3 ? 0x6fa4f0 : 0xe08a4a);
}
export function dvojica(b, s, z, d, r, S, st, K) { const m = s * 0.82; for (const x of [s * 0.58, s * 1.06]) { sed(b, x, z, d, r, x === s * 0.58 ? -s : 0, st, K); S.push({ x, z, ry: d > 0 ? Math.PI : 0 }); } b.box(m, F + 0.32, z, 0.92, 0.06, 0.4, SKR).box(m, F + 0.15, z - d * 0.02, 0.14, 0.3, 0.26, 0xaab1b5); for (const x of [s * 0.335, m, s * 1.3]) b.box(x, F + 0.66, z + d * 0.02, 0.045, 0.035, 0.36, DR).box(x, F + 0.55, z - d * 0.15, 0.03, 0.22, 0.05, SKR); }
/** stôl so sklopnými krajmi; w = vyklopený naširoko */
export function stol(b, s, z, w, r) { b.box(s * 0.84, F + 0.74, z, 0.96, 0.03, w ? 0.62 : 0.32, 0xf0e4c4).box(s * 0.36, F + 0.74, z, 0.012, 0.034, w ? 0.62 : 0.32, DR); for (const k of w ? [-0.15, 0.15] : [0]) b.box(s * 0.84, F + 0.756, z + k, 0.92, 0.003, 0.012, 0x8a7a58); b.rod([s * 0.56, F, z], [s * 0.56, F + 0.73, z], 0.026, OC, 10).rod([s * 0.56, F, z], [s * 0.56, F + 0.015, z], 0.075, OC, 14); if (r() < 0.5) b.box(s * 0.9, F + 0.762, z, 0.22, 0.008, 0.16, [0xc4261d, 0x2459a6, 0xf2efe6][r() * 3 | 0]); }

/** miesto na šesť bicyklov pri poslednom okne vpravo: háky na nosníku pod stropom, žliabky na koleso pri podlahe a tri zavesené bicykle */
function miestoBic(b, r) {
  const z0 = 6.42, z1 = 9.62, BI = 0xf0f1ef; b.box(0.86, 2.0, z0, 0.92, 1.5, 0.04, SKR).box(0.86, 3.02, z0, 0.92, 0.54, 0.012, 0xb8c8ce).rod([0.4, F, z0], [0.4, 3.44, z0], 0.018, OC, 8).rod([1.22, 3.02, z0 + 0.04], [1.22, 3.02, z1], 0.024, BI, 8).rod([1.24, F + 0.42, z0 + 0.04], [1.24, F + 0.42, z1], 0.02, BI, 8);
  for (let i = 0; i < 6; i++) { const z = 6.76 + i * 0.52; b.rod([1.22, 3.02, z], [0.94, 2.96, z], 0.012, BI, 6).rod([0.94, 2.96, z], [0.92, 3.04, z], 0.012, BI, 6); for (const k of [-0.05, 0.05]) b.rod([1.24, F + 0.42, z + k], [1.14, F + 0.78, z + k], 0.01, BI, 5); } for (const [i, c] of [[0, 0x2459a6], [2, 0xc4261d], [5, 0x2f8a4a]]) zaveseny(b, 6.76 + i * 0.52, c);
  b.box(0.38, F + 0.006, (z0 + z1) / 2, 0.05, 0.006, z1 - z0, 0xe8d21c);
}

/** K = odlišnosti typu: farby stien, sedadiel (sed) a priečok (dub), bic = miesto na bicykle namiesto poslednej štvorice vpravo */
const vozen = (K) => ({
  id: K.id, nazov: K.nazov, napis: ['', ''], novy: true, obsad: 0.6, zad: ZAD, priecky: DVERE, wc: WCB, podv: podvozokSF, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: K.mass, bv: 76 },
  texty: [[K.cislo, 0.085, 1.065, 2.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, -3.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['2', 0.32, 2.82, e * 9.88, '#f4f4f0', HW + 0.006])],
  exterier: () => skrina({ L: OKNA, P: OKNA, d: 0.95, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: PAS, znak: K.bic ? (b, s) => { doplnky(b, s); if (s > 0) znakBicykla(b, HW + 0.006, 7.4); } : doplnky }), svetla: svetlaPas,
  interier() {
    const r = nahoda(K.sem), S = [], b = vnutro({ d: 0.95, L: OKNA, P: OKNA, zad: ZAD, koberec: 0, podlaha: K.podlaha, zaves: K.zaves, steny: K.steny, spodok: K.spodok }); koniec(b, -1, -1, { dub: K.dub }); koniec(b, 1, K.bic ? 0 : 1, { dub: K.dub }); if (K.bic) miestoBic(b, r); strop(b, r, 9.0, [-5, 5], -9.0, K.bic ? 6.3 : 9.0);
    for (const s of [-1, 1]) for (const e of [-1, 1]) { const n = s === e ? 6 : 7, z0 = 1.74 + n * 0.84; dvojica(b, s, e * 0.42, e, r, S, 0, K.sed); stol(b, s, e * 1.07, s === e, r); for (let i = 0; i < n; i++) dvojica(b, s, e * (1.72 + i * 0.84), -e, r, S, i < n - 1, K.sed); if (K.bic && s > 0 && e > 0) continue; dvojica(b, s, e * (z0 - 0.12), e, r, S, 0, K.sed); stol(b, s, e * (z0 + 0.53), s !== e, r); dvojica(b, s, e * (z0 + 1.18), -e, r, S, 0, K.sed); }
    for (const s of [-1, 1]) b.box(s * 0.86, 2.34, 0, 0.94, 2.2, 0.07, K.dub); b.box(0, 3.32, 0, 0.8, 0.24, 0.07, K.dub); for (const k of [-1, 1]) b.box(0, 3.3, k * 0.045, 0.7, 0.14, 0.03, CI).box(0, 3.3, k * 0.062, 0.6, 0.05, 0.004, 0xd8321e); // stredná priečka s displejom
    return { b, S };
  },
  os: OS, chodba: CHODBA,
});
export const bmpeer = vozen({ id: 'BMP', nazov: 'Vozeň Bmpeer 2. triedy', cislo: 'SK-ZSSK  Bmpeer  61 56 20-70 201-4', mass: 48460, sem: 2070, dub: 0xe0662c, podlaha: 0x1f2f63, zaves: 0xe0703c, steny: 0xecca8c, spodok: 0xe6c184 });
// Bdmpeer (rad 61 56 20-70 301 až 327, ŽOS Vrútky 2014 a 2015): 26,4 m, 72 miest a šesť bicyklov, 160 km/h. Svetlé steny, modré sedadlá s červenou hlavou a žltými držadlami.
export const bdmpeer = vozen({ id: 'BDP', nazov: 'Vozeň Bdmpeer 2. triedy s miestom na bicykle', cislo: 'SK-ZSSK  Bdmpeer  61 56 20-70 322-8', mass: 48500, sem: 2073, bic: 1, sed: { MOD: 0xc01f2c, DRZ: 0xe8c81c }, dub: 0xe3e4df, podlaha: 0x4a5057, zaves: 0, steny: 0xe9e9e4, spodok: 0xdcdcd6 });
