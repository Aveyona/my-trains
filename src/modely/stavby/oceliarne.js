// Oceliarne U. S. Steel Košice: tri vysoké pece s ohrievačmi vetra a liacimi halami, spekanie rudy, tepláreň, dve oceliarne, dve koksové batérie, plynojemy, vodojemy a mostové žeriavy na rudnom dvore.
// Polohy, pôdorysy a výšky sú z laserového merania (© ÚGKK SR, CC BY 4.0) a z OpenStreetMap, kvádre hál vyrába tools/oceliarne.py do udaje-oceliarne.js. Komíny a chladiace veže kreslí src/priemysel.js.
// Odhad: farby stien, okná, tvar pece vnútri konštrukcie, rebríky a plošiny, vzhľad spodku vodojemov a žeriavov. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { O } from './udaje-oceliarne.js';

const PI = Math.PI, HR = 0x7f6654, HR2 = 0x5f4c42, HR3 = 0x98796a, SI = 0x9ba1a4, SI2 = 0x7c8387, TM = 0x43484b, OK = 0x2c353c, PLYN = 0x7d4c42, TEH = 0x6f4a3b, UHL = 0x2b2a2a, ZL = 0xc99a22;
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
/** valec alebo zrezaný kužeľ: polomer dole r0, hore r1 */
const valec = (b, x, z, y0, y1, r0, r1, c, n = 20, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
const kupola = (b, x, z, y, r, h, c, n = 20) => b.geo(new THREE.SphereGeometry(1, n, 6, 0, 2 * PI, 0, PI / 2), c, new THREE.Matrix4().makeScale(r, h, r).setPosition(x, y, z));
const BRV = 6.6, BRS = 2.9; // výška a polovica šírky brány pre koľaj

/** hala z kvádra: strecha s atikou, pásy okien, brány tam, kde do nej vchádza koľaj */
function hala(b, k, F, svetla) {
  const [x0, x1, z0, z1, hd, br] = k, h = hd / 10, w = x1 - x0, d = z1 - z0, c = F.s[(Math.abs(x0 * 7 + z0 * 3) | 0) % F.s.length];
  if (!br) kv(b, x0, x1, -4, h, z0, z1, c);
  else { // duté steny s bránami
    const T = 0.35; kv(b, x0, x1, h - 0.5, h, z0, z1, c);
    for (let i = 0; i < 4; i++) {
      const zv = i < 2, a0 = zv ? z0 : x0, a1 = zv ? z1 : x1, w0 = i === 0 ? x0 : i === 1 ? x1 - T : i === 2 ? z0 : z1 - T, D = (p, q, y0, y1) => { if (q - p > 0.05) zv ? kv(b, w0, w0 + T, y0, y1, p, q, c) : kv(b, p, q, y0, y1, w0, w0 + T, c); }; let od = a0;
      for (const [s, m] of br) { if (s !== i) continue; const p = Math.max(od, m - BRS), q = Math.min(a1, m + BRS); if (q <= p) continue; D(od, p, -4, h - 0.5); D(p, q, Math.min(BRV, h - 1), h - 0.5); od = q; }
      D(od, a1, -4, h - 0.5);
    }
  }
  kv(b, x0 - 0.25, x1 + 0.25, h, h + 0.6, z0 - 0.25, z1 + 0.25, F.r); if (Math.min(w, d) < 9 || h < 11) return;
  const pas = (y, v) => { b.quad([x0 + 1, y, z1 + 0.07], [x1 - 1, y, z1 + 0.07], [x1 - 1, y + v, z1 + 0.07], [x0 + 1, y + v, z1 + 0.07], OK); b.quad([x1 - 1, y, z0 - 0.07], [x0 + 1, y, z0 - 0.07], [x0 + 1, y + v, z0 - 0.07], [x1 - 1, y + v, z0 - 0.07], OK); b.quad([x1 + 0.07, y, z1 - 1], [x1 + 0.07, y, z0 + 1], [x1 + 0.07, y + v, z0 + 1], [x1 + 0.07, y + v, z1 - 1], OK); b.quad([x0 - 0.07, y, z0 + 1], [x0 - 0.07, y, z1 - 1], [x0 - 0.07, y + v, z1 - 1], [x0 - 0.07, y + v, z0 + 1], OK); };
  pas(h - 4, 1.8); if (h > 20) pas(h * 0.5, 1.8); if (h > 34) pas(h * 0.28, 1.4);
  const n = Math.min(4, Math.floor(Math.max(w, d) / 26)); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = w > d ? x0 + w * t : (x0 + x1) / 2, z = w > d ? (z0 + z1) / 2 : z0 + d * t; b.box(x, h + 1.2, z, w > d ? 5 : 2.6, 1.3, w > d ? 2.6 : 5, SI2); }
  if (w * d > 700) for (const z of [z0 - 0.4, z1 + 0.4]) svetla.push([(x0 + x1) / 2, Math.min(9, h - 2), z, 0.8, 0.5]);
}
/** krytý šikmý dopravník na podperách z A do B, w = polovica šírky */
function dopravnik(b, A, B, w = 1.9, c = HR, krok = 24) {
  const dx = B[0] - A[0], dz = B[2] - A[2], L = Math.hypot(dx, dz) || 1, nx = -dz / L * w, nz = dx / L * w, P = (q, s, h) => [q[0] + nx * s, q[1] + h, q[2] + nz * s], q = (a, e, f, g, k) => b.quad(a, e, f, g, k);
  q(P(A, -1, 1.7), P(A, 1, 1.7), P(B, 1, 1.7), P(B, -1, 1.7), HR3); q(P(A, 1, -1.2), P(A, -1, -1.2), P(B, -1, -1.2), P(B, 1, -1.2), TM); q(P(A, 1, -1.2), P(B, 1, -1.2), P(B, 1, 1.7), P(A, 1, 1.7), c); q(P(B, -1, -1.2), P(A, -1, -1.2), P(A, -1, 1.7), P(B, -1, 1.7), c);
  const n = Math.max(1, Math.round(L / krok)); for (let i = 1; i < n; i++) { const t = i / n, x = A[0] + dx * t, y = A[1] + (B[1] - A[1]) * t - 1.2, z = A[2] + dz * t; if (y > 3) for (const s of [-1, 1]) b.rod([x + nx * s * (1 + y / 40), -2, z + nz * s * (1 + y / 40)], [x + nx * s * 0.8, y, z + nz * s * 0.8], 0.3, TM, 5); }
}
/** hala so sedlovou strechou natočená o uhol a; hrebeň od L0 po L1, hw = polovica šírky */
function sedlo(b, cx, cz, a, L0, L1, hw, y0, y1, c, r) {
  const C = Math.cos(a), S = Math.sin(a), W = (l, w, y) => [cx + l * C - w * S, y, cz + l * S + w * C], p = 0.6;
  for (const s of [-1, 1]) {
    const A = [W(L0, s * hw, -4), W(L1, s * hw, -4), W(L1, s * hw, y0), W(L0, s * hw, y0)], R = [W(L0 - p, s * (hw + p), y0 - 0.3), W(L1 + p, s * (hw + p), y0 - 0.3), W(L1 + p, 0, y1), W(L0 - p, 0, y1)]; if (s < 0) { A.reverse(); R.reverse(); } b.quad(...A, c); b.quad(...R, r);
    const O1 = [W(L0 + 1.5, s * (hw + 0.07), y0 - 5), W(L1 - 1.5, s * (hw + 0.07), y0 - 5), W(L1 - 1.5, s * (hw + 0.07), y0 - 2.8), W(L0 + 1.5, s * (hw + 0.07), y0 - 2.8)]; if (s < 0) O1.reverse(); b.quad(...O1, OK);
  }
  for (const [l, s] of [[L0, -1], [L1, 1]]) { const A = [W(l, hw, -4), W(l, -hw, -4), W(l, -hw, y0), W(l, hw, y0)], T = [W(l, hw, y0), W(l, -hw, y0), W(l, 0, y1)]; if (s < 0) { A.reverse(); T.reverse(); } b.quad(...A, c); b.tri(...T, c); }
  const m = (L0 + L1) / 2, q = W(m, 0, 0); b.box(q[0], y1 + 0.6, q[2], (L1 - L0) * 0.8, 1.8, 4.4, HR2, -a); // svetlík s odvetraním pozdĺž hrebeňa
}
/** vysoká pec: nístej, šachta, konštrukcia s plošinami, sádzobňa, prašník, šikmý výťah vsádzky; H = výška plošiny sádzobne */
function pec(b, svetla, lampy, x, z, H, vrch) {
  valec(b, x, z, 0, 9, 7.6, 7.2, TM, 24); valec(b, x, z, 9, 20, 7.2, 7.8, HR2, 24); valec(b, x, z, 20, 47, 7.8, 5, HR, 24); valec(b, x, z, 47, H - 12, 5, 4.2, HR3, 24); for (const y of [13, 24, 32, 40]) valec(b, x, z, y, y + 0.7, 8.4 - Math.max(0, y - 20) * 0.1, 8.4 - Math.max(0, y - 20) * 0.1, SI2, 24, true);
  b.geo(new THREE.TorusGeometry(9.6, 1, 8, 24), HR3, new THREE.Matrix4().makeRotationX(PI / 2).setPosition(x, 15, z)); // okružný vetrovod
  const N = [[-9, -9], [9, -9], [9, 9], [-9, 9]], Y = [22, 34, 44, 53, 62, H - 2]; for (const [a, c] of N) b.box(x + a, H / 2 - 1, z + c, 1.3, H, 1.3, HR2);
  Y.forEach((y, i) => { for (let j = 0; j < 4; j++) { const p = N[j], q = N[(j + 1) % 4], v = i ? Y[i - 1] : 0; b.rod([x + p[0], y, z + p[1]], [x + q[0], y, z + q[1]], 0.45, HR2, 4); if (i) b.rod([x + p[0], v, z + p[1]], [x + q[0], y, z + q[1]], 0.28, HR2, 4); b.rod([x + p[0] * 1.12, y + 1.2, z + p[1] * 1.12], [x + q[0] * 1.12, y + 1.2, z + q[1] * 1.12], 0.08, ZL, 4); }
    for (const s of [-1, 1]) { b.box(x + s * 8.3, y + 0.15, z, 4, 0.3, 20, TM); b.box(x, y + 0.15, z + s * 8.3, 12.6, 0.3, 4, TM); } if (i % 2) lampy.push([x + 10.4, y + 2.4, z + 10.4], [x - 10.4, y + 2.4, z - 10.4]); svetla.push([x + 9.5, y - 0.5, z + 9.5, 0.5, 0.5], [x - 9.5, y - 0.5, z - 9.5, 0.5, 0.5]); });
  kv(b, x - 9, x + 9, H - 2, H - 0.6, z - 9, z + 9, HR); kv(b, x - 7, x + 7, H - 0.6, vrch - 1, z - 4, z + 6, HR2); valec(b, x, z, H - 13, H - 2, 4.2, 3, HR2); kv(b, x - 8, x + 8, vrch - 1, vrch, z - 1.2, z + 1.2, ZL);
  for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.rod([x + a * 3.4, H - 15, z + c * 3.4], [x + a * 2, H - 3, z - 9], 1, HR3, 10); // odvod plynu z hrdla
  // severná veža s plošinou v 60 m, zvod plynu a prašník
  for (const a of [-5, 5]) for (const c of [-37, -20]) b.box(x + a, 29.5, z + c, 1, 59, 1, HR2); for (const y of [20, 40, 58]) for (const a of [-5, 5]) b.rod([x + a, y, z - 37], [x + a, y, z - 9], 0.4, HR2, 4); for (const y of [20, 40]) for (const c of [-37, -20]) b.rod([x - 5, y, z + c], [x + 5, y + 18, z + c], 0.25, HR2, 4);
  kv(b, x - 5.6, x + 5.6, 58.6, 60, z - 38, z - 9, HR); b.rod([x, H - 4, z - 9], [x, 60.5, z - 16], 1.7, HR3, 14).rod([x, 60.5, z - 16], [x, 40, z - 28.5], 1.7, HR3, 14);
  valec(b, x, z - 29, 12, 34, 5.2, 5.2, HR, 20); valec(b, x, z - 29, 34, 41, 5.2, 1.7, HR3, 20); valec(b, x, z - 29, 6, 12, 1.4, 5.2, HR2, 20); for (const [a, c] of N) b.rod([x + a * 0.45, -2, z - 29 + c * 0.45], [x + a * 0.45, 14, z - 29 + c * 0.45], 0.4, TM, 5);
  // šikmý výťah od zásobníkov
  const S = [[z + 42, 12], [z + 22, 37], [z + 5, H - 1]]; for (let i = 0; i < 2; i++) { const [z0, y0] = S[i], [z1, y1] = S[i + 1]; for (const s of [-3.2, 3.2]) { b.rod([x + s, y0, z0], [x + s, y1, z1], 0.5, HR2, 4).rod([x + s, y0 + 2.8, z0], [x + s, y1 + 2.8, z1], 0.3, HR2, 4); for (let k = 0; k < 7; k++) { const t = k / 7, u = (k + 1) / 7; b.rod([x + s, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t], [x + s, y0 + (y1 - y0) * u + 2.8, z0 + (z1 - z0) * u], 0.16, HR2, 4); } } b.quad([x - 3, y0, z0], [x + 3, y0, z0], [x + 3, y1, z1], [x - 3, y1, z1], TM); b.quad([x + 3, y0 - 0.2, z0], [x - 3, y0 - 0.2, z0], [x - 3, y1 - 0.2, z1], [x + 3, y1 - 0.2, z1], TM); }
  for (const s of [-3.4, 3.4]) b.rod([x + s * 1.3, -2, z + 22], [x + s, 36, z + 22], 0.55, HR2, 5); b.box(x, 27, z + 31, 3.2, 2.4, 3.6, SI2); // skip na koľajniciach výťahu
}
/** ohrievače vetra: valce s kupolou v rade od A po B */
function ohrievace(b, A, B, n, r, h) {
  const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz); for (let i = 0; i < n; i++) { const x = A[0] + dx * i / (n - 1), z = A[1] + dz * i / (n - 1); valec(b, x, z, -2, h - r, r, r, i % 2 ? HR : HR3, 20); kupola(b, x, z, h - r, r * 1.06, r, HR3); for (const y of [h * 0.4, h - r - 0.6]) valec(b, x, z, y, y + 0.35, r + 1.1, r + 1.1, TM, 20, true); b.rod([x - dz / L * r, 9, z + dx / L * r], [x - dz / L * (r + 3.4), 9, z + dx / L * (r + 3.4)], 0.8, HR3, 10); }
  const nx = -dz / L * (r + 3.4), nz = dx / L * (r + 3.4), e = r / L; b.rod([A[0] - dx * e + nx, 9, A[1] - dz * e + nz], [B[0] + dx * e + nx, 9, B[1] + dz * e + nz], 1.2, HR2, 12); // horúcovod
}
/** vodojem: tanier na štíhlom drieku */
function vodojem(b, x, z, r, y0, y1, vrch) { valec(b, x, z, -2, y0, r * 0.34, r * 0.24, SI, 16); valec(b, x, z, y0 - 5, y0, r * 0.26, r, SI2, 24); valec(b, x, z, y0, y1, r, r, SI, 24); valec(b, x, z, y1, vrch, r + 0.4, 0.6, SI2, 24, true); }
/** plynojem: valec so zvislými rebrami a obvodovými lávkami */
function plynojem(b, x, z, r, h, vrch, c, c2) {
  valec(b, x, z, -3, h, r, r, c, 40); kupola(b, x, z, h, r, vrch - h, c2, 40); const n = 24; for (let i = 0; i < n; i++) { const a = i * 2 * PI / n; b.box(x + Math.cos(a) * r, h / 2, z + Math.sin(a) * r, 0.6, h, 0.5, c2, -a); }
  for (let y = h; y > 6; y -= h > 50 ? 16 : 8) valec(b, x, z, y - 0.3, y, r + 1.2, r + 1.2, c2, 40, true); kv(b, x + r, x + r + 2.4, 0, h + 2, z - 1.4, z + 1.4, SI2);
}
/** koksová batéria pozdĺž osi x: komory s dverami na oboch stranách, zberné potrubie a plniaci voz na streche */
function bateria(b, x0, x1, z, hw, h, svetla, lampy) {
  kv(b, x0, x1, -3, h - 3, z - hw, z + hw, TEH); kv(b, x0, x1, h - 3, h - 2.4, z - hw - 0.8, z + hw + 0.8, SI2);
  for (const s of [-1, 1]) { const zz = z + s * (hw + 0.06); for (let x = x0 + 1.2; x < x1 - 0.8; x += 1.35) { const q = [[x, 3.2, zz], [x + 0.62, 3.2, zz], [x + 0.62, h - 4.6, zz], [x, h - 4.6, zz]]; if (s < 0) q.reverse(); b.quad(...q, UHL); } kv(b, x0, x1, 2.2, 2.8, zz - 1.4, zz + 1.4, TM); }
  b.rod([x0, h, z - hw + 1.6], [x1, h, z - hw + 1.6], 0.9, HR3, 10); for (let x = x0 + 2; x < x1; x += 2.7) b.rod([x, h - 2.4, z - hw + 3.4], [x, h + 0.6, z - hw + 2.2], 0.28, HR2, 5);
  const m = x0 + (x1 - x0) * 0.62; kv(b, m, m + 9, h - 2, h + 2.6, z - 3, z + hw - 1, ZL); kv(b, m + 14, m + 24, 0.4, 11, z + hw + 3, z + hw + 11, SI2); // plniaci voz a vytláčací stroj
  for (let x = x0 + 12; x < x1; x += 40) svetla.push([x, h - 3.4, z + hw + 1.2, 0.6, 0.4], [x, h - 3.4, z - hw - 1.2, 0.6, 0.4]), lampy.push([x, h + 2.2, z + hw - 0.5]);
}
/** mostový prekladač na rudnom dvore: nosník od z0 po z1 vo výške h */
function prekladac(b, x, z0, z1, h, svetla) {
  for (const s of [-3.2, 3.2]) { b.rod([x + s, h, z0], [x + s, h, z1], 0.45, HR2, 4).rod([x + s, h + 4, z0 + 4], [x + s, h + 4, z1 - 4], 0.35, HR2, 4); const n = Math.round((z1 - z0) / 8); for (let i = 0; i < n; i++) b.rod([x + s, i % 2 ? h : h + 4, z0 + (z1 - z0) * i / n], [x + s, i % 2 ? h + 4 : h, z0 + (z1 - z0) * (i + 1) / n], 0.2, HR2, 4); }
  for (const z of [z0 + 14, z1 - 14]) for (const s of [-1, 1]) { b.rod([x + s * 7, 0, z], [x + s * 3.2, h, z], 0.7, HR2, 6); b.box(x + s * 7, 0.7, z, 4, 1.4, 1.2, TM); } b.box(x, h - 1.8, (z0 + z1) / 2 + 9, 5, 3.2, 5, ZL); svetla.push([x, h - 0.7, (z0 + z1) / 2, 0.8, 0.8]);
}

