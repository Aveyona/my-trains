// Poschodový lôžkový vozeň WLABm ZSSK (rad 61 56 76-70, Schindler Waggon, SGP a Talbot 1994 až 1995 pre nočné vlaky CityNightLine, modernizácia ŽOS Vrútky 2026): 26,4 m, 160 km/h.
// Chodbička vedie vpravo celým vozňom vo výške nástupu. Z nej idú krátke schody dolu k dvojiciam oddielov 2. triedy a hore k oddielom Deluxe s vlastnou sprchou a WC.
// Strany: −x oddiely, +x chodbička; dvere sú len na zadnom konci (+z), na prednom (−z) sú sprcha a technické skrine. podlaha(x, z, y) vráti výšku najbližšiu k y.
import { stena, wc, OC, HW } from './spolocne.js';
import { otvory, dvereVon, ramDveri, pohybDveri } from './dvere-von.js';
import { Builder } from '../../build.js';
import { nahoda } from './ludia.js';

const K_ = 12.9, F = 1.25, DO = 0.42, HO = 2.52, SD = 2.4, SK = 4.44, SC = 3.3, ST = 1.6, Z0 = -7.2, JAMA = 7.6, X = 0.53, hr = (k) => Z0 + k * ST, stred = (i) => Z0 + (i + 0.5) * ST; // hr = hranice deviatich dielov medzi podvozkami
const DOLE = [[1, -1], [1, 1], [3, -1], [3, 1], [6, -1], [6, 1], [8, -1], [8, 1]], HORE = [[2, -1], [2, 1], [7, -1], [7, 1]], Z14 = hr(4) + 0.42, W = 0.42; // [hranica so schodmi, smer oddielu], polovica šírky schodiska
const CER = 0xc4161c, BIE = 0xe9ebea, SIV = 0x8d9294, SVS = 0xc3c8ca, CI = 0x17191b, STE = 0xe4e5e1, DR = 0xb8773c, DR2 = 0x8f5a2c, KOB = 0x2f343c, MOD = 0x3c4668, BI = 0xf5f4ef, TEH = 0xa9aeb0;
const DVD = { typ: 'posuv', z: [12.15] }, ok = (z, w, y0 = 2.02, y1 = 2.84) => [z - w / 2, z + w / 2, y0, y1];
const OL = [ok(-8.75, 1.4), ok(8.05, 0.95), ok(9.7, 0.5), ...[0, 1, 2, 3, 5, 6, 7, 8].map((i) => ok(stred(i), 1.12, 1.1, 1.84))], OP = [ok(-8.75, 1.4), ok(-3.6, 1.05), ok(-0.5, 1.05), ok(2.8, 1.05), ok(6.0, 1.05), ok(9.9, 0.75)], OH = Array.from({ length: 9 }, (_, i) => [stred(i) - 0.6, stred(i) + 0.6, 0.1, 0.84]);
const PR = [[HW, 2.98], [1.2, 3.95], [0.86, 4.42], [0.32, 4.6]], PV = [[1.34, 2.98], [1.13, 3.92], [0.8, 4.34], [0.3, SK + 0.06]]; // obrys strechy zvonku a zvnútra

/** šikmá stena strechy medzi bodmi A a B na strane s s otvormi [z0, z1, t0, t1]; von = pohľad zvonku */
function sikma(b, s, A, B, z0, z1, diery, col, von) {
  const q = (t, z) => [s * (A[0] + (B[0] - A[0]) * t), A[1] + (B[1] - A[1]) * t, z], pl = (a, c, u, v) => { const Q = [q(u, c), q(u, a), q(v, a), q(v, c)]; b.quad(...((s > 0) === von ? Q : Q.reverse()), col); }; let z = z0;
  for (const [a, c, u, v] of diery) { pl(z, a, 0, 1); pl(a, c, 0, u); pl(a, c, v, 1); z = c; } pl(z, z1, 0, 1); return q;
}
const obklad = (b, s, x, [a, c, y0, y1], col, h = 0.045) => { for (const y of [y0, y1]) b.box(s * x, y, (a + c) / 2, 0.035, h, c - a + h, col); for (const z of [a, c]) b.box(s * x, (y0 + y1) / 2, z, 0.035, y1 - y0, h, col); };
/** rám šikmého okna */
const obkladS = (b, q, [a, c, u, v], col) => { for (const t of [u, v]) b.rod(q(t, a), q(t, c), 0.024, col, 6); for (const z of [a, c]) b.rod(q(u, z), q(v, z), 0.024, col, 6); };

