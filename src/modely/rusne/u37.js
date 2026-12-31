// Úzkorozchodný parný rušeň U 37.006 (760 mm) z trate Ružomberok – Korytnica kúpele, pôvodne rakúska rada U: tendrový, usporiadanie C1', valce vpredu.
// Doložené: dĺžka 7,18 m, celkový rázvor 4,0 m, spriahnuté kolesá 800 mm, 24,3 t, 160 kW, 35 km/h (v hre 60, aby misie neboli zdĺhavé), 12 bar, 3,2 m3 vody a 1,4 t uhlia (loco-info.com).
// Tvar je podľa fotografií sesterského U 37.002 (Wikimedia Commons). Odhad: rozmery odčítané z fotografie, prístroje v búdke, brzdič na stlačený vzduch a druhé stanovisko na jazdu vzad.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { K } from './rad75x.js';
import { PMAT, koleso, nity } from '../pancier.js';
import { pohon, uhlie, celoKotla, zive, matK } from './rad3202.js';
import { pultPara } from './pult-para.js';

const Z = (x) => 3.59 - x, C = 0x232427, C2 = 0x2c2d31, CV = 0x9c2f26, RAM = 0x1b1b1d, KOV = 0x8f8b80, MB = 0xb08d45, CH = 0xb9bdbf, CI = 0x17181a, CIE = 0x101113, DR = 0x7b5a3a;
const W = 1.05, F = 0.92, R = 0.4, RB = 0.285, KL = 0.2, HN = [Z(5.36), Z(4.2), Z(3.33)], BIE = Z(1.36), YB = 1.52, RK = 0.52, TA = Z(6.98), ZA = Z(2.37), ZB = Z(0.16), ZU = Z(0.6), Y1 = 2.72; // Z prevádza metre od zadného spriahadla, HN hnacie nápravy, TA predok nádrží, ZA/ZB predná a zadná stena búdky, ZU zásobník uhlia
const DV = [Z(1.4), Z(0.8)], OK = [Z(1.72), Z(0.8), 1.78, 2.5]; // dvere, bočné okno

