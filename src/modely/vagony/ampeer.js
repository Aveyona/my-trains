// Vozeň Ampeer ZSSK (rad 61 56 19-70 201 až 215, ŽOS Vrútky 2008 až 2012): 26,4 m, 49 t, prvá trieda s 54 miestami, 160 km/h, klimatizácia.
// Jeden oddiel 1 + 2 rozdelený v strede sklenou stenou s displejom. Pri každom širokom okne miesta oproti sebe so stolom, pri úzkych oknách na koncoch jeden rad; vzadu vľavo regál na kufre.
import { skrina, vnutro, F, HW, OC } from './spolocne.js';
import { OKNA, podvozokSF, doplnky, koniec, strop, svetlaPas, CER, SIV, BIE, WCB, DVERE, ZAD } from './bmpz.js';
import { kreslo, stol1 } from './apeer.js';
import { nahoda } from './ludia.js';

const D = 0.95, w = (i) => (i - 3.5) * 2.06, BRE = 0xe2cfa6, CI = 0x17191b;
export const ampeer = {
  id: 'AMP', nazov: 'Vozeň Ampeer 1. triedy', napis: ['', ''], novy: true, obsad: 0.45, zad: ZAD, priecky: DVERE, wc: WCB, podv: podvozokSF, roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 49000, bv: 76 },
  texty: [['SK-ZSSK  Ampeer  61 56 19-70 201-7', 0.085, 1.065, 2.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.065, -3.4, '#23282b', HW + 0.006], ...[-1, 1].map((e) => ['1', 0.32, 2.78, e * 8.31, '#f4f4f0', HW + 0.006])],
  exterier: () => skrina({ L: OKNA, P: OKNA, d: D, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]], pas: [[0.96, 1.17, SIV], [1.17, 1.94, BIE], [1.94, 3.2, CER], [3.2, 3.29, 0xf0c81e], [3.29, 3.34, CER]], znak: doplnky }), svetla: svetlaPas,
  interier() {
    const r = nahoda(1971), S = [], b = vnutro({ d: D, L: OKNA, P: OKNA, zad: ZAD, koberec: 0, podlaha: 0x2b2d33, zaves: 0, steny: 0xe4e4e0, spodok: 0xd6d7d3 }); koniec(b, -1, 0, { dub: BRE }); koniec(b, 1, 0, { dub: BRE }); strop(b, r, 9.0, []);
    // vľavo jednotlivé kreslá, vpravo dvojice: osem okien po dvoch radoch a po jednom rade pri úzkych oknách = 18 + 36 miest
    for (let i = 0; i < 8; i++) { const z = w(i); stol1(b, -1.03, 0.58, z, r); stol1(b, 0.84, 0.96, z, r); for (const d of [-1, 1]) for (const x of [-1.0, 0.48, 1.03]) kreslo(b, x, z - d * (Math.abs(z) < 2 ? 0.58 : 0.61), d, S); for (const s of [-1, 1]) for (const k of [-1, 1]) b.box(s * 1.325, F + 1.12, z + k * 0.84, 0.02, 0.1, 0.1, 0x23407a).box(s * 1.325, F + 0.98, z + k * 0.84, 0.02, 0.09, 0.09, 0xf4f4f0); }
    for (const e of [-1, 1]) for (const x of [-1.0, 0.48, 1.03]) kreslo(b, x, e * (e > 0 && x < 0 ? 8.76 : 8.98), -e, S);
    { const z = 9.42; for (const y of [0.1, 0.62, 1.14, 1.62]) b.box(-0.96, F + y, z, 0.7, 0.022, 0.38, 0x9da3a5); for (const x of [-1.3, -0.62]) for (const k of [-0.18, 0.18]) b.rod([x, F, z + k], [x, F + 1.8, z + k], 0.013, OC, 8); for (const [x, y, q, h, c] of [[-1.08, 0.115, 0.36, 0.42, 0x2c4f70], [-0.96, 0.635, 0.5, 0.36, 0x7a2a24], [-0.9, 1.155, 0.4, 0.3, 0x33302e]]) b.kufor(x, F + y + h / 2, z, q, h, 0.3, c); }
    // sklená stena v strede: chrómové rámy po stranách uličky, displej nad ňou
    for (const [a, c] of [[-1.33, -0.62], [0.14, 1.33]]) { for (const x of [a, c]) b.rod([x, F, 0], [x, 3.42, 0], 0.016, OC, 8); for (const y of [F + 0.05, 3.28]) b.box((a + c) / 2, y, 0, c - a, 0.03, 0.022, OC); b.box((a + c) / 2, F + 1.5, 0, 0.16, 0.035, 0.006, 0xffffff); } b.box(-0.24, 3.36, 0, 0.78, 0.05, 0.05, OC); for (const k of [-1, 1]) b.box(-0.24, 3.24, k * 0.02, 0.6, 0.14, 0.03, CI).box(-0.24, 3.24, k * 0.037, 0.5, 0.05, 0.004, 0xd8321e);
    for (const x of [-0.5, 0.06]) b.box(x, F + 0.004, 0, 0.02, 0.006, 19.2, 0x9aa0a3); // svetlé pásiky pozdĺž uličky
    return { b, S };
  },
  os: [[-12.85, 0], [-11.9, 0], [-10.2, 0], [-9.3, -0.22], [9.3, -0.22], [10.2, 0], [11.9, 0], [12.85, 0]], chodba: [[-0.42, -0.06, -9.5, 9.5], [-0.24, 0.24, -11.85, -9.66], [-0.24, 0.24, 9.66, 11.85], [-0.34, 0.08, -9.8, -9.2], [-0.34, 0.08, 9.2, 9.8]],
};
