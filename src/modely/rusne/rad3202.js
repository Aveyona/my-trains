// Obrnený parný rušeň 320.2 z vlaku Hurban (Zvolen 1944), pôvodne MÁV 376: tendrový, usporiadanie 1'C1', vyrábaný 1910 až 1924 v Budapešti.
// Doložené: dĺžka 9,82 m, rázvor 6,53 m, spriahnuté kolesá 1 040 mm, 45,5 t, 50 km/h, 12 až 14 bar, 5 m3 vody a 2 t uhlia (loco-info.com).
// Odhad: presný tvar panciera, odtieň farby, rozloženie prístrojov a druhé stanovisko na jazdu vzad. Označenie na bokoch nie je doložené, preto tu nie je.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { K } from './rad75x.js';
import { PARA } from '../../kotol.js';
import { pultPara } from './pult-para.js';
import { ZK, ZT, ZS, RAM, OB, CI, CIE, PMAT, profil, nity, nityC, styk, cecina, narazniky, koleso } from '../pancier.js';

const Z = (x) => 4.9 - x, W = 1.42, F = 1.45, R = 0.52, RB = 0.42, KL = 0.25, HN = [Z(5.73), Z(4.44), Z(3.15)], BIE = 3.265, UZ = 0.58; // Z prevádza metre z výkresu (od zadného nárazníka), HN hnacie nápravy, UZ polovica šírky hornej hrany panciera
const Z0 = Z(8.62), Z1 = Z(2.7), ZB = Z(0.45), MOS = 0xa68a44, HRD = 0x6a4632, CH = 0xb9bdbf;

