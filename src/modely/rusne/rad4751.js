// Parný rušeň 475.1 „Šľachtičná“ (Škoda Plzeň 1947 až 1950) s vlečným tendrom, usporiadanie 2'D1'. Predloha je 475.196 s tendrom 932.359, jediný zachovaný kus na Slovensku.
// Doložené: dĺžka s tendrom 24,80 m, rušeň 15,25 m, rázvor rušňa 12,30 m, spriahnutých náprav 5,70 m, s tendrom 20,61 m, kolesá 1 750, 880 a 1 150 mm, tender 995 mm s rázvorom podvozkov 1,90 m, šírka 3,12 m, výška 4,475 m,
//   valce 530 × 680 mm, 16 bar, 1 480 kW, 100 km/h, v službe 100 t, s tendrom 168,8 t (de-academic.com/dic.nsf/dewiki/1564257, cs.wikipedia.org, zeleznicnipoklady.cz, ld-trutnov.cz).
// Tvar je podľa fotografií 475.111, 475.179 a 475.196 (Wikimedia Commons). Odhad: polohy náprav v rámci doložených rázvorov, výšky plošiny a búdky, prierez tendra, usporiadanie stanovišťa a druhé stanovisko na jazdu vzad.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { K } from './rad75x.js';
import { nity, narazniky } from '../pancier.js';
import { uhlie, celoKotla, zive, matK } from './rad3202.js';
import { pultPara } from './pult-para.js';

const Z = (f) => f - 12.4; // f = metre od predného nárazníka
const C = 0x2b2d32, C2 = 0x36383d, C3 = 0x484b51, CIE = 0x101113, CV = 0xb3241c, BI = 0xe8e6de, KOV = 0x8f8b80, KO2 = 0xa5a196, MB = 0xb08d45, CH = 0xb9bdbf, CI = 0x17181a, DR = 0x7b5a3a, ME = 0xa8653a;
const W = 1.5, F = 2.0, R = 0.875, KL = 0.34, B = 7.2, LEN = 24.8, YK = 3.1, RK = 0.97, YP = 2.5; // W polovica šírky, F podlaha búdky, KL kľuka, B polovica vzdialenosti vodiacich bodov, YK/RK os a polomer kotla, YP plošina
const BEH = [2.15, 4.4], HN = [6, 7.9, 9.8, 11.7], ZAD = 14.45, TEN = [16.96, 18.86, 20.86, 22.76]; // nápravy
const ZA = Z(13.4), ZB = Z(15.4), ZT = Z(15.95), ZN = Z(24.1), OK = [[Z(13.55), Z(14.2)], [Z(14.3), Z(15)]], Y0 = 3.1, Y1 = 3.78; // búdka, tender, bočné okná
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.08, side: THREE.DoubleSide });
const V = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);

