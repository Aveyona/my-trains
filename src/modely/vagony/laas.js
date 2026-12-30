// Laas: vozeň na guľatinu z dvoch spojených dvojnápravových článkov s pevnými klanicami. Rozmery sú odmerané z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { hranol } from './laaers.js';
import { kmen } from './snps.js';
import { V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { naprava } from './spolocne.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe2b51c, CV = 0xc4261d, COL = 0x8a3a30, TM = 0x5f2720, H = 1.24, A0 = 0.62, A1 = 13.24, STR = 6.93, DNU = 2.43, VON = 11.43;
/** stredy hromád guľatiny od zadného konca */
export const HROM = [11.23, 6.93, 2.63, -2.63, -6.93, -11.23];
function clanok(b, e) {
  const Z = (P) => P.map(([z, y]) => [e * z, y]), rod = (a, c, r, col, n = 6) => b.rod([a[0], a[1], e * a[2]], [c[0], c[1], e * c[2]], r, col, n), S = [-5.375, -3.225, -1.075, 1.075, 3.225, 5.375].map((q) => STR + q);
  for (const s of [-1, 1]) {
    hranol(b, s * 1.34, s * 1.43, Z([[A0, 0.98], [A1, 0.98], [A1, H], [A0, H]]), COL); b.box(s * 1.39, 0.985, e * STR, 0.16, 0.02, A1 - A0, TM);
    hranol(b, s * 1.24, s * 1.33, Z([[STR - 3.1, 1.0], [STR - 1.3, 0.48], [STR + 1.3, 0.48], [STR + 3.1, 1.0]]), COL); b.box(s * 1.26, 0.48, e * STR, 0.2, 0.025, 2.6, TM); b.box(s * 1.336, 0.74, e * (STR - 0.7), 0.01, 0.3, 0.72, 0x16191a); for (let i = 0; i < 4; i++) b.box(s * 1.342, 0.64 + i * 0.065, e * (STR - 0.7), 0.004, 0.016, 0.62, 0xe9ebe8); b.box(s * 1.336, 0.74, e * (STR + 0.65), 0.01, 0.3, 0.42, 0xe9ebe8);
    // klanice: zvislý stĺpik, šikmá vzpera pri podlahe, žltý napínač
    for (const z of S) { hranol(b, s * 1.4, s * 1.49, Z([[z - 0.09, 1.02], [z + 0.09, 1.02], [z + 0.045, 3.27], [z - 0.045, 3.27]]), COL); b.box(s * 1.385, 2.1, e * z, 0.025, 1.7, 0.05, TM); hranol(b, s * 1.36, s * 1.42, Z([[z - 0.2, H], [z + 0.2, H], [z + 0.07, H + 0.36], [z - 0.07, H + 0.36]]), COL); b.box(s * 1.505, 1.62, e * z, 0.02, 0.2, 0.05, ZT).box(s * 1.46, 1.05, e * z, 0.1, 0.146, 0.26, TM); }
    for (const [q, r] of [[DNU, 0.46], [VON, 0.46]]) { const z = e * q; b.box(s * 1.0, r, z, 0.2, 0.26, 0.3, 0x2d3234).rod([s * 1.1, r, z], [s * 1.14, r, z], 0.1, OC, 12); for (const k of [-1, 1]) b.box(s * 1.0, 0.72, z + k * 0.24, 0.05, 0.6, 0.12, DK).box(s * 1.02, 0.94, z + k * 0.62, 0.1, 0.12, 0.1, DK); for (let i = 0; i < 5; i++) b.box(s * 1.02, 0.67 + i * 0.026, z, 0.1, 0.022, 0.62 + i * 0.16, i % 2 ? 0x55595b : 0x3b4043); }
    rod([s * 1.45, 0.78, 10.1], [s * 1.45, 1.0, 10.1], 0.035, ZT, 7); rod([s * 1.45, 0.8, 9.98], [s * 1.45, 0.8, 10.22], 0.03, ZT, 7);
  }
  // rám, drevená podlaha a nosníky pod klanicami
  b.box(0, 1.02, e * STR, 0.42, 0.32, A1 - A0, TM); for (let i = 0; i < 12; i++) b.box(0, 1.08, e * (A0 + 0.5 + i * 1.06), 2.7, 0.18, 0.1, TM); b.box(0, H - 0.0165, e * STR, 2.74, 0.04, A1 - A0 - 0.1, 0xa07a55); for (let i = 1; i < 56; i++) b.box(0, H + 0.004, e * (A0 + i * 0.2254), 2.72, 0.005, 0.014, 0x6b4e36);
  for (const z of S) b.box(0, H + 0.05, e * z, 2.74, 0.1, 0.13, COL);
  b.rod([-0.55, 0.74, e * (STR - 0.8)], [-0.55, 0.74, e * (STR + 0.3)], 0.18, PO, 18).box(0.5, 0.76, e * (STR + 0.9), 0.34, 0.3, 0.4, PO).rod([0.5, 0.74, e * (STR - 0.5)], [0.5, 0.74, e * STR], 0.12, OC, 14);
  { const x = e * 1.5, K = (i) => [x, 0.8 + Math.sin(i / 16 * 6.2832) * 0.2, 9.0 + Math.cos(i / 16 * 6.2832) * 0.2]; for (let i = 0; i < 16; i++) rod(K(i), K(i + 1), 0.015, CV); for (const i of [2, 7, 13]) rod([x, 0.8, 9.0], K(i), 0.012, CV); rod([e * 1.34, 0.8, 9.0], [x, 0.8, 9.0], 0.022, DK); }
  // čelné steny na oboch koncoch článku, nárazníky, na vonkajšom konci výstroj
  for (const [z, k] of [[A1, 1], [A0, -1]]) { const Q = (x, y, d, w, h, t, c) => b.box(x, y, e * (z + k * d), w, h, t, c); Q(0, 1.08, -0.02, 2.86, 0.32, 0.1, COL); Q(0, H + 0.29, 0.02, 2.7, 0.54, 0.05, COL); Q(0, H + 0.55, 0.03, 2.74, 0.06, 0.1, COL); for (let i = 0; i < 9; i++) Q(-1.28 + i * 0.32, H + 0.28, 0.07, 0.05, 0.48, 0.07, COL); for (const x of [-0.6, 0.6]) Q(x, H + 0.05, 0.1, 0.12, 0.42, 0.1, TM); for (const s of [-1, 1]) Q(s * 1.18, H + 0.4, 0.11, 0.08, 0.08, 0.012, CV);
    const n = k > 0 ? 13.86 : 0; for (const s of [-1, 1]) { rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, n + k * -0.08], 0.1, TM, 14); b.box(s * 0.875, 1.06, e * (n - k * 0.035), 0.44, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, e * (z + k * 0.05), 0.34, 0.32, 0.06, TM); }
    if (k > 0) { b.box(0, 1.04, e * (z + 0.06), 0.34, 0.28, 0.06, PO); rod([0, 1.02, z], [0, 0.98, 13.9], 0.045, DK, 8); rod([0, 1.02, 13.86], [0, 0.6, 13.83], 0.033, DK, 8); for (const x of [-0.4, 0.4]) rod([x, 1.0, z], [x * 0.95, 0.6, 13.7], 0.026, DK); const x = -e * 1.2; b.box(x, 0.5, e * (z + 0.18), 0.4, 0.03, 0.32, DK); for (const q of [-0.16, 0.16]) rod([x + q, 0.5, z + 0.18], [x + q, 0.95, z + 0.02], 0.018, DK, 5); rod([-e * 1.42, 1.0, z + 0.14], [-e * 1.42, 1.72, z + 0.14], 0.017, TM); for (const y of [1.0, 1.72]) rod([-e * 1.42, y, z], [-e * 1.42, y, z + 0.14], 0.017, TM); } else rod([0, 1.0, z], [0, 1.0, 0], 0.05, DK, 8); }
}
function laas() {
  const b = new Builder(), r = nahoda(4305), nk = (b.nk = new Builder()), KO = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f, 0x73563f]; clanok(b, 1); b.deli = b.p.length / 3; clanok(b, -1); nk.casti = [];
  HROM.forEach((zc, h) => { let y = 1.51; [7, 8, 7, 8, 7, 6].forEach((n) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * 0.33 + (r() - 0.5) * 0.02; kmen(nk, x, y + (r() - 0.5) * 0.03, zc + (r() - 0.5) * 0.08, 1.88 + r() * 0.07, 0.15 + r() * 0.025, KO[r() * 5 | 0]); nk.casti.push(nk.p.length / 3); } y += 0.292; }); if (h === 2) nk.deli = nk.p.length / 3; }); return b;
}
export const LAD = { ...V('LAD', 'Článkový vozeň na guľatinu', 'Laas', 27.72, VON, 80200, laas), clanky: DNU, kolo: 0.46, vnutorne: () => naprava(), naprava: true, texty: [-1, 1].flatMap((e) => [['21 56 4305 031-7   Laas', 0.11, 1.12, e * 9.0, '#f2f4f4', 1.436], ['27,72 m   26,2 t', 0.1, 1.12, e * 4.9, '#f2f4f4', 1.436]]) };