/** rám, plošina, zásteny, valce: spoločné pre pohľad zvonku aj z budky */
function spodok(b) {
  b.box(0, 1.1, 0, 2.86, 0.24, 8.92, RAM); for (const s of [-1, 1]) {
    b.box(s * 0.5, 0.86, 0, 0.05, 0.5, 8.4, CI); b.box(s * 1.4, 0.71, (Z(2.45) + Z(6.95)) / 2, 0.025, 0.58, 4.5, ZK); // zástena cez kolesá
    b.box(s * 1.14, 0.83, Z(7.34), 0.5, 0.56, 0.72, 0x2e3024).rod([s * 1.14, 0.8, Z(6.98)], [s * 1.14, 0.8, Z(6.86)], 0.12, CI, 16).rod([s * 1.14, 0.8, Z(7.7)], [s * 1.14, 0.8, Z(7.95)], 0.035, 0x8f8b80, 10);
    for (const x of [1.12, 1.68]) b.rod([s * 1.36, 0.45, Z(x)], [s * 1.36, 1.0, Z(x)], 0.024, CI, 8); b.box(s * 1.36, 0.45, Z(1.4), 0.26, 0.04, 0.68, CI).box(s * 1.36, 0.76, Z(1.4), 0.2, 0.03, 0.58, CI);
    for (const x of [1.63, 8.16]) b.box(s * 0.88, 0.42, Z(x), 0.1, 0.26, 0.3, CIE).box(s * 0.88, 0.68, Z(x), 0.09, 0.3, 0.12, CI);
  }
  nity(b, 1.41, 0.92, Z(2.55), Z(6.85)); nity(b, 1.41, 0.5, Z(2.55), Z(6.85)); for (const x of [3.8, 5.1]) styk(b, 1.41, Z(x), 0.44, 0.98); nity(b, 1.43, 1.1, Z(0.6), Z(9.2), 0.3, 0x3a3d28);
  b.box(0, 0.95, Z(8.1), 1.7, 0.1, 0.2, CI).box(0, 0.75, Z(5), 0.9, 0.5, 3.2, CIE).box(0, 0.62, Z(2.6), 0.8, 0.4, 0.9, CIE); for (const e of [-1, 1]) { b.box(0, 1.08, e * 4.46, 2.84, 0.36, 0.05, ZT); narazniky(b, e * 4.47, e); nityC(b, e * 4.485, e, 1.22, -1.3, 1.3, 0.2); }
}
/** kotol a jeho pancier pred budkou */
function kotol(b) {
  const ZK1 = Z1 - 0.05, P = [[-W, 1.2], [W, 1.2], [W, 2.55], [UZ, 3.24], [-UZ, 3.24], [-W, 2.55]]; profil(b, Z0, ZK1, P, [ZK, ZK, ZS, 0x34362a, ZS, ZK, ZT]);
  b.rod([0, 2.72, Z(8.5)], [0, 2.72, ZK1], 0.66, 0x2c2d25, 36).box(0, 3.2, (Z(8.5) + ZK1) / 2, 1.1, 0.1, ZK1 - Z(8.5), 0x2c2d25); for (const x of [3.4, 4.9, 6.9]) b.rod([0, 2.72, Z(x) - 0.03], [0, 2.72, Z(x) + 0.03], 0.672, 0x3a3b31, 36);
  for (const x of [4.15, 5.6, 7.05]) { styk(b, W, Z(x), 1.22, 2.55); for (const s of [-1, 1]) b.rod([s * W, 2.555, Z(x)], [s * UZ, 3.245, Z(x)], 0.008, 0x3f432a, 5); } for (const y of [2.47, 1.3]) nity(b, W, y, Z(2.8), Z(8.55));
  for (const s of [-1, 1]) { // dvierka k armatúram a k nádrži
    b.box(s * (W + 0.02), 1.9, Z(7.825), 0.03, 0.7, 0.95, ZT).box(s * (W + 0.04), 1.9, Z(7.44), 0.03, 0.62, 0.04, OB).rod([s * W, 1.9, Z(8.18)], [s * (W + 0.07), 1.9, Z(8.18)], 0.05, CIE, 14).box(s * (W + 0.02), 1.9, Z(4.875), 0.03, 0.6, 0.75, ZT).rod([s * W, 1.9, Z(5.12)], [s * (W + 0.07), 1.9, Z(5.12)], 0.05, CIE, 14);
    b.rod([s * (UZ + 0.02), 3.3, Z(3)], [s * (UZ + 0.02), 3.3, Z(8.3)], 0.014, CI, 7); for (const x of [3.1, 4.8, 6.5, 8.2]) b.rod([s * (UZ + 0.02), 3.22, Z(x)], [s * (UZ + 0.02), 3.3, Z(x)], 0.011, CI, 6);
  }
  // komín, parný dóm, pieskový dóm, poistné ventily, píšťala, dynamo
  const zv = (x, r0, r1, y0, y1, c, n = 28) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n), c, new THREE.Matrix4().makeTranslation(0, (y0 + y1) / 2, Z(x))), kup = (x, r, y, h, c) => b.geo(new THREE.SphereGeometry(r, 26, 8, 0, 6.2832, 0, Math.PI / 2).scale(1, h / r, 1), c, new THREE.Matrix4().makeTranslation(0, y, Z(x)));
  zv(7.76, 0.24, 0.16, 3.2, 3.4, 0x26261f); zv(7.76, 0.15, 0.2, 3.38, 4.32, 0x26261f); b.geo(new THREE.CylinderGeometry(0.28, 0.28, 0.08, 28, 1, true), 0x26261f, new THREE.Matrix4().makeTranslation(0, 4.35, Z(7.76))).geo(new THREE.RingGeometry(0.17, 0.28, 28).rotateX(-Math.PI / 2), 0x2f2f27, new THREE.Matrix4().makeTranslation(0, 4.39, Z(7.76))).geo(new THREE.CircleGeometry(0.2, 24).rotateX(-Math.PI / 2), 0x050505, new THREE.Matrix4().makeTranslation(0, 4.3, Z(7.76)));
  zv(6.15, 0.42, 0.4, 3.2, 3.74, ZT); kup(6.15, 0.4, 3.74, 0.2, ZT); zv(6.15, 0.44, 0.44, 3.34, 3.38, OB); zv(4.45, 0.26, 0.25, 3.2, 3.66, ZT); kup(4.45, 0.25, 3.66, 0.17, ZT); for (const s of [-1, 1]) b.rod([s * 0.22, 3.5, Z(4.45)], [s * 0.64, 3.2, Z(4.6)], 0.022, CI, 8);
  for (const [x, dx, y] of [[5.2, -0.1, 3.72], [5.2, 0.1, 3.72]]) b.rod([dx, 3.3, Z(x)], [dx, y, Z(x)], 0.035, MOS, 14).rod([dx, y, Z(x)], [dx, y + 0.03, Z(x)], 0.048, MOS, 14); b.rod([0.2, 3.3, Z(3.1)], [0.2, 3.56, Z(3.1)], 0.02, MOS, 10).rod([0.2, 3.52, Z(3.1)], [0.2, 3.66, Z(3.1)], 0.036, MOS, 14);
  // čelný pancier: skosená doska pred dymnicou s dvomi krídlami
  const A = [[-1.2, 1.75], [1.2, 1.75], [1.2, 2.55], [UZ, 3.2], [-UZ, 3.2], [-1.2, 2.55]], C = [[-0.95, 1.97], [0.95, 1.97], [0.95, 2.5], [0.45, 2.95], [-0.45, 2.95], [-0.95, 2.5]]; profil(b, Z(8.82), Z0, A, ZT, C, 2); b.box(0, 2.45, Z(8.825), 0.03, 0.96, 0.02, OB); for (const s of [-1, 1]) { b.box(s * 0.12, 2.3, Z(8.85), 0.04, 0.2, 0.05, CIE); for (const y of [2.15, 2.65]) b.box(s * 0.6, y, Z(8.835), 0.3, 0.05, 0.03, OB); } nityC(b, Z0, -1, 1.32, -1.3, 1.3); nityC(b, Z0, -1, 1.66, -1.3, 1.3);
  b.rod([0, 2.8, Z(8.8)], [0, 2.8, Z(8.98)], 0.17, 0x23231c, 24).box(0, 3.0, Z(8.87), 0.12, 0.06, 0.12, 0x23231c); // hlavný reflektor
}
/** budka: vnutro = 1 pri pohľade zvnútra (iná farba, otvory vpredu a vzadu sú voľné) */
function budka(b, vnutro) {
  const v = vnutro ? 1 : 0, S = v ? 0xb9b59c : ZK, X = 1.42, za = Z1, zc = Z(0.62), D = 0.03, y1 = 3.5, bok = (z0, z1, a, c, col = S) => { for (const s of [-1, 1]) b.box(s * (X - v * D), (a + c) / 2, (z0 + z1) / 2, D, c - a, Math.abs(z1 - z0), col); };
  bok(za, Z(1.78), 1.2, y1); bok(Z(1.0), ZB, 1.2, 2.65); bok(Z(1.0), zc, 2.65, y1); bok(Z(1.78), Z(1.0), 1.2, y1); // boky vcelku, dvere a príklop okna sú navrchu
  if (!v) for (const s of [-1, 1]) { b.box(s * (X + 0.025), 1.88, Z(1.39), 0.03, 1.28, 0.78, ZK).box(s * (X + 0.05), 1.9, Z(1.7), 0.03, 0.14, 0.03, CIE); for (const x of [0.92, 1.86]) b.rod([s * (X + 0.06), 1.4, Z(x)], [s * (X + 0.06), 2.4, Z(x)], 0.016, CIE, 8); b.box(s * (X + 0.025), 2.96, Z(1.625), 0.03, 0.72, 1.25, ZT); for (const x of [1.36, 1.9]) b.box(s * (X + 0.042), 2.975, Z(x), 0.008, 0.09, 0.36, 0x0f0f0c); b.box(s * (X + 0.018), 2.99, Z(2.45), 0.008, 0.08, 0.24, 0x0f0f0c); }
  if (!v) { nity(b, X + 0.03, 3.25, Z(1.06), Z(2.2), 0.14); nity(b, X + 0.03, 2.67, Z(1.06), Z(2.2), 0.14); nity(b, X, 1.3, Z(0.55), Z(2.6)); nity(b, X, 3.42, Z(0.7), Z(2.6)); }
  // predná a zadná stena s dvomi výhľadmi, príklopy sú vyklopené hore
  for (const [z, e] of [[za - 0.015, -1], [zc + 0.015, 1]]) { const y0 = e < 0 ? 2.5 : 2.6; b.box(0, (y0 + 2.72) / 2, z, 2 * X, 2.72 - y0, D, S).box(0, (3.34 + y1) / 2, z, 2 * X, y1 - 3.34, D, S).box(0, 3.03, z, 1.44, 0.62, D, S); for (const s of [-1, 1]) { b.box(s * 1.39, 3.03, z, 0.06, 0.62, D, S); b.box(s * 1.04, 3.42, z + e * 0.2, 0.66, 0.02, 0.4, ZT, 0, e * 0.25); for (const q of [-0.28, 0.28]) b.rod([s * 1.04 + q, 3.3, z + e * 0.02], [s * 1.04 + q, 3.37, z + e * 0.34], 0.009, CI, 6); } if (e < 0) b.box(0, 1.9, z, 2 * X, 1.4, D, S); }
  // zásobník uhlia vzadu
  b.box(0, 1.95, ZB - 0.015, 2 * X, 1.5, D, v ? S : ZK).box(0, 2.0, Z(1.16), 2 * X, 1.1, D, S); if (!v) nityC(b, ZB, 1, 2.6, -1.3, 1.3); uhlie(b, 0, 2.5, (ZB + Z(1.16)) / 2, 2.6, 0.62, 3);
  // klenutá strecha
  const N = 10, SR = []; for (let i = 0; i <= N; i++) { const a = -1 + 2 * i / N; SR.push([a * (X + 0.08), 3.48 + 0.2 * (1 - a * a)]); } for (let i = 0; i < N; i++) { const p = SR[i], q = SR[i + 1]; for (const [y, c] of [[0, v ? 0xc9c5ad : ZT], [0.03, ZT]]) b.quad([p[0], p[1] + y, zc + 0.14], [q[0], q[1] + y, zc + 0.14], [q[0], q[1] + y, za - 0.16], [p[0], p[1] + y, za - 0.16], c); } for (const z of [za - 0.015, zc + 0.015]) for (let i = 0; i < N; i++) { const p = SR[i], q = SR[i + 1]; if (Math.abs(p[0]) <= X + 0.09) b.quad([p[0], 3.45, z], [q[0], 3.45, z], [q[0], q[1] + 0.01, z], [p[0], p[1] + 0.01, z], S); }
  if (!v) b.box(0, 3.72, Z(1.6), 0.7, 0.06, 0.6, ZT).box(0, 3.76, Z(1.6), 0.78, 0.02, 0.68, OB);
}
/** hromada uhlia */
export function uhlie(b, x, y, z, w, d, s = 1) { const n = (i) => { const q = Math.sin(i * 91.7 + s) * 4375.5; return q - Math.floor(q); }; b.box(x, y - 0.12, z, w, 0.2, d, 0x111113); for (let i = 0; i < 90; i++) { const r = 0.05 + n(i) * 0.07, u = n(i + 200) - 0.5, t = n(i + 400) - 0.5; b.box(x + u * (w - 0.1), y - 0.02 + (0.16 - Math.hypot(u * 0.24, t * 0.3)) * n(i + 7), z + t * (d - 0.08), r * 1.6, r, r * 1.3, [0x1b1b1e, 0x26262a, 0x0f0f11, 0x323238][i % 4], n(i + 9) * 3, n(i + 11) * 2); } }
const vetvicky = (b) => { cecina(b, 0.4, 3.7, Z(1.1), 6, 0.35, 2); cecina(b, -0.7, 3.62, Z(1.3), 5, 0.3, 3); for (const [x, s, n] of [[3.25, 1, 6], [3.6, -1, 5], [6.0, 1, 5], [6.4, -1, 6], [7.2, 1, 5]]) cecina(b, s * 0.85, 3.08, Z(x), n, 0.3, x * 3 + s); };

