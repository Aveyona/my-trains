// Vozeň Apeer ZSSK (rad 61 56 19-70 001 až 022, ŽOS Vrútky a Dunakeszi, modernizácia od roku 2017): 24,5 m, 45 t, prvá trieda s 52 miestami, 160 km/h, klimatizácia.
// Jeden oddiel 1 + 2 s červenými kreslami oproti sebe pri stoloch; v zadnej polovici sú dvojice od uličky oddelené sklenými stenami v rámoch. Na každom konci jedno WC, krížom oproti sebe.
import { Builder } from '../../build.js';
import { skrina, vnutro, polica, okna, F, HW, OC, STROP } from './spolocne.js';
import { nahoda } from './ludia.js';

export const CER = 0xc4161c, SIV = 0x8d9294, BIE = 0xe9ebea, LAT = 0x7d1220, OBR = 0xa01c34, SKR = 0xdcdbd4, OPI = 0xb9bdbc, DOS = 0xe0c9a0, CI = 0x17191b, RO = 2.06, PAS1 = [[0.96, 1.12, SIV], [1.12, 1.92, BIE], [1.92, 3.2, CER], [3.2, 3.28, 0xf0c81e], [3.28, 3.34, CER]];
export const w9 = (i) => (i - 4) * RO, OKNA = okna(0, 8, 1.2, undefined, undefined, w9).map((o) => [...o, 0.3]);
const zST = 0xe9e4d6, KZ = 9.33;

/** kreslo prvej triedy: červená látka, uši pri hlave, obrúsok, svetlá škrupina a opierky; d = +1 pozerá na +z */
export function kreslo(b, x, z, d, S, r) {
  const w = 0.5, t = -d * 0.17, y = F + 0.82, q = z - d * 0.25; b.box(x, F + 0.42, z + d * 0.03, w - 0.04, 0.14, 0.52, LAT).box(x, y, q, w - 0.06, 0.72, 0.11, LAT, 0, t).box(x, F + 1.27, z - d * 0.315, w - 0.14, 0.24, 0.12, LAT, 0, t).box(x, F + 1.24, z - d * 0.247, 0.27, 0.27, 0.012, OBR, 0, t).box(x, F + 0.88, z - d * 0.325, w, 0.98, 0.04, SKR, 0, t).box(x, F + 0.34, z, w - 0.02, 0.05, 0.5, SKR).box(x, F + 0.16, z - d * 0.04, 0.24, 0.32, 0.24, 0xa9adab);
  for (const s of [-1, 1]) b.box(x + s * (w / 2 - 0.045), F + 1.26, z - d * 0.255, 0.07, 0.3, 0.15, LAT, 0, t).box(x + s * (w / 2 + 0.01), F + 0.66, z + d * 0.03, 0.05, 0.045, 0.4, OPI).box(x + s * (w / 2 + 0.01), F + 0.52, z - d * 0.14, 0.035, 0.26, 0.09, SKR); S.push({ x, z, ry: d > 0 ? Math.PI : 0 });
}
/** stôl so sklopnými krajmi na jednej nohe */
export function stol1(b, x, w, z, r) { const s = Math.sign(x), n = s * (Math.abs(x) - w / 2 + 0.16); b.box(x, F + 0.74, z, w, 0.035, 0.52, DOS); for (const k of [-0.13, 0.13]) b.box(x, F + 0.759, z + k, w - 0.04, 0.003, 0.01, 0x9c7d4c); b.rod([n, F, z], [n, F + 0.73, z], 0.026, OC, 10).rod([n, F, z], [n, F + 0.015, z], 0.075, OC, 14); if (r() < 0.35) b.rod([x, F + 0.76, z + 0.14], [x, F + 0.94, z + 0.14], 0.03, r() < 0.5 ? 0x6fb4d8 : 0x8c3a24, 10); if (r() < 0.25) b.box(x, F + 0.762, z - 0.1, 0.28, 0.008, 0.2, 0xf2efe6); }
/** čelná stena oddielu s dverami, tabuľkou a obrázkom; e = koniec */
export function celna(b, z, e, st = zST) { for (const s of [-1, 1]) b.box(s * 0.88, 2.35, z, 0.92, 2.22, 0.05, st).box(s * 0.42, 2.29, z, 0.05, 2.08, 0.08, 0x3c4144); b.box(0, 3.4, z, 0.84, 0.14, 0.05, st).box(0, 3.4, z - e * 0.03, 0.5, 0.1, 0.02, CI).box(0, 3.4, z - e * 0.042, 0.4, 0.04, 0.004, 0xc4261d).box(0.9, F + 1.62, z - e * 0.03, 0.4, 0.28, 0.02, CI).box(0.9, F + 1.62, z - e * 0.042, 0.34, 0.22, 0.004, 0xb86a3a).rod([-0.6, F + 1.0, z - e * 0.025], [-0.6, F + 1.0, z - e * 0.04], 0.022, 0x2fa65c, 12); }
/** skriňa oproti WC: x0 až x1, s = strana, na ktorej stojí */
export function skrinka(b, s, zm) { b.box(s * 0.89, 2.33, zm, 0.88, 2.16, 1.2, 0xe2e0d8); for (const k of [-0.3, 0.3]) b.box(s * 0.446, F + 1.5, zm + k, 0.01, 0.86, 0.56, 0xd3d1c8).box(s * 0.446, F + 0.5, zm + k, 0.01, 0.9, 0.56, 0xd3d1c8).box(s * 0.44, F + 1.3, zm + k * 0.3, 0.012, 0.08, 0.03, 0x6d7375); }
export function lampy(z0, z1, ine = []) { const o = new Builder(), n = Math.round((z1 - z0) / 1.86), k = (z1 - z0) / n; for (const x of [-0.42, 0.42]) for (let i = 0; i < n; i++) o.box(x, STROP - 0.03, z0 + (i + 0.5) * k, 0.13, 0.03, k * 0.72, 0xfff3d6); for (const z of ine) o.box(0, STROP - 0.03, z, 0.3, 0.03, 0.3, 0xfff3d6); return o.build(); }