/** halda na rudnom dvore: hrebeň pozdĺž osi x, svahy v sklone sypkej suroviny */
function halda(b, x, z, l, r, h, c, c2) { const n = 14, P = (i, k) => { const a = i / n * 2 * PI, q = 1 + 0.09 * Math.sin(i * 2.7 + x) + 0.05 * Math.sin(i * 5.1 + z), m = Math.cos(a); return [x + Math.sign(m) * l / 2 * Math.min(1, Math.abs(m) * 2.2) + m * r * q * k, 0, z + Math.sin(a) * r * q * k]; }; for (let i = 0; i < n; i++) { const A = P(i, 1), B = P(i + 1, 1), C = P(i + 1, 0.12), D = P(i, 0.12); A[1] = B[1] = -0.6; C[1] = D[1] = h; b.quad(B, A, D, C, i % 3 ? c : c2); b.tri(D, [x, h + 0.2, z], C, c); } }
const FAR = { pece: { s: [HR, 0x8a7566, 0x74685f], r: HR2 }, spekanie: { s: [0x85736a, HR, 0x928276], r: 0x6d5a4f }, teplaren: { s: [0x8b7466, 0x937d70, 0x84705f], r: 0x75645a }, koks1: { s: [0x7a6a5f, HR], r: HR2 }, koks3: { s: [0x7a6a5f, HR], r: HR2 }, ocel1: { s: [0x868f93, 0x7e888d, 0x8f979a], r: 0x5f676b }, ocel2: { s: [0x8a9296, 0x818b90, 0x788287], r: 0x5c6468 } };
/** ručné časti oblastí; súradnice sú v osiach závodu (u na severovýchod, v na juhovýchod od 48.6155, 21.193), D ich posunie do stredu oblasti */
const RUCNE = {
  pece(q, X, Z) {
    const { b, svetla: s } = q, U = 12 * PI / 180; for (const [u, v, H, vr] of [[-548, 210, 71, 77.5], [-337, 204, 73, 79], [-218, 208, 71, 78]]) pec(b, s, q.lampy, X(u), Z(v), H, vr);
    sedlo(b, X(-548), Z(208), U, 12, 48, 18, 23.5, 40, HR, HR3); sedlo(b, X(-337), Z(214), U, 13, 42, 18, 24, 37.5, HR, HR3); sedlo(b, X(-337), Z(217), U, -56, -13, 17, 24, 37.5, HR, HR3); sedlo(b, X(-218), Z(208), U, 13, 50, 18, 23.5, 40, HR, HR3); // liace haly
    kv(b, X(-600), X(-560), -3, 23.4, Z(228), Z(245), 0x8a7566); kv(b, X(-385), X(-350), -3, 23, Z(228), Z(247), 0x8a7566); kv(b, X(-252), X(-232), -3, 24, Z(228), Z(245), 0x8a7566); kv(b, X(-248), X(-231), -3, 39.5, Z(188), Z(228), HR);
    ohrievace(b, [X(-601), Z(198)], [X(-572), Z(209)], 4, 5, 48.5); ohrievace(b, [X(-398), Z(161)], [X(-361), Z(161)], 4, 6, 54.5); kv(b, X(-404), X(-362), 38, 39.6, Z(172), Z(186), HR2); for (const u of [-402, -383, -364]) for (const v of [174, 184]) b.rod([X(u), -2, Z(v)], [X(u), 38, Z(v)], 0.6, HR2, 5); ohrievace(b, [X(-287), Z(199)], [X(-258), Z(205)], 4, 4.9, 48);
    vodojem(b, X(-367), Z(108), 14.8, 28, 39.5, 44.5);
  },
  spekanie(q, X, Z) { q.G.add(dymKomina(X(-217), 100, Z(456), 2.4, 4.5, 34, 90)); },
  teplaren(q, X, Z) { q.G.add(dymKomina(X(117), 95, Z(34), 2, 4.5, 30, 80), dymKomina(X(229), 110, Z(83), 2, 4.5, 30, 80)); },
  koks1(q, X, Z) {
    const { b, svetla: s } = q; bateria(b, X(-822), X(-757), Z(619), 8, 17.5, s, q.lampy); bateria(b, X(-748), X(-677), Z(619), 8, 17.5, s, q.lampy); bateria(b, X(-655), X(-584), Z(619), 8, 17.5, s, q.lampy);
    kv(b, X(-675), X(-658), -3, 55, Z(609), Z(628), HR); kv(b, X(-675.4), X(-657.6), 55, 56, Z(608.6), Z(628.4), HR2); dopravnik(b, [X(-667), 50, Z(628)], [X(-667), 47, Z(686)], 3); kv(b, X(-673), X(-661), -3, 49, Z(682), Z(694), HR); dopravnik(b, [X(-661), 45, Z(686)], [X(-520), 6, Z(690)], 2.2);
  },
  koks3(q, X, Z) {
    const { b, svetla: s } = q; bateria(b, X(-86), X(66), Z(624), 7.5, 17.5, s, q.lampy); for (const u of [-114.5, -93.5]) { valec(b, X(u), Z(625), -3, 45, 9.6, 9.6, 0xa7a59c, 24); valec(b, X(u), Z(625), 45, 47, 9.9, 7, SI2, 24, true); } kv(b, X(-110), X(-98), 45, 53, Z(619), Z(631), HR);
    dopravnik(b, [X(-104), 48, Z(631)], [X(-104), 41, Z(684)], 2.2); kv(b, X(-110), X(-98), -3, 43, Z(681), Z(692), HR); dopravnik(b, [X(-98), 39, Z(686)], [X(36), 7, Z(690)], 2);
  },
};
const uh = (a) => a * PI / 180;
const oblast = (id, nazov, druh, x = {}) => {
  const D = O[id], X = (u) => u - D.c[0], Z = (v) => v - D.c[1], K = D.k, a = Math.min(...K.map((k) => k[0])), c = Math.max(...K.map((k) => k[1])), e = Math.min(...K.map((k) => k[2])), f = Math.max(...K.map((k) => k[3])), VL = (x.casti || []).map((q) => [X(q[0]), X(q[1]), Z(q[2]), Z(q[3])]);
  return { nazov, druh, p: D.p, os: [Math.cos(uh(D.a)), Math.sin(uh(D.a))], podlazia: 1, nm: D.nm, zem: 0, dominanta: x.dominanta || 6000, stred: [0, 0], obrys: [[a, e], [c, e], [c, f], [a, f]], skryte: D.s,
    casti: [...K.map((k) => k.slice(0, 4)), ...VL], stropy: K.filter((k) => k[5]).map((k) => [...k.slice(0, 4), 7.5]),
    postav() { const q = novy(); for (const k of K) hala(q.b, k, FAR[id], q.svetla); if (RUCNE[id]) RUCNE[id](q, X, Z); return q; } };
};
/** samostatná stavba so stredom v bode u, v závodu */
const zavod = (u, v) => { const a = uh(-38.4), x = u * Math.cos(a) - v * Math.sin(a), z = u * Math.sin(a) + v * Math.cos(a); return [Math.round((21.193 + x / 73594.6) * 1e7), Math.round((48.6155 - z / 111200) * 1e7)]; };
const kruh = (r) => Array.from({ length: 12 }, (_, i) => [Math.cos(i * PI / 6) * r, Math.sin(i * PI / 6) * r]);
const sam = (nazov, druh, u, v, nm, r, dominanta, f) => ({ nazov, druh, p: zavod(u, v), os: [Math.cos(uh(-38.4)), Math.sin(uh(-38.4))], podlazia: 1, nm, zem: 0, dominanta, stred: [0, 0], obrys: kruh(r), casti: [[-r * 0.72, r * 0.72, -r * 0.72, r * 0.72]], skryte: [[0, 0]], postav() { const q = novy(); f(q.b, q.svetla); return q; } });
/** [u, v0, v1, výška] mostových prekladačov podľa merania */ const ZER = [[440, 706, 850, 30], [487, 570, 696, 25.7], [652, 852, 958, 26.3], [690, 624, 698, 25], [690, 852, 958, 25], [737, 700, 846, 25.7], [1127, 852, 972, 24.2], [1283, 852, 976, 24.9]], YU = 870, YV = 770;
/** haldy [u, v, dĺžka hrebeňa, polomer, výška, druh]: poloha podľa leteckej snímky z roku 2019, zásoby sa v skutočnosti menia */ const HAL = [[590, 648, 30, 17, 8, 1], [715, 652, 24, 15, 7, 0], [860, 646, 40, 16, 7, 1], [1060, 650, 30, 16, 8, 0], [1200, 648, 50, 16, 7, 2], [560, 780, 50, 21, 9, 0], [800, 782, 60, 22, 9, 1], [905, 776, 10, 24, 11, 2], [1010, 780, 40, 22, 9, 1], [1210, 782, 60, 22, 8, 0], [500, 906, 60, 24, 9, 3], [770, 905, 90, 26, 11, 3], [920, 902, 60, 25, 10, 3], [1040, 904, 60, 26, 11, 3], [1200, 905, 70, 25, 10, 3]], HF = [[0x6b3f33, 0x5e362c], [0x75706a, 0x69645e], [0xcfcabc, 0xbdb8aa], [0x26272a, 0x1f2022]];

