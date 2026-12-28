// Reštauračný vozeň WRReer ZSSK (rad 61 56 88-70 001 až 003, Vagónka Győr, prestavba ŽOS Vrútky a Dunakeszi 1996): 24,5 m, 44 t, reštaurácia s 24 miestami, kuchyňa, bar a bistro, 160 km/h.
// Rozloženie je zrkadlovým obrazom WRRmeer: chodbička okolo kuchyne a boxy sú vľavo, dvojice kresiel vpravo. Nástupné dvere sú len pri reštaurácii, na opačnom konci je záchod.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { skrina, vnutro, polica, F, HW, OC, STROP } from './spolocne.js';
import { kreslo, priecka, barPult, bistro, koniec } from './wrrmeer.js';
import { nahoda } from './ludia.js';

const CER = 0xc4161c, BIE = 0xe6e7e4, SIV = 0x8d9294, STE = 0xf0eadc, NER = 0x9aa1a4, NE2 = 0x7d8487, CI = 0x17191b, RAM = 0xb4b7b6, X = 0.42, RUZ = 0xe39aa6, DOS = 0xe4c9c0;
const ZR = -9.47, ZK = -2.03, ZB = 1.1, ZE = 9.16, DZ = -1.2, RADY = [0, 1, 2, 3].map((i) => -8.55 + i * 1.86), BOXY = [4.5, 6.4, 8.3], DV = { typ: 'posuv', z: [-11.2] };
const ok = (z, s, k, y = 2.06) => [z - s / 2, z + s / 2, y, 2.98, k ? 0 : 0.28, k], L = [ok(-10.0, 0.6, 1), ...RADY.map((z) => ok(z, 1.24)), ok(-1.1, 1.0), ok(0.6, 1.0), ok(2.35, 1.0), ...BOXY.map((z) => ok(z, 1.24))], P = [ok(-10.0, 0.6, 1), ...RADY.map((z) => ok(z, 1.24)), ok(-1.2, 0.8, 1, 2.5), ok(0.3, 0.8, 1, 2.5), ok(2.1, 0.8, 1, 2.5), ...BOXY.map((z) => ok(z, 1.24)), ok(9.76, 0.5, 1, 2.4)];
/** kreslí do b zrkadlovo podľa osi vozňa a posunuté o dz */
const zrk = (b, dz = 0) => { const p = ([x, y, z]) => [-x, y, z + dz], o = { box(x, y, z, w, h, l, c, ry = 0, rx = 0) { b.box(-x, y, z + dz, w, h, l, c, -ry, rx); return o; }, rod(a, c, ...q) { b.rod(p(a), p(c), ...q); return o; }, geo(g, c, m) { const e = m.elements; b.geo(g, c, new THREE.Matrix4().makeTranslation(-e[12], e[13], e[14] + dz)); return o; } }; return o; };
const miesta = (S, Q, dz) => { for (const m of Q) S.push({ ...m, x: -m.x, z: m.z + dz, ry: -m.ry }); };
/** prestretý stôl: biely obrus, ružové obrúsky na tanieroch, poháre, jedálny lístok */
function stol(b, z, s, sir, xs) {
  const xm = s * (1.33 - sir / 2), kr = s * (1.33 - sir), y = F + 0.74; b.box(xm, y, z, sir, 0.03, 0.74, 0xf7f4ec).box(kr, y - 0.12, z, 0.012, 0.25, 0.74, 0xeeeadf).rod([kr + s * 0.14, F, z], [kr + s * 0.14, y - 0.02, z], 0.028, SIV, 12).rod([kr + s * 0.14, F, z], [kr + s * 0.14, F + 0.015, z], 0.08, SIV, 16); for (const k of [-1, 1]) b.box(xm, y - 0.12, z + k * 0.37, sir, 0.25, 0.012, 0xeeeadf);
  b.box(xm, y + 0.017, z, sir - 0.1, 0.004, 0.24, 0xf0b9c2); for (const x of xs) for (const k of [-1, 1]) b.box(x, y + 0.022, z + k * 0.23, 0.24, 0.012, 0.22, 0xffffff).box(x, y + 0.031, z + k * 0.23, 0.12, 0.008, 0.12, RUZ, 0.785).box(x + 0.16, y + 0.018, z + k * 0.23, 0.014, 0.004, 0.18, 0xc9cdd0);
  const lx = s * 1.24; b.box(lx, y + 0.09, z + 0.12, 0.02, 0.17, 0.1, 0x23305e, 0.3); for (const k of [-0.1, -0.02]) b.rod([lx - s * 0.08, y + 0.015, z + k], [lx - s * 0.08, y + 0.08, z + k], 0.006, 0xdbe7ea, 6).rod([lx - s * 0.08, y + 0.08, z + k], [lx - s * 0.08, y + 0.17, z + k], 0.03, 0xdbe7ea, 12);
}
export const wrreer = {
  id: 'WR', nazov: 'Reštauračný vozeň WRReer s bistrom', napis: ['', ''], novy: true, obsad: 0.55, jedia: true, zad: [[-1.34, 1.34], [-1.34, 1.34]], priecky: [], wc: [{ x: 0.42, s: -1, h: 0.92, z: 9.76 }], dvere: [-11.2, -11.2], roz: { len: 24.5, bogie: 8.6, wheel: 0.46, mass: 44000, bv: 65 },
  casnik: { bar: [-0.72, -1.33], ulicka: -0.26, stoly: RADY, z0: -9.15, z1: -2.83, pohlad: 0 },
  texty: [['SK-ZSSK  WRReer  61 56 88-70 003-3', 0.085, 1.03, 1.2, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.03, 6.6, '#23282b', HW + 0.006]],
  exterier: () => skrina({ L, P, dv: DV, novy: true, celo: CER, dvereF: CER, pas: [[0.96, 1.12, SIV], [1.12, 1.92, BIE], [1.92, 3.34, CER]], cire: [[1, -1], [1, 1], [-1, -1], [-1, 1]],
    nastup(b, gl, s) {
      const x = s * (HW + 0.006), z = -11.2; b.rod([s * 1.46, 1.45, z - 0.52], [s * 1.46, 2.75, z - 0.52], 0.015, OC); for (const [y, q] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * q, y, z, 0.26, 0.035, 0.76, 0x24282a); for (const k of [-0.38, 0.38]) b.box(s * 1.25, 0.72, z + k, 0.1, 0.5, 0.02, 0x24282a); b.rod([s * 1.46, 1.35, 11.75], [s * 1.46, 2.1, 11.75], 0.015, OC); // koniec pri bistre má len madlo
      const T = (y, zz, h, l) => b.box(x, y, zz, 0.008, h, l, 0xf1f1ec), ram = (zz) => { for (const k of [-1, 1]) { T(2.62 + k * 0.17, zz, 0.014, 0.35); T(2.62, zz + k * 0.17, 0.34, 0.014); } };
      ram(-9.45); T(2.55, -9.52, 0.2, 0.016); T(2.68, -9.52, 0.02, 0.066); for (const k of [-0.025, 0, 0.025]) T(2.71, -9.52 + k, 0.07, 0.01); T(2.54, -9.38, 0.18, 0.016); T(2.685, -9.38, 0.12, 0.034); // vidlička a nôž
      ram(10.55); T(2.68, 10.55, 0.1, 0.14); T(2.6, 10.55, 0.1, 0.02); T(2.54, 10.55, 0.016, 0.12); // pohár
      if (s > 0) { b.box(x, 1.5, 0.3, 0.008, 0.3, 0.6, 0x55595b); for (let i = 0; i < 6; i++) b.box(x + 0.005, 1.38 + i * 0.048, 0.3, 0.012, 0.016, 0.58, SIV); }
    } }),
  svetla() { const o = new Builder(), T = 0xfff3d6; for (const x of [-0.52, 0.52]) for (const z of [...RADY, ...BOXY]) o.box(x, STROP - 0.03, z, 0.13, 0.03, 1.4, T); for (const z of [-1.2, 0.3]) o.box(0.45, STROP - 0.03, z, 0.3, 0.03, 0.7, T).box(-0.88, STROP - 0.03, z, 0.18, 0.03, 0.5, T); for (const z of [-11.2, -9.9, 9.8, 11.2]) o.box(0, STROP - 0.03, z, 0.3, 0.03, 0.3, T); return o.build(); },
  interier() {
    const r = nahoda(8871), S = [], b = vnutro({ dv: DV, L, P, stred: 1, zad: [[-1.34, 1.34], [-1.34, 1.34]], koberec: 0, podlaha: 0x6b7278, zaves: 0xa9b0b8, steny: STE, spodok: 0xe2dccd }), m = zrk(b), q = zrk(b, DZ), Q = [], S1 = [];
    priecka(m, ZR, -0.12, 0.68, 1, STE); priecka(m, ZK, X - 0.04, 1.16, 0, STE); priecka(m, ZE, -0.4, 0.36, 1, STE); m.box(1.06, F + 0.55, -10.0, 0.54, 1.1, 0.8, 0xd9d6cc).rod([0.95, 1.5, -11.8], [0.95, 1.95, -11.8], 0.07, 0xc4261d, 12);
    // --- reštaurácia: štyri rady 2 + 1 pri prestretých stoloch, tmavý koberec
    b.box(0, F + 0.004, (ZR + ZK) / 2, 2.66, 0.008, ZK - ZR - 0.1, 0x2a2a2e); for (const z of RADY) { stol(m, z, -1, 1.06, [-1.03, -0.53]); stol(m, z, 1, 0.58, [1.04]); for (const d of [-1, 1]) for (const x of [-1.06, -0.54, 1.04]) kreslo(m, x, z - d * 0.62, d, S1); }
    // --- kuchyňa: nerezové pulty na oboch stranách, sporák s digestorom, drez, chladnička
    { const zm = (ZK + ZB) / 2, l = ZB - ZK - 0.06; m.box(X, 2.35, zm, 0.05, 2.22, l, STE).box(X + 0.032, 2.27, 0.35, 0.012, 2.0, 0.72, 0xdcd5c4).box(X + 0.045, F + 1.0, 0.07, 0.03, 0.03, 0.12, OC); for (const k of [-0.37, 0.37]) m.box(X + 0.032, 2.27, 0.35 + k, 0.016, 2.02, 0.02, RAM);
      m.box(-1.04, F + 0.44, zm, 0.58, 0.88, l, NER).box(-1.03, F + 0.9, zm, 0.62, 0.04, l, 0xc3c8ca).box(0.11, F + 0.44, -0.98, 0.56, 0.88, 1.9, NER).box(0.1, F + 0.9, -0.98, 0.6, 0.04, 1.92, 0xc3c8ca).box(0.385, F + 1.26, -0.98, 0.02, 0.68, 1.9, NE2).box(0.23, F + 1.72, -1.5, 0.32, 0.5, 0.9, NER);
      for (let i = 0; i < 4; i++) { const z = -1.6 + i * 0.74; m.box(-0.742, F + 0.74, z, 0.012, 0.2, 0.68, 0xaab0b3).rod([-0.725, F + 0.76, z - 0.09], [-0.725, F + 0.76, z + 0.09], 0.008, OC, 7).box(-0.742, F + 0.34, z, 0.012, 0.54, 0.68, NE2); }
      const sz = -0.45; m.box(0.1, F + 0.93, sz, 0.5, 0.02, 0.6, 0x2a2d2f).box(0.17, F + 1.62, sz, 0.42, 0.1, 0.62, NER).box(0.28, F + 1.8, sz, 0.2, 0.28, 0.3, NER); for (const [x, z] of [[-0.03, -0.15], [-0.03, 0.15], [0.22, -0.15], [0.22, 0.15]]) m.rod([x, F + 0.94, sz + z], [x, F + 0.955, sz + z], 0.07, CI, 16); m.rod([0.22, F + 0.955, sz + 0.15], [0.22, F + 1.0, sz + 0.15], 0.12, 0x1b1c1e, 22).rod([-0.03, F + 0.955, sz - 0.15], [-0.03, F + 1.09, sz - 0.15], 0.1, 0xaab0b3, 22);
      m.box(0.1, F + 0.93, -1.25, 0.36, 0.02, 0.5, 0xe8d21c).box(-1.03, F + 0.9, -0.9, 0.4, 0.045, 0.5, 0x6d7578).rod([-1.27, F + 0.92, -0.9], [-1.27, F + 1.14, -0.9], 0.014, OC, 8).rod([-1.27, F + 1.14, -0.9], [-1.1, F + 1.11, -0.9], 0.012, OC, 8).box(-1.05, F + 1.08, 0.3, 0.42, 0.32, 0.5, 0x2a2d2f).box(-0.835, F + 1.08, 0.24, 0.01, 0.24, 0.32, 0x11161a).box(0.08, F + 0.95, 0.5, 0.6, 1.9, 0.62, 0xb9bfc1);
      m.box(-0.99, 2.35, ZB, 0.7, 2.22, 0.05, STE).box(0.14, 2.35, ZB, 0.56, 2.22, 0.05, STE).box(-0.39, 3.36, ZB, 0.5, 0.2, 0.05, STE); for (const x of [-0.64, -0.14]) m.box(x, 2.27, ZB, 0.05, 2.04, 0.08, RAM); m.rod([1.28, 1.98, -1.7], [1.28, 1.98, 2.7], 0.016, OC, 8); }
    // --- bar, bistro a koniec so záchodom majú tvar ako WRRmeer, ibaže zrkadlovo, v bordovej
    barPult(q, { GRA: DOS, ST: 0xe9e4da }); bistro(q, Q, r, { K: [0x7a1a30, 0x631226, DOS, 0x8c2a40, 0x6e1830] }); koniec(q, 0xe2dccd); miesta(S, S1, 0); miesta(S, Q, DZ);
    for (const s of [-1, 1]) { polica(b, s, ZR + 0.1, ZK - 0.1, r, 0.12); polica(b, s, 3.4, ZE - 0.1, r, 0.2); }
    return { b, S, stoja: [[0.42, 1.95, Math.PI, { hore: 0xf4f2ec, dole: 0x18191c, zena: true, vlasy: 0x6b4a2c }], [0.45, -0.3, Math.PI / 2, { hore: 0xf6f5f0, dole: 0x55595c, zastera: 1, zena: false, vlasy: 0x2a1c14 }]] };
  },
  os: [[-11.9, 0], [-10.95, 0], [-9.45, -0.28], [-2.73, -0.28], [-1.63, -0.78], [2.0, -0.86], [2.45, -0.8], [3.0, -0.42], [3.5, 0.08], [9.2, 0.02], [10.9, 0], [11.9, 0]],
  chodba: [[-1.1, 1.1, -11.6, -10.75], [-0.6, 0.9, -10.95, -9.7], [-0.5, -0.04, -9.95, -2.38], [-0.62, -0.12, -2.53, -2.28], [-0.66, -0.5, -2.48, -1.53], [-0.94, -0.62, -1.83, -1.43], [-1.16, -0.62, -1.48, 2.0], [-1.1, -0.72, 1.8, 2.95], [-1.0, -0.3, 2.55, 3.3], [-0.6, -0.1, 3.05, 3.4], [-0.45, 0.42, 3.15, 3.45], [-0.14, 0.42, 3.2, 9.0], [-0.18, 0.22, 8.7, 11.05], [-0.75, 0.4, 10.7, 11.45]],
};