export const apeer = {
  id: 'APE', nazov: 'Vozeň Apeer 1. triedy', napis: ['', ''], novy: true, obsad: 0.45, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 45000, bv: 72 }, zad: [[-0.42, 1.34], [-1.34, 0.42]], priecky: [[0, 0.84, -KZ, 0.8], [0, 0.84, KZ, 0.8]], wc: [{ x: -0.42, s: 1, h: 0.92, z: -9.95 }, { x: 0.42, s: -1, h: 0.92, z: 9.95 }],
  texty: [['SK-ZSSK  Apeer  61 56 19-70 018-5', 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, -4.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['1', 0.32, 2.74, e * 9.26, '#f1f1ec', HW + 0.006])],
  exterier: () => skrina({ L: OKNA, P: OKNA, novy: true, anteny: true, celo: CER, dvereF: CER, pas: PAS1, cire: [[1, -1], [-1, 1]] }), svetla: () => lampy(-9.2, 9.2, [-11.2, -10, 10, 11.2]),
  interier() {
    const r = nahoda(1970), S = [], b = vnutro({ L: OKNA, P: OKNA, zad: [[-0.42, 1.34], [-1.34, 0.42]], koberec: 0, podlaha: 0x2a2d31, zaves: 0x6e737a, steny: 0xeae3d2, spodok: 0xdfd6c2 }); celna(b, -KZ, -1); celna(b, KZ, 1); skrinka(b, 1, -9.95); skrinka(b, -1, 9.95); for (const s of [-1, 1]) polica(b, s, -9.25, 9.25, r);
    // vľavo deväť dvojíc jednotlivých kresiel, vpravo osem štvoríc a pri poslednom okne jeden rad a regál na kufre
    for (let i = 0; i < 9; i++) { const z = w9(i), D = i < 8 ? [-1, 1] : [1]; stol1(b, -1.03, 0.58, z, r); stol1(b, 0.84, 0.96, z, r); for (const d of [-1, 1]) kreslo(b, -1.0, z - d * 0.66, d, S); for (const d of D) for (const x of [0.48, 1.03]) kreslo(b, x, z - d * 0.66, d, S); for (const s of [-1, 1]) b.box(s * 1.325, F + 0.98, z + 0.76, 0.02, 0.09, 0.09, 0xf4f4f0).box(s * 1.32, F + 1.1, z + 0.76, 0.01, 0.1, 0.1, 0x23407a); }
    { const z = 8.98; for (const y of [0.1, 0.72, 1.32]) b.box(0.86, F + y, z, 0.9, 0.025, 0.48, 0x8d9294); for (const x of [0.42, 1.28]) for (const k of [-0.23, 0.23]) b.rod([x, F, z + k], [x, F + 1.8, z + k], 0.013, OC, 8); for (const [x, y, w, h, c] of [[0.66, 0.12, 0.4, 0.5, 0x2c4f70], [1.08, 0.12, 0.34, 0.42, 0x33302e], [0.8, 0.74, 0.56, 0.36, 0x7a2a24]]) b.kufor(x, F + y + h / 2, z, w, h, 0.36, c); }
    // sklené steny: chrómové stĺpiky, lišty a biele značky na skle, od piateho okna dozadu
    for (let i = 4; i < 8; i++) for (const d of [-1, 1]) { const z = w9(i) - d * 0.72, x = 0.17; for (const k of [-0.29, 0.29]) b.rod([x, F, z + k], [x, 3.42, z + k], 0.014, OC, 8); for (const y of [F + 0.06, 3.3]) b.box(x, y, z, 0.022, 0.03, 0.58, OC); b.box(x, F + 0.86, z, 0.006, 0.05, 0.1, 0xffffff); }
    for (const s of [-1, 1]) b.rod([s * 0.62 - 0.27, F, w9(3) + RO / 2], [s * 0.62 - 0.27, 3.42, w9(3) + RO / 2], 0.016, OC, 8); b.box(-0.27, 3.36, w9(3) + RO / 2, 1.24, 0.05, 0.04, OC);
    for (const z of [-4.2, 4.2]) b.box(-0.94, 3.24, z, 0.05, 0.3, 0.44, CI); return { b, S };
  },
  os: [[-11.9, 0], [-9.9, 0], [-9.0, -0.27], [9.0, -0.27], [9.9, 0], [11.9, 0]], chodba: [[-0.44, -0.08, -9.2, 9.2], [-0.24, 0.24, -10.8, -9.45], [-0.3, 0.08, -9.6, -9.0], [-0.24, 0.24, 9.0, 10.8]],
};