/** koleso so špicami: s = strana, prot = protizávažie, spic 0 = plné koleso tendra */
function koleso(b, x, z, r, s, spic, prot = 0, y = 0) {
  const T = 36, c = spic ? CV : C2; b.geo(new THREE.CylinderGeometry(r, r, 0.13, T, 1, true).rotateZ(Math.PI / 2), 0x9a9893, V(x, y, z)).geo(new THREE.CylinderGeometry(r + 0.028, r + 0.028, 0.03, T).rotateZ(Math.PI / 2), 0x6d6a66, V(x - s * 0.08, y, z));
  b.geo(new THREE.RingGeometry(r * 0.92, r, T).rotateY(s * Math.PI / 2), 0x55534f, V(x + s * 0.066, y, z)); if (!spic) { b.rod([x - s * 0.04, y, z], [x + s * 0.05, y, z], r * 0.92, c, T).rod([x, y, z], [x + s * 0.12, y, z], 0.13, C3, 16); return; }
  b.geo(new THREE.RingGeometry(r * 0.8, r * 0.92, T).rotateY(s * Math.PI / 2), c, V(x + s * 0.062, y, z)).geo(new THREE.CylinderGeometry(r * 0.81, r * 0.81, 0.11, T, 1, true).rotateZ(Math.PI / 2), 0x7d1a14, V(x, y, z)).rod([x - 0.06, y, z], [x + s * 0.09, y, z], r * 0.2, c, 20).rod([x + s * 0.09, y, z], [x + s * 0.1, y, z], r * 0.13, KOV, 18);
  for (let i = 0; i < spic; i++) { const a = i * Math.PI * 2 / spic, p = Math.cos(a), q = Math.sin(a); b.rod([x + s * 0.01, y + p * r * 0.16, z + q * r * 0.16], [x + s * 0.01, y + p * r * 0.83, z + q * r * 0.83], 0.03, c, 6); }
  if (prot) { const a0 = (s > 0 ? Math.PI / 2 : 0) + Math.PI, n = 12, P = []; for (let i = 0; i <= n; i++) { const a = a0 + (i / n - 0.5) * prot; P.push([Math.cos(a), Math.sin(a)]); } const pt = (q, k) => [x + s * 0.055, y + q[0] * r * k, z + q[1] * r * k], A = P[0], D = P[n]; for (let i = 0; i < n; i++) { const m = (i + 0.5) / n, t0 = [A[0] + (D[0] - A[0]) * i / n, A[1] + (D[1] - A[1]) * i / n], t1 = [A[0] + (D[0] - A[0]) * (i + 1) / n, A[1] + (D[1] - A[1]) * (i + 1) / n]; void m; b.quad(pt(P[i], 0.84), pt(P[i + 1], 0.84), pt(t1, 0.84), pt(t0, 0.84), c); } }
}
/** rám, plošina, valce, čelo a všetko, čo sa pod kotlom nehýbe */
function spodok(b) {
  for (const s of [-1, 1]) {
    b.box(s * 0.52, 1.0, Z(7.9), 0.06, 0.5, 13.6, C).box(s * 1.18, YP - 0.03, Z(8.84), 0.64, 0.05, 9.08, C2).box(s * W, YP - 0.03, Z(8.85), 0.02, 0.1, 9.1, BI).box(s * (W + 0.002), YP + 0.032, Z(8.85), 0.02, 0.022, 9.1, CV);
    for (const f of [5.4, 6.95, 8.85, 10.75, 12.6]) b.box(s * 1.0, YP - 0.2, Z(f), 0.8, 0.3, 0.035, C).box(s * 0.62, 1.75, Z(f), 0.05, 1.1, 0.12, C); // konzoly plošiny
    // valec, posúvačová komora, parovod
    const x = s * 1.12; b.rod([x, 0.93, Z(2.8)], [x, 0.93, Z(3.75)], 0.36, C, 32).rod([x, 0.93, Z(2.72)], [x, 0.93, Z(2.8)], 0.385, C3, 32).rod([x, 0.93, Z(3.75)], [x, 0.93, Z(3.83)], 0.385, C3, 32).rod([x, 0.93, Z(2.64)], [x, 0.93, Z(2.72)], 0.15, C3, 20).box(s * 1.05, 1.27, Z(3.28), 0.62, 0.42, 0.82, C).rod([x, 1.55, Z(2.6)], [x, 1.55, Z(3.95)], 0.2, C, 26).rod([x, 1.55, Z(2.55)], [x, 1.55, Z(2.6)], 0.215, C3, 24).rod([x, 1.55, Z(3.95)], [x, 1.55, Z(4)], 0.215, C3, 24).rod([s * 1.12, 1.68, Z(3.25)], [s * 0.95, 2.6, Z(3.6)], 0.15, C2, 22).box(s * 1.49, 1.2, Z(3.28), 0.012, 0.16, 0.34, CV).box(s * 1.497, 1.2, Z(3.28), 0.008, 0.1, 0.28, 0xc98b80);
    b.box(s * 0.85, 0.95, Z(3.28), 0.4, 0.5, 0.8, C); // prichytenie na rám
    // vedenie križiaka a nosič kulisy
    b.box(x, 1.11, Z(4.75), 0.09, 0.05, 1.9, KOV).box(x, 0.75, Z(4.75), 0.09, 0.05, 1.9, KOV).box(s * 1.08, 1.35, Z(5.68), 0.12, 1.5, 0.05, C2).box(s * 0.95, 2.0, Z(5.55), 0.5, 0.05, 0.6, C2).box(s * 1.08, 1.75, Z(5.95), 0.16, 0.3, 0.3, C2);
    // vzduchojemy pod plošinou, prevody mazania, rúrky
    b.rod([s * 1.05, 2.02, Z(6.6)], [s * 1.05, 2.02, Z(8.2)], 0.2, C, 24).rod([s * 1.05, 2.02, Z(6.56)], [s * 1.05, 2.02, Z(6.6)], 0.14, C3, 18).rod([s * 1.05, 2.02, Z(8.2)], [s * 1.05, 2.02, Z(8.24)], 0.14, C3, 18).box(s * 1.2, 2.24, Z(4.9), 0.3, 0.26, 0.42, C2).box(s * 1.2, 2.2, Z(9.6), 0.26, 0.3, 0.3, C2);
    for (const [y, r] of [[2.36, 0.022], [2.29, 0.015]]) b.rod([s * 1.38, y, Z(4.6)], [s * 1.38, y, Z(13.3)], r, y > 2.3 ? C3 : ME, 8);
    b.rod([s * 1.34, 2.35, Z(12.6)], [s * 1.34, 1.35, Z(13)], 0.035, KOV, 10).rod([s * 1.34, 1.35, Z(13)], [s * 1.2, 1.1, Z(15)], 0.035, KOV, 10); // prívod vody z tendra
    // brzdové klátiky a tiahlo
    for (const f of HN) b.box(s * 0.76, 0.85, Z(f) + 0.95, 0.1, 0.44, 0.07, 0x3b3532).rod([s * 0.76, 1.1, Z(f) + 0.95], [s * 0.6, 1.35, Z(f) + 0.92], 0.025, CI, 7);
    // vonkajší nosník zadného behúňa, popolník
    b.box(s * 1.0, 0.75, Z(13.9), 0.1, 0.2, 2.2, C).box(s * 1.0, 0.6, Z(14.45), 0.18, 0.36, 0.34, C3).rod([s * 1.09, 0.575, Z(14.45)], [s * 1.12, 0.575, Z(14.45)], 0.1, CV, 18).box(s * 0.62, 1.35, Z(13.61), 0.5, 0.7, 1.7, C).box(s * 0.86, 2.1, Z(12.54), 0.12, 0.85, 1.7, C2);
    // čelo: tabuľky, stojky, stupačky, odhŕňač, biele oblúkové zábradlie
    b.box(s * 0.75, 0.42, Z(1.25), 0.05, 0.62, 0.14, C).box(s * 1.15, 0.72, Z(1.15), 0.5, 0.03, 0.3, C2).box(s * 1.36, 0.95, Z(1.15), 0.03, 0.9, 0.2, C); for (const f of [0.95, 1.25]) b.rod([s * 1.05, 1.42, Z(f)], [s * 1.05, 2.12, Z(f)], 0.02, BI, 10); b.geo(new THREE.TorusGeometry(0.15, 0.02, 8, 16, Math.PI).rotateY(Math.PI / 2), BI, V(s * 1.05, 2.12, Z(1.1)));
  }
  b.box(0, 1.19, Z(7.2), 1.0, 0.1, 9.98, CIE).box(0, 1.38, Z(1.35), 2.9, 0.05, 1.45, C2).box(0, 1.4, Z(0.62), 2.92, 0.1, 0.03, BI); // plošina pred dymnicou
  b.box(0, 1.08, Z(0.68), 2.8, 0.5, 0.07, CV); narazniky(b, Z(0.65), -1, 1.06, 0.65); b.rod([-1.0, 0.62, Z(1.35)], [1.0, 0.62, Z(1.35)], 0.27, C, 26); for (const s of [-1, 1]) b.rod([s * 1.0, 0.62, Z(1.35)], [s * 1.04, 0.62, Z(1.35)], 0.2, C3, 22);
  b.box(0, 1.75, Z(2.7), 1.0, 1.2, 1.3, C).box(0, 1.9, Z(1.95), 1.0, 1.0, 0.05, C2, 0, 0.24); for (const y of [1.75, 2.12]) b.box(0, y, Z(1.98) + (y - 1.9) * 0.25 - 0.05, y > 2 ? 0.72 : 0.3, 0.05, 0.04, CIE);
  // napájacie čerpadlo a kompresor vedľa seba pred dymnicou
  for (const s of [-1, 1]) { const x = s * 0.77, z = Z(2.2); b.rod([x, 1.42, z], [x, 1.95, z], 0.2, C, 24).rod([x, 1.95, z], [x, 2.05, z], 0.09, KOV, 14).rod([x, 2.05, z], [x, 2.5, z], s > 0 ? 0.21 : 0.17, C, 24).rod([x, 2.5, z], [x, 2.54, z], 0.13, C3, 20); for (const y of [1.6, 1.8, 2.2, 2.4]) b.rod([x, y - 0.012, z], [x, y + 0.012, z], y < 2 ? 0.212 : s > 0 ? 0.222 : 0.182, y === 2.4 ? MB : C3, 24); }
  // ohnisko
  b.box(0, 2.2, Z(12.2), 1.6, 1.3, 2.4, C).box(0, 1.2, Z(13.6), 1.0, 0.6, 1.6, CIE); for (const s of [-1, 1]) for (const f of [11.3, 12, 12.7]) for (const y of [2.0, 2.3]) b.box(s * 0.803, y, Z(f), 0.012, 0.03, 0.03, C3);
}
/** dymové plechy: predná noha k čelníku, nad plošinou plný plech, hore zalomený dnu */
function plechy(b) {
  const P = [[1.55, 1.4], [1.95, 1.4], [2.75, YP + 0.03], [5.2, YP + 0.03], [5.2, 3.45], [1.42, 3.45]]; // [f, y] zvislej časti
  for (const s of [-1, 1]) {
    const X = 1.44, xh = (y) => (y < 2.4 ? X : X - (y - 2.4) * 0.05), pt = ([f, y], d = 0) => [s * (xh(y) - d), y, Z(f)], T = [[0, 1, 2], [0, 2, 5], [2, 3, 5], [3, 4, 5]];
    for (const [i, j, k] of T) { b.tri(pt(P[i]), pt(P[j]), pt(P[k]), C); b.tri(pt(P[i], 0.02), pt(P[j], 0.02), pt(P[k], 0.02), C2); }
    // horný skosený diel so zaobleným predným rohom
    const n = 6, y0 = 3.45, y1 = 4.02, x0 = xh(y0), x1 = 0.98, L = []; for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; L.push([1.42 + 0.42 * (1 - Math.cos(a)), y0 + (y1 - y0) * Math.sin(a)]); } const h = ([f, y], d = 0) => [s * (x0 + (x1 - x0) * (y - y0) / (y1 - y0) - d), y, Z(f)];
    for (let i = 0; i < n; i++) for (const [d, c] of [[0, C], [0.02, C2]]) b.quad(h(L[i], d), h(L[i + 1], d), h([5.2, L[i + 1][1]], d), h([5.2, L[i][1]], d), c);
    const cl = (p, q) => { const d = [s * (xh(p[1]) + 0.006), p[1], Z(p[0])], e = [s * (xh(q[1]) + 0.006), q[1], Z(q[0])]; b.rod(d, e, 0.007, CV, 4); }; cl([1.63, 1.48], [1.9, 1.48]); cl([1.9, 1.48], [2.68, 2.61]); cl([2.68, 2.61], [5.12, 2.61]); cl([5.12, 2.61], [5.12, 3.44]); cl([1.5, 3.4], [1.63, 1.48]); // červená linka
    for (const [f, y] of [[2, 3.3], [4.6, 3.3]]) b.rod([s * 0.85, y, Z(f)], [s * xh(y), y, Z(f)], 0.018, C3, 8);
    for (let i = 0; i < 5; i++) b.box(s * 1.2, 1.62 + i * 0.2, Z(1.95 + i * 0.13), 0.42, 0.025, 0.16, C3); // schodíky na plošinu
    b.geo(new THREE.RingGeometry(0.115, 0.14, 28).rotateY(s * Math.PI / 2), BI, V(s * 1.408, 3.2, Z(2.95))).geo(new THREE.CircleGeometry(0.115, 24).rotateY(s * Math.PI / 2), CV, V(s * 1.407, 3.2, Z(2.95)));
  }
}
/** kotol: dymnica, dvere, komín, tri nízke dómy, rúrky */
function kotol(b) {
  const zv = (f, r0, r1, y0, y1, c = C, n = 30) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n), c, V(0, (y0 + y1) / 2, Z(f))), rad = (f, r, h = 0.05, c = MB) => b.rod([0, YK, Z(f) - h / 2], [0, YK, Z(f) + h / 2], r, c, 48);
  b.rod([0, YK, Z(2.6)], [0, YK, Z(5.2)], 0.92, C, 48).rod([0, YK, Z(5.2)], [0, YK, ZA], RK, C, 48).rod([0, YK, Z(2.54)], [0, YK, Z(2.62)], 0.945, C3, 48);
  for (const f of [5.25, 6.6, 7.95, 9.3, 10.6, 11.9]) rad(f, RK + 0.006, 0.035, 0x7d6a42);
  // dvere dymnice
  b.geo(new THREE.SphereGeometry(1.7, 40, 6, 0, 6.2832, 0, 0.51).rotateX(-Math.PI / 2), C, V(0, YK, Z(2.55) + 1.485)).geo(new THREE.TorusGeometry(0.85, 0.016, 8, 48), BI, V(0, YK, Z(2.545))).geo(new THREE.TorusGeometry(0.44, 0.014, 8, 40), BI, V(0, YK, Z(2.405)));
  b.geo(new THREE.TorusGeometry(0.17, 0.018, 8, 28), CV, V(0, YK, Z(2.26))).rod([0, YK, Z(2.24)], [0, YK, Z(2.4)], 0.045, KOV, 14); for (let i = 0; i < 5; i++) { const a = i * 1.2566; b.rod([0, YK, Z(2.26)], [Math.cos(a) * 0.17, YK + Math.sin(a) * 0.17, Z(2.26)], 0.014, CV, 6); } for (const y of [2.72, 3.48]) b.box(0.62, y, Z(2.46), 0.56, 0.05, 0.03, BI); b.rod([0.9, 2.6, Z(2.5)], [0.9, 3.6, Z(2.5)], 0.022, C3, 10);
  // komín s dvojitou dyšnou, nízky a podlhovastý
  { const c = (y0, y1, r, col) => b.geo(new THREE.CylinderGeometry(r, r, y1 - y0, 30).scale(1, 1, 1.75), col, V(0, (y0 + y1) / 2, Z(3.75))); c(3.9, 4.22, 0.27, C); c(4.2, 4.26, 0.31, C2); b.geo(new THREE.CircleGeometry(0.24, 28).rotateX(-Math.PI / 2).scale(1, 1, 1.75), 0x050505, V(0, 4.265, Z(3.75))); }
  for (const [f, r] of [[6, 0.47], [7.35, 0.52], [8.75, 0.47]]) { zv(f, r + 0.05, r, 3.98, 4.14); zv(f, r + 0.015, r + 0.015, 4.13, 4.16, C3); b.geo(new THREE.SphereGeometry(r, 30, 8, 0, 6.2832, 0, Math.PI / 2).scale(1, 0.24 / r, 1), C, V(0, 4.16, Z(f))); }
  const na = (a, r = RK + 0.02) => [Math.sin(a) * r, YK + Math.cos(a) * r]; for (const s of [-1, 1]) {
    for (const [d, e] of [[-0.24, -0.95], [-0.08, -0.35], [0.08, 0.35], [0.24, 0.95]]) { let p = [s * 0.46, 4.1, Z(7.35) + d]; for (let i = 1; i <= 5; i++) { const [x, y] = na(0.42 + i * 0.27, RK + 0.03), q = [s * x, y, Z(7.35) + d + (e - d) * i / 5]; b.rod(p, q, 0.022, C2, 8); p = q; } } // piesočné rúrky
    { let p = [s * 0.4, 4.1, Z(6)]; for (let i = 1; i <= 6; i++) { const [x, y] = na(0.36 + i * 0.24, RK + 0.04), q = [s * x, y, Z(6) - 0.1]; b.rod(p, q, 0.04, C2, 10); p = q; } b.rod([s * 0.92, 3.52, Z(5.9)], [s * 1.04, 3.57, Z(5.9)], 0.09, C3, 16); } // napájacia hlava
    { const [x, y] = na(1.0, RK + 0.06); b.rod([s * x, y, Z(5.3)], [s * x, y, Z(13.3)], 0.016, CV, 8); for (let f = 5.6; f < 13.3; f += 1.25) b.rod([s * (x - 0.07), y - 0.04, Z(f)], [s * x, y, Z(f)], 0.012, C3, 6); } // zábradlie
    for (const f of [10.9, 11.45, 12, 12.5, 13]) { const [x, y] = na(0.75, RK - 0.01), [u, v] = na(0.75, RK + 0.025); b.rod([s * x, y, Z(f)], [s * u, v, Z(f)], 0.075, C3, 18); } // vymývacie uzávery
    b.rod([s * 0.14, 4.0, Z(10.4)], [s * 0.14, 4.3, Z(10.4)], 0.045, MB, 14).rod([s * 0.14, 4.3, Z(10.4)], [s * 0.14, 4.34, Z(10.4)], 0.06, MB, 14); // poistné ventily
    const [x, y] = na(1.35, RK + 0.03); b.rod([s * x, y, Z(5.4)], [s * x, y, Z(13.3)], 0.02, C3, 8);
  }
  b.rod([0.35, 3.95, Z(12.5)], [0.35, 4.22, Z(12.5)], 0.022, MB, 10).rod([0.35, 4.2, Z(12.5)], [0.35, 4.36, Z(12.5)], 0.045, MB, 14).rod([-0.35, 4.08, Z(11.4)], [-0.35, 4.08, Z(11.85)], 0.12, C3, 20).rod([-0.35, 4.08, Z(11.85)], [-0.35, 4.08, Z(11.95)], 0.16, C2, 20); // píšťala, turbodynamo
  b.box(0, 4.0, Z(2.76), 0.2, 0.14, 0.4, C).rod([0, 4.18, Z(2.41)], [0, 4.18, Z(2.72)], 0.18, C, 26).rod([0, 4.18, Z(2.395)], [0, 4.18, Z(2.42)], 0.195, C3, 26); // horný reflektor
}
const NS = 14, strecha = (i) => { const a = -1 + 2 * i / NS; return [a * (W + 0.03), 3.84 + 0.56 * Math.pow(1 - a * a, 0.62)]; };
/** búdka; v = 1 pri pohľade zvnútra */
function budka(b, v) {
  const S = v ? 0x9aa08c : C, X = W - (v ? 0.02 : 0), D = 0.03, bok = (z0, z1, a, c, col = S) => { for (const s of [-1, 1]) b.box(s * (X - D / 2), (a + c) / 2, (z0 + z1) / 2, D, c - a, z1 - z0, col); }, hr = 3.86;
  bok(ZA, ZB, 1.96, Y0); bok(ZA, ZB, Y1, hr); let p = ZA; for (const [a, c] of OK) { bok(p, a, Y0, Y1); p = c; } bok(p, ZB, Y0, Y1);
  for (const s of [-1, 1]) {
    for (const [a, c] of OK) { for (const y of [Y0, Y1]) b.box(s * X, y, (a + c) / 2, 0.05, 0.035, c - a, v ? DR : C3); for (const z of [a, c]) b.box(s * X, (Y0 + Y1) / 2, z, 0.05, Y1 - Y0, 0.035, v ? DR : C3); } b.box(s * X, Y0 + 0.02, (OK[0][0] + OK[1][1]) / 2, 0.12, 0.03, OK[1][1] - OK[0][0], DR);
    if (!v) { // biela a červené linky, madlá, schodíky
      const x = s * (W - 0.003), zs = (ZA + ZB) / 2, l = ZB - ZA; b.box(x, 2.0, zs, 0.028, 0.09, l, BI).box(x, Y0 - 0.07, zs, 0.024, 0.018, l - 0.12, CV).box(x, 2.12, zs, 0.024, 0.018, l - 0.12, CV); for (const z of [ZA + 0.06, ZB - 0.06]) b.box(x, 2.575, z, 0.024, 0.91, 0.018, CV);
      for (const z of [ZB + 0.05, ZT - 0.05]) b.rod([s * (W - 0.02), 1.5, z], [s * (W - 0.02), 3.3, z], 0.018, CV, 10); for (const [y, w] of [[0.65, 0.34], [1.05, 0.3], [1.5, 0.26]]) b.box(s * (W - w / 2 - 0.02), y, Z(15.62), w, 0.03, 0.42, C3).box(s * (W - 0.015), y, Z(15.62), 0.016, 0.05, 0.42, CV); for (const z of [Z(15.42), Z(15.82)]) b.box(s * (W - 0.05), 1.3, z, 0.05, 1.35, 0.03, C); b.box(s * 1.2, 1.72, Z(14.4), 0.5, 0.45, 1.9, C);
      nity(b, W, 3.82, ZA + 0.06, ZB - 0.06, 0.15, C3);
    }
  }
  // predná stena: okná po bokoch kotla; zadná je len po bokoch, prostriedok je otvorený k tendru
  const z = ZA + 0.015; b.box(0, 2.55, z, 2 * X, 1.2, D, S).box(0, 3.5, z, 2.0, 0.75, D, S); for (const s of [-1, 1]) { b.box(s * 1.47, 3.5, z, 0.06, 0.75, D, S); for (const y of [3.17, 3.8]) b.box(s * 1.22, y, z, 0.46, 0.035, 0.05, v ? DR : C3); for (const q of [1.0, 1.44]) b.box(s * q, 3.485, z, 0.035, 0.64, 0.05, v ? DR : C3); b.box(s * 1.2, 2.45, v ? ZB + 0.24 : ZB - 0.01, 0.58, 1.0, D, S).box(s * 1.47, 3.45, ZB, 0.05, 0.85, 0.05, S); }
  for (let i = 0; i < NS; i++) { const A = strecha(i), E = strecha(i + 1), sv = i > 1 && i < 5 || i > 8 && i < 12, us = sv && !v ? [[ZA - 0.12, ZA + 0.35], [ZA + 0.95, ZA + 1.1], [ZA + 1.7, ZB + 0.4]] : [[ZA - 0.12, ZB + 0.4]]; for (const [y, c] of [[0, v ? 0xc9c5ad : C2], [0.03, C]]) for (const [a, d] of us) b.quad([A[0], A[1] + y, d], [E[0], E[1] + y, d], [E[0], E[1] + y, a], [A[0], A[1] + y, a], c); if (sv && !v) for (const [a, d] of [[ZA + 0.35, ZA + 0.95], [ZA + 1.1, ZA + 1.7]]) b.quad([A[0], A[1] + 0.015, d], [E[0], E[1] + 0.015, d], [E[0], E[1] + 0.015, a], [A[0], A[1] + 0.015, a], 0x0c0d0f); /* strešné okná */ b.quad([A[0], 3.82, z], [E[0], 3.82, z], [E[0], E[1] + 0.01, z], [A[0], A[1] + 0.01, z], S); }
  if (!v) b.box(0, 4.45, Z(14.3), 0.9, 0.05, 1.1, C2);
}
/** tender 932.3: vodná nádrž, nad ňou zaoblený uhoľný priestor, vzadu znížená plošina; dnu = len to, čo vidno z búdky */
function tender(b, dnu) {
  const H = 3.02, m = (ZT + ZN) / 2, l = ZN - ZT; b.box(0, 2.2, m, 2 * W, 1.64, l, C).box(0, 1.28, m, 2.7, 0.2, l + 0.1, C2).box(0, H + 0.01, m, 2 * W + 0.03, 0.03, l + 0.03, C2);
  // horná časť: prierez [x, y] a výška klesajúca k zadnej plošine
  const P = [[1.46, 0], [1.44, 0.3], [1.34, 0.62], [1.14, 0.9], [0.9, 1.06]], KO = [[ZT + 0.02, 1], [Z(21.2), 1], [Z(21.6), 0.93], [Z(21.95), 0.72], [Z(22.2), 0.45], [Z(22.55), 0.25], [Z(23.1), 0.2], [Z(23.95), 0.2]], ob = (i, j) => { const [z, k] = KO[i], h = Math.min(P[j][1], 1.06 * k); let n = 0; while (n < P.length - 2 && P[n + 1][1] < h) n++; const u = (h - P[n][1]) / (P[n + 1][1] - P[n][1]); return [P[n][0] + (P[n + 1][0] - P[n][0]) * u, H + h, z]; };
  for (const s of [-1, 1]) for (let i = 0; i < KO.length - 1; i++) for (let j = 0; j < P.length - 1; j++) { const q = [ob(i, j), ob(i, j + 1), ob(i + 1, j + 1), ob(i + 1, j)].map(([x, y, z]) => [s * x, y, z]); b.quad(...q, C); if (i > 2) { const u = q.map(([x, y, z]) => [x - s * 0.03, y, z]); b.quad(...u.reverse(), C2); } }
  b.quad([-1.44, H, ZT + 0.02], [1.44, H, ZT + 0.02], [0.9, H + 1.06, ZT + 0.02], [-0.9, H + 1.06, ZT + 0.02], C); for (const s of [-1, 1]) b.quad([s * 1.44, H, ZT + 0.02], [s * 1.34, H + 0.62, ZT + 0.02], [s * 1.14, H + 0.9, ZT + 0.02], [s * 0.9, H + 1.06, ZT + 0.02], C);
  b.quad([-1.44, H, Z(21.9)], [1.44, H, Z(21.9)], [0.95, H + 1.0, Z(21.5)], [-0.95, H + 1.0, Z(21.5)], C); for (const s of [-1, 1]) b.box(s * 0.9, H + 1.06, (ZT + Z(21.2)) / 2, 0.05, 0.04, Z(21.2) - ZT, C3); // zadná stena uhoľného priestoru
  uhlie(b, 0, H + 1.02, (ZT + Z(21.3)) / 2, 1.7, Z(21.2) - ZT - 0.1, 3); for (let i = 0; i < 5; i++) uhlie(b, 0, H + 1.06, ZT + 0.6 + i * 1.02, 1.55, 0.95, i * 7 + 2);
  // čelo k búdke: prikladací otvor, skrinky
  b.box(0, 2.45, ZT - 0.01, 0.7, 0.9, 0.03, dnu ? 0x55584f : C2).box(0, 2.3, ZT - 0.03, 0.5, 0.42, 0.02, 0x0f0f11); if (dnu) { uhlie(b, 0, 2.16, ZT - 0.04, 0.46, 0.2, 5); return; }
  for (const s of [-1, 1]) {
    const x = s * (W - 0.003); for (const y of [1.48, 2.93]) b.box(x, y, m, 0.024, 0.018, l - 0.16, CV); for (const z of [ZT + 0.08, ZN - 0.08]) b.box(x, 2.205, z, 0.024, 1.45, 0.018, CV); nity(b, W, 1.42, ZT + 0.05, ZN - 0.05, 0.14, C2);
    for (const c of [17.91, 21.81]) { // podvozky: rám, skrine ložísk, pružiny
      b.box(s * 1.02, 0.74, Z(c), 0.1, 0.24, 2.75, C2).box(s * 1.04, 0.86, Z(c), 0.12, 0.3, 0.6, C); for (const d of [-0.95, 0.95]) { b.box(s * 1.06, 0.5, Z(c + d), 0.2, 0.34, 0.32, C3).rod([s * 1.15, 0.5, Z(c + d)], [s * 1.2, 0.5, Z(c + d)], 0.12, C3, 18); for (let i = 0; i < 4; i++) b.box(s * 1.05, 0.9 + i * 0.03, Z(c + d), 0.1, 0.022, 0.85 - i * 0.17, C); } b.rod([s * 1.18, 1.12, Z(c - 1.6)], [s * 1.18, 1.12, Z(c + 1.6)], 0.03, C2, 8);
    }
    b.rod([s * 1.3, 1.6, ZN + 0.05], [s * 1.3, 2.75, ZN + 0.05], 0.022, CV, 10); for (const y of [1.6, 2.75]) b.rod([s * 1.3, y, ZN], [s * 1.3, y, ZN + 0.05], 0.018, CV, 8); b.box(s * 1.2, 0.5, Z(24), 0.42, 0.03, 0.26, C2).box(s * 1.39, 0.8, Z(24), 0.03, 0.62, 0.2, C2);
    for (const x2 of [0.16]) b.rod([s * x2, 1.5, ZN + 0.12], [s * x2, 3.6, ZN + 0.12], 0.016, C3, 8);
  }
  for (let i = 0; i < 6; i++) b.rod([-0.16, 1.65 + i * 0.27, ZN + 0.12], [0.16, 1.65 + i * 0.27, ZN + 0.12], 0.013, C3, 7); b.geo(new THREE.TorusGeometry(0.16, 0.016, 7, 14, Math.PI), C3, V(0, 3.6, ZN + 0.12)); b.rod([0, H + 0.02, Z(23.3)], [0, H + 0.26, Z(23.3)], 0.34, C2, 26).rod([0, H + 0.26, Z(23.3)], [0, H + 0.29, Z(23.3)], 0.37, C3, 26); // rebrík, plniaci otvor
  b.box(0, 1.08, Z(24.12), 2.8, 0.42, 0.07, CV); narazniky(b, Z(24.15), 1, 1.06, 0.65);
}
/** tabuľka s číslom; w = šírka v metroch */
const T = {}; function tabulka(text, w, h) {
  const m = T[text] || (T[text] = (() => { const c = document.createElement('canvas'); c.width = 512; c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#a32019'; x.fillRect(0, 0, 512, 128); x.strokeStyle = '#ece8dc'; x.lineWidth = 9; x.strokeRect(7, 7, 498, 114); x.fillStyle = '#f2efe6'; x.textBaseline = 'alphabetic'; const [a, d] = text.split('.'); x.font = '700 104px "Arial Narrow", Arial, sans-serif'; const p = x.measureText(a).width; x.font = '700 70px "Arial Narrow", Arial, sans-serif'; const q = x.measureText(d).width, s = 256 - (p + q + 12) / 2; x.fillText(d, s + p + 12, 100); x.font = '700 104px "Arial Narrow", Arial, sans-serif'; x.fillText(a, s, 100); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return new THREE.MeshStandardMaterial({ map: t, roughness: 0.6 }); })()); return new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
}
function tabulky(E, X) {
  const daj = (g, t, w, h, x, y, z, ry) => { const q = tabulka(t, w, h); q.position.set(x, y, z); q.rotation.y = ry; g.add(q); }; for (const s of [-1, 1]) { daj(E, '475.196', 0.62, 0.17, s * (W + 0.013), 2.68, (ZA + ZB) / 2, s * Math.PI / 2); daj(X, '932.359', 0.46, 0.13, s * (W + 0.013), 2.6, ZT + 0.55, s * Math.PI / 2); }
  daj(E, '475.196', 0.62, 0.17, 0, 3.72, Z(2.4), Math.PI); daj(X, '932.359', 0.5, 0.14, 0.62, 2.55, ZN + 0.02, 0);
}
/** kolesá, spojnice, ojnice a rozvod; uhol berú z prvej osi, ktorú točí hra */
function pohon(E, X, O) {
  const siet = (g, geo, krok) => { const m = new THREE.Mesh(geo, MAT); m.castShadow = true; m.frustumCulled = false; m.onBeforeRender = () => { krok(m, O.rotation.x); m.updateMatrixWorld(true); }; g.add(m); return m; }, KX = 0.75, TX = 0.95, OX = 1.12;
  const os = (r, spic, prot, kluka) => { const b = new Builder(); for (const s of [-1, 1]) { koleso(b, s * KX, 0, r, s, spic, prot); if (kluka) b.rod([s * (KX + 0.05), s > 0 ? 0 : KL, s > 0 ? KL : 0], [s * (kluka > 1 ? OX + 0.05 : TX + 0.05), s > 0 ? 0 : KL, s > 0 ? KL : 0], 0.06, KOV, 14); } b.rod([-KX, 0, 0], [KX, 0, 0], 0.09, 0x3a3835, 12); return b.build(); };
  const kolesa = (g, F0, r, geo) => { for (const f of F0) siet(g, geo, (m, a) => { m.rotation.x = a * R / r; }).position.set(0, r, Z(f)); };
  const g1 = os(R, 15, 1.1, 1), g2 = os(R, 15, 1.9, 2); HN.forEach((f, i) => kolesa(E, [f], R, i === 1 ? g2 : g1)); kolesa(E, BEH, 0.44, os(0.44, 10)); kolesa(E, [ZAD], 0.575, os(0.575, 11)); kolesa(X, TEN, 0.4975, os(0.4975, 0));
  const DL = 2.9, YV = 0.93, HZ = Z(HN[1]), cap = (s, a) => (s > 0 ? [-Math.sin(a) * KL, Math.cos(a) * KL] : [Math.cos(a) * KL, Math.sin(a) * KL]), kriz = (s, a) => { const [y, z] = cap(s, a), dy = YV - (R + y); return [y, z, dy, HZ + z - Math.sqrt(DL * DL - dy * dy)]; };
  for (const s of [-1, 1]) {
    { const q = new Builder(), z0 = Z(HN[0]), z1 = Z(HN[3]); q.box(s * TX, 0, (z0 + z1) / 2, 0.05, 0.12, z1 - z0, KOV); for (const f of HN) q.rod([s * (TX - 0.04), 0, Z(f)], [s * (TX + 0.05), 0, Z(f)], 0.11, KO2, 18); siet(E, q.build(), (m, a) => { const [y, z] = cap(s, a); m.position.set(0, R + y, z); }); }
    { const q = new Builder(); q.box(0, 0, -DL / 2, 0.06, 0.12, DL, KO2).box(0.032, 0, -DL / 2, 0.006, 0.06, DL - 0.5, KOV).rod([-0.05, 0, 0], [0.05, 0, 0], 0.13, KO2, 20).rod([-0.05, 0, -DL], [0.05, 0, -DL], 0.09, KO2, 16); siet(E, q.build(), (m, a) => { const [y, z, dy] = kriz(s, a); m.position.set(s * OX, R + y, HZ + z); m.rotation.x = Math.asin(dy / DL); }); }
    { const q = new Builder(); q.box(0, 0, 0, 0.12, 0.3, 0.32, 0x5b5a52).rod([0, 0, 0], [0, 0, -1.35], 0.045, CH, 14).box(s * 0.09, -0.24, 0, 0.03, 0.3, 0.06, KOV); siet(E, q.build(), (m, a) => { m.position.set(s * OX, YV, kriz(s, a)[3]); }); }
    // rozvod Heusinger: protikľuka, výstredníková tyč, kulisa, tyč posúvača a predstihová páka
    const KU = [1.72, Z(5.95)], X2 = s * (OX + 0.14), ex = (a) => { const p = a + (s > 0 ? Math.PI / 2 : 0) - 1.75; return [Math.cos(p) * 0.17, Math.sin(p) * 0.17]; }, vyk = (a) => { const [y, z] = ex(a); void y; return z / 0.5; };
    { const q = new Builder(), b1 = cap(s, 0), b2 = ex(0); q.rod([0, b1[0], b1[1]], [0, b2[0], b2[1]], 0.035, KOV, 10).rod([-s * 0.1, b1[0], b1[1]], [s * 0.03, b1[0], b1[1]], 0.06, KO2, 14).rod([-0.02, b2[0], b2[1]], [s * 0.05, b2[0], b2[1]], 0.05, KO2, 14); siet(E, q.build(), (m, a) => { m.position.set(X2, R, HZ); m.rotation.x = a; }); }
    { const q = new Builder(); q.box(0, 0, -0.5, 0.03, 0.06, 1, KOV); siet(E, q.build(), (m, a) => { const [y, z] = ex(a), v = vyk(a), P0 = [R + y, HZ + z], P1 = [KU[0] - 0.5 * Math.cos(v * 0.9), KU[1] + 0.5 * Math.sin(v * 0.9)], dy = P1[0] - P0[0], dz = P1[1] - P0[1], l = Math.hypot(dy, dz); m.position.set(X2 + s * 0.03, P0[0], P0[1]); m.rotation.x = Math.atan2(dy, -dz); m.scale.z = l; }); }
    { const q = new Builder(); for (let i = -3; i < 3; i++) { const y = (k) => k * 0.12, z = (k) => 0.05 - k * k * 0.008; q.rod([0, y(i), z(i)], [0, y(i + 1), z(i + 1)], 0.032, KOV, 8); } q.rod([0, -0.36, 0], [0, -0.5, 0], 0.025, KOV, 8).rod([-0.05, 0, 0], [0.05, 0, 0], 0.05, KO2, 14); siet(E, q.build(), (m, a) => { m.position.set(X2, KU[0], KU[1]); m.rotation.x = -vyk(a) * 0.9; }); }
    { const q = new Builder(); q.rod([0, 0, 0], [0, -0.12, -1.0], 0.022, KOV, 8).rod([0, -0.12, -1.0], [-s * 0.1, -0.17, -2.0], 0.028, CH, 10); siet(E, q.build(), (m, a) => { m.position.set(X2 - s * 0.04, KU[0], KU[1] + vyk(a) * 0.12); }); }
    { const q = new Builder(); q.box(0, 0.5, 0, 0.025, 1, 0.05, KOV); siet(E, q.build(), (m, a) => { const z0 = kriz(s, a)[3], z1 = Z(4.95) + vyk(a) * 0.12, y0 = 0.62, dy = 1.6 - y0, dz = z1 - z0; m.position.set(s * (OX + 0.1), y0, z0); m.rotation.x = Math.atan2(dz, dy); m.scale.y = Math.hypot(dy, dz); }); }
  }
}
/** Rušeň a tender sa v oblúku lámu: hra dáva polohu dvoch vodiacich bodov, z ich natočenia sa vypočíta oblúk a oba diely sa naň položia. */
function zlom(G, L, stred) {
  const u = (b) => { const a = b.rotation.y - L.body.rotation.y; return Math.atan(Math.tan(a)); }, p = THREE.Object3D.prototype.updateMatrixWorld;
  G.updateMatrixWorld = function (f) { const m = Math.max(-0.02, Math.min(0.02, (u(L.bogies[1]) - u(L.bogies[0])) / (2 * B))), a = m * stred; if (a !== this.rotation.y) { this.rotation.y = a; this.position.set(m * (stred * stred - B * B) / 2 - Math.sin(a) * stred, 0, stred - Math.cos(a) * stred); } p.call(this, f); };
}
function exterier() {
  const g = new THREE.Group(), E = new THREE.Group(), X = new THREE.Group(), b = new Builder(), t = new Builder(); g.add(E, X); spodok(b); kotol(b); plechy(b); budka(b, 0); tender(t, 0); for (const [q, G] of [[b, E], [t, X]]) { const m = new THREE.Mesh(q.build(), MAT); m.castShadow = m.receiveShadow = true; G.add(m); } tabulky(E, X);
  const bog = () => { const q = new THREE.Group(), O = new THREE.Group(); O.position.y = R; q.add(O); q.userData.wheels = [O]; return q; };
  const lampy = [[[0, 4.18, Z(2.4), 0.16], [-0.7, 1.62, Z(0.9), 0.105], [0.7, 1.62, Z(0.9), 0.105]], [[-1.0, 1.5, ZN + 0.14, 0.105], [1.0, 1.5, ZN + 0.14, 0.105], [-0.45, 3.35, ZN - 0.05, 0.105]]];
  const lamps = [-1, 1].map((e, i) => { const p = new Builder(), Bi = new Builder(), Q = new Builder(), G = i ? X : E; lampy[i].forEach(([x, y, z, r], k) => { if (i || k) p.rod([x, y, z - e * 0.2], [x, y, z], r + 0.02, i ? BI : C, 24).rod([x, y - 0.24, z - e * 0.1], [x, y - 0.08, z - e * 0.1], 0.02, C3, 8); Bi.rod([x, y, z], [x, y, z + e * 0.008], r, 0xfff0cc, 24); }); for (const s of [-1, 1]) { const z = i ? ZN + 0.05 : Z(0.64); p.box(s * 1.25, 1.12, z, 0.13, 0.15, 0.08, C2); Q.rod([s * 1.25, 1.12, z + e * 0.04], [s * 1.25, 1.12, z + e * 0.047], 0.045, 0xff2a1a, 16); } const m = new THREE.MeshBasicMaterial({ vertexColors: true }), w = new THREE.Mesh(Bi.build(), m), c = new THREE.Mesh(Q.build(), m); G.add(new THREE.Mesh(p.build(), MAT), w, c); return { white: w, red: c }; });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xffdca0, 0, 300, 0.3, 0.7, 1.1); s.position.set(0, e < 0 ? 4.18 : 1.6, e * 12.3); s.target.position.set(0, 0.2, e * 60); head.add(s, s.target); return s; });
  const L = { body: g, head, bogies: [bog(), bog()], lamps, spots, napisy: [], komin: [0, 4.35, Z(3.75)], ventily: [[0.14, 4.4, Z(10.4)], [0.35, 4.4, Z(12.5)], [1.3, 0.7, Z(2.7)], [-1.3, 0.7, Z(2.7)]], ziara: { biela: [[-1, 1.5, ZN + 0.2], [1, 1.5, ZN + 0.2]], cervena: [[-1.25, 1.12, ZN + 0.12], [1.25, 1.12, ZN + 0.12]] } };
  pohon(E, X, L.bogies[0].userData.wheels[0]); zlom(E, L, Z(8.3)); zlom(X, L, Z(19.86)); return L;
}

