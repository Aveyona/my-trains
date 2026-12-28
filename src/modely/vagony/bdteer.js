// Vozeň Bdteer ZSSK (rad 61 56 20-00 001 až 022, ŽOS Trnava, prestavba vozňov Bdt): 24,5 m, 41 t, 80 miest a 5 sklopných, 120 km/h, klimatizácia.
// Predlohou je vozeň 006 s bistro zónou: na zadnom konci (+z) otvorená miestnosť na bicykle so sklopnými sedadlami, oproti predajný automat a skriňa. Oddiel, priečka aj miestnosť na bicykle sú spoločné s vozňom Bdgteer.
import { skrina, vnutro, F, HW } from './spolocne.js';
import { VELKE, uzke, ZP, salon, stenaZP, sklopne, haky, hrany, svetla24, CER, SIV } from './bdgteer.js';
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