/** behúň: kolesá sú menšie než hnacie, preto sa otáčajú rýchlejšie než náprava, ktorú točí hra */
function behun() {
  const b = new Builder(); for (const s of [-1, 1]) koleso(b, s * 0.75, 0, 0, RB, s, 9); b.rod([-0.7, 0, 0], [0.7, 0, 0], 0.07, 0x3a3835, 12); const B = new THREE.Group(), O = new THREE.Group(), q = new THREE.Mesh(b.build(), PMAT); O.position.y = RB; q.castShadow = true; q.onBeforeRender = () => { q.rotation.x = O.rotation.x * (R / RB - 1); q.updateMatrixWorld(true); }; O.add(q); B.add(O); B.userData.wheels = [O]; return B;
}
/** hnacie nápravy, spojnice a ojnice; uhol berú z podvozka L.bogies[0]. HN = polohy náprav, R = polomer, KL = kľuka, kx/tx/ox = stred kolesa, spojnice a ojnice od osi, DL = dĺžka ojnice, YK = výška valca */
export function pohon(L, { HN, R, KL, kx, tx, ox, DL, YK, sp: spic = 11 }) {
  const w = new Builder(), O = L.bogies[0].userData.wheels[0], uh = (s) => O.rotation.x + (s > 0 ? Math.PI / 2 : 0); for (const s of [-1, 1]) { koleso(w, s * kx, 0, 0, R, s, spic, 1); w.rod([s * (kx + 0.05), s > 0 ? 0 : KL, s > 0 ? KL : 0], [s * (ox - 0.05), s > 0 ? 0 : KL, s > 0 ? KL : 0], 0.045, 0x8f8b80, 12); } w.rod([0.05 - kx, 0, 0], [kx - 0.05, 0, 0], 0.08, 0x3a3835, 12); const gw = w.build();
  for (const z of HN) { const m = new THREE.Mesh(gw, PMAT); m.position.set(0, R, z); m.castShadow = true; m.onBeforeRender = () => { m.rotation.x = O.rotation.x; m.updateMatrixWorld(true); }; L.body.add(m); }
  const cap = (s) => { const a = O.rotation.x, y = s > 0 ? -Math.sin(a) * KL : Math.cos(a) * KL, z = s > 0 ? Math.cos(a) * KL : Math.sin(a) * KL; return [y, z]; }; for (const s of [-1, 1]) {
    const q = new Builder(); q.box(s * tx, 0, (HN[0] + HN[2]) / 2, 0.045, 0.1, HN[2] - HN[0], 0x8f8b80); for (const z of HN) q.rod([s * (tx - 0.03), 0, z], [s * (tx + 0.04), 0, z], 0.085, 0x9b978b, 16); const sp = new THREE.Mesh(q.build(), PMAT); sp.frustumCulled = false; sp.onBeforeRender = () => { const [y, z] = cap(s); sp.position.set(0, R + y, z); sp.updateMatrixWorld(true); };
    const o = new Builder(); o.box(0, 0, -DL / 2, 0.05, 0.085, DL, 0x9b978b).rod([-0.04, 0, 0], [0.04, 0, 0], 0.1, 0x9b978b, 16).rod([-0.04, 0, -DL], [0.04, 0, -DL], 0.075, 0x9b978b, 14); const oj = new THREE.Mesh(o.build(), PMAT), k = new Builder(); k.box(0, 0, 0, 0.09, 0.2, 0.22, 0x5b5a52).rod([0, 0, 0], [0, 0, -0.75], 0.03, 0xb3b1a8, 10); const kr = new THREE.Mesh(k.build(), PMAT), bod = () => { const [y, z] = cap(s), dy = YK - (R + y); return [y, z, dy, Math.sqrt(DL * DL - dy * dy)]; };
    oj.frustumCulled = kr.frustumCulled = false; oj.onBeforeRender = () => { const [y, z, dy] = bod(); oj.position.set(s * ox, R + y, HN[1] + z); oj.rotation.x = Math.asin(dy / DL); oj.updateMatrixWorld(true); }; kr.onBeforeRender = () => { const [, z, , l] = bod(); kr.position.set(s * ox, YK, HN[1] + z - l); kr.updateMatrixWorld(true); }; L.body.add(sp, oj, kr);
  }
}
function exterier() {
  const g = new THREE.Group(), b = new Builder(); spodok(b); kotol(b); budka(b, 0); vetvicky(b); const T = new THREE.Mesh(b.build(), PMAT); T.castShadow = T.receiveShadow = true; g.add(T);
  // reflektor na čelnom pancieri, na čelníkoch po dva malé lampáše s bielym a červeným sklom
  const lamps = [-1, 1].map((e) => { const p = new Builder(), B = new Builder(), C = new Builder(), z = e * 4.47; for (const s of [-1, 1]) { p.box(s * 0.87, 1.42, z - e * 0.03, 0.17, 0.24, 0.17, CI).rod([s * 0.87, 1.54, z - e * 0.03], [s * 0.87, 1.6, z - e * 0.03], 0.04, CI, 12); B.rod([s * 0.87, 1.45, z + e * 0.055], [s * 0.87, 1.45, z + e * 0.065], 0.06, 0xfff0cc, 18); C.rod([s * 0.87, 1.35, z + e * 0.055], [s * 0.87, 1.35, z + e * 0.066], 0.034, 0xff2a1a, 16); } if (e < 0) B.rod([0, 2.8, Z(8.98)], [0, 2.8, Z(8.985)], 0.145, 0xfff0cc, 24); const m = new THREE.MeshBasicMaterial({ vertexColors: true }), a = new THREE.Mesh(B.build(), m), c = new THREE.Mesh(C.build(), m); g.add(new THREE.Mesh(p.build(), PMAT), a, c); return { white: a, red: c }; });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xffdca0, 0, 260, 0.3, 0.7, 1.1); s.position.set(0, e < 0 ? 2.8 : 1.45, e * 4.6); s.target.position.set(0, 0.2, e * 42); head.add(s, s.target); return s; });
  const L = { body: g, head, bogies: [behun(), behun()], lamps, spots, napisy: [], komin: [0, 4.4, Z(7.76)], ventily: [[0.1, 3.78, Z(5.2)], [0.2, 3.7, Z(3.1)], [1.2, 0.6, Z(7.75)], [-1.2, 0.6, Z(7.75)]], ziara: { biela: [[-0.87, 1.45, 4.55], [0.87, 1.45, 4.55]], cervena: [[-0.87, 1.35, 4.55], [0.87, 1.35, 4.55]] } }; pohon(L, { HN, R, KL, kx: 0.75, tx: 0.92, ox: 1.05, DL: 1.75, YK: 0.8 }); return L;
}

