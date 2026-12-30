// Sps: plošinový štvornápravový vozeň na guľatinu a dlhé predmety, osem párov pevných klaníc so samoupínacím zariadením. Rozmery sú z verejného katalógu dopravcu.
import { Builder } from '../../build.js';
import { hranol } from './laaers.js';
import { kmen } from './snps.js';
import { V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { y25 } from './sggmrss.js';

const DK = 0x24282a, PO = 0x33383b, OC = 0x8d9394, ZT = 0xe2b51c, CV = 0xc4261d, COL = 0x74302b, TM = 0x54211f, DR = 0x8c4a3f, D2 = 0x7b3e35, BI = 0xe9ebe8, CEL = 9.4, H = 1.25;
/** spodná hrana pozdĺžnika [z, y]: nad podvozkami nízky, medzi nimi rybie brucho */
const SP = [[CEL, 0.95], [5.65, 0.95], [4.4, 0.72], [2.1, 0.54], [-2.1, 0.54], [-4.4, 0.72], [-5.65, 0.95], [-CEL, 0.95]];
/** páry klaníc po 2,25 m a stredy štyroch hromád, každú držia dva páry */
const KL = [-7.875, -5.625, -3.375, -1.125, 1.125, 3.375, 5.625, 7.875], HROM = [6.75, 2.25, -2.25, -6.75];
function sps() {
  const b = new Builder(), r = nahoda(4720);
  for (const s of [-1, 1]) {
    // pozdĺžnik s pásnicami
    for (let i = 1; i < SP.length; i++) { const [z0, y0] = SP[i - 1], [z1, y1] = SP[i]; hranol(b, s * 1.3, s * 1.36, [[z1, y1], [z0, y0], [z0, H], [z1, H]], COL); b.box(s * 1.29, (y0 + y1) / 2, (z0 + z1) / 2, 0.2, 0.024, Math.hypot(z0 - z1, y0 - y1) + 0.01, TM, 0, -Math.atan2(y0 - y1, z0 - z1)); }
    b.box(s * 1.31, H - 0.015, 0, 0.16, 0.03, 2 * CEL, COL);
    // výstuhy pozdĺžnika medzi klanicami
    for (const z of [-4.5, -2.25, 0, 2.25, 4.5]) b.box(s * 1.365, z ? (Math.abs(z) > 4 ? 0.98 : 0.9) : 0.9, z, 0.014, Math.abs(z) > 4 ? 0.46 : 0.66, 0.03, TM);
    // klanica: konzola, dva stĺpiky spojené priečkami, reťaz napínača a ráčňa
    for (const z of KL) {
      b.box(s * 1.41, 1.09, z, 0.12, 0.26, 0.46, TM); for (const k of [-0.13, 0.13]) { b.box(s * 1.41, H + 1.0, z + k, 0.13, 2.0, 0.1, COL); hranol(b, s * 1.345, s * 1.475, [[z + k + Math.sign(k) * 0.05, H], [z + k + Math.sign(k) * 0.17, H], [z + k + Math.sign(k) * 0.05, H + 0.3]], COL); }
      for (let j = 0; j < 7; j++) b.box(s * 1.41, 1.42 + j * 0.295, z, 0.09, 0.07, 0.17, j % 2 ? COL : TM); for (let j = 0; j < 14; j++) b.box(s * 1.45, 1.46 + j * 0.125, z, j % 2 ? 0.012 : 0.034, 0.09, j % 2 ? 0.034 : 0.012, DK);
      b.box(s * 1.44, 1.34, z, 0.07, 0.16, 0.11, PO).rod([s * 1.47, 1.34, z], [s * 1.482, 1.34, z], 0.035, OC, 10); b.box(s * 1.476, 1.62, z + 0.13, 0.006, 0.1, 0.07, BI);
    }
    // ručná brzda, žlté ťahadlo odbrzďovača, tabuľky
    { const x = s * 1.42, z = s * 0.35, T = (i) => [x, 0.84 + Math.sin(i / 16 * 6.2832) * 0.19, z + Math.cos(i / 16 * 6.2832) * 0.19]; for (let i = 0; i < 16; i++) b.rod(T(i), T(i + 1), 0.015, CV, 6); for (const i of [2, 7, 13]) b.rod([x, 0.84, z], T(i), 0.012, CV, 5); b.rod([s * 1.35, 0.84, z], [s * 1.435, 0.84, z], 0.026, DK, 8); }
    for (const e of [-1, 1]) b.rod([s * 1.4, 0.7, e * 6.7], [s * 1.4, 0.93, e * 6.7], 0.014, ZT, 6).rod([s * 1.4, 0.7, e * 6.62], [s * 1.4, 0.7, e * 6.78], 0.014, ZT, 6);
    b.box(s * 1.366, 0.92, -s * 3.0, 0.012, 0.3, 0.42, BI).box(s * 1.366, 1.08, s * 6.75, 0.012, 0.2, 0.3, 0x1b1e1f);
  }
  // rošt a drevená podlaha z priečnych fošní, nosníky pri klaniciach vystupujú nad ňu
  b.box(0, 0.98, 0, 0.42, 0.36, 2 * CEL, TM); for (let i = -8; i <= 8; i++) b.box(0, 1.1, i * 1.125, 2.58, 0.18, 0.1, TM);
  for (let i = 0; i < 82; i++) { const z = -9.225 + i * 0.2278; b.box(0, H - 0.024, z, 2.56, 0.04, 0.2, r() < 0.5 ? DR : D2); } b.box(0, H - 0.045, 0, 2.5, 0.02, 2 * CEL - 0.1, 0x3a1c19);
  for (const z of KL) b.box(0, H + 0.045, z, 2.68, 0.09, 0.16, COL);
  // brzda: vzduchojem, rozvádzač, valec, tiahlo
  b.rod([-0.6, 0.74, 1.0], [-0.6, 0.74, 2.1], 0.18, PO, 18).box(0.5, 0.74, 0.5, 0.34, 0.3, 0.42, PO).rod([0.5, 0.74, -0.7], [0.5, 0.74, -0.2], 0.12, OC, 14).rod([0.2, 0.7, -5.9], [0.2, 0.7, 5.9], 0.022, DK, 6);
  for (const e of [-1, 1]) {
    const z = e * CEL; b.box(0, 1.08, z - e * 0.05, 2.72, 0.34, 0.1, COL); for (const s of [-1, 1]) { b.rod([s * 0.875, 1.06, z], [s * 0.875, 1.06, e * 9.94], 0.1, DK, 14).box(s * 0.875, 1.06, e * 9.99, 0.46, 0.34, 0.06, 0x3b4043).box(s * 0.875, 1.06, z + e * 0.03, 0.34, 0.32, 0.06, TM); }
    b.box(0, 1.04, z + e * 0.03, 0.34, 0.28, 0.06, PO).rod([0, 1.02, z], [0, 0.98, e * 10.06], 0.045, DK, 8).rod([0, 1.02, e * 10.01], [0, 0.6, e * 9.98], 0.033, DK, 8); for (const x of [-0.4, 0.4]) b.rod([x, 1.0, z], [x * 0.95, 0.6, e * 9.84], 0.026, DK, 6);
    { const x = -e * 1.2, q = z + e * 0.1; b.box(x, 0.5, q, 0.36, 0.03, 0.3, DK); for (const k of [-0.15, 0.15]) b.rod([x + k, 0.5, q], [x + k, 0.95, z - e * 0.04], 0.018, DK, 5); const T = [[-e * 1.4, 1.02, z], [-e * 1.4, 1.02, z + e * 0.13], [-e * 1.4, 1.72, z + e * 0.13], [-e * 1.4, 1.72, z]]; for (let i = 1; i < 4; i++) b.rod(T[i - 1], T[i], 0.017, ZT, 6); }
  }
  // nízke čelné steny sú posledné, prekladací vozeň pri bagri stojí bez nich
  b.cela = b.p.length / 3; for (const e of [-1, 1]) { const z = e * 9.33; b.box(0, H + 0.29, z, 2.7, 0.56, 0.05, COL).box(0, H + 0.57, z, 2.74, 0.05, 0.09, COL); for (let i = 0; i < 7; i++) b.box(-1.26 + i * 0.42, H + 0.28, z + e * 0.045, 0.06, 0.5, 0.06, TM); for (const y of [0.16, 0.38]) b.box(0, H + y, z - e * 0.03, 2.6, 0.03, 0.02, TM); }
  // guľatina po štyri metre
  const nk = (b.nk = new Builder()), KO = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f, 0x73563f]; nk.casti = []; for (const zc of HROM) { let y = 1.51; [7, 8, 7, 8, 7, 6].forEach((n) => { for (let i = 0; i < n; i++) { kmen(nk, (i - (n - 1) / 2) * 0.329 + (r() - 0.5) * 0.02, y + (r() - 0.5) * 0.03, zc + (r() - 0.5) * 0.16, 1.98 + r() * 0.08, 0.148 + r() * 0.025, KO[r() * 5 | 0]); nk.casti.push(nk.p.length / 3); } y += 0.292; }); }
  return b;
}
export const SPS = { ...V('SPS', 'Plošinový vozeň na guľatinu', 'Sps', 20.04, 7.3, 72000, sps), podv: () => y25(), texty: [['31 56 4720 014-8   Sps', 0.12, 1.12, 2.25, '#f2f4f4', 1.374], ['20,04 m   26,5 t', 0.1, 0.94, 2.25, '#f2f4f4', 1.374], ['1,8 m   14,6 m', 0.08, 1.12, -6.75, '#f2f4f4', 1.374]] };
