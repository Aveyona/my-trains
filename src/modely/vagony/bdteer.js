// Vozeň Bdteer ZSSK (rad 61 56 20-00 001 až 022, ŽOS Trnava, prestavba vozňov Bdt): 24,5 m, 41 t, 80 miest a 5 sklopných, 120 km/h, klimatizácia.
// Predlohou je vozeň 006 s bistro zónou: na zadnom konci (+z) otvorená miestnosť na bicykle so sklopnými sedadlami, oproti predajný automat a skriňa. Oddiel, priečka aj miestnosť na bicykle sú spoločné s vozňom Bdgteer.
import { skrina, vnutro, polica, F, HW, OC } from './spolocne.js';
import { VELKE, uzke, ZP, salon, stenaZP, sklopne, haky, hrany, svetla24, CER, SIV } from './bdgteer.js';
import { dvojica, sklopne as sklopnePri } from './bdmpz.js';
import { znakBicykla } from './bdghmeer.js';
import { nahoda } from './ludia.js';

const P = [...VELKE, ...uzke], L = [...VELKE, uzke[0]], CI = 0x17191b, SKR = 0xe4e5e1, SKL = 0x232a30;
/** predajný automat pri priečke: police s balíčkami a fľašami za sklom, obrazovka na platenie, výdajný otvor */
function automat(b, z, r) {
  const x = -0.5; b.box(-0.92, F + 0.96, z, 0.82, 1.9, 0.92, CI).box(x, F + 1.12, z - 0.12, 0.012, 1.34, 0.6, SKL).box(x, F + 1.86, z, 0.012, 0.05, 0.86, 0x3f86cf).box(x, F + 0.3, z - 0.12, 0.014, 0.16, 0.5, 0x6d7375).box(x, F + 1.32, z + 0.32, 0.014, 0.26, 0.18, 0x9fc4e0).box(x, F + 1.05, z + 0.32, 0.014, 0.1, 0.12, 0x55595b).box(x + 0.006, F + 1.07, z + 0.32, 0.012, 0.03, 0.06, 0x2fa65c);
  const T = [0xc4261d, 0xe8b01e, 0x2f8a4a, 0x2459a6, 0x7a3a1c, 0xe8e4da]; for (let y = 0; y < 5; y++) { const v = F + 0.52 + y * 0.26; b.box(x + 0.008, v, z - 0.12, 0.008, 0.012, 0.58, 0x9da3a5); for (let i = 0; i < 6; i++) { const h = y < 2 ? 0.19 : 0.13; b.box(x + 0.01, v + 0.01 + h / 2, z - 0.35 + i * 0.092, 0.01, h, y < 2 ? 0.05 : 0.075, T[r() * 6 | 0]); } }
}
export const bdteer = {
  id: 'BDT', nazov: 'Vozeň Bdteer 2. triedy s bistro zónou', napis: ['', ''], novy: true, obsad: 0.6, roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 41000, bv: 60 }, zad: [[-0.42, 0.42], [-0.42, 0.42]], priecky: [[0, 0.84, -10.6, -0.79], [0.02, 0.72, ZP, 0.72]], wc: [-1, 1].map((q) => ({ x: q * 0.42, s: -q, h: 0.92, z: -9.95 })),
  texty: [['SK-ZSSK  Bdteer  61 56 20-00 006-2', 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['120 km/h', 0.07, 1.03, -5.4, '#23282b', HW + 0.006], ['2', 0.32, 2.74, 9.28, '#f1f1ec', HW + 0.006], ['2', 0.25, 2.84, -9.3, '#f1f1ec', HW + 0.006]],
  exterier: () => skrina({ L, P, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, 1], [-1, 1]], pas: [[0.96, 1.12, SIV], [1.12, 1.92, 0xe9ebea], [1.92, 3.34, CER]], znak(b, s) { b.box(s * (HW + 0.004), 1.56, 0.9, 0.01, 0.5, 0.44, 0xc9ccca); for (let i = 0; i < 8; i++) b.box(s * (HW + 0.011), 1.37 + i * 0.054, 0.9, 0.01, 0.016, 0.4, SIV); } }),
  svetla: () => svetla24(0),
  interier() {
    const r = nahoda(2006), S = [], b = vnutro({ L, P, zad: [[-0.42, 0.42], [-1.34, 1.34]], koberec: 0, podlaha: 0x4a4e51, zaves: 0, steny: 0xe6e5e0, spodok: 0xcfd1ce }); salon(b, S, r); stenaZP(b); sklopne(b); haky(b); hrany(b);
    automat(b, 8.2, r); b.box(-0.42 - 0.44, 2.33, 9.46, 0.88, 2.16, 1.1, SKR).box(-0.415, 2.33, 9.46, 0.006, 2.1, 0.012, SIV).box(-0.414, F + 0.98, 9.7, 0.008, 0.1, 0.06, 0x2459a6).rod([-0.42, F + 1.42, 9.24], [-0.408, F + 1.42, 9.24], 0.05, CI, 14).box(-0.412, F + 1.68, 9.68, 0.006, 0.2, 0.3, 0xc4261d); // skriňa s rozvádzačom
    b.box(0.02, F + 0.006, 10.5, 0.7, 0.01, 0.7, 0x26282a); return { b, S };
  },
  os: [[-11.9, 0], [-9.6, 0], [7.4, 0], [7.9, 0.02], [10.3, 0.02], [11.9, 0]], chodba: [[-0.2, 0.2, -9.5, 7.6], [-0.24, 0.2, -10.8, -9.2], [-0.12, 0.16, 7.3, 8.0], [-0.24, 0.2, 7.8, 10.8], [0.0, 0.95, 8.86, 9.16], [-0.9, 1.0, 10.25, 10.5]],
};