// Stanovisko: vpravo pri stene, vpredu výhľad cez vyklopený príklop. Druhé, na jazdu vzad, je to isté otočené okolo stredu budky (OS).
const ZU = Z(1.16), OS = (Z1 + ZU) / 2, SX = 1.02, EY = 3.09, PX = 1.03, PY = 2.36, PZ = Z1 + 0.13, UH = -0.62, PW = 0.7, PH = 0.42, CW = 700, CV = 420, MB = 0xb08d45, SM = [0xb9b59c, 0x8e8a75];
export const matK = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.35, side: THREE.DoubleSide });
/** zadná stena kotla s armatúrami */
export function celoKotla(b, rurky = 1) {
  const z = Z1; b.rod([0, 2.5, z], [0, 2.5, z + 0.3], 0.62, 0x3b3a36, 40).box(0, 1.9, z + 0.14, 1.24, 0.9, 0.28, 0x3b3a36).box(0, 1.62, z + 0.24, 1.1, 0.34, 0.12, 0x2c2b28); for (let i = 0; i < 28; i++) { const a = i * 0.2244; if (Math.sin(a) > -0.5) b.rod([Math.cos(a) * 0.57, 2.5 + Math.sin(a) * 0.57, z + 0.3], [Math.cos(a) * 0.57, 2.5 + Math.sin(a) * 0.57, z + 0.312], 0.013, 0x44423d, 8); }
  b.rod([-0.52, 2.86, z + 0.36], [0.62, 2.86, z + 0.36], 0.05, MB, 18); for (const [x, y] of [[-0.42, 2.95], [-0.16, 2.95], [0.12, 2.95]]) { b.rod([x, 2.86, z + 0.36], [x, y + 0.05, z + 0.36], 0.02, MB, 10); for (let i = 0; i < 6; i++) { const a = i * 1.047; b.rod([x, y + 0.07, z + 0.36], [x + Math.cos(a) * 0.05, y + 0.07, z + 0.36 + Math.sin(a) * 0.05], 0.006, 0x8d3a2a, 6); } b.geo(new THREE.TorusGeometry(0.052, 0.008, 7, 20).rotateX(Math.PI / 2), 0x8d3a2a, new THREE.Matrix4().makeTranslation(x, y + 0.07, z + 0.36)); }
  // dva vodoznaky s mosadznými hlavicami a skúšobné kohútiky
  for (const x of [-0.3, 0.3]) { for (const y of [2.32, 2.7]) b.rod([x, y, z + 0.28], [x, y, z + 0.38], 0.028, MB, 12).box(x, y, z + 0.37, 0.05, 0.06, 0.05, MB); for (const s of [-1, 1]) b.rod([x + s * 0.026, 2.32, z + 0.385], [x + s * 0.026, 2.7, z + 0.385], 0.005, MB, 6); } for (let i = 0; i < 3; i++) b.rod([-0.46 + i * 0.03, 2.3 + i * 0.13, z + 0.28], [-0.46 + i * 0.03, 2.3 + i * 0.13, z + 0.37], 0.014, MB, 10).box(-0.46 + i * 0.03, 2.3 + i * 0.13, z + 0.37, 0.05, 0.012, 0.012, MB);
  // medené rúrky po stenách, popolník, olejnička na polici
  if (rurky) for (const [x, c] of [[-0.68, 0xa8653a], [0.67, 0xa8653a], [-0.75, 0x6a6a64]]) b.rod([x, F, z + 0.12], [x, 3.4, z + 0.12], 0.017, c, 9); b.rod([-0.52, 2.86, z + 0.36], [-0.68, 2.86, z + 0.12], 0.017, 0xa8653a, 9).box(-0.02, 2.99, z + 0.17, 0.72, 0.02, 0.2, 0x3a3935).rod([-0.28, 3.0, z + 0.17], [-0.28, 3.1, z + 0.17], 0.04, 0x9a7b45, 16).rod([-0.28, 3.1, z + 0.17], [-0.2, 3.19, z + 0.17], 0.007, 0x9a7b45, 8);
}
function vnutro(b) {
  spodok(b); kotol(b); budka(b, 1); celoKotla(b); for (let i = 0; i < 19; i++) b.box(-1.35 + i * 0.15, F - 0.025, (Z1 + ZU) / 2, 0.143, 0.05, ZU - Z1, [0x6b5a45, 0x5d4e3c, 0x75634c][i % 3]);
  b.box(0, 1.3, (Z1 + ZU) / 2, 2.8, 0.2, ZU - Z1, 0x2a2a27).box(0, F + 0.003, Z1 + 0.62, 0.9, 0.006, 0.5, 0x4a4945);
  // stena zásobníka: dvierka na uhlie, lopata, náradie do ohňa; skladacie sedadlo na oboch stranách
  b.box(0, 1.82, ZU - 0.03, 0.62, 0.66, 0.03, 0x55564a).box(0, 1.72, ZU - 0.06, 0.5, 0.42, 0.02, 0x17171a); uhlie(b, 0, 1.62, ZU - 0.13, 0.46, 0.2, 5); b.rod([-0.44, F + 0.02, ZU - 0.1], [-0.36, 2.35, ZU - 0.06], 0.016, 0x8a6844, 10).box(-0.45, F + 0.14, ZU - 0.12, 0.24, 0.3, 0.02, 0x4a4a46).rod([0.42, F, ZU - 0.06], [0.42, 2.5, ZU - 0.05], 0.009, CIE, 7).rod([0.48, F, ZU - 0.06], [0.48, 2.5, ZU - 0.05], 0.009, CIE, 7);
  for (const s of [-1, 1]) { const z = s > 0 ? OS - 0.02 : OS + 0.02; b.box(s * 1.2, 2.3, z, 0.34, 0.05, 0.36, 0x7b5a3a).rod([s * 1.38, 2.0, z], [s * 1.1, 2.27, z], 0.012, CI, 8).box(s * 1.375, 1.88, Z(1.39) - 0.0, 0.02, 1.2, 0.74, SM[1]).box(s * 1.36, 1.95, Z(1.7), 0.03, 0.14, 0.03, MB); }
  b.box(-1.36, 2.75, OS, 0.03, 0.4, 0.9, SM[1]);
}
/** živé časti kotla: dvierka ohniska so žiarou, hladina vo vodoznakoch */
export function zive(root) {
  const z = Z1 + 0.31, G = new THREE.Group(), ot = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.27), new THREE.MeshBasicMaterial({ color: 0xff8a2a })); ot.position.set(0, 1.95, z); const ram = new Builder(); ram.box(0, 2.1, z, 0.54, 0.05, 0.05, 0x3b3a36).box(0, 1.8, z, 0.54, 0.05, 0.05, 0x3b3a36); for (const s of [-1, 1]) ram.box(s * 0.245, 1.95, z, 0.05, 0.3, 0.05, 0x3b3a36); G.add(ot, new THREE.Mesh(ram.build(), matK));
  const kr = [-1, 1].map((s) => { const b = new Builder(); b.box(-s * 0.105, 0, 0, 0.21, 0.28, 0.025, 0x34332f).rod([-s * 0.17, 0, 0.02], [-s * 0.17, 0, 0.06], 0.012, MB, 9).box(-s * 0.17, 0, 0.065, 0.02, 0.09, 0.014, MB); const q = new THREE.Mesh(b.build(), matK); q.position.set(s * 0.215, 1.95, z + 0.03); G.add(q); return q; });
  const sv = new THREE.PointLight(0xff7a22, 0, 2.6, 1.4); sv.position.set(0, 1.95, z + 0.35); G.add(sv); ot.frustumCulled = false; ot.onBeforeRender = () => { const t = performance.now(), f = 0.82 + 0.1 * Math.sin(t * 0.013) + 0.08 * Math.sin(t * 0.037), k = (0.35 + PARA.ohen * 0.65) * f; ot.material.color.setRGB(k, k * 0.42, k * 0.1); kr.forEach((q, i) => { q.rotation.y = (i ? -1 : 1) * PARA.dvere * -1.9; q.updateMatrixWorld(true); }); sv.intensity = (0.05 + PARA.dvere) * k * 1.6; };
  const sk = new THREE.MeshBasicMaterial({ color: 0xdfe9e4 }), vm = new THREE.MeshBasicMaterial({ color: 0x3f6f7a }); for (const x of [-0.3, 0.3]) { const s = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 10), sk), v = new THREE.Mesh(new THREE.CylinderGeometry(0.0135, 0.0135, 1, 10).translate(0, 0.5, 0), vm); s.position.set(x, 2.51, z + 0.075); v.position.set(x, 2.35, z + 0.075); v.frustumCulled = false; v.onBeforeRender = () => { v.scale.y = 0.02 + PARA.voda * 0.3; v.updateMatrixWorld(true); }; G.add(s, v); } root.add(G); return [sk, vm];
}

