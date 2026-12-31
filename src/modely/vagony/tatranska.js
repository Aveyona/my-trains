// Hlbinový vozeň s polovicou opravenej tatranskej jednotky, len v misii Električka na vozni (data/misie-opravovne.json).
// Jednotka je zjednodušená podľa radu 425.95 (src/modely/rusne/rad425.js): farby, okná a rozmery polovice sedia, vnútro nemá. Vozeň je zostavený podľa bežných hlbinových vozňov, rozmery sú odhad.
import { V } from './nakladne.js';
import { y25 } from './sggmrss.js';
import { Builder } from '../../build.js';

const DK = 0x24282a, PO = 0x33383b, RM = 0x2f5a78, RT = 0x24465e, CE = 0xc4141c, SE = 0xc3c8cb, BI = 0xf0f1ee, SK = 0x1d272d, SP = 0x565c60, ST = 0x9aa1a6, DR = [0xb7a78a, 0xa89878, 0xc2b395], L = 23.4, J = 8.5, Y0 = 0.74;
/** hlbinový vozeň: medzi podvozkami je podlaha nízko, nad nimi vyššie */
function vozen(b) {
  const c = L / 2; for (const s of [-1, 1]) b.box(s * 1.33, 0.56, 0, 0.13, 0.42, 2 * J, RM).box(s * 1.41, 0.74, 0, 0.05, 0.05, 2 * J, RT); b.box(0, 0.5, 0, 0.6, 0.26, 2 * J, RT); const n = Math.round(2 * J / 0.24); for (let i = 0; i < n; i++) b.box(0, Y0 - 0.03, -J + (i + 0.5) * 2 * J / n, 2.5, 0.06, 2 * J / n - 0.012, DR[(i * 7 + (i >> 2)) % 3]);
  for (const e of [-1, 1]) {
    const z = e * c, m = e * (J + c) / 2, d = c - J; b.box(0, 1.1, m, 2.7, 0.24, d, RM).box(0, 1.235, m, 2.5, 0.03, d - 0.2, PO).box(0, 0.9, e * J, 2.72, 0.72, 0.12, RM); for (const s of [-1, 1]) b.box(s * 1.2, 1.32, m, 0.06, 0.14, d - 0.3, RT);
    for (const s of [-1, 1]) b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, z + e * 0.54], 0.1, DK, 14).box(s * 0.875, 1.06, z + e * 0.59, 0.46, 0.34, 0.06, 0x3b4043); b.box(0, 1.04, z + e * 0.06, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, z + e * 0.66], 0.045, DK, 8).rod([0, 1.02, z + e * 0.6], [0, 0.6, z + e * 0.58], 0.033, DK, 8);
    for (const s of [-1, 1]) b.box(s * 0.7, 1.4, m, 0.8, 0.3, 1.2, 0x9c7a45); // debny s náradím
  }
}
/** prierez skrine od spodku po stred strechy: [polovica šírky, výška, farba pásu nad bodom] */
const REZ = [[1.22, 0.3, SP], [1.35, 0.62, CE], [1.35, 2.7, SE], [1.28, 2.98, SE], [1.05, 3.26, SE], [0.6, 3.43, SE], [0, 3.48, SE]];
function jednotka(k) {
  const Y = (y) => Y0 + y, A = -6.1, B = 7.7, CELO = [[A, 1, 1], [-7.1, 0.985, 0.985], [-7.75, 0.94, 0.93], [-8.1, 0.86, 0.74]]; // z, koľko zo šírky, koľko z výšky
  const pas = (z0, f0, h0, z1, f1, h1) => { for (let i = 1; i < REZ.length; i++) { const [x0, y0, c] = REZ[i - 1], [x1, y1] = REZ[i]; for (const s of [-1, 1]) { const P = [[s * x0 * f0, Y(y0 * (i > 2 ? h0 : 1)), z0], [s * x1 * f0, Y(y1 * (i > 1 ? h0 : 1)), z0], [s * x1 * f1, Y(y1 * (i > 1 ? h1 : 1)), z1], [s * x0 * f1, Y(y0 * (i > 2 ? h1 : 1)), z1]]; if (s > 0) P.reverse(); k.quad(...P, c); } } };
  pas(B, 1, 1, A, 1, 1); for (let i = 1; i < CELO.length; i++) { const [z0, f0, h0] = CELO[i - 1], [z1, f1, h1] = CELO[i]; pas(z0, f0, h0, z1, f1, h1); }
  const cap = (z, f, h, sm, col) => { for (let i = 1; i < REZ.length; i++) { const [x0, y0] = REZ[i - 1], [x1, y1] = REZ[i], a = Y(y0 * (i > 2 ? h : 1)), c = Y(y1 * (i > 1 ? h : 1)), P = [[-x0 * f, a, z], [x0 * f, a, z], [x1 * f, c, z], [-x1 * f, c, z]]; if (sm < 0) P.reverse(); k.quad(...P, col(i)); } };
  cap(B, 1, 1, 1, () => 0x4b5054); cap(-8.1, 0.86, 0.74, -1, (i) => (i < 2 ? SP : SE)); k.box(0, Y(0.32), (A + B) / 2 - 0.2, 2.3, 0.1, B - A + 2.6, PO);
  // čelné okno, svetlá, spriahadlo
  k.box(0, Y(1.72), -8.105, 2.1, 0.86, 0.04, SK); for (const s of [-1, 1]) k.rod([s * 0.86, Y(0.98), -8.08], [s * 0.86, Y(0.98), -8.14], 0.11, 0xe9ecea, 16).rod([s * 0.62, Y(0.98), -8.08], [s * 0.62, Y(0.98), -8.13], 0.07, 0xa8201c, 14); k.box(0, Y(0.5), -8.2, 0.3, 0.22, 0.3, DK);
  // boky: okná, biele dvere, biela linka
  for (const s of [-1, 1]) {
    const x = s * 1.352; k.box(x, Y(0.7), (A + B) / 2, 0.012, 0.06, B - A, BI); for (const [z, w, y0, y1] of [[-7.0, 0.85, 1.5, 2.5], [-5.2, 1.3, 1.6, 2.55], [-3.75, 1.3, 1.6, 2.55], [0.35, 1.32, 1.3, 2.35], [1.8, 1.32, 1.3, 2.35], [3.25, 1.32, 1.3, 2.35], [4.7, 1.32, 1.3, 2.35], [6.3, 1.0, 1.3, 2.35]]) k.box(z < -6.5 ? s * 1.332 : x, Y((y0 + y1) / 2), z, z < -6.5 ? 0.03 : 0.016, y1 - y0, w, SK);
    k.box(x, Y(1.47), -1.85, 0.03, 2.1, 1.44, BI); for (const e of [-1, 1]) k.box(s * 1.37, Y(1.62), -1.85 + e * 0.35, 0.012, 1.4, 0.44, SK); k.box(s * 1.372, Y(1.47), -1.85, 0.012, 2.1, 0.025, 0x3a3f43);
  }
  // strecha: skrine a zberač pod plachtou
  k.box(0, Y(3.5), 3.2, 1.3, 0.3, 2.6, ST).box(0, Y(3.5), -2.6, 1.1, 0.26, 1.6, ST).box(0, Y(3.5), 6.3, 1.5, 0.48, 1.7, 0x51684a); for (const z of [5.8, 6.8]) k.box(0, Y(3.51), z, 1.56, 0.5, 0.04, 0xd8d2b8);
  // kolesá na úzkom rozchode, kliny a koľajnice na podlahe
  for (const s of [-1, 1]) k.box(s * 0.53, Y(0.04), 0, 0.07, 0.08, 15.6, 0x5a4a3e); for (const c of [-4.3, 5.4]) { k.box(0, Y(0.36), c, 1.5, 0.2, 2.3, DK); for (const e of [-0.9, 0.9]) for (const s of [-1, 1]) { k.rod([s * 0.48, Y(0.42), c + e], [s * 0.57, Y(0.42), c + e], 0.34, 0x4a4e50, 22).rod([s * 0.57, Y(0.42), c + e], [s * 0.62, Y(0.42), c + e], 0.13, 0x7f868b, 14); k.box(s * 0.53, Y(0.15), c + e + Math.sign(e) * 0.42, 0.18, 0.15, 0.2, 0xc9a06a); } }
  // reťaze
  for (const s of [-1, 1]) for (const [z, e] of [[-6.4, -1], [-2.9, 1], [3.6, -1], [7.2, 1]]) { const P = [s * 1.2, Y(0.42), z], Q = [s * 1.36, Y(0.02), z + e * 0.95], n = 9; for (let i = 0; i < n; i++) { const p = (t) => P.map((a, j) => a + (Q[j] - a) * t), u = p(i / n), w = p((i + 0.8) / n); k.rod(u, w, 0.022, i % 2 ? 0x8d9394 : 0x6f7679, 5); } }
}
export const TATRANSKA = {
  TEJ: { ...V('TEJ', 'Hlbinový vozeň s tatranskou električkou', 'električka z Tatier', L + 1.24, 9.95, 48000, () => { const b = new Builder(); vozen(b); jednotka(b.nk = new Builder()); return b; }), odmena: true, lenKupa: true, tara: 28000, zisk: 'Kúpiť sa nedá. Vezieš ho v misii Električka na vozni.', podv: () => y25() },
};
