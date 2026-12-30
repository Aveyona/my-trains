// Vozne Korytničky, trať Ružomberok – Korytnica kúpele, rozchod 760 mm: drevený osobný vozeň z roku 1908 a krytý vozeň s debnami minerálnej vody.
// Doložené je len to, že tu takéto vlaky jazdili (rok 1908 je otvorenie trate). Rozmery, farby a vnútro sú odhad podľa bežných dvojnápravových vozňov úzkorozchodných tratí z tých rokov.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { V } from './nakladne.js';
import { nahoda } from './ludia.js';
import { PMAT, koleso } from '../pancier.js';

const RK = 0.33, CI = 0x1d1f21, RAM = 0x2b2d2e, KOV = 0x8d8a80, MB = 0xa98a4a, PODL = 0x7a6246, DRV = 0xb58a55, DR2 = 0x8f673b, KREM = 0xe6dcc0;
const tm = (c, k) => [16, 8, 0].reduce((a, s) => a | Math.min(255, Math.round(((c >> s) & 255) * k)) << s, 0);
let GN = null;
/** dvojkolesie s lúčovými kolesami na rozchod 760 mm */
export function uzkeKolesa() { if (!GN) { const b = new Builder(); for (const s of [-1, 1]) koleso(b, s * 0.42, 0, 0, RK, s, 9); b.rod([-0.62, 0, 0], [0.62, 0, 0], 0.045, 0x3a3835, 12); GN = b.build(); } const B = new THREE.Group(), q = new THREE.Mesh(GN, PMAT); q.position.y = RK; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B; }
/** rám s ložiskami, listovými pružinami a stredným spriahadlom; L = dĺžka cez spriahadlá, K = polovica rámu, na = poloha nápravy, X = polovica šírky */
export function ramUzky(b, L, K, na, X, y) {
  b.box(0, y - 0.09, 0, 2 * X - 0.06, 0.1, 2 * K, RAM); for (const s of [-1, 1]) { b.box(s * 0.6, y - 0.19, 0, 0.08, 0.18, 2 * K, CI); for (const q of na ? [-na, na] : []) { b.box(s * 0.6, 0.42, q - 0.17, 0.05, 0.5, 0.05, CI).box(s * 0.6, 0.42, q + 0.17, 0.05, 0.5, 0.05, CI).box(s * 0.62, RK, q, 0.13, 0.18, 0.2, 0x34363a).rod([s * 0.68, RK, q], [s * 0.7, RK, q], 0.06, KOV, 12); for (let i = 0; i < 4; i++) b.box(s * 0.62, 0.49 + i * 0.024, q, 0.07, 0.02, 0.36 + i * 0.16, i % 2 ? 0x45484a : 0x303335); for (const e of [-1, 1]) b.box(s * 0.62, 0.62, q + e * 0.44, 0.06, 0.12, 0.05, CI).box(s * 0.44, 0.4, q + e * (RK + 0.06), 0.09, 0.24, 0.05, 0x4a4038); } }
  for (const e of [-1, 1]) { b.box(0, y - 0.13, e * K, 2 * X - 0.1, 0.24, 0.07, RAM); const z = e * (L / 2); b.box(0, 0.66, e * (K + L / 2) / 2 - e * 0.08, 0.16, 0.14, L / 2 - K, CI).rod([-0.14, 0.66, z - e * 0.03], [0.14, 0.66, z - e * 0.03], 0.075, 0x34363a, 14).rod([0.26, y - 0.2, e * K], [0.3, 0.38, z - e * 0.08], 0.02, CI, 8); }
}
/** oblúková strecha: X = polovica šírky, z od -K do K, dole = farba podhľadu */
function strecha(b, X, y, v, K, col, dole, N = 12) { for (let i = 0; i < N; i++) { const a = -1 + 2 * i / N, c = a + 2 / N, P = [a * X, y + v * (1 - a * a)], Q = [c * X, y + v * (1 - c * c)]; if (col !== null) { b.quad([P[0], P[1] + 0.035, K], [Q[0], Q[1] + 0.035, K], [Q[0], Q[1] + 0.035, -K], [P[0], P[1] + 0.035, -K], col); for (const e of [-1, 1]) { const A = [[P[0], P[1], e * K], [Q[0], Q[1], e * K], [Q[0], Q[1] + 0.035, e * K], [P[0], P[1] + 0.035, e * K]]; b.quad(...(e > 0 ? A : A.reverse()), tm(col, 0.8)); } } if (dole !== null) b.quad([P[0], P[1], -K], [Q[0], Q[1], -K], [Q[0], Q[1], K], [P[0], P[1], K], dole); } }
/** štít pod strechou z oboch strán */
const stit = (b, X, y0, y, v, z, col, N = 12) => { for (let i = 0; i < N; i++) { const a = -1 + 2 * i / N, c = a + 2 / N, A = [[a * X, y0, z], [c * X, y0, z], [c * X, y + v * (1 - c * c), z], [a * X, y + v * (1 - a * a), z]]; b.quad(...A, col); b.quad(...A.slice().reverse(), col); } };