function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root); const b = new Builder(), levers = [], V3 = new THREE.Vector3(); vnutro(b); root.add(new THREE.Mesh(b.build(), PMAT)); const skla = zive(root);
  const cab = new THREE.Group(), p = new Builder(), prvky = [], gomb = {}, gm = [], PR = (id, q, r, pevny = 0) => prvky.push({ id, p: q, r, pevny }), PM = new THREE.Matrix4().makeRotationX(UH).setPosition(PX, PY, PZ), kde = (cx, cy, h = 0) => { V3.set((cx / CW - 0.5) * PW, (0.5 - cy / CV) * PH, h).applyMatrix4(PM); return [V3.x, V3.y, V3.z]; };
  const { panel, svit } = pultPara({ p, cab, gm, gomb, PR, PM, kde, UH, PW, PH, PX, PZ, PY, OS, skla, matK, hi: 60, vmax: 50, voda: 5 }); for (const s of [-1, 1]) p.rod([PX + s * 0.3, PY - 0.1, PZ + 0.04], [PX + s * 0.3, PY - 0.24, Z1], 0.012, CI, 8);
  // napájanie kotla (injektor), dvierka ohniska, piesok, píšťala na retiazke, vysielačka
  const kol = (x, y, z, r, c) => { p.geo(new THREE.TorusGeometry(r, 0.009, 8, 22), c, new THREE.Matrix4().makeTranslation(x, y, z)); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; p.rod([x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], 0.006, c, 6); } p.rod([x, y, z - 0.09], [x, y, z + 0.012], 0.014, MB, 12); };
  kol(0.5, 2.12, Z1 + 0.42, 0.062, MB); PR('injektor', [0.5, 2.12, Z1 + 0.43], 0.075); PR('ohen', [0, 1.95, Z1 + 0.37], 0.2, 1); kol(1.33, 2.0, Z1 + 0.22, 0.05, 0x8d3a2a); PR('piesok', [1.33, 2.0, Z1 + 0.23], 0.06);
  p.rod([0.62, 3.46, Z1 + 0.5], [0.62, 3.02, Z1 + 0.5], 0.005, MB, 6).rod([0.62, 3.02, Z1 + 0.5], [0.62, 2.92, Z1 + 0.5], 0.016, 0x7b5a3a, 12); PR('hukacka', [0.62, 2.97, Z1 + 0.5], 0.07);
  p.box(1.31, 2.62, Z1 + 0.62, 0.14, 0.18, 0.2, 0x4a4d40).box(1.236, 2.64, Z1 + 0.62, 0.006, 0.1, 0.15, 0x2a2b26).rod([1.236, 2.55, Z1 + 0.56], [1.222, 2.55, Z1 + 0.56], 0.013, CIE, 14).rod([1.236, 2.55, Z1 + 0.67], [1.222, 2.55, Z1 + 0.67], 0.013, CIE, 14); PR('vysiel', [1.24, 2.62, Z1 + 0.62], 0.1);
  // ručná brzda: kľuka na stĺpiku
  p.rod([1.32, F, Z1 + 0.3], [1.32, 2.2, Z1 + 0.42], 0.018, CI, 10).rod([1.32, 2.2, Z1 + 0.42], [1.22, 2.21, Z1 + 0.46], 0.012, CI, 8).rod([1.22, 2.21, Z1 + 0.46], [1.22, 2.31, Z1 + 0.47], 0.017, 0x7b5a3a, 10); PR('rucka', [1.24, 2.25, Z1 + 0.46], 0.07);
  const paka = (meno, x, y, z, stav, len) => { const G = new THREE.Group(), q = new Builder(); stav(q); G.add(new THREE.Mesh(q.build(), matK)); G.position.set(x, y, z); G.name = meno; G.userData.len = len; cab.add(G); };
  p.box(0.6, 2.42, Z1 + 0.42, 0.05, 0.1, 0.12, MB); paka('pTah', 0.6, 2.46, Z1 + 0.42, (q) => q.rod([0, 0, 0], [0, 0.2, 0], 0.011, CH, 10).rod([0, 0.18, 0], [0, 0.29, 0], 0.019, 0xc4261d, 14), 0.26); // regulátor pary
  p.box(0.74, F + 0.03, Z1 + 0.55, 0.1, 0.06, 0.4, CI).box(0.79, F + 0.42, Z1 + 0.55, 0.012, 0.06, 0.36, MB); paka('pSmer', 0.74, F + 0.05, Z1 + 0.55, (q) => q.box(0, 0.34, 0, 0.02, 0.68, 0.05, 0x9b978b).rod([0, 0.62, 0], [0, 0.8, 0], 0.02, 0x7b5a3a, 14).rod([0, 0.5, 0.035], [0, 0.74, 0.035], 0.006, CH, 7), 0.74); // páka rozvodu
  p.rod([1.3, 2.68, Z1 + 0.16], [1.41, 2.68, Z1 + 0.16], 0.02, 0xa8653a, 10).rod([1.3, 2.66, Z1 + 0.16], [1.3, 2.72, Z1 + 0.16], 0.045, MB, 20); paka('pBrzda', 1.3, 2.72, Z1 + 0.16, (q) => q.rod([0, 0, 0], [0, 0.03, 0], 0.03, MB, 20).rod([0, 0.018, 0], [-0.03, 0.026, 0.08], 0.01, MB, 10).rod([-0.027, 0.026, 0.07], [-0.055, 0.03, 0.14], 0.015, 0x7b5a3a, 12), 0.1); PR('brzda', [1.26, 2.75, Z1 + 0.27], 0.07); p.rod([1.18, 2.62, Z1 + 0.06], [1.18, 2.62, Z1 + 0.1], 0.013, CI, 10).rod([1.18, 2.62, Z1 + 0.1], [1.18, 2.62, Z1 + 0.12], 0.028, 0xd42a2e, 20); PR('hribik', [1.18, 2.62, Z1 + 0.12], 0.035);
  cab.add(new THREE.Mesh(p.build(), matK), ...gm); const cab2 = cab.clone(); cab2.rotation.y = Math.PI; cab2.position.z = 2 * OS; root.add(cab, cab2); for (const c of [cab, cab2]) levers.push({ rev: c.getObjectByName('pSmer'), power: c.getObjectByName('pTah'), brake: c.getObjectByName('pBrzda') }); for (const id in gomb) gomb[id].push(cab2.getObjectByName(id));
  const sk = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }); sk.visible = false;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [0, 1, 2, 3].map((i) => { const l = new THREE.PointLight(0xffc27a, 0, 4, 1.3); l.position.set(0, i ? -50 : 3.35, OS); if (i) l.userData.nic = 1; scene.add(l); return l; }); scene.add(hemi, sun, svit);

  const can = (x, z) => Math.abs(x) <= 1.12 && z >= Z1 + (Math.abs(x) < 0.68 ? 0.62 : 0.55) && z <= ZU - 0.24;
  return { scene, bezZrkadiel: true, sklo: sk, znaky: [], panel, levers, prvky, gomb, hemi, sun, lamp, can, os: OS, seats: [{ x: SX, z: OS + 0.02, yaw: 0 }, { x: -SX, z: OS - 0.02, yaw: Math.PI }], okno: [1.6, 3.0, Z1 + 0.35, ZU - 0.35], konce: [root, (() => { const q = new THREE.Group(); q.position.z = 2 * OS; root.add(q); return q; })()], eyeSit: EY, eyeStand: F + 1.64, standAt: [{ x: 0.75, z: OS + 0.1 }, { x: -0.75, z: OS - 0.1 }], paky: { tah: [0.6, 2.72, Z1 + 0.42], smer: [0.74, F + 0.8, Z1 + 0.55], brzda: [1.26, 2.75, Z1 + 0.27] }, celo: [Z1, 2 * OS - Z(0.62) - 0.015].map((z) => ({ Y0: 2.72, Y1: 3.34, Z0: z, Z1: z, X0: 0.72, X1: 1.36 })) /* zadná stena s oknami je až za zásobníkom uhlia */,
    nazvy: { tah: 'Regulátor pary', smer: 'Páka rozvodu', brzda: 'Vzduchová brzda', rychlo: 'Rýchlomer', valec: 'Tlak v brzde', kompresor: 'Parné čerpadlo vzduchu', hukacka: 'Parná píšťala', kluc: 'Zámok regulátora', rucka: 'Ručná brzda' } };
}