function exterier() {
  const b = new Builder(), gl = new Builder(), pasy = [[0.96, 1.12, SIV], [1.12, 1.98, BIE], [1.98, 2.98, CER]], sklo = (s, x, [a, c, y0, y1]) => { const Q = [[x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c]]; gl.quad(...(s > 0 ? Q : Q.reverse()), 0x1b2a30); };
  for (const [s, O] of [[-1, OL], [1, OP]]) {
    stena(b, s * HW, s, -K_, K_, pasy, [...O, ...otvory(DVD, 1.2)]); stena(b, s * HW, s, -JAMA, JAMA, [[0.32, 0.5, SIV], [0.5, 0.96, s < 0 ? BIE : SIV]], []);
    for (const o of O) { obklad(b, s, HW, o, OC); sklo(s, s * (HW - 0.012), o); if (o[3] > 2 && o[1] - o[0] > 0.9) b.box(s * HW, o[3] - 0.24, (o[0] + o[1]) / 2, 0.03, 0.025, o[1] - o[0], OC); }
    const D = s < 0 ? OH : [], q = sikma(b, s, PR[0], PR[1], -K_, K_, D, SVS, true); for (const o of D) { obkladS(b, q, o, OC); const g = (t, z) => { const p = q(t, z); return [p[0] - s * 0.012, p[1], p[2]]; }, Q = [g(o[2], o[1]), g(o[2], o[0]), g(o[3], o[0]), g(o[3], o[1])]; gl.quad(...(s > 0 ? Q : Q.reverse()), 0x1b2a30); }
    for (let i = 1; i < 3; i++) sikma(b, s, PR[i], PR[i + 1], -K_, K_, [], SVS, true); sikma(b, s, PR[3], [0, 4.62], -K_, K_, [], 0xb4b9ba, true); dvereVon(b, s, { ...DVD, pasyN: pasy }, [[0, 9, CER]], false);
    // mriežky chladenia, stupienky a madlo pri dverách, zásuvky na bokoch
    for (const z of s < 0 ? [stred(4)] : [-5.6, -4.5, -3.4, -2.3]) { const y = s < 0 ? 1.45 : 0.72, h = s < 0 ? 0.7 : 0.36; b.box(s * (HW + 0.004), y, z, 0.012, h, 0.96, 0x9aa0a2); for (let i = 0; i < 8; i++) b.box(s * (HW + 0.012), y - h / 2 + 0.05 + i * (h - 0.1) / 7, z, 0.01, 0.014, 0.88, 0x6d7375); }
    b.rod([s * 1.46, 1.45, 12.67], [s * 1.46, 2.75, 12.67], 0.015, OC); for (const [y, x] of [[0.5, 1.36], [0.82, 1.32]]) b.box(s * x, y, 12.15, 0.26, 0.035, 0.76, 0x24282a); for (const k of [-0.38, 0.38]) b.box(s * 1.25, 0.72, 12.15 + k, 0.1, 0.5, 0.02, 0x24282a);
    for (const e of [-1, 1]) { const y0 = 0.32, y1 = 0.96, z = e * JAMA, Q = [[-HW, y0, z], [HW, y0, z], [HW, y1, z], [-HW, y1, z]]; if (s > 0) b.quad(...(e > 0 ? Q : Q.reverse()), 0x3a3f43); b.box(s * 1.355, 0.93, e * (JAMA + K_) / 2, 0.1, 0.1, K_ - JAMA, 0x24282a).box(s * 0.85, 0.74, e * 11.62, 0.6, 0.34, 0.3, 0x3a3f42); }
  }
  b.quad([-HW, 0.32, -JAMA], [HW, 0.32, -JAMA], [HW, 0.32, JAMA], [-HW, 0.32, JAMA], 0x2b2f32); for (const e of [-1, 1]) { const [a, c] = e > 0 ? [JAMA, K_] : [-K_, -JAMA]; b.quad([-HW, 0.96, a], [HW, 0.96, a], [HW, 0.96, c], [-HW, 0.96, c], 0x24282a); }
  // čelá s prechodom, nárazníky, háky a koncové svetlá
  const ob = [[HW, 0.96], ...PR, [0, 4.62], ...[...PR].reverse().map(([x, y]) => [-x, y]), [-HW, 0.96]];
  for (const e of [-1, 1]) { const c = [0, 2.4, e * K_]; for (let i = 0; i < ob.length; i++) { const p = ob[i], q = ob[(i + 1) % ob.length], A = [c, [...p, e * K_], [...q, e * K_]]; b.tri(...(e > 0 ? A : [A[0], A[2], A[1]]), 0x9da3a6); }
    b.box(0, 2.32, e * (K_ + 0.005), 0.86, 2.02, 0.03, 0x4b5154).box(0, 2.6, e * (K_ + 0.025), 0.42, 0.8, 0.02, 0x12181b).rod([-0.56, 3.38, e * (K_ + 0.17)], [0.56, 3.38, e * (K_ + 0.17)], 0.15, 0x141516, 12).rod([0, 1.0, e * K_], [0, 0.95, e * 13.29], 0.05, 0x24282a, 8).rod([0, 1.0, e * 13.25], [0, 0.6, e * 13.21], 0.04, 0x24282a, 8);
    for (const s of [-1, 1]) b.rod([s * 0.56, 1.3, e * (K_ + 0.17)], [s * 0.56, 3.3, e * (K_ + 0.17)], 0.15, 0x141516, 12).rod([s * 0.875, 1.05, e * (K_ - 0.1)], [s * 0.875, 1.05, e * 13.13], 0.09, 0x24282a, 12).rod([s * 0.875, 1.05, e * 13.13], [s * 0.875, 1.05, e * 13.19], 0.24, 0x3b4043, 18).box(s * 1.2, 1.45, e * (K_ + 0.02), 0.16, 0.16, 0.05, 0x7a0c0c).box(s * 0.7, 4.55, e * 10.4, 0.5, 0.05, 2.6, 0xb4b9ba); }
  return { telo: pohybDveri(b.build(), b), sklo: gl.build(), dvere: { typ: 'posuv', pasyN: pasy, pasy: [[0, 9, CER]], linka: false } };
}