const stredne = (b, z, e) => b.box(0, 0.66, z + e * 0.09, 0.22, 0.2, 0.18, CI).rod([-0.15, 0.66, z + e * 0.16], [0.15, 0.66, z + e * 0.16], 0.085, 0x34363a, 16).rod([0, 0.5, z + e * 0.1], [0, 0.82, z + e * 0.1], 0.02, 0x6a4632, 8);
/** rám, valce, brzda, stupačky */
function spodok(b) {
  b.box(0, 0.86, 0, 2.0, 0.08, 6.7, RAM); for (const s of [-1, 1]) {
    b.box(s * 0.31, 0.6, 0, 0.04, 0.5, 6.5, CI); b.rod([s * 0.78, 0.56, Z(6.1)], [s * 0.78, 0.56, Z(6.72)], 0.21, C2, 26).rod([s * 0.78, 0.56, Z(6.06)], [s * 0.78, 0.56, Z(6.1)], 0.23, 0x3a3b3f, 26).rod([s * 0.78, 0.56, Z(6.72)], [s * 0.78, 0.56, Z(6.77)], 0.23, 0x3a3b3f, 26).box(s * 0.76, 0.86, Z(6.41), 0.3, 0.24, 0.5, C2).rod([s * 0.78, 0.68, Z(6.06)], [s * 0.78, 0.68, Z(5.0)], 0.018, KOV, 8);
    b.box(s * 0.78, 0.66, Z(5.5), 0.05, 0.05, 1.1, 0x5b5a52).box(s * 0.78, 0.46, Z(5.5), 0.05, 0.05, 1.1, 0x5b5a52).box(s * 0.78, 0.74, Z(4.96), 0.06, 0.3, 0.06, CI); // vedenie križiaka
    for (const z of HN) b.box(s * 0.42, 0.4, z + 0.45, 0.09, 0.26, 0.06, 0x3b3532); b.rod([s * 0.92, 0.74, Z(3.7)], [s * 0.92, 0.74, Z(2.9)], 0.13, C2, 20).rod([s * 0.92, 0.74, Z(3.72)], [s * 0.92, 0.74, Z(3.7)], 0.1, 0x3a3b3f, 16).rod([s * 0.92, 0.74, Z(2.9)], [s * 0.92, 0.74, Z(2.88)], 0.1, 0x3a3b3f, 16); // vzduchojem
    for (const x of [0.86, 1.34]) b.rod([s * 1.0, 0.3, Z(x)], [s * 1.0, 0.86, Z(x)], 0.018, CI, 8); b.box(s * 0.98, 0.3, Z(1.1), 0.24, 0.03, 0.52, CI).box(s * 0.98, 0.58, Z(1.1), 0.18, 0.025, 0.5, CI); b.box(s * 0.92, 0.7, Z(0.5), 0.22, 0.26, 0.42, C2).box(s * 0.93, 0.6, Z(2.0), 0.2, 0.3, 0.7, C2);
  }
  for (const [z, e] of [[Z(6.98), -1], [Z(0.2), 1]]) { b.box(0, 0.78, z, 1.96, 0.34, 0.06, 0x7d2a22); stredne(b, z, e); b.rod([0.3, 0.7, z], [0.34, 0.4, z + e * 0.14], 0.022, CIE, 8); }
}
/** kotol s dómami, komínom a bočnými nádržami; bez = len to, čo vidno z búdky */
function kotol(b) {
  const zv = (x, r0, r1, y0, y1, c = C, n = 28) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n), c, new THREE.Matrix4().makeTranslation(0, (y0 + y1) / 2, Z(x))), kup = (x, r, y, h, c = C) => b.geo(new THREE.SphereGeometry(r, 26, 8, 0, 6.2832, 0, Math.PI / 2).scale(1, h / r, 1), c, new THREE.Matrix4().makeTranslation(0, y, Z(x)));
  b.rod([0, YB, Z(6.78)], [0, YB, ZA], RK, C, 40); for (const x of [2.9, 3.8, 4.75, 5.75]) b.rod([0, YB, Z(x) - 0.025], [0, YB, Z(x) + 0.025], RK + 0.008, 0x33353a, 40); b.rod([0, YB, Z(6.78)], [0, YB, Z(6.8)], RK + 0.02, 0x33353a, 36).rod([0, YB, Z(6.8)], [0, YB, Z(6.84)], RK - 0.08, C2, 32).rod([0, YB, Z(6.84)], [0, YB, Z(6.92)], 0.05, KOV, 14).box(0, YB, Z(6.87), 0.5, 0.05, 0.03, 0x3a3b3f); for (let i = 0; i < 10; i++) { const a = i * 0.6283; b.box(Math.cos(a) * 0.44, YB + Math.sin(a) * 0.44, Z(6.83), 0.07, 0.07, 0.04, 0x3a3b3f); }
  b.box(0, 1.15, Z(6.3), 0.8, 0.5, 0.9, C2).box(0, 1.1, Z(2.95), 0.9, 0.6, 1.1, C2); // sedlo dymnice, ohnisko
  // komín s lievikovým lapačom iskier, parný dóm s poistnými ventilmi, pieskovňa, plniace hrdlo
  zv(6.15, 0.26, 0.17, 1.98, 2.12); zv(6.15, 0.145, 0.135, 2.1, 2.86); zv(6.15, 0.14, 0.33, 2.84, 3.24); b.geo(new THREE.CylinderGeometry(0.335, 0.335, 0.05, 30, 1, true), C2, new THREE.Matrix4().makeTranslation(0, 3.26, Z(6.15))).geo(new THREE.CircleGeometry(0.33, 28).rotateX(-Math.PI / 2), 0x0b0b0c, new THREE.Matrix4().makeTranslation(0, 3.22, Z(6.15)));
  zv(5.37, 0.4, 0.33, 1.94, 2.06); zv(5.37, 0.32, 0.32, 2.04, 2.5); kup(5.37, 0.32, 2.5, 0.2); for (const s of [-1, 1]) b.rod([s * 0.09, 2.62, Z(5.37)], [s * 0.09, 2.82, Z(5.37)], 0.026, MB, 12).rod([s * 0.09, 2.82, Z(5.37)], [s * 0.09, 2.85, Z(5.37)], 0.042, MB, 12);
  b.box(0, 2.2, Z(4.2), 0.5, 0.38, 0.48, C).box(0, 2.4, Z(4.2), 0.54, 0.03, 0.52, C2); for (const s of [-1, 1]) b.rod([s * 0.25, 2.2, Z(4.2)], [s * 0.6, 1.8, Z(4.3)], 0.018, C2, 8); zv(3.33, 0.1, 0.08, 2.0, 2.2, C2, 18); zv(3.33, 0.13, 0.13, 2.2, 2.23, C2, 18);
  b.rod([0.36, 1.98, ZA], [0.36, 1.98, Z(5.9)], 0.018, MB, 8).rod([-0.36, 1.98, ZA], [-0.36, 1.98, Z(6.5)], 0.022, KOV, 8); // zábradlie a rozvod pary
  { const x = 0.62, z = Z(6.35); b.rod([x, 1.78, z], [x, 2.02, z], 0.1, C2, 18).rod([x, 2.02, z], [x, 2.1, z], 0.045, MB, 12).rod([x, 2.1, z], [x, 2.32, z], 0.085, C2, 18).rod([0.3, 2.02, z], [x, 2.2, z], 0.02, 0xa8653a, 8); } // vzduchová pumpa
  for (const s of [-1, 1]) { // bočné nádrže s nitmi a červenou linkou
    const x = s * 0.79, l = ZA - TA, m = (ZA + TA) / 2; b.box(x, 1.39, m, 0.52, 0.7, l, C).box(x, 1.75, m, 0.55, 0.025, l + 0.03, C2).rod([x, 1.76, Z(4.9)], [x, 1.84, Z(4.9)], 0.13, C2, 20).rod([x, 1.84, Z(4.9)], [x, 1.86, Z(4.9)], 0.145, 0x3a3b3f, 20); for (const y of [1.12, 1.66]) b.box(s * (W + 0.004), y, m, 0.006, 0.014, l - 0.16, CV); for (const z of [TA + 0.08, ZA - 0.08]) b.box(s * (W + 0.004), 1.39, z, 0.006, 0.554, 0.014, CV); for (const y of [1.17, 1.61]) b.box(x, y, TA - 0.004, 0.4, 0.014, 0.006, CV);
    for (const xx of [3.3, 4.2, 5.1, 6.0]) for (let i = 0; i < 6; i++) b.box(s * (W + 0.002), 1.12 + i * 0.108, Z(xx), 0.01, 0.02, 0.02, C2);
  }
  nity(b, W, 1.71, TA + 0.04, ZA - 0.04, 0.12, 0x33353a); nity(b, W, 1.07, TA + 0.04, ZA - 0.04, 0.12, 0x33353a);
}
const KLEN = 0.16, stre = (a) => Y1 + KLEN * (1 - a * a);
/** búdka; v = 1 pri pohľade zvnútra */
function budka(b, v) {
  const S = v ? 0x8f9a86 : C, X = W - (v ? 0.02 : 0), D = 0.025, bok = (z0, z1, a, c, col = S) => { for (const s of [-1, 1]) b.box(s * (X - D / 2), (a + c) / 2, (z0 + z1) / 2, D, c - a, z1 - z0, col); }, hr = Y1 + 0.02;
  bok(ZA, ZB, 0.9, OK[2]); bok(ZA, OK[0], OK[2], hr); bok(OK[1], ZB, OK[2], hr); bok(OK[0], OK[1], OK[3], hr); for (const s of [-1, 1]) { b.box(s * X, OK[2], (OK[0] + OK[1]) / 2, 0.07, 0.03, OK[1] - OK[0], DR); for (const z of OK.slice(0, 2)) b.box(s * (X - 0.01), (OK[2] + OK[3]) / 2, z, 0.04, OK[3] - OK[2], 0.03, C2); }
  if (!v) for (const s of [-1, 1]) { // dvierka, madlá, červené linky
    for (const z of DV) b.box(s * (W + 0.006), 1.34, z, 0.012, 0.86, 0.02, C2).rod([s * (W + 0.05), 0.95, z], [s * (W + 0.05), 1.95, z], 0.013, KOV, 8); for (const y of [0.98, 1.7]) b.box(s * (W + 0.004), y, (ZA + DV[0]) / 2, 0.006, 0.014, DV[0] - ZA - 0.14, CV).box(s * (W + 0.004), y, (ZB + DV[1]) / 2, 0.006, 0.014, ZB - DV[1] - 0.14, CV); for (const [a, c] of [[ZA + 0.07, DV[0] - 0.07], [DV[1] + 0.07, ZB - 0.07]]) for (const z of [a, c]) b.box(s * (W + 0.004), 1.34, z, 0.006, 0.734, 0.014, CV);
    nity(b, W, 1.74, ZA + 0.05, ZB - 0.05, 0.14, 0x33353a);
  }
  // čelá: vpredu dve okná vedľa kotla, vzadu dve okná nad zásobníkom uhlia
  for (const [z, e] of [[ZA + 0.012, -1], [ZB - 0.012, 1]]) { b.box(0, 1.42, z, 2 * X, 1.08, D, S).box(0, 2.6, z, 2 * X, 0.28, D, S).box(0, 2.2, z, 0.96, 0.56, D, S); for (const s of [-1, 1]) { b.box(s * (X - 0.05), 2.2, z, 0.1, 0.56, D, S); const x = s * 0.7; for (const y of [1.97, 2.45]) b.box(x, y, z, 0.48, 0.03, 0.045, v ? DR : MB); for (const k of [-0.225, 0.225]) b.box(x + k, 2.21, z, 0.03, 0.5, 0.045, v ? DR : MB); } if (e > 0 && !v) for (const y of [0.98, 1.88]) b.box(0, y, ZB + 0.004, 1.9, 0.014, 0.006, CV); }
  const N = 10; for (let i = 0; i < N; i++) { const a = -1 + 2 * i / N, c = a + 2 / N, P = [a * (W + 0.07), stre(a)], Q = [c * (W + 0.07), stre(c)]; for (const [y, col] of [[0, v ? 0xc9c5ad : C2], [0.025, C2]]) b.quad([P[0], P[1] + y, ZB + 0.12], [Q[0], Q[1] + y, ZB + 0.12], [Q[0], Q[1] + y, ZA - 0.14], [P[0], P[1] + y, ZA - 0.14], col); for (const z of [ZA + 0.012, ZB - 0.012]) b.quad([P[0], Y1 - 0.02, z], [Q[0], Y1 - 0.02, z], [Q[0], Q[1] + 0.01, z], [P[0], P[1] + 0.01, z], S); }
  if (!v) b.box(0, Y1 + 0.21, Z(1.25), 0.62, 0.08, 0.55, C).box(0, Y1 + 0.26, Z(1.25), 0.7, 0.02, 0.63, C2).rod([0.3, stre(0.3), Z(1.95)], [0.3, 3.0, Z(1.95)], 0.02, MB, 10).rod([0.3, 2.97, Z(1.95)], [0.3, 3.1, Z(1.95)], 0.036, MB, 14); // vetranie strechy, píšťala
}
/** tabuľky na bokoch búdky */
function tabulky(g) {
  const c = document.createElement('canvas'); c.width = 384; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#8d2a22'; x.fillRect(0, 0, 384, 128); x.strokeStyle = '#c9a75a'; x.lineWidth = 8; x.strokeRect(6, 6, 372, 116); x.fillStyle = '#e2c77e'; x.font = '700 78px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('U 37.006', 192, 68);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); for (const s of [-1, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.18), m); q.position.set(s * (W + 0.012), 1.42, (ZA + DV[0]) / 2); q.rotation.y = s * Math.PI / 2; g.add(q); }
}
/** zadný behúň je menší než hnacie kolesá, preto sa otáča rýchlejšie; vpredu je len neviditeľná os, podľa ktorej sa točia hnacie kolesá */
function behun(vidno) {
  const B = new THREE.Group(), O = new THREE.Group(); O.position.y = vidno ? RB : R; B.add(O); B.userData.wheels = [O]; if (!vidno) return B;
  const b = new Builder(); for (const s of [-1, 1]) koleso(b, s * 0.42, 0, 0, RB, s, 8); b.rod([-0.38, 0, 0], [0.38, 0, 0], 0.05, 0x3a3835, 12); const q = new THREE.Mesh(b.build(), PMAT); q.castShadow = true; q.onBeforeRender = () => { q.rotation.x = O.rotation.x * (R / RB - 1); q.updateMatrixWorld(true); }; O.add(q); return B;
}
function exterier() {
  const g = new THREE.Group(), b = new Builder(); spodok(b); kotol(b); budka(b, 0); const T = new THREE.Mesh(b.build(), PMAT); T.castShadow = T.receiveShadow = true; g.add(T); tabulky(g);
  // tri lampáše vpredu (hore pri komíne a dva na nádržiach), dva vzadu
  const lampy = [[[0, 2.24, Z(6.7)], [-0.8, 1.9, Z(6.9)], [0.8, 1.9, Z(6.9)]], [[-0.72, 1.12, ZB + 0.12], [0.72, 1.12, ZB + 0.12]]];
  const lamps = [-1, 1].map((e, i) => { const p = new Builder(), B = new Builder(), Q = new Builder(); for (const [x, y, z] of lampy[i]) { p.rod([x, y, z], [x, y, z + e * 0.14], 0.105, C2, 20).rod([x, y - 0.22, z + e * 0.05], [x, y - 0.08, z + e * 0.05], 0.016, CI, 8).rod([x, y + 0.1, z + e * 0.05], [x, y + 0.16, z + e * 0.05], 0.035, C2, 12); B.rod([x, y, z + e * 0.14], [x, y, z + e * 0.146], 0.088, 0xfff0cc, 20); } for (const s of [-1, 1]) { const z = e < 0 ? Z(6.98) : Z(0.2); p.box(s * 0.82, 0.8, z + e * 0.06, 0.12, 0.14, 0.08, C2); Q.rod([s * 0.82, 0.8, z + e * 0.1], [s * 0.82, 0.8, z + e * 0.106], 0.04, 0xff2a1a, 16); } const m = new THREE.MeshBasicMaterial({ vertexColors: true }), a = new THREE.Mesh(B.build(), m), c = new THREE.Mesh(Q.build(), m); g.add(new THREE.Mesh(p.build(), PMAT), a, c); return { white: a, red: c }; });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xffdca0, 0, 260, 0.3, 0.7, 1.1); s.position.set(0, e < 0 ? 2.24 : 1.15, e * 3.7); s.target.position.set(0, 0.2, e * 38); head.add(s, s.target); return s; });
  const L = { body: g, head, bogies: [behun(0), behun(1)], lamps, spots, napisy: [], komin: [0, 3.3, Z(6.15)], ventily: [[0.09, 2.9, Z(5.37)], [0.3, 3.1, Z(1.95)], [0.95, 0.45, Z(6.6)], [-0.95, 0.45, Z(6.6)]], ziara: { biela: [[-0.72, 1.12, ZB + 0.28], [0.72, 1.12, ZB + 0.28]], cervena: [[-0.82, 0.8, Z(0.05)], [0.82, 0.8, Z(0.05)]] } }; pohon(L, { HN, R, KL, kx: 0.42, tx: 0.58, ox: 0.68, DL: 1.4, YK: 0.56, sp: 10 }); return L;
}