const start = [
  { druh: 'para', prvok: 'rucka', nazov: 'Povoľ ručnú brzdu', popis: 'Kľuka s drevenou rukoväťou vpravo pri stene. Drží odstavený rušeň na mieste.', cas: 2 },
  { ...K.bat, nazov: 'Odomkni regulátor', popis: 'Otoč kľúčom vľavo dole na prístrojovej doske. Zamknutý regulátor nepustí paru do valcov.', co: 'zámok regulátora', preco: 'Regulátor púšťa paru do valcov. Odstavený rušeň ho má zamknutý, aby sa nemohol pohnúť sám.' },
  { druh: 'para', prvok: 'injektor', nazov: 'Skontroluj vodu v kotle', popis: 'Mosadzné koliesko vpravo dole na kotle pustí vodu z nádrže. Hladinu ukazujú dve sklené rúrky, vodoznaky.', co: 'mosadzné koliesko napájania na kotle', preco: 'Voda v kotle musí zakrývať ohnisko, inak by sa kotol poškodil.', cas: 3 },
  { druh: 'motor', prvok: 'ohen', nazov: 'Prilož uhlie', popis: 'Dvierka ohniska v strede kotla. Kurič prihodí niekoľko lopát a oheň zosilnie.', co: 'dvierka ohniska', preco: 'Oheň mení vodu na paru a para poháňa rušeň aj čerpadlo vzduchu.', cas: 5 },
  { druh: 'cakaj', nazov: 'Sleduj tlak v kotle', popis: 'Najväčší prístroj vľavo. Počkaj, kým ručička vystúpi k 12 barom, červené pole znamená priveľký tlak.', cas: 5 },
  { druh: 'kompresor', prvok: 'kompresor', nazov: 'Zapni čerpadlo vzduchu', popis: 'Prepínač VZDUCH na prístrojovej doske. Parné čerpadlo naplní zásobník, vzduchom sa ovládajú brzdy.', co: 'prepínač čerpadla vzduchu', preco: 'Čerpadlo poháňané parou plní zásobník stlačeným vzduchom. Vzduchom sa ovládajú brzdy celého vlaku.', cas: 8 },
  { ...K.brz, popis: 'Zabrzdi aspoň na 5 (S alebo mosadzný brzdič vpravo) a počkaj na 2 bary v brzdovom valci.' }, { ...K.vys, popis: 'Vysielačkou na pravej stene (alebo T) sa ohlás a požiadaj o povolenie na jazdu.' }, K.nav, { ...K.svet, nazov: 'Zapáľ lampy', popis: 'Prepínač SVETLÁ na prístrojovej doske alebo kláves A.' },
  { ...K.smer, nazov: 'Nastav rozvod vpred', popis: 'Dlhá páka na podlahe medzi tebou a kotlom (alebo R).', co: 'páku rozvodu na podlahe', preco: 'Rozvod určuje, z ktorej strany piestu príde para, teda či rušeň pôjde dopredu alebo dozadu.' },
  { ...K.odch, nazov: 'Odbrzdi a pusti paru', popis: 'Skontroluj zelenú, odbrzdi (W) a regulátorom s červenou rukoväťou pridaj paru (W). Pridávaj pomaly, inak sa kolesá prešmyknú.' },
];
/** spec.para = parný rušeň: kotol, voda, uhlie a kurič sú v src/kotol.js; odmena = dá sa len získať misiami, nikdy kúpiť */
export const rad3202 = { id: '3202', nazov: 'Rad 320.2, pancierový vlak Hurban', cislo: '320.2', popis: 'Obrnený parný rušeň z roku 1944, 350 kW, 50 km/h', cena: 95000, odmena: true, lenKupa: true, zisk: 'Kúpiť ani požičať sa nedá. Získaš ho zadarmo, keď splníš všetkých šesť misií vo Zvolene.', tlak: 7, start,
  spec: { para: true, mass: 45500, power: 350000, force: 66000, vmax: 50, bv: 31, len: 9.82, bogie: BIE, wheel: R, floor: F, electric: false, ot: [300, 900], sirka: 1.5 }, farby: [], exterier, interier };