const hD = (x) => F + (DO - F) * Math.max(0, Math.min(1, (X - 0.03 - x) / 0.87)), hH = (x) => F + (HO - F) * Math.max(0, Math.min(1, (X - 0.03 - x) / 0.95)); // výška schodov dolu a hore podľa x
/** lôžko naprieč vozňom vo výške y; hore = so zábranou */
function lozko(b, y, z, L, r, hore) { b.box(-0.41, y, z, 1.8, 0.09, 0.64, MOD).box(-0.41, y + 0.075, z, 1.76, 0.07, 0.6, BI).box(-1.12, y + 0.15, z, 0.32, 0.09, 0.46, r() < 0.4 ? 0xc4261d : 0xffffff).box(-0.15, y + 0.118, z, 1.2, 0.02, 0.58, 0xe6e4dd); if (hore) for (const x of [-1.2, 0.4]) b.rod([x, y, z - 0.28], [x, y + 0.5, z - 0.31], 0.008, CI, 5); L.push([-0.41, y + 0.12, z]); }
/** umývadlo pri okne s držiakom a zásuvkou */
const umyvadlo = (b, y, z) => { b.rod([-1.12, y + 0.74, z], [-1.12, y + 0.8, z], 0.2, BI, 20).rod([-1.12, y + 0.8, z], [-1.12, y + 0.806, z], 0.15, 0xc9d2d4, 18).box(-1.2, y + 0.6, z, 0.24, 0.3, 0.3, 0xd5d8d6).rod([-1.27, y + 0.8, z], [-1.2, y + 0.94, z], 0.011, OC, 7); };
/** schodisko pri hranici zb: hore = 1 vedie hore; bočné steny, stupne s hranami a madlo */
function schody(b, zb, hore, w0 = -W, w1 = W) {
  const n = hore ? 6 : 4, d = (hore ? 0.95 : 0.87) / n, H = hore ? HO - F : F - DO, zc = zb + (w0 + w1) / 2, w = w1 - w0; for (let i = 0; i < n; i++) { const x = X - 0.03 - (i + 0.5) * d, y = hore ? F + H * (i + 1) / n : F - H * (i + 1) / n; if (!hore && i === n - 1) continue; b.box(x, hore ? y - 0.02 : (y + DO) / 2, zc, d, hore ? 0.04 : Math.max(0.02, y - DO), w - 0.02, MOD); if (hore) b.box(x + d / 2 - 0.01, y - H / n / 2, zc, 0.02, H / n, w - 0.02, MOD); b.box(x + (hore ? d / 2 - 0.02 : -d / 2 + 0.02), y + 0.003, zc, 0.03, 0.008, w - 0.04, 0xd8dadb); }
  if (hore) { const a = zb + w0, c = zb + w1, A = [X - 0.03, F - 0.05], B = [-0.45, HO - 0.05]; b.quad([B[0], B[1], a], [A[0], A[1], a], [A[0], A[1], c], [B[0], B[1], c], STE); } // spodok schodov nad dolnými oddielmi
  for (const z of [w0 + 0.05, w1 - 0.05]) b.rod([X - 0.06, F + 0.9, zb + z], hore ? [-0.4, HO + 0.9, zb + z] : [-0.32, DO + 0.95, zb + z], 0.014, OC, 8);
}
/** dvere oddielu otvorené do steny a rám v rovine z medzi x0 a x1 */
const ramik = (b, x0, x1, z, y, h, col) => { for (const x of [x0, x1]) b.box(x, y + h / 2, z, 0.035, h, 0.06, col); b.box((x0 + x1) / 2, y + h, z, x1 - x0, 0.04, 0.06, col); };
const kus = (b, x0, x1, y0, y1, z, col, t = 0.035) => { if (x1 > x0 && y1 > y0) b.box((x0 + x1) / 2, (y0 + y1) / 2, z, x1 - x0, y1 - y0, t, col); };
/** steny schodiska v rovine z: dolu od podlahy po strop oddielov, hore od stupňov po strechu; otvor dverí je pri podeste */
function bokD(b, z) { kus(b, -0.38, X, DO, SD + 0.12, z, STE); kus(b, -0.15, X, SD, 3.22, z, STE); kus(b, -0.95, -0.38, DO + 1.88, SD, z, STE); ramik(b, -0.95, -0.38, z, DO, 1.86, OC); }
function bokH(b, z, dv = 1) { for (let i = 0; i < 6; i++) { const x1 = X - i * 0.163, x0 = x1 - 0.163; kus(b, x0, x1, hH(x1) - 0.05, SK, z, STE); } if (dv) { kus(b, -0.97, -0.45, HO + 1.82, SK - 0.1, z, STE); ramik(b, -0.97, -0.45, z, HO, 1.8, OC); } }

