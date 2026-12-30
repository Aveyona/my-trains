// Vodná elektráreň Bešeňová podľa leteckej fotografie: otvorený betónový blok s tromi poľami, plošina na stĺpoch, kryty strojov, červený čistiaci žeriav, oporné múry a rozvodňa.
// Pôdorys, výška hladín a hrádze sú z mapy. Os x = pozdĺž hrádze na severovýchod, z = proti prúdu k nádrži a trati (koľaj je na +25), y = 0 temeno koľajnice.
// Hladina nádrže je −6,1, odpadový kanál −17,8.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, textura } from '../stanice/spolocne.js';

const BET = 0xb3ab9a, BET2 = 0x9c9484, TMB = 0x7d776a, TM = 0x43464a, OM = 0xe4dcc3, MO = 0x2d5fa8, CE = 0xb5342a, SK = 0x232b31, KRYT = 0x9fb0ba, VODA = 0x1f3f49, D = -1.2; // D = úroveň plošiny

/** stekajúca voda a mokrý betón pod uzávermi */
let VM = null; const vodopad = () => VM || (VM = new THREE.MeshStandardMaterial({ roughness: 0.35, map: textura(256, 512, (g, w, h) => { const q = g.createLinearGradient(0, 0, 0, h); q.addColorStop(0, '#39443f'); q.addColorStop(0.45, '#5d716d'); q.addColorStop(1, '#a9c0c0'); g.fillStyle = q; g.fillRect(0, 0, w, h); let s = 5; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 420; i++) { const x = r() * w, y = h * (0.12 + r() * 0.5); g.fillStyle = `rgba(${200 + r() * 55 | 0},${222 + r() * 33 | 0},${222 + r() * 33 | 0},${0.1 + r() * 0.35})`; g.fillRect(x, y, 1 + r() * 2.5, h - y); } }) }));