// ---- osobný vozeň: štyri kupé bez priečok, vľavo dvojmiestne a vpravo jednomiestne lavice, na koncoch otvorené plošiny ----
const F = 0.95, X = 1.08, IX = 1.02, K = 3.15, KP = 3.95, LO = 8.5, Y1 = 2.78, VS = 0.3, OK = [1.82, 2.52], UL = 0.14, DS = 0.31, KUPE = [-2.25, -0.75, 0.75, 2.25], OW = 0.45, C1 = 0x3f5a3c;
/** bočná stena s oknami; x = poloha, h = hrúbka, col(y) */
function bok(b, x, h, col, Z0 = -K, Z1 = K) { const S = (z0, z1, a, c) => b.box(x, (a + c) / 2, (z0 + z1) / 2, h, c - a, z1 - z0, col((a + c) / 2)); S(Z0, Z1, F - 0.12, 1.72); S(Z0, Z1, 1.72, OK[0]); S(Z0, Z1, OK[1], Y1 + 0.02); let z = Z0; for (const k of KUPE) for (const q of [-0.32, 0.32]) { S(z, k + q - OW / 2, OK[0], OK[1]); z = k + q + OW / 2; } S(z, Z1, OK[0], OK[1]); }
/** otvorené plošiny s čelami vozňa; zvnútra ich treba nakresliť znova, lebo vlastnú skriňu hra vtedy nekreslí */
function plosiny(b) {
  const T = tm(C1, 0.78); for (const s of [-1, 1]) {
    for (const e of [-1, 1]) { // schodíky a zábradlie plošiny, vstup je zboku pri stene vozňa
      const z = e * 3.42; b.box(s * 1.0, 0.36, z, 0.26, 0.03, 0.46, DR2).box(s * 0.96, 0.64, z, 0.24, 0.03, 0.46, DR2); for (const q of [-1, 1]) b.box(s * 1.05, 0.62, z + q * 0.24, 0.03, 0.58, 0.025, CI); b.rod([s * (X - 0.02), F, e * (K + 0.05)], [s * (X - 0.02), 2.0, e * (K + 0.05)], 0.014, MB, 8);
      b.rod([s * (X - 0.05), F, e * (KP - 0.05)], [s * (X - 0.05), Y1 + 0.02, e * (KP - 0.05)], 0.022, CI, 10).rod([s * (X - 0.05), F, e * 3.7], [s * (X - 0.05), 1.92, e * 3.7], 0.014, CI, 8).rod([s * (X - 0.05), 1.92, e * 3.7], [s * (X - 0.05), 1.92, e * (KP - 0.05)], 0.016, CI, 8); b.rod([s * (X - 0.05), 1.92, e * (KP - 0.05)], [s * 0.36, 1.92, e * (KP - 0.05)], 0.016, CI, 8); for (let i = 0; i < 6; i++) b.rod([s * (0.36 + i * 0.12), F, e * (KP - 0.05)], [s * (0.36 + i * 0.12), 1.92, e * (KP - 0.05)], 0.009, CI, 6); } }
  for (const e of [-1, 1]) { const z = e * (K - 0.02), P = (x0, x1, a, c) => b.box((x0 + x1) / 2, (a + c) / 2, z, x1 - x0, c - a, 0.04, C1); P(-X, UL - DS, F, Y1); P(UL + DS, X, F, Y1); P(UL - DS, UL + DS, 2.72, Y1); for (const x of [UL - DS, UL + DS]) b.box(x, 1.84, z, 0.035, 1.78, 0.06, DR2); b.box(UL, 2.73, z, 2 * DS + 0.05, 0.035, 0.06, DR2); stit(b, X, Y1, Y1, VS, z, C1); for (let x = -X + 0.1; x < X; x += 0.105) if (Math.abs(x - UL) > DS + 0.03) b.box(x, 1.85, e * (K + 0.001), 0.008, 1.76, 0.004, T);
    b.rod([-0.62, F, e * 3.78], [-0.62, 1.86, e * 3.78], 0.02, CI, 10).geo(new THREE.TorusGeometry(0.14, 0.013, 8, 24).rotateX(Math.PI / 2), 0x7a2a22, new THREE.Matrix4().makeTranslation(-0.62, 1.87, e * 3.78)); for (let i = 0; i < 4; i++) { const a = i * 1.571; b.rod([-0.62, 1.87, e * 3.78], [-0.62 + Math.cos(a) * 0.14, 1.87, e * 3.78 + Math.sin(a) * 0.14], 0.007, 0x7a2a22, 6); } } // ručná brzda na plošine
}
function osobnyVon() {
  const b = new Builder(), sk = new Builder(), T = tm(C1, 0.78); ramUzky(b, LO, KP, 1.75, X, F); b.box(0, F - 0.02, 0, 2 * X, 0.04, 2 * KP, PODL);
  for (const s of [-1, 1]) { bok(b, s * (X - 0.02), 0.04, () => C1); for (let z = -K + 0.105; z < K; z += 0.105) { b.box(s * (X + 0.001), 1.27, z, 0.004, 0.86, 0.008, T); } b.box(s * (X + 0.008), 1.72, 0, 0.02, 0.05, 2 * K, T).box(s * (X + 0.008), F - 0.1, 0, 0.02, 0.05, 2 * K, T).box(s * (X + 0.008), 2.6, 0, 0.02, 0.04, 2 * K, T);
    for (const k of KUPE) for (const q of [-0.32, 0.32]) { const z = k + q; for (const y of OK) b.box(s * (X + 0.002), y, z, 0.05, 0.035, OW + 0.05, DR2); for (const e of [-1, 1]) b.box(s * (X + 0.002), (OK[0] + OK[1]) / 2, z + e * OW / 2, 0.05, OK[1] - OK[0], 0.035, DR2); b.box(s * (X + 0.002), 2.32, z, 0.03, 0.022, OW, DR2); sk.box(s * (X - 0.02), (OK[0] + OK[1]) / 2, z, 0.008, OK[1] - OK[0], OW, 0xffffff); } }
  plosiny(b);
  strecha(b, X + 0.09, Y1, VS + 0.02, KP + 0.05, 0x55585a, 0x9b8763); for (const z of [-2.1, 0, 2.1]) b.rod([0, Y1 + VS, z], [0, Y1 + VS + 0.13, z], 0.07, 0x3a3d3f, 14).rod([0, Y1 + VS + 0.13, z], [0, Y1 + VS + 0.17, z], 0.12, 0x3a3d3f, 16); b.rod([-0.72, Y1 + 0.1, 2.72], [-0.72, Y1 + 0.75, 2.72], 0.05, 0x2a2c2e, 14).rod([-0.72, Y1 + 0.75, 2.72], [-0.72, Y1 + 0.8, 2.72], 0.08, 0x2a2c2e, 14); return { telo: b.build(), sklo: sk.build() };
}
function lavica(b, S, x0, x1, z, d, n) { // drevená latková lavica, z = operadlo, d = kam sa pozerá
  const m = (x0 + x1) / 2, w = x1 - x0; for (let i = 0; i < 5; i++) b.box(m, F + 0.44, z + d * (0.09 + i * 0.085), w, 0.024, 0.07, i % 2 ? DRV : tm(DRV, 0.93)); for (let i = 0; i < 6; i++) b.box(m, F + 0.56 + i * 0.105, z + d * (0.05 - i * 0.006), w, 0.085, 0.018, i % 2 ? DRV : tm(DRV, 0.93)); for (const x of [x0 + 0.02, x1 - 0.02]) b.box(x, F + 0.22, z + d * 0.25, 0.035, 0.44, 0.4, DR2).box(x, F + 0.62, z + d * 0.03, 0.035, 1.2, 0.05, DR2);
  for (let i = 0; i < n; i++) S.push({ x: x0 + w * (i + 0.5) / n, z: z + d * 0.3, y: F, ry: d > 0 ? Math.PI : 0 });
}
function osobnyDnu() {
  const b = new Builder(), S = [], st = (y) => (y < 1.8 ? DRV : KREM); for (const s of [-1, 1]) { bok(b, s * (IX + 0.005), 0.02, st); for (const y of [1.76, 2.58]) b.box(s * (IX - 0.01), y, 0, 0.03, 0.05, 2 * K - 0.06, DR2); for (const k of KUPE) for (const q of [-0.32, 0.32]) { for (const y of OK) b.box(s * (IX - 0.005), y, k + q, 0.03, 0.03, OW + 0.04, DR2); for (const e of [-1, 1]) b.box(s * (IX - 0.005), (OK[0] + OK[1]) / 2, k + q + e * OW / 2, 0.03, OK[1] - OK[0], 0.03, DR2); }
    for (let z = -K + 0.21; z < K; z += 0.21) b.box(s * (IX - 0.007), 1.34, z, 0.004, 0.78, 0.008, DR2); // drevené obloženie
    for (const o of [0.05, 0.14, 0.23, 0.32]) b.rod([s * (IX - o), 2.62, -K + 0.1], [s * (IX - o), 2.62, K - 0.1], o > 0.3 ? 0.014 : 0.009, o > 0.3 ? DR2 : 0xa99c7c, 7); for (const z of [-3, -1.5, 0, 1.5, 3]) b.rod([s * IX, 2.48, z], [s * (IX - 0.33), 2.62, z], 0.011, CI, 7); }
  for (let i = 0; i < 14; i++) b.box(-0.948 + i * 0.146, F + 0.006, 0, 0.14, 0.012, 2 * K, i % 3 ? PODL : tm(PODL, 0.9));
  for (const e of [-1, 1]) { const z = e * (K - 0.05), P = (x0, x1, a, c, col) => b.box((x0 + x1) / 2, (a + c) / 2, z, x1 - x0, c - a, 0.02, col); for (const [a, c, q] of [[F, 1.76, DRV], [1.76, Y1, KREM]]) { P(-IX, UL - DS, a, c, q); P(UL + DS, IX, a, c, q); } P(UL - DS, UL + DS, 2.72, Y1, KREM); stit(b, IX, Y1, Y1, VS, z, KREM); for (const x of [UL - DS, UL + DS]) b.box(x, 1.84, z, 0.05, 1.78, 0.05, DR2); b.box(UL, 2.73, z, 2 * DS, 0.04, 0.05, DR2).box(-0.62, 2.1, z - e * 0.014, 0.42, 0.3, 0.008, 0xf0e9d4).box(-0.62, 2.1, z - e * 0.012, 0.46, 0.34, 0.006, DR2); for (let i = 0; i < 4; i++) b.box(-0.62, 2.19 - i * 0.05, z - e * 0.02, 0.32, i ? 0.012 : 0.028, 0.003, 0x4a4238); }
  strecha(b, IX + 0.02, Y1, VS, K - 0.04, null, KREM); for (const z of [-3, -2.25, -1.5, -0.75, 0, 0.75, 1.5, 2.25, 3]) for (let i = 0; i < 8; i++) { const a = -1 + i / 4, c = a + 0.25; b.rod([a * IX, Y1 + VS * (1 - a * a) - 0.008, z], [c * IX, Y1 + VS * (1 - c * c) - 0.008, z], 0.014, DR2, 5); }
  for (const k of KUPE) for (const d of [1, -1]) { lavica(b, S, -IX + 0.02, UL - 0.28, k - d * 0.74, d, 2); if (!(k > 2 && d < 0)) lavica(b, S, UL + 0.28, IX - 0.02, k - d * 0.74, d, 1); }
  { const x = 0.76, z = 2.86; b.rod([x, F, z], [x, F + 0.06, z], 0.19, CI, 18).rod([x, F + 0.06, z], [x, F + 0.8, z], 0.14, 0x26282a, 20).rod([x, F + 0.8, z], [x, F + 0.84, z], 0.17, 0x33363a, 20).rod([x, F + 0.84, z], [x, Y1 + 0.12, z], 0.045, 0x26282a, 14).box(x, F + 0.25, z - 0.14, 0.14, 0.12, 0.03, 0x3d4144).box(x, F + 0.52, z - 0.14, 0.16, 0.14, 0.03, 0x3d4144); } // kachle namiesto poslednej lavice
  for (const z of [-1.5, 1.5]) b.rod([UL, Y1 + VS, z], [UL, 2.86, z], 0.008, MB, 7).rod([UL, 2.86, z], [UL, 2.9, z], 0.085, MB, 18); return { b, S };
}
const osobny = {
  id: 'KOB', nazov: 'Drevený osobný vozeň Korytničky z roku 1908', napis: ['', ''], obsad: 0.6, zad: [[-0.3, 0.3], [-0.3, 0.3]], bezPrechodu: 1, priecky: [], wc: [], dvere: [-3.45, 3.45], F, sirka: X, chodba: [], rozchod: 760,
  podlaha: (x, z) => { const a = Math.abs(z), u = Math.abs(x - UL); return a < 3.82 && (u < 0.15 || (a > K + 0.14 && Math.abs(x) < 0.82) || (KUPE.some((k) => Math.abs(z - k) < 0.15) && x > -0.85 && x < 0.85)) ? F : null; },
  os: [[-3.45, UL, F], [3.45, UL, F]], podv: uzkeKolesa, roz: { len: LO, bogie: 1.75, wheel: RK, mass: 7500, bv: 11 }, exterier: osobnyVon, interier() { const { b, S } = osobnyDnu(), p = osobnyDnu().b; plosiny(p); for (const e of [-1, 1]) p.box(0, F - 0.02, e * (K + KP) / 2, 2 * X, 0.04, KP - K, PODL); strecha(p, X + 0.09, Y1, VS + 0.02, KP + 0.05, 0x55585a, 0x9b8763); return { b: { build() { const g = p.build(); g.userData.hrube = b.build(); return g; } }, S }; },
  svetla() { const b = new Builder(); for (const z of [-1.5, 1.5]) b.rod([UL, 2.76, z], [UL, 2.86, z], 0.055, 0xffe2a8, 16); return b.build(); },
  texty: [['3', 0.26, 1.42, 2.85, '#e7d9ae', X + 0.012], ['3', 0.26, 1.42, -2.85, '#e7d9ae', X + 0.012]], odmena: true, lenKupa: true, zisk: 'Kúpiť sa nedá, jazdí na Korytničke.',
};