export const OCELIARNE = [
  oblast('pece', 'Vysoké pece Košice', 'vysoké pece', { dominanta: 9000, casti: [[-606, -500, 190, 246], [-402, -294, 154, 248], [-292, -168, 188, 246]] }),
  oblast('spekanie', 'Spekanie rudy Košice', 'spekanie rudy'), oblast('teplaren', 'Tepláreň oceliarní Košice', 'tepláreň'),
  oblast('koks1', 'Koksová batéria 1 Košice', 'koksovňa', { casti: [[-822, -584, 609, 629]] }), oblast('koks3', 'Koksová batéria 3 Košice', 'koksovňa', { casti: [[-124, 66, 614, 634]] }),
  oblast('ocel1', 'Oceliareň 1 Košice', 'oceliareň', { dominanta: 8000 }), oblast('ocel2', 'Oceliareň 2 Košice', 'oceliareň', { dominanta: 8000 }),
  sam('Plynojem oceliarní Košice, juh', 'plynojem', -1626.6, 725.6, 215.3, 35.3, 9000, (b) => plynojem(b, 0, 0, 35.3, 98, 107, PLYN, 0x683f37)), sam('Plynojem oceliarní Košice, západ', 'plynojem', -1649.6, -22.7, 220.7, 37.5, 5000, (b) => plynojem(b, 0, 0, 37.5, 25.4, 31.7, 0x8d9496, 0x747b7e)),
  sam('Vodojem oceliarne 1 Košice', 'vodojem', -1245.6, -158.6, 223.6, 9.2, 5000, (b) => vodojem(b, 0, 0, 9.2, 40, 50.5, 56)), sam('Vodojem oceliarne 2 Košice', 'vodojem', -794.1, 95.4, 223.3, 11.2, 5000, (b) => vodojem(b, 0, 0, 11.2, 41, 52.5, 60.5)),
  { nazov: 'Rudný dvor Košice', druh: 'rudný dvor', p: zavod(YU, YV), os: [Math.cos(uh(-38.4)), Math.sin(uh(-38.4))], podlazia: 1, nm: 217.1, zem: 0, dominanta: 5000, stred: [0, 0], obrys: [[-500, -210], [500, -210], [500, 210], [-500, 210]], casti: [],
    postav() { const q = novy(); for (const [u, v, l, r, h, d] of HAL) halda(q.b, u - YU, v - YV, l, r, h, ...HF[d]); for (const [u, v0, v1, h] of ZER) prekladac(q.b, u - YU, v0 - YV, v1 - YV, h, q.svetla); for (const v of [697, 720, 855]) dopravnik(q.b, [384 - YU, 13, v - YV], [1361 - YU, 13, v - YV], 1.6, HR, 20); return q; } },
];