// Stanovisko: vpravo na sedadle, výhľad oknom popri kotle. Druhé, na jazdu vzad, je to isté otočené okolo stredu búdky (OS), hráč sa pozerá popri tendri.
const ZU = Z(15.6), OS = (ZA + ZU) / 2, SX = 1.2, EY = 3.5, PX = 1.06, PY = 2.86, PZ = ZA + 0.2, UH = -0.62, PW = 0.7, PH = 0.42, CW = 700, CVY = 420, MI = 1.15, DY = F - 1.45 * MI, DZ = ZA + 0.02 - MI * 2.2; // MI/DY/DZ = zadná stena kotla je zväčšená z radu 320.2
const T3 = (x, y, z) => [x * MI, y * MI + DY, z * MI + DZ];
function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root); const b = new Builder(), levers = [], V3 = new THREE.Vector3(); spodok(b); kotol(b); plechy(b); budka(b, 1); tender(b, 1);
  for (let i = 0; i < 20; i++) b.box(-1.425 + i * 0.15, F - 0.025, (ZA + ZT) / 2, 0.146, 0.05, ZT - ZA, [0x6b5a45, 0x5d4e3c, 0x75634c][i % 3]); b.box(0, F + 0.004, ZA + 1.0, 1.0, 0.008, 0.7, 0x4a4945).box(0, F + 0.008, Z(15.7), 1.9, 0.012, 0.42, 0x3f403e); // podlaha, plech pred ohniskom, prechodový mostík
  b.rod([-0.6, F + 0.02, ZT - 0.1], [-0.52, 2.95, ZT - 0.05], 0.016, 0x8a6844, 10).box(-0.61, F + 0.15, ZT - 0.12, 0.26, 0.32, 0.02, 0x4a4a46); for (const x of [0.55, 0.62]) b.rod([x, F, ZT - 0.06], [x, 3.2, ZT - 0.05], 0.01, CIE, 7);
  for (const s of [-1, 1]) { const z = s > 0 ? OS + 0.04 : OS - 0.04; b.box(s * 1.26, 2.62, z, 0.38, 0.06, 0.4, DR).rod([s * 1.26, F, z], [s * 1.26, 2.6, z], 0.03, CI, 12).box(s * 1.26, 2.86, z + s * 0.21, 0.34, 0.26, 0.03, DR); }
  root.add(new THREE.Mesh(b.build(), MAT)); const KT = new THREE.Group(), kb = new Builder(); KT.scale.setScalar(MI); KT.position.set(0, DY, DZ); celoKotla(kb, 0); KT.add(new THREE.Mesh(kb.build(), MAT)); const skla = zive(KT); root.add(KT);
  const cab = new THREE.Group(), p = new Builder(), prvky = [], gomb = {}, gm = [], PR = (id, q, r, pevny = 0) => prvky.push({ id, p: q, r, pevny }), PM = new THREE.Matrix4().makeRotationX(UH).setPosition(PX, PY, PZ), kde = (cx, cy, h = 0) => { V3.set((cx / CW - 0.5) * PW, (0.5 - cy / CVY) * PH, h).applyMatrix4(PM); return [V3.x, V3.y, V3.z]; };
  const { panel, svit } = pultPara({ p, cab, gm, gomb, PR, PM, kde, UH, PW, PH, PX, PY, PZ, OS, skla, matK, hi: 120, vmax: 100, voda: 32, bar: 16 }); p.box(PX, PY - 0.26, PZ - 0.08, PW, 0.34, 0.12, 0x3b3c38); for (const s of [-1, 1]) p.box(PX + s * 0.32, (F + PY - 0.4) / 2, PZ - 0.08, 0.05, PY - 0.4 - F, 0.06, 0x3b3c38); p.box(PX - 0.12, 2.625, PZ + 0.23, 0.26, 0.012, 0.19, 0x4a4d40, 0, 0.5).box(PX - 0.12, 2.66, PZ + 0.13, 0.05, 0.03, 0.12, CI); // doštička na zápisník
  const kol = (q, x, y, z, r, c) => { q.geo(new THREE.TorusGeometry(r, 0.01, 8, 24), c, V(x, y, z)); for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; q.rod([x, y, z], [x + Math.cos(a) * r, y + Math.sin(a) * r, z], 0.007, c, 6); } };
  { const k = new Builder(), I = T3(0.46, 2.12, 2.55), O = T3(0, 1.95, 2.57); kol(k, ...I, 0.07, MB); k.rod([I[0], I[1], I[2] - 0.17], [I[0], I[1], I[2] + 0.012], 0.015, MB, 12); root.add(new THREE.Mesh(k.build(), matK)); PR('injektor', I, 0.085, 1); PR('ohen', O, 0.22, 1); }
  // pravý stĺpik od podlahy po strechu: brzdič, rýchlobrzda, piesok, ručná brzda, vysielačka
  const SZ = ZA + 0.62, SXP = 1.4; p.rod([SXP, F, SZ], [SXP, 3.88, SZ], 0.024, 0x4a4c48, 14).rod([SXP, F, SZ], [SXP, F + 0.03, SZ], 0.07, CI, 18);
  p.box(SXP - 0.03, 3.68, SZ, 0.16, 0.18, 0.2, 0x4a4d40).box(SXP - 0.03, 3.7, SZ + 0.103, 0.12, 0.1, 0.006, 0x2a2b26); for (const s of [-1, 1]) p.rod([SXP - 0.03 + s * 0.035, 3.62, SZ + 0.1], [SXP - 0.03 + s * 0.035, 3.62, SZ + 0.114], 0.013, CIE, 14); PR('vysiel', [SXP - 0.03, 3.68, SZ + 0.11], 0.095);
  const paka = (meno, x, y, z, stav, len) => { const G = new THREE.Group(), q = new Builder(); stav(q); G.add(new THREE.Mesh(q.build(), matK)); G.position.set(x, y, z); G.name = meno; G.userData.len = len; cab.add(G); };
  { const x = SXP - 0.05, z = SZ + 0.12; p.rod([SXP, 3.0, SZ], [x, 3.0, z], 0.022, ME, 10).rod([x, 2.96, z], [x, 3.04, z], 0.05, MB, 20); paka('pBrzda', x, 3.04, z, (q) => q.rod([0, 0, 0], [0, 0.03, 0], 0.032, MB, 20).rod([0, 0.018, 0], [-0.03, 0.026, 0.08], 0.011, MB, 10).rod([-0.027, 0.026, 0.07], [-0.055, 0.03, 0.15], 0.016, DR, 12), 0.1); PR('brzda', [x - 0.04, 3.07, z + 0.11], 0.075); }
  p.rod([SXP, 3.2, SZ + 0.02], [SXP, 3.2, SZ + 0.06], 0.013, CI, 10).rod([SXP, 3.2, SZ + 0.06], [SXP, 3.2, SZ + 0.08], 0.028, 0xd42a2e, 20); PR('hribik', [SXP, 3.2, SZ + 0.08], 0.036); kol(p, SXP, 2.72, SZ + 0.1, 0.05, 0x8d3a2a); p.rod([SXP, 2.72, SZ], [SXP, 2.72, SZ + 0.11], 0.013, MB, 10); PR('piesok', [SXP, 2.72, SZ + 0.1], 0.06);
  p.rod([SXP - 0.1, F, SZ + 0.12], [SXP - 0.1, 2.46, SZ + 0.12], 0.018, CI, 10).rod([SXP, 2.4, SZ], [SXP - 0.1, 2.4, SZ + 0.12], 0.013, CI, 8).rod([SXP - 0.1, 2.46, SZ + 0.12], [SXP - 0.22, 2.47, SZ + 0.14], 0.013, CI, 8).rod([SXP - 0.22, 2.47, SZ + 0.14], [SXP - 0.22, 2.58, SZ + 0.14], 0.019, DR, 10); PR('rucka', [SXP - 0.21, 2.52, SZ + 0.14], 0.075);
  { const x = 0.68, y = 3.02, z = ZA + 0.62; p.rod([x, y - 0.02, ZA], [x, y - 0.02, z], 0.024, MB, 12).box(x, y, z, 0.055, 0.1, 0.1, MB); paka('pTah', x, y + 0.03, z, (q) => q.rod([0, 0, 0], [0, 0.2, 0], 0.012, CH, 10).rod([0, 0.18, 0], [0, 0.3, 0], 0.02, 0xc4261d, 14), 0.26); }
  { const x = 0.76, z = ZA + 0.78; p.box(x, F + 0.03, z, 0.1, 0.06, 0.4, CI).box(x + 0.05, F + 0.42, z, 0.012, 0.06, 0.36, MB); for (const q of [-0.16, 0.16]) p.rod([x + 0.05, F, z + q], [x + 0.05, F + 0.42, z + q], 0.01, CI, 8); paka('pSmer', x, F + 0.05, z, (q) => q.box(0, 0.34, 0, 0.02, 0.68, 0.05, 0x9b978b).rod([0, 0.62, 0], [0, 0.8, 0], 0.02, DR, 14).rod([0, 0.5, 0.035], [0, 0.74, 0.035], 0.006, CH, 7), 0.74); }
  p.rod([0.8, 4.2, ZA + 0.7], [0.8, 3.72, ZA + 0.7], 0.005, MB, 6).rod([0.8, 3.72, ZA + 0.7], [0.8, 3.61, ZA + 0.7], 0.017, DR, 12); PR('hukacka', [0.8, 3.66, ZA + 0.7], 0.075);
  cab.add(new THREE.Mesh(p.build(), matK), ...gm); const cab2 = cab.clone(); cab2.rotation.y = Math.PI; cab2.position.z = 2 * OS; root.add(cab, cab2); for (const c of [cab, cab2]) levers.push({ rev: c.getObjectByName('pSmer'), power: c.getObjectByName('pTah'), brake: c.getObjectByName('pBrzda') }); for (const id in gomb) gomb[id].push(cab2.getObjectByName(id));
  const sk = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }); sk.visible = false;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [0, 1, 2, 3].map((i) => { const l = new THREE.PointLight(0xffc27a, 0, 4.5, 1.3); l.position.set(0, i ? -50 : 4.1, OS); if (i) l.userData.nic = 1; scene.add(l); return l; }); scene.add(hemi, sun, svit);
  const can = (x, z) => Math.abs(x) <= 1.2 && z >= ZA + (Math.abs(x) < 0.85 ? 0.78 : 0.85) && z <= (Math.abs(x) < 0.7 ? ZT - 0.25 : ZB - 0.2);
  return { scene, bezZrkadiel: true, sklo: sk, znaky: [], panel, levers, prvky, gomb, hemi, sun, lamp, can, os: OS, seats: [{ x: SX, z: OS + 0.04, yaw: 0 }, { x: -1.3, z: OS - 0.04, yaw: Math.PI }], okno: [1.68, 3.45, OK[0][0], OK[1][1]], konce: [root, (() => { const q = new THREE.Group(); q.position.z = 2 * OS; root.add(q); return q; })()], eyeSit: EY, eyeStand: F + 1.64, standAt: [{ x: 0.95, z: OS + 0.15 }, { x: -0.95, z: OS - 0.15 }], paky: { tah: [0.68, 3.3, ZA + 0.62], smer: [0.76, F + 0.8, ZA + 0.78], brzda: [SXP - 0.09, 3.07, SZ + 0.23] }, celo: [{ Y0: 3.19, Y1: 3.79, Z0: ZA, Z1: ZA, X0: 1.02, X1: 1.43 }, { nie: 1 }] /* dozadu je búdka otvorená, bez skla */,
    nazvy: { tah: 'Regulátor pary', smer: 'Páka rozvodu', brzda: 'Vzduchová brzda', rychlo: 'Rýchlomer', valec: 'Tlak v brzde', kompresor: 'Parné čerpadlo vzduchu', hukacka: 'Parná píšťala', kluc: 'Zámok regulátora', rucka: 'Ručná brzda' } };
}

