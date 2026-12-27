// Prívesný vozeň 011 k motorovému vozňu 810: rovnaká skriňa, bez motora a stanovišťa. Na koncoch za priečkou ostal prázdny priestor s čelnými oknami. Medzi vozňami sa neprechádza.
import { Builder } from '../../build.js';
import { skrina810, oddiel, chodi, naprava, DVJ, F, X, DV } from '../rusne/rad810.js';
import { vonDvere, vnutDvere } from './dvere-jed.js';
import { pohybDveri } from './dvere-von.js';

const f = { BO: 0x7a1f3d, KR: 0xe6dfc6, RAM: 0x5f1a30, ST: 0xc9c4ae, POD: 0x3a3e40, ZL: 0xe0b51c }, farba = (y) => (y < 1.1 ? f.RAM : y < 1.79 ? f.BO : f.KR);
export const privesny = {
  id: 'PRI', nazov: 'Prívesný vozeň 011 k motorovému vozňu', napis: ['', ''], obsad: 0.42, zad: [[-0.42, 0.42], [-0.42, 0.42]], bezPrechodu: 1, priecky: [], wc: [], dvere: [-DV, DV], F, sirka: X, chodba: [], podlaha: (x, z) => (Math.abs(z) < 5.36 && chodi(x, z) ? F : null),
  os: [[-5.0, -0.2, F], [5.0, -0.2, F]], podv: () => naprava(f.POD), roz: { len: 13.97, bogie: 4, wheel: 0.42, mass: 15000, bv: 15 },
  exterier() { const { b, sk } = skrina810(f, 0, farba); for (const s of [-1, 1]) { b.box(s * 1.18, 0.66, -1.4, 0.46, 0.5, 1.3, 0x4d5357).rod([s * 0.9, 0.62, 1.2], [s * 0.9, 0.62, 2.0], 0.16, 0x55595b, 18); } b.rod([-0.1, 0.6, -0.4], [-0.1, 0.6, 0.3], 0.13, 0x3a3e40, 16).rod([-0.1, 0.55, -3.4], [-0.1, 0.55, 3.4], 0.02, 0x3a3e40, 8); vonDvere(b, sk, DVJ()); return { telo: pohybDveri(b.build(), b), sklo: sk.build(), dvere: b.dvd }; },
  interier() { const b = new Builder(), S = oddiel(b, b, 0).map((q) => ({ ...q, y: F })); return { b: { build: () => vnutDvere(b, DVJ()).build() }, S }; },
  svetla() { const b = new Builder(); for (let z = -4.0; z < 4.5; z += 2.0) b.box(0, 3.31, z, 0.15, 0.012, 0.58, 0xfff3d6); for (const e of [-1, 1]) b.box(0, 3.31, e * 5.0, 0.15, 0.012, 0.24, 0xfff3d6); return b.build(); },
  texty: [['011 867-9', 0.17, 1.45, 0, '#ece6d2', X + 0.006], ['SK-ZSSK 50 56 24-29 867-9', 0.07, 1.02, 0, '#d9cfc0', X + 0.006], ['80 km/h', 0.07, 1.02, 2.2, '#d9cfc0', X + 0.006], ['2', 0.24, 1.48, 4.3, '#ece6d2', X + 0.006], ['2', 0.24, 1.48, -4.3, '#ece6d2', X + 0.006]],
};