function interier() {
  const r = nahoda(7670), S = [], L = [], b = new Builder(), pod = (x0, x1, z0, z1, y, c) => b.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], c), str = (x0, x1, z0, z1, y, c = 0xeeeee9) => b.quad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], c), Z = K_ - 0.04;
  // --- plášť: podlahy, stropy, steny s oknami
  pod(X, 1.34, -JAMA, JAMA, F, 0x3a4048); pod(-1.34, 1.34, JAMA - 0.4, Z, F, 0x3a4048); pod(-1.34, 1.34, -Z, -JAMA + 0.4, F, 0x3a4048); pod(-1.34, X, Z0, -Z0, DO, KOB); str(X, 1.34, -JAMA, JAMA, SC); str(-1.34, 1.34, JAMA - 0.4, Z, SC); str(-1.34, 1.34, -Z, -JAMA + 0.4, SC);
  const doska = (z0, z1, xk) => { if (z1 - z0 > 0.01) { pod(-1.34, xk, z0, z1, HO, KOB); str(-1.34, xk, z0, z1, SD); } }; { const D = [...[1, 3, 6, 8].map((k) => [hr(k) - W, hr(k) + W, -0.15]), ...[2, 7].map((k) => [hr(k) - W, hr(k) + W, -0.45]), [Z14 - W, Z14 + W, -0.45]].sort((a, c) => a[0] - c[0]); let z = Z0; for (const [a, c, x] of D) { doska(z, a, X); doska(a, c, x); z = c; } doska(z, -Z0, X); }
  stena(b, -1.34, 1, Z0, -Z0, [[DO, SD, STE]], OL.slice(3)); stena(b, -1.34, 1, Z0, -Z0, [[HO, PV[0][1], STE]], []); for (const [a, c] of [[-Z, Z0], [-Z0, Z]]) stena(b, -1.34, 1, a, c, [[F, SC, STE]], [...OL.slice(0, 3), ...otvory(DVD, F)]); stena(b, 1.34, -1, -Z, Z, [[F, 1.95, 0xd5d7d4], [1.95, SC, STE]], [...OP, ...otvory(DVD, F)]);
  const q = sikma(b, -1, PV[0], PV[1], Z0, -Z0, OH, STE, false); for (let i = 1; i < 3; i++) sikma(b, -1, PV[i], PV[i + 1], Z0, -Z0, [], 0xeeeee9, false); str(-0.3, X + 0.02, Z0, -Z0, SK + 0.06); for (const o of OH) obkladS(b, q, o, 0x24282a); for (const o of OL) obklad(b, -1, 1.355, o, 0x24282a, 0.06); for (const o of OP) obklad(b, 1, 1.355, o, 0x24282a, 0.06); for (const s of [-1, 1]) ramDveri(b, s, DVD, F);
  for (const e of [-1, 1]) for (const s of [-1, 1]) b.box(s * 0.88, 2.3, e * (Z - 0.02), 0.94, 2.1, 0.03, 0xdadbd7).box(s * 0.43, 2.27, e * (Z - 0.03), 0.05, 2.08, 0.06, 0x8f9695).box(s * 0.46, 2.27, e * 13.08, 0.05, 2.1, 0.4, 0x1d1f21); for (const e of [-1, 1]) b.box(0, 3.33, e * (Z - 0.02), 0.9, 0.12, 0.05, 0x8f9695).box(0, 3.33, e * 13.08, 0.96, 0.06, 0.4, 0x1d1f21).box(0, F - 0.02, e * 13.05, 0.92, 0.05, 0.46, 0x6d7375);

  // --- stena chodbičky: drevený obklad s otvormi na schody, madlo pri oknách
  { const O = [...[1, 3, 6, 8].map((k) => [hr(k), 0]), ...[2, 7].map((k) => [hr(k), 1]), [Z14, 1]].sort((a, c) => a[0] - c[0]); let z = -7.3; for (const [c, h] of O) { b.box(X, (F + SC) / 2, (z + c - 0.37) / 2, 0.045, SC - F, c - 0.37 - z, DR).box(X, 3.27, c, 0.045, 0.08, 0.74, DR2); for (const k of [-0.37, 0.37]) b.box(X, 2.25, c + k, 0.06, 2.0, 0.03, 0x5a6aa0); b.box(X + 0.028, F + 1.55, c + 0.5, 0.006, 0.16, 0.18, 0x2350a8).rod([X + 0.034, F + 1.51, c + 0.5], [X + 0.034, F + 1.6, c + 0.5], 0.008, 0xffffff, 5); for (const u of [-0.03, 0.03]) b.rod([X + 0.034, F + (h ? 1.6 : 1.51), c + 0.5], [X + 0.034, F + (h ? 1.565 : 1.545), c + 0.5 + u], 0.007, 0xffffff, 5); z = c + 0.37; } b.box(X, (F + SC) / 2, (z + 7.3) / 2, 0.045, SC - F, 7.3 - z, DR); }
  b.box(X + 0.01, (DO + F) / 2 - 0.015, 0, 0.03, F - DO - 0.03, -2 * Z0, STE); b.rod([1.27, 1.95, -11.2], [1.27, 1.95, 11.3], 0.017, OC, 8); for (let i = 0; i < 12; i++) b.box(0.94, F + 0.006, -10.5 + i * 1.9, 0.5, 0.005, 0.05, 0x4c5560);

  // --- oddiely 2. triedy dolu: dvojice pri spoločných schodoch
  for (const k of [0, 2, 4, 5, 7, 9]) { const z = hr(k) + (k === 0 ? 0.02 : k === 9 ? -0.02 : 0); if (k === 2 || k === 7) for (let i = 0; i < 6; i++) { const x1 = X - i * 0.163; kus(b, x1 - 0.163, x1, DO, Math.min(SD, hH(x1) - 0.02), z, STE); } if (k === 2 || k === 7) kus(b, -1.34, X - 0.978, DO, SD, z, STE); else kus(b, -1.34, X, DO, SD, z, STE); }
  for (const k of [1, 3, 6, 8]) { schody(b, hr(k), 0); for (const s of [-1, 1]) bokD(b, hr(k) + s * W); kus(b, -1.34, -0.95, DO, SD, hr(k), STE); }
  for (const [k, d] of DOLE) { const zb = hr(k), zl = zb + d * 1.24, pod2 = [2, 7].includes(k + d); lozko(b, DO + 0.42, zl, L, r); b.box(-0.41, DO + 0.19, zl, 1.78, 0.36, 0.58, 0x55595b); if (pod2) b.box(-0.72, 1.72, zb + d * 1.5, 1.18, 0.62, 0.12, MOD).box(-0.72, 1.72, zb + d * 1.435, 1.12, 0.56, 0.01, 0x55618c); else lozko(b, DO + 1.28, zl, L, r, 1);
    umyvadlo(b, DO, zb + d * 0.72); b.box(-1.31, DO + 0.3, zb + d * 0.72, 0.06, 0.5, 0.4, 0xd5d8d6).box(-0.1, DO + 1.35, zb + d * 0.445, 0.3, 0.4, 0.012, 0x9fb4bd).box(0.28, DO + 1.3, zb + d * 0.445, 0.14, 0.2, 0.01, 0x23307a).box(-0.6, SD - 0.01, zb + d * 0.72, 0.5, 0.012, 0.14, 0xfff6e2); for (const x of [0.32, 0.42]) b.rod([x, DO + 1.62, zb + d * 0.45], [x, DO + 1.6, zb + d * 0.52], 0.01, OC, 6); if (r() < 0.5) b.rod([-1.24, DO + 0.8, zb + d * 0.52], [-1.24, DO + 0.98, zb + d * 0.52], 0.028, 0x6fb4d8, 9); }

  // --- hore: štyri oddiely Deluxe a jeden malý v strede
  for (const k of [2, 7]) { schody(b, hr(k), 1); for (const s of [-1, 1]) bokH(b, hr(k) + s * W); kus(b, -1.32, -0.97, HO, 3.6, hr(k), STE); } schody(b, Z14, 1); bokH(b, Z14 + W, 0); for (const k of [0, 4, 5, 9]) { const z = hr(k); kus(b, -0.8, X, HO, SK + 0.05, z, STE); kus(b, -1.12, -0.8, HO, 3.92, z, STE); kus(b, -1.33, -1.12, HO, 3.0, z, STE); }
  { let z = Z0; b.box(X, (SC + SK) / 2, 0, 0.04, SK - SC + 0.1, -2 * Z0, STE); for (const c of [hr(1), hr(2), hr(3), Z14, hr(6), hr(7), hr(8), -Z0 + W]) { b.box(X - 0.02, (HO + SC) / 2, (z + c - W) / 2, 0.02, SC - HO, c - W - z, STE); z = c + W; } }
  for (const [k, d] of HORE) { const zb = hr(k), zl = zb + d * 2.82, zw = zb + d * 1.62; lozko(b, HO + 0.42, zl, L, r); b.box(-0.41, HO + 0.19, zl, 1.78, 0.36, 0.58, 0x55595b); b.box(-0.24, HO + 1.2, zl, 1.5, 0.09, 0.62, MOD).box(-0.24, HO + 1.275, zl, 1.46, 0.07, 0.58, BI); L.push([-0.24, HO + 1.32, zl]);
    // vlastná sprcha a WC: zaoblená bunka s posuvnými dverami, umývadlo pri okne, stolík a dve kreslá
    b.box(-0.19, (HO + SK) / 2, zw, 0.08, SK - HO, 0.98, 0xeef0ee).box(0.18, (3.22 + SK) / 2, zw, 0.66, SK - 3.22, 0.98, 0xeef0ee).box(0.18, (HO + 3.22) / 2, zw - 0.46, 0.66, 3.22 - HO, 0.05, 0xeef0ee).box(0.18, (HO + 3.22) / 2, zw + 0.46, 0.66, 3.22 - HO, 0.05, 0xeef0ee).rod([-0.23, HO, zw - d * 0.29], [-0.23, SK, zw - d * 0.29], 0.2, 0xeef0ee, 18).box(-0.24, HO + 0.93, zw + d * 0.2, 0.03, 1.82, 0.52, 0xdfe3e2).box(-0.26, HO + 0.95, zw - d * 0.01, 0.03, 0.2, 0.03, OC).box(-0.258, HO + 1.5, zw + d * 0.24, 0.006, 0.13, 0.3, 0x2350a8);
    for (const u of [-0.06, 0.06]) b.box(-0.262, HO + 1.5, zw + d * 0.24 + u, 0.004, 0.07, u < 0 ? 0.035 : 0.05, 0xffffff); b.rod([-1.05, HO + 0.7, zb + d * 1.45], [-1.05, HO + 0.73, zb + d * 1.45], 0.26, BI, 24).rod([-1.05, HO, zb + d * 1.45], [-1.05, HO + 0.7, zb + d * 1.45], 0.03, OC, 10);
    for (const [u, w] of [[0.82, 1], [2.08, -1]]) { const z = zb + d * u, o = d * w; b.box(-0.98, HO + 0.41, z, 0.48, 0.1, 0.44, 0x4a4e55).box(-0.98, HO + 0.7, z - o * 0.22, 0.48, 0.5, 0.08, 0x4a4e55).rod([-0.98, HO, z], [-0.98, HO + 0.37, z], 0.03, OC, 10).rod([-0.98, HO, z], [-0.98, HO + 0.02, z], 0.19, OC, 18); S.push({ x: -0.98, z, y: HO - 0.02, ry: o > 0 ? Math.PI : 0 }); }
    if (r() < 0.8) b.box(-1.05, HO + 0.74, zb + d * 1.5, 0.22, 0.02, 0.16, 0xe8e2d2).rod([-1.12, HO + 0.73, zb + d * 1.33], [-1.12, HO + 0.9, zb + d * 1.33], 0.03, 0xc4261d, 10); b.box(-0.3, SK + 0.05, zb + d * 1.2, 0.6, 0.015, 0.16, 0xfff6e2).box(0.2, HO + 1.3, zb + d * 0.445, 0.4, 0.7, 0.012, 0x9fb4bd); }
  { const z = Z14 + W + 0.36; lozko(b, HO + 0.42, z + 0.02, L, r); b.box(-0.41, HO + 0.19, z + 0.02, 1.78, 0.36, 0.56, 0x55595b).box(-0.24, HO + 1.2, z + 0.02, 1.5, 0.09, 0.6, MOD).box(-0.24, HO + 1.275, z + 0.02, 1.46, 0.07, 0.56, BI); L.push([-0.24, HO + 1.32, z + 0.02]); umyvadlo(b, HO, Z14 - 0.12); }

  // --- predný koniec: sprcha pre cestujúcich a technické skrine
  b.box(X, (F + SC) / 2, -9.4, 0.045, SC - F, 4.2, DR).box(-0.4, (F + SC) / 2, -7.3, 1.9, SC - F, 0.04, STE).box(-0.4, (F + SC) / 2, -11.5, 1.9, SC - F, 0.05, STE).box(X + 0.03, 2.25, -8.7, 0.012, 1.96, 0.66, 0xdfe3e2).box(X + 0.045, F + 1.0, -8.44, 0.03, 0.12, 0.03, OC).box(X + 0.038, F + 1.55, -8.7, 0.006, 0.16, 0.16, 0x2350a8); for (let i = 0; i < 4; i++) b.rod([X + 0.044, F + 1.585, -8.745 + i * 0.03], [X + 0.044, F + 1.51, -8.755 + i * 0.03], 0.005, 0xffffff, 4); for (const z of [-9.7, -10.4, -11.1]) b.box(X + 0.028, 2.27, z, 0.008, 1.98, 0.66, TEH).box(X + 0.036, F + 1.0, z + 0.26, 0.012, 0.1, 0.03, CI); b.box(X + 0.036, F + 1.5, -10.4, 0.004, 0.16, 0.18, 0xe8b01e);

  // --- zadný koniec: oddiel vo výške chodbičky, kuchynka sprievodcu a WC
  { const z0 = 7.3, z1 = 8.98; b.box(-0.4, (F + SC) / 2, z0, 1.9, SC - F, 0.04, STE).box(-0.4, (F + SC) / 2, z1, 1.9, SC - F, 0.04, STE).box(X, (F + SC) / 2, z0 + 0.06, 0.045, SC - F, 0.12, DR).box(X, (F + SC) / 2, (8.04 + z1) / 2, 0.045, SC - F, z1 - 8.04, DR).box(X, 3.27, 7.73, 0.045, 0.06, 0.64, DR2); for (const k of [7.42, 8.04]) b.box(X, 2.24, k, 0.06, 1.98, 0.03, OC); lozko(b, F + 0.42, 8.62, L, r); b.box(-0.41, F + 0.19, 8.62, 1.78, 0.36, 0.58, 0x55595b); lozko(b, F + 1.3, 8.62, L, r, 1); umyvadlo(b, F, 7.62); b.box(-0.2, F + 1.4, z0 + 0.026, 0.4, 0.6, 0.012, 0x9fb4bd); }
  { const z0 = 9.0, z1 = 10.36; b.box(X, (F + SC) / 2, z0 + 0.16, 0.045, SC - F, 0.32, DR).box(X, (F + SC) / 2, z1 - 0.12, 0.045, SC - F, 0.28, DR).box(-0.98, F + 0.45, 9.68, 0.62, 0.9, 1.3, 0xb9bfc1).box(-0.98, F + 0.91, 9.68, 0.64, 0.03, 1.3, 0xd5dadb).box(-1.14, F + 1.12, 9.25, 0.34, 0.4, 0.36, CI).box(-0.965, F + 1.16, 9.25, 0.006, 0.1, 0.2, 0x3f86cf).box(-0.95, F + 0.925, 10.0, 0.34, 0.01, 0.4, 0x8e9699).rod([-1.2, F + 0.93, 10.0], [-1.1, F + 1.14, 10.0], 0.013, OC, 8).box(-0.2, F + 0.95, z0 + 0.2, 0.7, 1.9, 0.34, TEH).box(-0.2, F + 1.2, z0 + 0.375, 0.62, 0.02, 0.006, 0x6d7375); for (const y of [1.5, 1.78]) { b.box(-0.45, F + y, z1 - 0.18, 1.4, 0.02, 0.3, 0xc3c8ca); for (let i = 0; i < 8; i++) b.rod([-1.0 + i * 0.16, F + y + 0.01, z1 - 0.18], [-1.0 + i * 0.16, F + y + 0.12, z1 - 0.18], 0.035, [0xf4f4f0, 0xdbe7ea, 0xc4261d, 0x3a3e40][i % 4], 9); } }
  wc(b, -1.34, 0.5, 11.0); for (const s of [-1, 1]) b.box(s * 1.05, F + 0.006, 12.15, 0.5, 0.012, 0.7, 0x3b3f41).box(s * 0.8, F + 0.013, 12.15, 0.05, 0.004, 0.8, 0xe8c81c); b.box(0, F + 0.006, 12.15, 0.8, 0.008, 0.7, 0x26282a).rod([1.1, 1.5, 12.76], [1.1, 1.95, 12.76], 0.07, 0xc4261d, 12); b.box(-0.9, 1.75, 12.72, 0.4, 0.9, 0.2, 0x7f8786); return { b, S, lezia: L };
}
/** miesta, kde sa dá stáť: [x0, x1, z0, z1, výška alebo funkcia x] */
const PLAN = [[0.74, 1.14, -12.2, 12.5, F], [-0.35, 1.1, -12.55, -11.75, F], [-0.3, 0.3, -13.3, -12.3, F], [-1.05, 1.1, 11.8, 12.55, F], [-0.3, 0.3, 12.3, 13.3, F], [0.2, 0.85, 7.63, 7.83, F], [-0.85, 0.35, 7.6, 8.05, F], [0.2, 0.85, 9.5, 9.95, F], [-0.45, 0.35, 9.55, 9.95, F],
  ...[1, 3, 6, 8].flatMap((k) => [[-0.35, 0.85, hr(k) - 0.2, hr(k) + 0.2, hD], [-0.85, -0.3, hr(k) - 0.22, hr(k) + 0.22, DO]]), ...DOLE.flatMap(([k, d]) => { const m = (a, c) => (d > 0 ? [hr(k) + a, hr(k) + c] : [hr(k) - c, hr(k) - a]); return [[-0.8, -0.54, ...m(0.1, 0.72), DO], [-0.85, 0.35, ...m(0.58, 0.74), DO]]; }),
  ...[hr(2), hr(7), Z14].flatMap((z) => [[-0.45, 0.85, z - 0.2, z + 0.2, hH], [-0.75, -0.4, z - 0.22, z + 0.22, HO]]), ...HORE.flatMap(([k, d]) => { const m = (a, c) => (d > 0 ? [hr(k) + a, hr(k) + c] : [hr(k) - c, hr(k) - a]); return [[-0.7, -0.5, ...m(0.1, 2.35), HO], [-0.7, 0.3, ...m(0.6, 0.94), HO], [-0.7, 0.3, ...m(2.28, 2.36), HO]]; })];