const start = [
  { druh: 'para', prvok: 'rucka', nazov: 'Povoľ ručnú brzdu', popis: 'Kľuka s drevenou rukoväťou dole pri pravom stĺpiku. Drží odstavený rušeň na mieste.', cas: 2 },
  { ...K.bat, nazov: 'Odomkni regulátor', popis: 'Otoč kľúčom vľavo dole na prístrojovej doske. Zamknutý regulátor nepustí paru do valcov.', co: 'zámok regulátora', preco: 'Regulátor púšťa paru do valcov. Odstavený rušeň ho má zamknutý, aby sa nemohol pohnúť sám.' },
  { druh: 'para', prvok: 'injektor', nazov: 'Skontroluj vodu v kotle', popis: 'Mosadzné koliesko vpravo dole na kotle pustí vodu z tendra. Hladinu ukazujú dve sklené rúrky.', co: 'mosadzné koliesko napájania na kotle', preco: 'Voda v kotle musí zakrývať ohnisko, inak by sa kotol poškodil.', cas: 3 },
  { druh: 'motor', prvok: 'ohen', nazov: 'Prilož uhlie', popis: 'Dvierka ohniska v strede kotla. Kurič prihodí uhlie z tendra a oheň zosilnie.', co: 'dvierka ohniska', preco: 'Oheň mení vodu na paru a para poháňa rušeň aj čerpadlo vzduchu.', cas: 5 },
  { druh: 'cakaj', nazov: 'Sleduj tlak v kotle', popis: 'Najväčší prístroj vľavo. Počkaj, kým ručička vystúpi k 14 barom, červené pole znamená priveľký tlak.', cas: 5 },
  { druh: 'kompresor', prvok: 'kompresor', nazov: 'Zapni čerpadlo vzduchu', popis: 'Prepínač VZDUCH na prístrojovej doske. Parné čerpadlo pred dymnicou naplní zásobník, vzduchom sa ovládajú brzdy.', co: 'prepínač čerpadla vzduchu', preco: 'Čerpadlo poháňané parou plní zásobník stlačeným vzduchom. Vzduchom sa ovládajú brzdy celého vlaku.', cas: 8 },
  { ...K.brz, popis: 'Zabrzdi aspoň na 5 (S alebo mosadzný brzdič na pravom stĺpiku) a počkaj na 2 bary v brzdovom valci.' }, { ...K.vys, popis: 'Vysielačkou hore na pravom stĺpiku (alebo T) sa ohlás a požiadaj o povolenie na jazdu.' }, K.nav, { ...K.svet, nazov: 'Zapáľ lampy', popis: 'Prepínač SVETLÁ na prístrojovej doske alebo kláves A.' },
  { ...K.smer, nazov: 'Nastav rozvod vpred', popis: 'Dlhá páka na podlahe medzi tebou a kotlom (alebo R).', co: 'páku rozvodu na podlahe', preco: 'Rozvod určuje, z ktorej strany piestu príde para, teda či rušeň pôjde dopredu alebo dozadu.' },
  { ...K.odch, nazov: 'Odbrzdi a pusti paru', popis: 'Skontroluj zelenú, odbrzdi (W) a regulátorom s červenou rukoväťou pridaj paru (W). Pridávaj pomaly, inak sa kolesá prešmyknú.' },
];
/** odmena = nedá sa kúpiť ani požičať, lenKupa = v ponuke je len u toho, kto ho vlastní; force je vypočítaná z valcov pri 85 % tlaku */
export const rad4751 = { id: '4751', nazov: 'Rad 475.1, Šľachtičná', cislo: '475.196', popis: 'Rýchlikový parný rušeň s tendrom z roku 1950, 1 480 kW, 100 km/h', cena: 180000, odmena: true, lenKupa: true, zisk: 'Kúpiť ani požičať sa nedá. Získaš ho len v misii.', tlak: 7, start,
  spec: { para: { voda: 32, palivo: 12, bar: 16, oblak: 1.15 }, mass: 168800, power: 1480000, force: 148000, vmax: 100, bv: 115, len: LEN, bogie: B, wheel: R, floor: F, electric: false, ot: [300, 900], sirka: 1.56 }, farby: [], exterier, interier };