// Stanovisko: vpravo na sklopnom sedadle, vpredu okno nad nádržou. Druhé, na jazdu vzad, je to isté otočené okolo stredu búdky (OS).
const OS = (ZA + ZU) / 2, SX = 0.7, SZ = 2.3, PX = 0.71, PY = 1.76, PZ = ZA + 0.13, UH = -0.62, PW = 0.47, PH = 0.282, CW = 700, CVY = 420, ST = [0.965, 1.52], MI = 0.8, DY = -0.21, DZ = ZA + 0.02 - MI * 2.2; // ST = stĺpik s ovládaním, MI/DY/DZ = zadná stena kotla je zmenšená z radu 320.2
const T3 = (x, y, z) => [x * MI, y * MI + DY, z * MI + DZ];

function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root); const b = new Builder(), levers = [], V3 = new THREE.Vector3(); spodok(b); kotol(b); budka(b, 1);
  for (let i = 0; i < 15; i++) b.box(-0.98 + i * 0.14, F - 0.02, (ZA + ZU) / 2, 0.139, 0.04, ZU - ZA, [0x6b5a45, 0x5d4e3c, 0x75634c][i % 3]); b.box(0, F + 0.004, 1.95, 0.8, 0.008, 0.5, 0x4a4945);
  // zásobník uhlia vzadu: prepážka s otvorom pri podlahe, lopata, vedro
  b.box(0, 1.62, ZU, 2.04, 0.44, 0.03, 0x55584f); for (const s of [-1, 1]) b.box(s * 0.68, 1.16, ZU, 0.68, 0.5, 0.03, 0x55584f); uhlie(b, 0, 1.0, ZU - 0.02, 0.62, 0.3, 5); uhlie(b, 0, 1.8, (ZU + ZB) / 2, 1.9, ZB - ZU - 0.08, 3); b.rod([-0.5, F + 0.02, ZU - 0.12], [-0.42, 2.05, ZU - 0.05], 0.015, 0x8a6844, 10).box(-0.51, F + 0.13, ZU - 0.13, 0.22, 0.27, 0.02, 0x4a4a46);
  for (const [s, z] of [[1, SZ], [-1, 2 * OS - SZ]]) b.box(s * 0.84, 1.62, z, 0.36, 0.045, 0.32, DR).rod([s * 1.02, 1.36, z], [s * 0.76, 1.6, z], 0.012, CI, 8); // sklopné sedadlá
  root.add(new THREE.Mesh(b.build(), PMAT)); const KT = new THREE.Group(), kb = new Builder(); KT.scale.setScalar(MI); KT.position.set(0, DY, DZ); celoKotla(kb, 0); KT.add(new THREE.Mesh(kb.build(), PMAT)); const skla = zive(KT); root.add(KT);
  const cab = new THREE.Group(), p = new Builder(), prvky = [], gomb = {}, gm = [], PR = (id, q, r, pevny = 0) => prvky.push({ id, p: q, r, pevny }), PM = new THREE.Matrix4().makeRotationX(UH).setPosition(PX, PY, PZ), kde = (cx, cy, h = 0) => { V3.set((cx / CW - 0.5) * PW, (0.5 - cy / CVY) * PH, h).applyMatrix4(PM); return [V3.x, V3.y, V3.z]; };
  const { panel, svit } = pultPara({ p, cab, gm, gomb, PR, PM, kde, UH, PW, PH, PX, PY, PZ, OS, skla, matK, hi: 70, vmax: 60, voda: 3.2 }); p.box(PX, PY - 0.17, PZ - 0.06, PW, 0.24, 0.1, 0x3b3c38); for (const s of [-1, 1]) p.box(PX + s * 0.22, (F + PY - 0.2) / 2, PZ - 0.06, 0.05, PY - 0.2 - F, 0.05, 0x3b3c38); // doska stojí na skrinke s nohami
  // prvky na kotle: napájanie, dvierka ohniska, regulátor pary
  const kol = (q, x, y, z, r, c) => { q.geo(new THREE.TorusGeometry(r, 0.008, 8, 22), c, new THREE.Matrix4().makeTranslation(x, y, z)); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; q.rod([x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], 0.005, c, 6); } };
  { const k = new Builder(), I = T3(0.46, 2.12, 2.55), O = T3(0, 1.95, 2.57); kol(k, ...I, 0.052, MB); k.rod([I[0], I[1], I[2] - 0.13], [I[0], I[1], I[2] + 0.01], 0.012, MB, 12); root.add(new THREE.Mesh(k.build(), matK)); PR('injektor', I, 0.065, 1); PR('ohen', O, 0.17, 1); }
  // stĺpik od podlahy po strechu: brzdič, ručná brzda, piesok a vysielačka, preto nič nevisí vo vzduchu ani pri otvorenom okne
  const [X, S] = ST; p.rod([X, F, S], [X, 2.78, S], 0.022, 0x4a4c48, 14).rod([X, F, S], [X, F + 0.03, S], 0.06, CI, 18);
  p.box(X, 2.4, S, 0.15, 0.17, 0.2, 0x4a4d40).box(X, 2.42, S + 0.103, 0.12, 0.09, 0.006, 0x2a2b26); for (const s of [-1, 1]) p.rod([X + s * 0.035, 2.345, S + 0.1], [X + s * 0.035, 2.345, S + 0.114], 0.012, CIE, 14); PR('vysiel', [X, 2.4, S + 0.11], 0.09);
  p.rod([X, 2.08, S], [X - 0.03, 2.08, S + 0.06], 0.018, 0xa8653a, 10).rod([X - 0.03, 2.05, S + 0.08], [X - 0.03, 2.11, S + 0.08], 0.042, MB, 20); const paka = (meno, x, y, z, stav, len) => { const G = new THREE.Group(), q = new Builder(); stav(q); G.add(new THREE.Mesh(q.build(), matK)); G.position.set(x, y, z); G.name = meno; G.userData.len = len; cab.add(G); };
  paka('pBrzda', X - 0.03, 2.11, S + 0.08, (q) => q.rod([0, 0, 0], [0, 0.03, 0], 0.028, MB, 20).rod([0, 0.018, 0], [-0.03, 0.026, 0.08], 0.01, MB, 10).rod([-0.027, 0.026, 0.07], [-0.055, 0.03, 0.14], 0.015, DR, 12), 0.1); PR('brzda', [X - 0.07, 2.14, S + 0.18], 0.06);
  p.rod([X, 1.95, S + 0.02], [X, 1.95, S + 0.06], 0.012, CI, 10).rod([X, 1.95, S + 0.06], [X, 1.95, S + 0.08], 0.026, 0xd42a2e, 20); PR('hribik', [X, 1.95, S + 0.08], 0.034);
  kol(p, X, 1.8, S + 0.08, 0.045, 0x8d3a2a); p.rod([X, 1.8, S], [X, 1.8, S + 0.09], 0.012, MB, 10); PR('piesok', [X, 1.8, S + 0.08], 0.055);
  p.rod([X - 0.1, F, S + 0.1], [X - 0.1, 1.34, S + 0.1], 0.016, CI, 10).rod([X, 1.3, S], [X - 0.1, 1.3, S + 0.1], 0.012, CI, 8).rod([X - 0.1, 1.34, S + 0.1], [X - 0.2, 1.35, S + 0.12], 0.012, CI, 8).rod([X - 0.2, 1.35, S + 0.12], [X - 0.2, 1.45, S + 0.12], 0.017, DR, 10); PR('rucka', [X - 0.19, 1.4, S + 0.12], 0.07);
  p.box(0.93, 1.7, 1.74, 0.18, 0.02, 0.24, DR); // polička na zápisník pod oknom
  { const [x, y, z] = [0.41, 1.9, 1.58]; p.rod([x, y - 0.02, ZA], [x, y - 0.02, z], 0.02, MB, 12).box(x, y, z, 0.05, 0.08, 0.08, MB); paka('pTah', x, y + 0.03, z, (q) => q.rod([0, 0, 0], [0, 0.17, 0], 0.01, CH, 10).rod([0, 0.15, 0], [0, 0.25, 0], 0.018, 0xc4261d, 14), 0.22); }
  p.box(0.5, F + 0.03, 1.8, 0.09, 0.06, 0.36, CI).box(0.545, F + 0.4, 1.8, 0.012, 0.05, 0.34, MB).rod([0.545, F, 1.66], [0.545, F + 0.4, 1.66], 0.01, CI, 8).rod([0.545, F, 1.94], [0.545, F + 0.4, 1.94], 0.01, CI, 8); paka('pSmer', 0.5, F + 0.05, 1.8, (q) => q.box(0, 0.32, 0, 0.018, 0.64, 0.045, 0x9b978b).rod([0, 0.58, 0], [0, 0.74, 0], 0.019, DR, 14).rod([0, 0.46, 0.032], [0, 0.68, 0.032], 0.006, CH, 7), 0.7);
  p.rod([0.48, 2.8, 1.62], [0.48, 2.46, 1.62], 0.005, MB, 6).rod([0.48, 2.46, 1.62], [0.48, 2.37, 1.62], 0.015, DR, 12); PR('hukacka', [0.48, 2.41, 1.62], 0.065);
  cab.add(new THREE.Mesh(p.build(), matK), ...gm); const cab2 = cab.clone(); cab2.rotation.y = Math.PI; cab2.position.z = 2 * OS; root.add(cab, cab2); for (const c of [cab, cab2]) levers.push({ rev: c.getObjectByName('pSmer'), power: c.getObjectByName('pTah'), brake: c.getObjectByName('pBrzda') }); for (const id in gomb) gomb[id].push(cab2.getObjectByName(id));
  const sk = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }); sk.visible = false;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [0, 1, 2, 3].map((i) => { const l = new THREE.PointLight(0xffc27a, 0, 4, 1.3); l.position.set(0, i ? -50 : 2.7, OS); if (i) l.userData.nic = 1; scene.add(l); return l; }); scene.add(hemi, sun, svit);
  const can = (x, z) => Math.abs(x) <= 0.76 && z >= 1.86 && z <= ZU - 0.2;
  return { scene, bezZrkadiel: true, sklo: sk, znaky: [], panel, levers, prvky, gomb, hemi, sun, lamp, can, os: OS, seats: [{ x: SX, z: SZ, yaw: 0 }, { x: -SX, z: 2 * OS - SZ, yaw: Math.PI }], okno: [1.2, 2.2, ZA + 0.3, ZU - 0.2], konce: [root, (() => { const q = new THREE.Group(); q.position.z = 2 * OS; root.add(q); return q; })()], eyeSit: 2.36, eyeStand: F + 1.5, standAt: [{ x: 0.55, z: OS + 0.1 }, { x: -0.55, z: OS - 0.1 }], paky: { tah: [0.41, 2.12, 1.58], smer: [0.5, F + 0.72, 1.8], brzda: [X - 0.07, 2.14, S + 0.18] }, celo: [ZA, 2 * OS - ZB].map((z) => ({ Y0: 1.98, Y1: 2.45, Z0: z, Z1: z, X0: 0.48, X1: 0.92 })) /* zadná stena s oknami je až za zásobníkom uhlia */,
    nazvy: { tah: 'Regulátor pary', smer: 'Páka rozvodu', brzda: 'Vzduchová brzda', rychlo: 'Rýchlomer', valec: 'Tlak v brzde', kompresor: 'Parné čerpadlo vzduchu', hukacka: 'Parná píšťala', kluc: 'Zámok regulátora', rucka: 'Ručná brzda' } };
}