// ---- krytý vozeň s debnami minerálnej vody ----
const LN = 7.2, KN = 3.1, XN = 1.02, YN = 2.62, FN = 0.92, HN = 0x6b3b2a, W = 0.62;
function kryty() {
  const b = new Builder(), T = tm(HN, 0.8), r = nahoda(376); ramUzky(b, LN, KN, 1.5, XN, FN); b.box(0, FN + 0.01, 0, 2 * XN - 0.04, 0.03, 2 * KN - 0.04, PODL);
  for (const s of [-1, 1]) { for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const h = (YN - FN + 0.06) / 9; b.box(s * (XN - 0.025), FN - 0.04 + h * (i + 0.5), e * (W + KN) / 2, 0.03, h - 0.008, KN - W, tm(HN, 0.92 + r() * 0.16)).box(s * (XN - 0.045), FN - 0.04 + h * (i + 0.5), e * (W + KN) / 2, 0.012, h, KN - W, 0x9a7a52); }
    for (const e of [-1, 1]) for (const z of [W + 0.04, (W + KN) / 2, KN - 0.04]) b.box(s * (XN + 0.005), (FN + YN) / 2, e * z, 0.05, YN - FN + 0.06, 0.07, T); b.box(s * (XN + 0.05), YN - 0.03, 0, 0.06, 0.06, 4 * W, CI).box(s * (XN + 0.045), FN + 0.0, 0, 0.05, 0.04, 4 * W, CI).box(s * (XN - 0.02), YN + 0.03, 0, 0.05, 0.08, 2 * KN, T); for (const e of [-1, 1]) b.box(s * 0.94, 0.48, e * 2.75, 0.22, 0.03, 0.34, CI).box(s * 1.0, 0.68, e * 2.75, 0.025, 0.4, 0.03, CI); }
  for (const e of [-1, 1]) { for (let i = 0; i < 9; i++) { const h = (YN - FN + 0.06) / 9; b.box(0, FN - 0.04 + h * (i + 0.5), e * (KN - 0.02), 2 * XN - 0.04, h - 0.008, 0.03, tm(HN, 0.92 + r() * 0.16)); } for (const x of [-XN + 0.05, 0, XN - 0.05]) b.box(x, (FN + YN) / 2, e * (KN + 0.01), 0.07, YN - FN + 0.06, 0.05, T); stit(b, XN, YN, YN, 0.26, e * (KN - 0.01), HN); }
  strecha(b, XN + 0.08, YN + 0.03, 0.27, KN + 0.08, 0x606365, 0x9a7a52); b.box(0.86, 2.34, -KN - 0.24, 0.1, 0.05, 0.44, CI); b.rod([0.72, FN, KN + 0.14], [0.72, 2.02, KN + 0.14], 0.018, CI, 8).geo(new THREE.TorusGeometry(0.13, 0.012, 8, 22).rotateX(Math.PI / 2), 0x7a2a22, new THREE.Matrix4().makeTranslation(0.72, 2.03, KN + 0.14)); for (const y of [1.0, 1.8]) b.rod([0.72, y, KN], [0.72, y, KN + 0.14], 0.012, CI, 7);
  // debny so zelenými fľašami, od zadného čela dopredu, každý stĺpec je jeden kus
  const n = b.nk = new Builder(); n.casti = []; for (let z = KN - 0.32; z > -KN + 0.2; z -= 0.47) for (const x of [-0.64, 0, 0.64]) { const v = Math.abs(z) < W + 0.2 && r() < 0.5 ? 3 : 4; for (let j = 0; j < v; j++) { const y = FN + 0.03 + j * 0.31, c = tm(0xb38a57, 0.9 + r() * 0.2), w = 0.58, d = 0.42; n.box(x, y + 0.012, z, w, 0.02, d, c); for (const q of [-1, 1]) for (const h of [0.07, 0.18]) n.box(x + q * w / 2, y + h, z, 0.018, 0.085, d, c).box(x, y + h, z + q * d / 2, w, 0.085, 0.018, c); if (j > v - 2 || Math.abs(x) > 0.5) for (let i = 0; i < 4; i++) for (const q of [-1, 1]) if (j > v - 2 || (i === (x > 0 ? 3 : 0))) n.rod([x - 0.2 + i * 0.133, y + 0.03, z + q * 0.1], [x - 0.2 + i * 0.133, y + 0.2, z + q * 0.1], 0.042, 0x2f6b3d, 8).rod([x - 0.2 + i * 0.133, y + 0.2, z + q * 0.1], [x - 0.2 + i * 0.133, y + 0.28, z + q * 0.1], 0.017, 0x2f6b3d, 6); } n.casti.push(n.p.length / 3); }
  b.kryty = { od: b.p.length / 3, typ: 'dvere', krok: 2 * W + 0.03, P: [] }; // posuvné dvere musia byť v sieti posledné
  for (const s of [-1, 1]) { const n0 = b.p.length / 3, x = s * (XN + 0.035), h = YN - FN - 0.06, y = FN + h / 2 + 0.01; for (let i = 0; i < 7; i++) b.box(x, y, -W + W * 2 * (i + 0.5) / 7, 0.03, h, W * 2 / 7 - 0.008, tm(HN, 0.96 + r() * 0.14)); for (const q of [-1, 0, 1]) b.box(x + s * 0.022, y + q * (h / 2 - 0.09), 0, 0.02, 0.09, 2 * W, T); for (const q of [-1, 1]) b.rod([x, YN - 0.02, q * 0.45], [x + s * 0.03, YN - 0.02, q * 0.45], 0.05, KOV, 12); b.box(x + s * 0.04, 1.62, -W + 0.14, 0.03, 0.2, 0.03, KOV); b.kryty.P.push({ n: b.p.length / 3 - n0, s, k: 1 }); }
  return b;
}
export const KORYTNICKA = {
  KOB: osobny,
  KOZ: { ...V('KOZ', 'Krytý vozeň Korytničky na minerálnu vodu', '', LN, 1.5, 11500, kryty), tara: 4800, podv: uzkeKolesa, rozchod: 760, roz: { len: LN, bogie: 1.5, wheel: RK, mass: 11500, bv: 9 }, sirka: XN, napis: ['', ''], texty: [['760 mm', 0.1, 1.2, 2.2, '#e9e0cc', XN + 0.004], ['7 t', 0.13, 1.4, 2.2, '#e9e0cc', XN + 0.004]], odmena: true, lenKupa: true, zisk: 'Kúpiť sa nedá, jazdí na Korytničke.' },
};