function postav() {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.6), t = new Mur(0.62), svetla = [];
  const kv = (x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
  const zabr = (P, c = MO) => { for (let i = 1; i < P.length; i++) { const [x0, y0, z0] = P[i - 1], [x1, y1, z1] = P[i], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.8)); for (const h of [0.4, 0.75, 1.1]) b.rod([x0, y0 + h, z0], [x1, y1 + h, z1], h > 1 ? 0.045 : 0.03, c, 5); for (let k = 0; k <= n; k++) { const e = k / n, X = x0 + (x1 - x0) * e, Y = y0 + (y1 - y0) * e, Z = z0 + (z1 - z0) * e; b.rod([X, Y, Z], [X, Y + 1.1, Z], 0.04, c, 5); } } };
  // --- blok s tromi poľami: štyri piliere od hladiny po plošinu, medzi nimi zapustené uzávery a stekajúca voda
  const PX = [-13.5, -6.2, 1.1, 8.4], W = 0.95; kv(-14.45, 9.35, -20, D - 1.1, -5.9, 20.3, BET2); kv(-13, 8, -18, -17.78, -10.8, -5.87, 0x25464e);
  for (const x of PX) { kv(x - W, x + W, -20, D - 1.1, -10.3, -5.9, BET); kv(x - W - 0.18, x + W + 0.18, D - 2.1, D - 1.1, -10.5, -5.9, BET); kv(x - W - 0.02, x + W + 0.02, -20, -16.6, -10.36, -5.9, TMB); }
  for (let i = 1; i < 4; i++) { const x0 = PX[i - 1] + W, x1 = PX[i] - W, c = (x0 + x1) / 2, w = x1 - x0; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 12.5), vodopad()); m.position.set(c, -13.4, -6.0); m.rotation.y = Math.PI; m.receiveShadow = true; G.add(m);
    kv(x0, x1, -7.2, -3.4, -6.4, -6.1, 0x4a565c); for (let k = 0; k < 4; k++) kv(x0, x1, -6.9 + k * 1.1, -6.68 + k * 1.1, -6.6, -6.4, 0x38434a); kv(x0, x1, -7.3, -7, -6.7, -6, 0x38434a); // tabuľový uzáver s rebrami
    for (const x of [x0 + 0.12, x1 - 0.12]) kv(x - 0.12, x + 0.12, -20, D - 1.1, -7, -6.4, 0x3b4347); kv(x0, x1, D - 1.9, D - 1.1, -10.1, -9.3, BET2); }
  // --- plošina: doska s rímsou, preklad nad poľami, zapustené šachty
  kv(-14.7, 9.6, D - 1.1, D - 0.3, -10.6, 20.4, BET); kv(-14.9, 9.8, D - 0.3, D, -10.8, 20.5, 0x99937f);
  for (let i = 1; i < 4; i++) { const c = (PX[i - 1] + PX[i]) / 2; kv(c - 2.5, c + 2.5, D, D + 0.03, -8.6, -3.4, 0x2c3438); for (let k = 0; k < 6; k++) kv(c - 2.5, c + 2.5, D + 0.03, D + 0.1, -8.4 + k * 0.95, -8.22 + k * 0.95, 0x6f8797); for (const s of [-2.55, 2.55]) kv(c + s - 0.1, c + s + 0.1, D, D + 0.35, -8.7, -3.3, MO); }
  // --- oblé kryty strojov s rebrami
  for (let i = 1; i < 4; i++) { const c = (PX[i - 1] + PX[i]) / 2; kv(c - 2.7, c + 2.7, D, D + 1.5, 2.2, 8.4, 0x8b9ca6); for (let e = 0; e < 18; e++) { const Q = (q, z) => [c + Math.cos(q / 18 * Math.PI) * 2.7, D + 1.5 + Math.sin(q / 18 * Math.PI) * 2.7, z]; b.quad(Q(e, 8.4), Q(e, 2.2), Q(e + 1, 2.2), Q(e + 1, 8.4), KRYT); b.tri([c, D + 1.5, 2.2], Q(e + 1, 2.2), Q(e, 2.2), 0x8799a4); b.tri([c, D + 1.5, 8.4], Q(e, 8.4), Q(e + 1, 8.4), 0x8799a4); }
    for (let k = 0; k <= 5; k++) for (let e = 0; e < 14; e++) { const a = e / 14 * Math.PI, d = (e + 1) / 14 * Math.PI, z = 2.4 + k * 1.16; b.rod([c + Math.cos(a) * 2.74, D + 1.5 + Math.sin(a) * 2.74, z], [c + Math.cos(d) * 2.74, D + 1.5 + Math.sin(d) * 2.74, z], 0.06, 0x7d909b, 4); } b.rod([c, D + 4.2, 5.3], [c, D + 4.9, 5.3], 0.3, 0x7d909b, 10); kv(c - 0.5, c + 0.5, D, D + 1.9, 2.08, 2.22, 0x4d6675); }
  for (const c of [-9.9, -2.6]) { for (let k = 0; k < 8; k++) kv(c - 2.6, c + 2.6, D + 0.35 + k * 0.24, D + 0.48 + k * 0.24, -10.2, -10.02, 0xf0f0ea); for (let k = 0; k <= 4; k++) b.rod([c - 2.6 + k * 1.3, D, -10.05], [c - 2.6 + k * 1.3, D + 2.25, -10.05], 0.05, 0xe4e4dd, 5); } // biele mreže na hrane
  kv(3.2, 7.4, D, D + 1.1, -1.8, 0.8, 0x5f7f9c); kv(-13, -10.6, D, D + 1.7, 11, 14, 0x7f929d); kv(-6, -2, D, D + 0.9, 11.4, 13.6, 0x5f7f9c); kv(2, 4.4, D, D + 2.2, 11, 13.4, 0xb9c2c4);
  zabr([[-14.7, D, 20.2], [-14.7, D, -10.6], [-12.7, D, -10.6]]); zabr([[0.2, D, -10.6], [9.4, D, -10.6]]); zabr([[-14.7, D, 10], [9.4, D, 10]]); zabr([[-14.7, D, 1.2], [-11, D, 1.2]]);
  // --- bočná plošina na stĺpoch pri príjazdovej ceste, pod ňou je otvorený priestor
  kv(9.3, 19.2, D - 1.3, D - 0.3, -12.2, 4.6, BET); kv(9.1, 19.4, D - 0.3, D, -12.4, 4.8, 0x99937f); for (const [x, z] of [[18.6, -11.6], [18.6, -5.6], [13.6, -11.6]]) kv(x - 0.55, x + 0.55, -16, D - 1.3, z - 0.55, z + 0.55, BET);
  kv(18.3, 19.2, -16, D - 1.3, -1.4, 4.6, BET); kv(9.3, 19.2, -16, D - 1.3, 3.8, 4.6, BET2); kv(9.4, 18.3, -12.6, -12.1, -12, 4, 0x77736a); kv(11, 13.4, -12.1, -9.2, 3.6, 3.8, 0x4d6675); kv(9.36, 9.5, -12.1, -8.6, -8, -4, SK);
  // --- vtoková časť pri trati, šikmá bočná stena na svahu
  kv(9.35, 19.2, D - 1.3, D, 4.6, 20.4, BET); { const y0 = D - 1.3, A = (z, y) => [19.2, y, z], B = (z, y) => [9.35, y, z]; b.quad(A(4.6, y0), A(20.4, y0), A(20.4, -3.6), A(4.6, -13), BET2); b.quad(A(4.6, -13), A(20.4, -3.6), A(20.4, y0), A(4.6, y0), BET2); b.quad(B(4.6, -14), A(4.6, -14), A(4.6, y0), B(4.6, y0), BET); }
  kv(-17.3, -14.45, -14, D - 0.6, 5.8, 20.3, BET2); zabr([[-17.1, D - 0.6, 20.2], [-17.1, D - 0.6, 6], [-14.9, D - 0.6, 6]]); zabr([[19.1, D, 20.2], [19.1, D, -12.1], [9.6, D, -12.1]]); zabr([[9.6, D, 4], [9.6, D, 14]]);
  kv(-13.5, 8.5, -6.3, -6.1, 20.4, 24.5, VODA); for (const x of [-9.9, -2.6, 4.7]) { kv(x - 2.8, x + 2.8, -12, D - 1.1, 20.3, 20.42, 0x1a2022); for (let i = 0; i <= 18; i++) b.box(x - 2.7 + i * 0.3, -4.2, 20.5, 0.05, 6, 0.1, 0x5a6468); }
  // --- červený čistiaci žeriav na koľajniciach
  for (const z of [13.4, 19]) kv(-14, 19, D, D + 0.12, z - 0.06, z + 0.06, 0x6b5d52); { const X = 14.2, y = D + 0.12, T = 5.4;
    for (const s of [-2.4, 2.4]) for (const z of [13.4, 19]) { b.box(X + s, y + 0.35, z, 1.2, 0.5, 0.45, 0x3a3230); b.rod([X + s, y + 0.5, z], [X + s, y + T, z], 0.2, CE, 8); } for (const h of [2.6, T]) { for (const z of [13.4, 19]) kv(X - 2.7, X + 2.7, y + h - 0.22, y + h + 0.22, z - 0.18, z + 0.18, CE); for (const s of [-2.4, 2.4]) kv(X + s - 0.18, X + s + 0.18, y + h - 0.22, y + h + 0.22, 11.8, 21.6, CE); }
    for (const s of [-2.4, 2.4]) { b.rod([X + s, y + 0.5, 13.4], [X + s, y + 2.6, 19], 0.08, CE, 5).rod([X + s, y + 2.6, 19], [X + s, y + T, 13.4], 0.08, CE, 5); } for (const z of [13.4, 19]) b.rod([X - 2.4, y + 2.6, z], [X + 2.4, y + T, z], 0.08, CE, 5).rod([X + 2.4, y + 2.6, z], [X - 2.4, y + T, z], 0.08, CE, 5);
    kv(X - 2.8, X + 2.8, y + T + 0.22, y + T + 0.32, 11.6, 21.6, 0x8f2a22); zabr([[X - 2.8, y + T + 0.3, 11.6], [X + 2.8, y + T + 0.3, 11.6], [X + 2.8, y + T + 0.3, 21.6], [X - 2.8, y + T + 0.3, 21.6], [X - 2.8, y + T + 0.3, 11.6]], CE); kv(X - 2.8, X + 2.8, y + 2.7, y + 2.8, 11.8, 16, 0x8f2a22); zabr([[X - 2.8, y + 2.8, 11.8], [X + 2.8, y + 2.8, 11.8]], CE);
    b.box(X - 0.6, y + T + 1.1, 15.4, 2.4, 1.5, 2.2, CE).box(X + 1.2, y + T + 0.9, 18.8, 1.4, 1.1, 1.6, 0xc9c4b8); b.rod([X - 1.6, y + T + 0.9, 18.8], [X + 0.2, y + T + 0.9, 18.8], 0.42, 0x7a2822, 12); b.box(X + 1.8, y + 3.9, 12.6, 1.7, 2, 1.6, CE).box(X + 1.8, y + 4.2, 12.6, 1.74, 0.9, 1.3, SK); b.box(X, y + 1.1, 20.9, 4.2, 1.4, 0.5, 0x7a2822); for (const s of [-1.5, 1.5]) b.rod([X + s, y + T, 20.9], [X + s, y + 1.8, 20.9], 0.03, 0x222222, 4); }
  // --- oporné múry odpadového kanála s modrým zábradlím
  const mur = (P, zb = true) => { for (let i = 1; i < P.length; i++) { const [x0, z0, h0] = P[i - 1], [x1, z1, h1] = P[i], L = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / L * 0.45, nz = (x1 - x0) / L * 0.45, A = [x0 - nx, 0, z0 - nz], B = [x1 - nx, 0, z1 - nz], C = [x1 + nx, 0, z1 + nz], E = [x0 + nx, 0, z0 + nz], y = (p, h) => [p[0], h, p[2]], n = Math.max(1, Math.round(L / 6)); b.quad(y(B, -20), y(A, -20), y(A, h0), y(B, h1), BET2); b.quad(y(E, -20), y(C, -20), y(C, h1), y(E, h0), BET2); b.quad(y(A, h0), y(E, h0), y(C, h1), y(B, h1), 0x99937f); b.quad(y(C, -20), y(B, -20), y(B, h1), y(C, h1), BET); b.quad(y(A, -20), y(E, -20), y(E, h0), y(A, h0), BET);
      for (let k = 1; k < n; k++) { const e = k / n, X = x0 + (x1 - x0) * e, Z = z0 + (z1 - z0) * e; b.box(X, (h0 + (h1 - h0) * e - 20) / 2, Z, 0.12, h0 + (h1 - h0) * e + 19.8, 0.96, TMB, Math.atan2(-(z1 - z0), x1 - x0)); } } if (zb) zabr(P.map(([x, z, h]) => [x, h, z])); };
  mur([[-14.9, -10.2, -5.4], [-15.6, -20, -8.6], [-17, -40.9, -12.6], [-28, -51, -12.9]]); mur([[11.2, -12.4, -10.6], [11, -26, -11.6], [10.6, -41.5, -12.6]]); kv(9.6, 11.6, -20, -12.6, -43.6, -41.4, BET);
  for (let i = 0; i < 14; i++) { const e = i / 14; b.box(-28.6 - e * 1.5, -13.2 - i * 0.34, -51.4 - e * 4.6, 2, 0.2, 0.4, 0xaaa392, -0.3); } for (const s of [-1, 1]) for (const h of [0.6, 1.1]) b.rod([-28.6 + s, -13 + h, -51.4], [-30.1 + s, -17.6 + h, -56], 0.045, MO, 5); // schodíky k vode
  // zásyp za múrmi: terén je tam kvôli kanálu znížený, trávu nad ním tvorí šikmá plocha
  for (const P of [[[-15.1, -6, -10.2, -25, -10.6], [-15.6, -13, -11.6, -25, -12.2], [-16, -22, -12.7, -25.5, -13.2], [-17.2, -41.2, -13.1, -27, -14]], [[11.4, -8, -12.2, 20, -12.6], [11.4, -14, -12, 20, -12.7], [11.2, -26, -12.2, 20, -13], [10.9, -41.6, -13, 20, -14.6]]]) for (let i = 1; i < P.length; i++) { const [a, z, h, c, k] = P[i - 1], [a1, z1, h1, c1, k1] = P[i], q = [[a, h, z], [a1, h1, z1], [c1, k1, z1], [c, k, z]]; b.quad(...(a < 0 ? q : q.reverse()), 0x33490f); }
  // --- kamenný zához na brehu kanála
  { let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, kam = new THREE.IcosahedronGeometry(1, 0), M = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(); for (let i = 0; i < 190; i++) { const z = -53 - r() * 52, e = r(), l = i % 5 === 0, R = 0.35 + r() * 0.55, x = l ? 9.5 + e * 4 : -19.5 - e * 5; if (l && z > -56) continue; M.compose(v.set(x, -17.9 + e * 3.1, z), q.setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)), new THREE.Vector3(R * (0.8 + r() * 0.7), R * 0.75, R * (0.8 + r() * 0.6))); b.geo(kam, [0xa39d90, 0x8d887c, 0xb4ae9f, 0x7c786e][r() * 4 | 0], M); } }
  // --- žľab so schodmi na svahu hrádze
  { const A = [27.5, -0.7, 19], B = [27.5, -11.6, 0.5]; for (const x of [-1.1, 1.1]) b.quad([A[0] + x - 0.15, A[1] + 0.5, A[2]], [A[0] + x + 0.15, A[1] + 0.5, A[2]], [B[0] + x + 0.15, B[1] + 0.5, B[2]], [B[0] + x - 0.15, B[1] + 0.5, B[2]], 0x99937f), kv(A[0] + x - 0.15, A[0] + x + 0.15, -13, B[1] + 0.5, B[2], B[2] + 0.2, BET); for (let i = 0; i < 46; i++) { const e = i / 46; b.box(27.5, A[1] + (B[1] - A[1]) * e, A[2] + (B[2] - A[2]) * e, 2, 0.5, 0.42, i % 2 ? 0x8f98a0 : 0x7f8890); } for (const x of [-1.1, 1.1]) for (const h of [1, 1.5]) b.rod([27.5 + x, A[1] + h, A[2]], [27.5 + x, B[1] + h, B[2]], 0.04, MO, 5); }
  // --- rozvodňa: krémová budova s tmavou plochou strechou, tri úzke okná ku kanálu, vonkajšie prívody
  o.kvader(30, 48.6, -16, -5.7, -35.6, -21, OM); kv(29.75, 48.85, -5.7, -5.35, -35.85, -20.75, 0xd8d0b8); kv(30.1, 48.5, -5.35, -5.28, -35.5, -21.1, TM); kv(38.5, 41, -5.3, -4.9, -30, -28, 0x6b6d6e);
  for (const x of [32.4, 35, 37.6]) { kv(x - 0.6, x + 0.6, -10.6, -8, -35.72, -35.58, 0xf2f0e6); for (const s of [-0.28, 0.28]) kv(x + s - 0.23, x + s + 0.23, -10.5, -8.1, -35.78, -35.6, SK); } kv(39.4, 48.4, -9.7, -9.55, -35.75, -35.6, 0xcfc6ad);
  for (const c of [41.4, 45.4]) for (const s of [-1.1, 0, 1.1]) { b.rod([c + s, -8.3, -35.6], [c + s, -8.1, -36.7], 0.09, 0x6b2f22, 6).rod([c + s, -8.1, -36.7], [c + s, -11.8, -36.5], 0.03, 0x2a2a28, 4); kv(c + s - 0.12, c + s + 0.12, -9.9, -9.4, -36.7, -36.3, 0x5a4a40); }
  kv(48.58, 48.7, -12.4, -8.6, -33.5, -30, 0xf0eee6); kv(48.58, 48.7, -12.4, -8.6, -28.5, -25, 0xf0eee6); kv(32, 35, -12.4, -9, -21.05, -20.9, 0x7f8b90); kv(48.6, 51, -13.6, -12.3, -36, -33.5, BET2); // vráta a rampa
  // --- stožiar osvetlenia, kontajnery, transformátor
  b.rod([-31, -13, -8], [-31, 9, -8], 0.17, 0xe2e4e2, 10).box(-31, 9.05, -8, 0.7, 0.18, 0.34, 0xd0d2d0); svetla.push([-31, 8.95, -8, 1.2, 0.4]);
  b.box(60, -11.4, -11, 5, 2.6, 2.6, 0x8b8a80, 0.1).box(60, -10.05, -11, 5.4, 0.15, 3, 0x5e5d57, 0.1).box(53.5, -11.4, -9.5, 3.2, 2.5, 2.5, 0x2c63b0, 0.1); b.box(18, -11.8, -30, 1.3, 2, 0.3, 0x4c7fa8).rod([17.4, -13.4, -30], [17.4, -11, -30], 0.05, TM, 5).rod([18.6, -13.4, -30], [18.6, -11, -30], 0.05, TM, 5);
  for (const [x, z] of [[-13.9, -9.8], [8.8, 9.4], [18.7, -11.7]]) { b.rod([x, D, z], [x, D + 4.4, z], 0.05, 0x9aa2a6, 8); b.box(x, D + 4.45, z, 0.7, 0.1, 0.3, 0x3a4044); svetla.push([x, D + 4.37, z, 0.55, 0.24]); }
  return { G, b, o, t, svetla };
}