// Bdteer (rad 50 56 22-70 029 až 063, Vagónka Studénka 1986 a 1987, prestavba ŽOS Trnava 2021 až 2023): 24,5 m, 96 miest a 2 sklopné, tri bicykle, 160 km/h, klimatizácia.
// Tmavé sedadlá s oranžovou hlavou stoja za sebou a pozerajú do stredu vozňa, tam a pri priečke sú stolíky. Na zadnom konci (+z) je pri dverách miesto na bicykle, na prednom dve WC.
const ZB = 9.22, ORT = 0xe8622a, ZLT = 0xe8d21c, STN = 0xeee3cf;
export const bdteer22 = {
  ...bdteer, id: 'BDO', nazov: 'Vozeň Bdteer 2. triedy s oranžovými sedadlami', roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 41000, bv: 64 }, priecky: [[0, 0.84, -10.6, -0.79], [0, 0.84, ZB, 0.8]],
  texty: [['SK-ZSSK  Bdteer  50 56 22-70 029-0', 0.085, 1.03, 1.6, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, -5.4, '#23282b', HW + 0.006], ['2', 0.32, 2.74, 9.28, '#f1f1ec', HW + 0.006], ['2', 0.25, 2.84, -9.3, '#f1f1ec', HW + 0.006], ['3×', 0.1, 1.76, 9.42, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L: P, P, novy: true, anteny: true, celo: CER, dvereF: CER, cire: [[1, 1], [-1, 1]], pas: [[0.96, 1.12, SIV], [1.12, 1.92, 0xe9ebea], [1.92, 3.34, CER]], znak(b, s) { znakBicykla(b, s * (HW + 0.006), 9.05); } }),
  interier() {
    const r = nahoda(2229), S = [], b = vnutro({ L: P, P, zad: [[-0.42, 0.42], [-1.34, 1.34]], koberec: 0, podlaha: 0x5a6166, zaves: 0, steny: STN, spodok: 0xe2d6c0 }), R = 0.757; for (const s of [-1, 1]) { polica(b, s, -9.25, ZB - 0.1, r); b.box(s * 0.88, 2.35, -9.33, 0.92, 2.2, 0.04, STN); }
    // 24 radov na každej strane: prvá polovica pozerá dozadu, druhá dopredu, medzi nimi stolíky
    for (const s of [-1, 1]) { const n = s < 0 ? 11 : 13; let z = -8.95; for (let i = 0; i < 24; i++) { dvojica(b, s, z, i < n ? 1 : -1, r, S); if (i === n - 1) { b.box(s * 1.14, F + 0.72, z + 0.62, 0.38, 0.03, 0.42, 0xf1f0ea).box(s * 1.3, F + 0.62, z + 0.62, 0.06, 0.2, 0.2, 0x5b6165); z += 1.24; } else z += R; } }
    for (const z of [-4.2, 0, 4.2]) b.box(0, 3.3, z, 0.5, 0.3, 0.08, 0xc9cdcb).box(0, 3.3, z + 0.042, 0.44, 0.24, 0.006, CI).box(0, 3.3, z - 0.042, 0.44, 0.24, 0.006, CI); // obrazovky
    // --- priečka s dverami a oknom, ručná brzda
    for (const s of [-1, 1]) b.box(s * 0.43, 2.3, ZB, 0.05, 2.1, 0.09, 0x3c4144); b.box(-0.89, 2.35, ZB, 0.92, 2.22, 0.06, SKR).box(0, 3.4, ZB, 0.88, 0.14, 0.06, SKR).box(0, 3.4, ZB - 0.036, 0.5, 0.08, 0.01, CI).box(-0.05, 3.4, ZB - 0.043, 0.3, 0.035, 0.004, 0xf0a030); b.box(0.89, 1.86, ZB, 0.9, 1.22, 0.06, SKR).box(0.89, 3.33, ZB, 0.9, 0.26, 0.06, SKR); for (const x of [0.48, 1.31]) b.box(x, 2.84, ZB, 0.1, 0.74, 0.06, SKR); for (const y of [2.48, 3.19]) b.box(0.89, y, ZB, 0.74, 0.02, 0.07, CI);
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, c = (i + 1) * Math.PI / 6, k = (q) => [0.68 + Math.cos(q) * 0.14, F + 0.95 + Math.sin(q) * 0.14, ZB + 0.09]; b.rod(k(a), k(c), 0.014, 0xc4261d, 6); if (i % 4 === 0) b.rod([0.68, F + 0.95, ZB + 0.09], k(a), 0.011, 0xc4261d, 6); } b.rod([0.68, F + 0.95, ZB + 0.03], [0.68, F + 0.95, ZB + 0.09], 0.02, 0xc4261d, 8).box(0.55, F + 1.62, ZB + 0.036, 0.13, 0.4, 0.012, 0xc4261d);
    // --- vľavo skriňa s ovládaním a košmi, vpravo sklopné sedadlá, háky a bicykel, znak na podlahe
    b.box(-0.9, 2.33, 9.66, 0.88, 2.16, 0.8, 0xeceae4).box(-0.454, F + 1.45, 9.68, 0.012, 0.34, 0.5, CI).box(-0.446, F + 1.5, 9.58, 0.006, 0.18, 0.2, 0x5f7f8c); for (let i = 0; i < 9; i++) b.box(-0.445, F + 1.36 + (i / 3 | 0) * 0.07, 9.76 + (i % 3) * 0.05, 0.006, 0.03, 0.03, [0xe9ebe6, 0xc4261d, 0x2fa65c][i % 3]); [[0x2459a6, 1.0], [0xe8b01e, 0.76], [0x2f9a5a, 0.52]].forEach(([c, y]) => b.box(-0.45, F + y, 9.42, 0.01, 0.16, 0.2, 0x3a3e40).box(-0.444, F + y, 9.42, 0.006, 0.06, 0.12, c));
    for (let i = 0; i < 2; i++) sklopnePri(b, 1, 9.62 + i * 0.5); for (let i = 0; i < 3; i++) { const z = 9.5 + i * 0.36; b.rod([1.3, 3.08, z], [1.02, 3.02, z], 0.014, CI, 6).rod([1.02, 3.02, z], [0.98, 3.12, z], 0.014, CI, 6).rod([1.3, 2.86, z], [1.02, 3.02, z], 0.01, CI, 5); }
    b.box(0.46, F + 0.006, 9.95, 0.05, 0.006, 1.3, 0xc3c9cc); for (const z of [9.72, 10.12]) for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, c = a + Math.PI / 5; b.rod([0.72 + Math.cos(a) * 0.11, F + 0.004, z + Math.sin(a) * 0.11], [0.72 + Math.cos(c) * 0.11, F + 0.004, z + Math.sin(c) * 0.11], 0.007, 0xd5dadb, 4); } b.rod([0.72, F + 0.004, 9.72], [0.62, F + 0.004, 9.92], 0.007, 0xd5dadb, 4).rod([0.62, F + 0.004, 9.92], [0.72, F + 0.004, 10.12], 0.007, 0xd5dadb, 4);
    for (const e of [-1, 1]) for (const s of [-1, 1]) b.box(s * 0.8, F + 0.013, e * 11.2, 0.05, 0.004, 0.8, ZLT); for (const s of [-1, 1]) b.rod([s * 1.2, F + 0.3, 10.68], [s * 1.2, F + 1.5, 10.68], 0.016, ORT, 8); b.box(0, F + 0.006, 11.15, 0.7, 0.01, 0.7, 0x26282a); return { b, S };
  },
  os: [[-11.9, 0], [11.9, 0]], chodba: [[-0.2, 0.2, -9.5, 9.4], [-0.24, 0.2, -10.8, -9.2], [-0.22, 0.28, 9.1, 11.0], [-0.22, 0.42, 9.45, 11.0]],
};