const start = [
  { druh: 'para', prvok: 'rucka', nazov: 'Povoľ ručnú brzdu', popis: 'Kľuka s drevenou rukoväťou dole pri pravom stĺpiku. Drží odstavený rušeň na mieste.', cas: 2 },
  { ...K.bat, nazov: 'Odomkni regulátor', popis: 'Otoč kľúčom vľavo dole na prístrojovej doske. Zamknutý regulátor nepustí paru do valcov.', co: 'zámok regulátora', preco: 'Regulátor púšťa paru do valcov. Odstavený rušeň ho má zamknutý, aby sa nemohol pohnúť sám.' },
  { druh: 'para', prvok: 'injektor', nazov: 'Skontroluj vodu v kotle', popis: 'Mosadzné koliesko vpravo dole na kotle pustí vodu z bočných nádrží. Hladinu ukazujú dve sklené rúrky.', co: 'mosadzné koliesko napájania na kotle', preco: 'Voda v kotle musí zakrývať ohnisko, inak by sa kotol poškodil.', cas: 3 },
  { druh: 'motor', prvok: 'ohen', nazov: 'Prilož uhlie', popis: 'Dvierka ohniska v strede kotla. Kurič prihodí niekoľko lopát a oheň zosilnie.', co: 'dvierka ohniska', preco: 'Oheň mení vodu na paru a para poháňa rušeň aj čerpadlo vzduchu.', cas: 5 },
  { druh: 'cakaj', nazov: 'Sleduj tlak v kotle', popis: 'Najväčší prístroj vľavo. Počkaj, kým ručička vystúpi k 12 barom, červené pole znamená priveľký tlak.', cas: 5 },
  { druh: 'kompresor', prvok: 'kompresor', nazov: 'Zapni čerpadlo vzduchu', popis: 'Prepínač VZDUCH na prístrojovej doske. Parné čerpadlo pri komíne naplní zásobník, vzduchom sa ovládajú brzdy.', co: 'prepínač čerpadla vzduchu', preco: 'Čerpadlo poháňané parou plní zásobník stlačeným vzduchom. Vzduchom sa ovládajú brzdy celého vlaku.', cas: 8 },
  { ...K.brz, popis: 'Zabrzdi aspoň na 5 (S alebo mosadzný brzdič na pravom stĺpiku) a počkaj na 2 bary v brzdovom valci.' }, { ...K.vys, popis: 'Vysielačkou hore na pravom stĺpiku (alebo T) sa ohlás a požiadaj o povolenie na jazdu.' }, K.nav, { ...K.svet, nazov: 'Zapáľ lampy', popis: 'Prepínač SVETLÁ na prístrojovej doske alebo kláves A.' },
  { ...K.smer, nazov: 'Nastav rozvod vpred', popis: 'Dlhá páka na podlahe medzi tebou a kotlom (alebo R).', co: 'páku rozvodu na podlahe', preco: 'Rozvod určuje, z ktorej strany piestu príde para, teda či rušeň pôjde dopredu alebo dozadu.' },
  { ...K.odch, nazov: 'Odbrzdi a pusti paru', popis: 'Skontroluj zelenú, odbrzdi (W) a regulátorom s červenou rukoväťou pridaj paru (W). Pridávaj pomaly, inak sa kolesá prešmyknú.' },
];
/** odmena = nedá sa kúpiť ani požičať, lenKupa = v ponuke je len u toho, kto ho vlastní. Daruje ho kúpa kúpeľov (includes/korytnica.php), preto sa pri vypnutej Korytničke nikomu neukáže. */
export const u37 = { id: 'u37', nazov: 'Rad U 37, parný rušeň Korytničky', cislo: 'U 37.006', popis: 'Úzkorozchodný parný rušeň, rozchod 760 mm, 160 kW, v hre 60 km/h', cena: 60000, odmena: true, lenKupa: true, zisk: 'Kúpiť ani požičať sa nedá. Dostaneš ho zadarmo, keď kúpiš kúpele Korytnica.', tlak: 7, start,
  spec: { para: { voda: 3.2, palivo: 1.4, oblak: 0.75 }, mass: 24300, power: 160000, force: 42900, vmax: 60, bv: 17, len: 7.18, bogie: BIE, wheel: R, floor: F, electric: false, ot: [300, 900], rozchod: 760, sirka: 1.1 }, farby: [], exterier, interier };