export const wlabm = { PLAN,
  id: 'WLP', nazov: 'Poschodový lôžkový vozeň WLABm', napis: ['', ''], novy: true, obsad: 0.5, lozka: 0.6, zad: [[0.5, 1.34], [0.5, 1.34]], priecky: [], wc: [{ x: 0.5, s: 1, h: 1.84, z: 11.0 }], dvere: [12.15, 12.15], chodba: [], roz: { len: 26.4, bogie: 9.5, wheel: 0.46, mass: 62000, bv: 90 },
  texty: [['SK-ZSSK  WLABm  61 56 76-70 312-2', 0.085, 1.04, -9.4, '#23282b', HW + 0.006], ['160 km/h', 0.07, 1.04, 9.6, '#23282b', HW + 0.006], ['LÔŽKOVÝ VOZEŇ  SCHLAFWAGEN', 0.12, 1.6, 9.6, '#c4161c', HW + 0.006]],
  exterier, interier, os: [[-13.3, 0, F], [-12.2, 0.1, F], [-11.9, 0.94, F], [11.7, 0.94, F], [12.2, 0.1, F], [13.3, 0, F]],
  podlaha(x, z, y) { let b = null; for (const [x0, x1, a, c, h] of PLAN) if (x >= x0 - 1e-6 && x <= x1 + 1e-6 && z >= a - 1e-6 && z <= c + 1e-6) { const v = typeof h === 'function' ? h(x) : h; if (b === null || (y === null ? Math.abs(v - F) < Math.abs(b - F) : Math.abs(v - y) < Math.abs(b - y))) b = v; } return b; },
  svetla() { const b = new Builder(), T = 0xfff3d6; for (let i = 0; i < 12; i++) b.box(0.94, SC - 0.02, -10.6 + i * 1.9, 0.12, 0.02, 1.1, T); for (const [k, d] of DOLE) b.box(-0.5, SD - 0.02, hr(k) + d * 0.8, 0.7, 0.012, 0.1, T); for (const [k, d] of HORE) b.box(-0.25, SK + 0.03, hr(k) + d * 1.0, 0.1, 0.012, 1.0, T); for (const [x, z] of [[-0.4, 8.1], [-0.4, 9.7], [0, 12.15], [0.2, -12.1]]) b.box(x, SC - 0.02, z, 0.3, 0.02, 0.3, T); return b.build(); },
};