const P0 = [194472700, 490969400], OS = [0.62, -0.785], KX = 72950, KY = 111200;
/** bod v osiach stavby na zemepisné súradnice */
const geo = (u, v) => { const L = Math.hypot(...OS), a = OS[0] / L, c = OS[1] / L; return [Math.round(P0[0] + (u * a - v * c) / KX * 1e7), Math.round(P0[1] - (u * c + v * a) / KY * 1e7)]; };
export const besenova = {
  nazov: 'Vodná elektráreň Bešeňová', druh: 'vodná elektráreň', p: P0, os: OS, podlazia: 1, dosah: 90,
  casti: [[-17.4, 19.2, 4.6, 20.4], [-14.5, 19.2, -12.2, 4.6], [30, 48.6, -35.6, -21], [21.2, 30, -26.1, -19.7]],
  obrys: [[-17.4, 20.4], [-17.4, 5.9], [-14.7, 5.9], [-14.7, -10.6], [9.2, -10.6], [9.2, -12.3], [19.3, -12.3], [19.3, 20.4]],
  /** kanál siaha až pod uzávery: terén sa v týchto obdĺžnikoch zníži na danú výšku */ jamy: [[-12, 7.4, -13, 1, -17.9], [-18.6, 13.4, -44, -10, -17.9]],
  /** svahy hrádze a brehy sú zatrávnené, v hrubej mape sú označené ako polia */
  okolie: () => ({
    travniky: [[[-150, -30], [-90, -70], [-13, -75], [30, -70], [75, -62], [130, -25], [130, 21], [40, 21], [-40, 21], [-150, 5], [-150, -30]], [[-150, 30], [-40, 31], [40, 31], [130, 38], [130, 95], [-150, 85], [-150, 30]]].map((q) => q.map((k) => geo(...k))),
    voda: [[[-15.3, -8], [-15.6, -22], [-16.8, -42], [10.4, -42], [10.4, -12.6], [8, -8], [-15.3, -8]].map((k) => geo(...k))],
    parkoviska: [{ povrch: 'asfalt', auta: 0, bezCiar: 1, p: [[19.4, -12.4], [19.4, 1], [30, -4], [62, -14], [100, -20], [100, -24], [60, -18.5], [49, -17], [30, -17.5], [24, -13], [19.4, -12.4]].map((k) => geo(...k)) }],
    ploty: [[[29.5, -20], [27, -30], [15, -52], [15, -60], [52, -58], [55, -40], [52, -22]], [[21, 21.2], [60, 21], [110, 17]]].map((q) => ({ p: q.map((k) => geo(...k)) })),
    vysadba: [[-26, 9, 0, 1.15], [-30.5, 3, 0, 0.62], [-39, -9, 0, 1.2], [-43, -14, 0, 1.05], [-41, -4, 1, 0.8], [-34, -27, 4, 1], [-40, -31, 4, 1.4], [-47, -24, 12, 0.95], [-52, -10, 12, 1.05], [-55, 0, 12, 0.9], [-58, -19, 6, 1], [-60, -8, 12, 1], [-50, -36, 6, 0.9], [-57, -32, 2, 0.9], [16, -66, 4, 1.4], [19, -69, 4, 1.1], [13.5, -71, 6, 0.6], [62, -34, 2, 0.6], [66, -38, 4, 1.4]].map(([u, v, t, s]) => ({ p: geo(u, v), t, s })),
  }),
  postav,
};
