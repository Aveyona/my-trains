// Liptovské Vlachy: prízemná budova zastávky s plochou strechou a krytou čakárňou na stĺpoch.
// Pôdorys je z OpenStreetMap, východný koniec, dvor, technická budova a okolie podľa fotografií. Stena od koľaje a západný koniec na nich nevidno, sú doplnené v rovnakom štýle.
// Os x = východ pozdĺž koľaje, z = od koľaje na juh (koľaj je na -10), y = 0 temeno koľajnice, počiatok je roh čakárne.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { MEADOW } from '../../nature.js';
import { zasnez } from '../../rocne.js';
import { Mur, obraz, textura } from './spolocne.js';
import { napis, podpisy, vlacik } from './graffiti.js';

const F = 0.34, STR = F + 3.3; // podlaha a spodok strechy
const OM = 0xdec8ac, OM2 = 0xcbb79d, BET = 0x9d988c, CER = 0x8f2f2b, TM = 0x4a4c4b, SV = 0xb4ab98, ASF = 0x6b6a67;

/** opotrebovaný asfalt: svetlé fľaky, tmavá záplata po výkope, praskliny s trávou, poklopy, stará značka; súradnice v metroch */
const AS = [-28, -6.2, 62, 19]; // x0, z0, šírka, hĺbka obrázka
function asfalt(g, w, h) {
  const k = w / AS[2], r = (() => { let s = 91; return () => (s = s * 16807 % 2147483647) / 2147483647; })(); g.fillStyle = '#5f5e5c'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60000; i++) { const v = 62 + r() * 72 | 0; g.fillStyle = `rgba(${v},${v},${v - 5},.4)`; const q = 0.8 + r() * 0.9; g.fillRect(r() * w, r() * h, q, q); }
  g.scale(k, k); g.translate(-AS[0], -AS[1]); for (let i = 0; i < 95; i++) { const x = AS[0] + r() * AS[2], z = AS[1] + r() * AS[3], R = 0.8 + r() * 3.4, q = g.createRadialGradient(x, z, 0, x, z, R), c = r() < 0.6 ? '150,144,130' : '50,50,50'; q.addColorStop(0, `rgba(${c},.34)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - R, z - R, 2 * R, 2 * R); }
  g.lineCap = g.lineJoin = 'round'; g.strokeStyle = 'rgba(70,70,71,.75)'; g.lineWidth = 0.65; g.beginPath(); g.moveTo(15.2, 12); g.lineTo(14.6, 3); g.lineTo(15.6, -6); g.stroke();
  const prask = (P) => { for (const [c, l] of [['rgba(48,46,42,.8)', 0.1], ['rgba(104,116,52,.85)', 0.07]]) { g.strokeStyle = c; g.lineWidth = l; if (l < 0.1) g.setLineDash([0.9, 0.5, 0.3, 0.8]); g.beginPath(); P.forEach(([x, z], i) => { if (!i) g.moveTo(x, z); else { const [a, b] = P[i - 1]; g.quadraticCurveTo((a + x) / 2 + (r() - 0.5) * 0.6, (b + z) / 2 + (r() - 0.5) * 0.6, x, z); } }); g.stroke(); g.setLineDash([]); } };
  prask([[5, 1.8], [10, 1.4], [17, 0.6], [24, 1.2], [33, 0.4]]); prask([[8, -5.2], [14, -4.6], [23, -4.9], [33, -4.4]]); prask([[20, 0.8], [21.5, 5], [20.6, 11]]); prask([[27, 1], [28.4, 6], [31, 9]]); prask([[-26, 8.1], [-15, 7.8], [-4, 8.3], [7, 7.6]]); prask([[9, 11], [10, 6.5], [9.4, 1.5]]);
  for (const [x, z, R] of [[6.6, -1.4, 2.1], [8, -0.8, 1.9], [7.1, 0.2, 1.6]]) { const q = g.createRadialGradient(x, z, R * 0.3, x, z, R); q.addColorStop(0, 'rgba(150,145,133,.42)'); q.addColorStop(1, 'rgba(150,145,133,0)'); g.fillStyle = q; g.fillRect(x - R, z - R, 2 * R, 2 * R); }
  for (const [x, z] of [[18.6, 1.9], [12.4, 0.2]]) { g.fillStyle = '#55504a'; g.beginPath(); g.arc(x, z, 0.42, 0, 7); g.fill(); g.fillStyle = '#6d5a4b'; g.beginPath(); g.arc(x, z, 0.34, 0, 7); g.fill(); g.strokeStyle = '#453d36'; g.lineWidth = 0.03; for (let i = -2; i < 3; i++) { g.beginPath(); g.moveTo(x - 0.26, z + i * 0.11); g.lineTo(x + 0.26, z + i * 0.11); g.stroke(); } }
  g.strokeStyle = 'rgba(214,212,204,.7)'; g.lineWidth = 0.14; g.beginPath(); g.moveTo(11.2, 1.2); g.lineTo(13, 2.6); g.moveTo(11.3, 2.7); g.lineTo(12.9, 1.1); g.stroke();
}
let ASM = null; const asfaltMat = () => { if (!ASM) { ASM = new THREE.MeshStandardMaterial({ map: textura(2048, Math.round(2048 * AS[3] / AS[2]), asfalt), roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1 }); zasnez(ASM, 'st-asfalt', 0.92, MEADOW); } return ASM; };

/** priehradový stožiar vysokého napätia */
export function priehrada(b, x, z, y0, H, s0 = 0.55, s1 = 0.28, vys = false, farba = 0x64564a) { // vys = vysielač bez pruhov a ramien
  const N = Math.round(H / (vys ? 1.6 : 1.1)), c = vys ? 0xb9bfc3 : farba, P = (i, a, q) => { const s = s0 + (s1 - s0) * i / N; return [x + a * s, y0 + H * i / N, z + q * s]; };
  for (const [a, q] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { b.rod(P(0, a, q), P(N, a, q), 0.045, c, 4); for (let i = 0; i < 6 && !vys; i++) b.rod(P(i * 0.35, a * 1.02, q * 1.02), P((i + 1) * 0.35, a * 1.02, q * 1.02), 0.055, i % 2 ? 0xe8bd1c : 0x1b1c1d, 4); }
  { const w = s0 * 2 + 0.6; b.box(x, y0 - 0.65, z, w, 1.6, w, 0xa39d90).box(x, y0 + 0.17, z, w + 0.08, 0.06, w + 0.08, 0xb4aea1); } // betónový základ siaha hlboko pod terén
  for (let i = 0; i < N; i++) for (const [a, q, e, f] of [[-1, -1, 1, -1], [1, -1, 1, 1], [1, 1, -1, 1], [-1, 1, -1, -1]]) i % 2 ? b.rod(P(i, a, q), P(i + 1, e, f), 0.02, c, 3) : b.rod(P(i, e, f), P(i + 1, a, q), 0.02, c, 3);
  if (vys) { for (const h of [0.4, -2.6]) for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5, X = x + Math.cos(a) * 0.75, Z = z + Math.sin(a) * 0.75; b.box(X, y0 + H + h, Z, 0.16, 2.1, 0.32, 0xe4e6e6, -a); } for (const h of [-0.7, -3.7]) b.box(x, y0 + H + h, z, 1.7, 0.06, 1.7, 0x9aa1a5); b.rod([x, y0 + H, z], [x, y0 + H + 3, z], 0.03, 0x9aa1a5, 4); return; }
  for (const h of [0, -1.6]) { b.box(x, y0 + H + h, z, 3.4, 0.14, 0.14, c); for (const e of [-1.5, 0, 1.5]) b.rod([x + e, y0 + H + h, z], [x + e, y0 + H + h + 0.42, z], 0.06, 0x6b2f22, 6); }
}

/** každá kresba má jednu textúru, aj keď je na viacerých stenách */
const GR = { vlaky: napis('VLAKY', 'modra', 3), liptov: napis('LIPTOV', 'zelena', 5), gorila: napis('GORILA', 'chrom', 9), r350: napis('350', 'ohen', 4), trat: napis('TRAŤ', 'ruzova', 6), rusen: napis('RUŠEŇ', 'ohen', 8), vlachy: napis('VLACHY', 'modra', 12), p1: podpisy(3, 1), p2: podpisy(8, 3), p3: podpisy(15, 2), p4: podpisy(21, 3), p5: podpisy(33, 1) };

/** kryté schodisko od cesty na nástupište: tri ramená s podestami, nad každým šikmá strecha z vlnitého plechu; x0 = horný koniec, y0 = nástupište, y1 = cesta */
function schodisko(b, x0, z, y0, y1, W = 2.6) {
  const RL = 5.5, PL = 2, dy = (y0 - y1) / 3, OC = 0x5a4438, w = W / 2; let x = x0, y = y0;
  for (let r = 0; r < 3; r++) {
    const n = Math.round(dy / 0.165), sx = RL / n, sy = dy / n; for (let i = 0; i < n; i++) b.box(x + (i + 0.5) * sx, y - (i + 1) * sy - 0.35 + sy / 2, z, sx, sy + 0.7, W, i % 2 ? 0xa5a096 : 0x98938a);
    const xk = x + RL, yk = y - dy; b.box(xk + PL / 2, yk - 0.45, z, PL, 0.9, W, 0x9d988c); // podesta
    for (const s of [-1, 1]) { const Z = z + s * (w + 0.09), P = (k, h) => [x + RL * k, y - dy * k + h, Z]; const q = [P(0, -1.1), P(1, -1.1), P(1, 0.28), P(0, 0.28)], V = q.map(([a, c, d]) => [a, c, d + s * 0.16]); if (s > 0) { b.quad(...V, 0x9b968b); b.quad(...[...q].reverse(), 0x9b968b); } else { b.quad(...[...V].reverse(), 0x9b968b); b.quad(...q, 0x9b968b); } b.quad(...(s > 0 ? [q[3], V[3], V[2], q[2]].reverse() : [q[3], V[3], V[2], q[2]]), 0xaca79c);
      for (const h of [0.65, 1.05]) b.rod(P(0, h), P(1, h), 0.028, OC, 5).rod(P(1, h), [xk + PL, yk + h, Z], 0.028, OC, 5); for (const k of [0, 0.5, 1]) b.rod(P(k, -0.2), P(k, 2.55), 0.05, OC, 6); b.rod(P(-0.12, 2.55 + dy * 0.0), P(1.12, 2.55), 0.05, OC, 6); }
    for (const k of [0, 0.5, 1]) b.rod([x + RL * k, y - dy * k + 2.5, z - w - 0.1], [x + RL * k, y - dy * k + 2.5, z + w + 0.1], 0.045, OC, 5);
    const M = 30, a = 0, e = 1, HS = (k) => y + 2.72 - (dy - 0.42) * k, Q = (k, i) => [x - 0.35 + (RL + PL + 0.55) * k, HS(k) + (i % 2 ? 0.055 : 0), z - w - 0.4 + (W + 0.8) * i / M]; for (let i = 0; i < M; i++) { const c = i % 2 ? 0x9c9583 : 0xb0a995; b.quad(Q(a, i), Q(a, i + 1), Q(e, i + 1), Q(e, i), c); b.quad(Q(e, i), Q(e, i + 1), Q(a, i + 1), Q(a, i), 0x6f6a5e); }
    for (let i = 0; i < 4; i++) { const k = 0.08 + i * 0.27, X = x - 0.35 + (RL + PL + 0.55) * k; b.rod([X, HS(k) + 0.1, z - w - 0.4], [X, HS(k) + 0.1, z + w + 0.4], 0.035, 0x5d574c, 4); } // snehové zábrany
    x = xk + PL; y = yk;
  }
}

function postav(nazov, textMat) {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [], S = 0.42; // S = výška tehlového sokla
  const stena = (x0, x1, z0, z1, top = STR, col = OM) => { t.kvader(x0 - 0.03, x1 + 0.03, -0.7, F + S, z0 - 0.03, z1 + 0.03); o.kvader(x0, x1, F + S, top, z0, z1, col); };
  // --- murivo podľa pôdorysu
  stena(0, 4.7, -0.35, 4.6); stena(-17.6, 0, -1.7, 4.6); stena(-22.6, -17.6, -3.4, 4.6); stena(-37.2, -22.6, -1.8, 4.6); stena(-40.2, -27.4, 3.3, 9.5, STR + 1, OM);
  // --- čakáreň: podlaha, stĺpy s tehlovou pätkou, preklady
  b.box(-6.35, F - 0.55, -3.05, 22.5, 1.1, 2.72, 0x5b4d47).box(2.4, F - 0.55, -1.02, 4.99, 1.1, 1.4, 0x5b4d47); b.box(6, 0.3 - 0.6, -5.05, 92, 1.2, 2.3, ASF).box(-30, F - 0.62, -3.1, 14.8, 1.16, 2.7, ASF);
  const stlp = (x, z, s = 0.52) => { t.kvader(x - s / 2 - 0.05, x + s / 2 + 0.05, F - 0.1, F + 0.46, z - s / 2 - 0.05, z + s / 2 + 0.05); o.kvader(x - s / 2, x + s / 2, F + 0.46, F + 2.66, z - s / 2, z + s / 2, OM); };
  for (const x of [4.42, -1.7, -7.8, -13.9]) stlp(x, -4.1); stlp(4.42, -1.55);
  o.kvader(-17.6, 4.7, F + 2.66, STR, -4.36, -3.84, OM2); o.kvader(4.16, 4.7, F + 2.66, STR, -3.84, -0.35, OM); for (const x of [-1.7, -7.8, -13.9]) o.kvader(x - 0.2, x + 0.2, F + 2.8, STR, -3.84, -1.7, OM2);
  t.kvader(-0.42, 0.05, F, F + 1.75, -1.76, -1.3); b.box(-6.5, STR - 0.03, -2.2, 22.2, 0.05, 4.2, 0x8a867d);
  // --- strecha: betónová doska, dvojitý červený lem, tmavá krytina, bleskozvod
  const strecha = (x0, x1, z0, z1, y = STR) => { const X = (x0 + x1) / 2, Z = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; b.box(X, y + 0.08, Z, w - 0.1, 0.16, d - 0.1, BET).box(X, y + 0.2, Z, w, 0.13, d, CER).box(X, y + 0.33, Z, w + 0.1, 0.14, d + 0.1, 0x9c3632).box(X, y + 0.42, Z, w - 0.1, 0.06, d - 0.1, TM); };
  strecha(-18, 5.45, -4.95, 5.35); strecha(-23.4, -17, -4.952, 5.352); strecha(-37.9, -22.8, -2.5, 5.348); strecha(-40.9, -26.7, 2.7, 10.15, STR + 1);
  const yb = STR + 0.62; for (let x = -37; x < 5; x += 3) { b.rod([x, STR + 0.4, 0.4], [x, yb, 0.4], 0.012, TM, 4); if (x < 3) b.rod([x, yb, 0.4], [x + 3, yb, 0.4], 0.008, TM, 4); }
  for (const [x, z] of [[-12, 2.4], [-25, 1.6]]) o.kvader(x - 0.35, x + 0.35, STR + 0.4, STR + 1.35, z - 0.3, z + 0.3, OM2), b.box(x, STR + 1.4, z, 0.86, 0.1, 0.76, BET);
  // --- východná stena: zamurované dvere so strieškou, schody, zábradlie, graffiti
  b.box(4.71, F + 0.45 + 1.03, 0.68, 0.05, 2.06, 1.12, SV).box(5.0, F + 2.72, 0.6, 0.86, 0.12, 1.95, BET).box(5.02, F + 2.81, 0.6, 0.92, 0.05, 2.02, CER); { const y0 = F + 2.84, y1 = F + 3.06, A = [4.72, y1, -0.35], B = [4.72, y1, 1.5], C = [5.44, y0, 1.6], D = [5.44, y0, -0.4]; b.quad(A, B, C, D, CER); b.tri(B, [4.72, y0, 1.6], C, CER); b.tri(A, D, [4.72, y0, -0.4], CER); }
  for (let i = 0; i < 3; i++) b.box(4.72 + (1.05 - i * 0.32) / 2, F + 0.075 + i * 0.15, 0.68, 1.05 - i * 0.32, 0.15, 1.42 - i * 0.05, i % 2 ? 0x8b867a : BET);
  for (const z of [-0.08, 1.44]) { const P = (k, h) => [4.76 + k * 1.0, F + 0.45 * (1 - k) + h, z]; b.rod(P(0, 1.0), P(1, 0.92), 0.02, 0xa0483f).rod(P(0, 0.12), P(1, 0.1), 0.015, 0xa0483f); for (let i = 0; i <= 8; i++) b.rod(P(i / 8, 0), P(i / 8, 1 - i * 0.01), i % 8 ? 0.009 : 0.02, 0xa0483f, 4); }
  // odkvapová rúra na rohu čakárne a na zadnej stene
  for (const [x, z] of [[4.62, -4.42], [-18.2, 4.7], [-8.5, 4.7]]) b.rod([x, F, z], [x, STR, z], 0.045, 0x3d3f40, 8);
  // --- okná a dvere (nz = strana, kam pozerajú)
  const okno = (x, z, nz, w = 1.2, h = 1.15, y = F + 1.95, zad = 0) => { b.box(x, y, z + nz * 0.02, w + 0.14, h + 0.14, 0.07, 0xd9d4c6).box(x, y, z + nz * 0.045, w, h, 0.05, zad ? SV : 0x222c33).box(x, y - h / 2 - 0.1, z + nz * 0.07, w + 0.24, 0.05, 0.16, CER); if (!zad) b.box(x, y, z + nz * 0.07, 0.05, h, 0.03, 0xd9d4c6).box(x, y + h * 0.18, z + nz * 0.07, w, 0.04, 0.03, 0xd9d4c6); };
  const dvere = (x, z, nz, col = 0x6b3a2c) => b.box(x, F + 1.04, z + nz * 0.02, 1.12, 2.12, 0.08, 0xd9d4c6).box(x, F + 1.02, z + nz * 0.05, 0.96, 2.02, 0.06, col).box(x + 0.36, F + 1.02, z + nz * 0.1, 0.04, 0.16, 0.05, 0xb9bcc0);
  okno(-3.4, -1.7, -1); dvere(-5.9, -1.7, -1); okno(-8.6, -1.7, -1, 1.2, 1.15, F + 1.95, 1); okno(-11.2, -1.7, -1); dvere(-15.2, -1.7, -1, 0x55605a); okno(-20.1, -3.4, -1, 2.6, 1.3); for (const x of [-25, -28.4, -31.8, -35.2]) okno(x, -1.8, -1);
  for (const x of [-3, -7, -11, -15]) okno(x, 4.6, 1); dvere(-20.4, 4.6, 1); okno(-24.6, 4.6, 1); for (const x of [-30.5, -34, -37.5]) okno(x, 9.5, 1, 1, 0.9, F + 1.85); b.box(-27.37, F + 3.1, 7.6, 0.06, 1.35, 2.3, 0xb9c4c8); for (let i = 0; i < 4; i++) b.box(0.8 + i * 1.05, F + 2.45, 4.62, 0.26, 0.75, 0.06, 0x2a2826); b.rod([-27.3, F, 4.75], [-27.3, STR + 1, 4.75], 0.05, CER, 6);
  // --- tehlový pás a lavička v čakárni
  t.kvader(-2.4, -0.42, F, F + 1.2, -1.77, -1.68); for (const x of [-10, -12.9]) { b.box(x, F + 0.46, -2.1, 1.7, 0.05, 0.42, 0x2f3133).box(x, F + 0.78, -1.86, 1.7, 0.36, 0.05, 0x2f3133); for (const s of [-0.7, 0.7]) b.box(x + s, F + 0.23, -2.08, 0.06, 0.46, 0.4, 0x232526); } b.box(2.9, F + 0.46, -0.78, 1.7, 0.05, 0.42, 0x2f3133).box(2.9, F + 0.78, -0.5, 1.7, 0.36, 0.05, 0x2f3133); for (const s of [-0.7, 0.7]) b.box(2.9 + s, F + 0.23, -0.74, 0.06, 0.46, 0.4, 0x232526);
  // --- názov zastávky smerom ku koľaji a svetlá v čakárni
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.5), textMat(nazov, { h: 150 })); m.position.set(-4.75, STR - 0.32, -4.375); m.rotation.y = Math.PI; G.add(m); } for (const x of [1.4, -4.7, -10.8]) svetla.push([x, STR - 0.09, -2.9, 1.2, 0.18]); svetla.push([5.0, F + 2.63, 0.6, 0.25, 0.25]);
  // --- plechový prístrešok na protiľahlom nástupišti
  { const X = -29, Z = -18.2, Y = 0.38, d = 0x3b2422; b.box(X, Y + 1.1, Z - 0.75, 6, 2.1, 0.06, d).box(X, Y + 2.24, Z, 6.3, 0.08, 1.8, 0x5a2a26).box(X, Y + 0.45, Z - 0.5, 5.4, 0.06, 0.38, 0x6d4a2c); for (const s of [-3, 3]) b.box(X + s, Y + 1.1, Z, 0.06, 2.1, 1.5, d); for (const s of [-3, 0, 3]) b.rod([X + s, Y, Z + 0.72], [X + s, Y + 2.2, Z + 0.72], 0.035, TM); }
  // --- dvor: opotrebovaný asfalt na zarovnanej ploche
  { const T = [[4.75, -6.2], [33.2, -6.2], [33.2, -2], [32.6, 5.5], [33.8, 9.6], [31.5, 12.2], [24, 12], [15, 12.4], [9, 11.6], [4.6, 10.1], [-8, 9.7], [-18, 9.9], [-27.3, 9.5], [-27.3, 6.5], [-14, 6.3], [-2, 6.6], [4, 6.1], [5.1, 4.8]], g = new THREE.ShapeGeometry(new THREE.Shape(T.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(-Math.PI / 2), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, (P.getX(i) - AS[0]) / AS[2], 1 - (P.getZ(i) - AS[1]) / AS[3]); const m = new THREE.Mesh(g, asfaltMat()); m.position.y = 0.32; m.receiveShadow = true; G.add(m); }
  // --- technická budova na východnej strane dvora: vysoká stena s dvojkrídlovými dverami, bočné okná zo sklobetónu, nižšia prístavba
  { const x0 = 33.4, x1 = 43, z0 = -1.7, z1 = 4.1, H = F + 6; o.kvader(x0, x1, -0.7, H - 0.5, z0, z1, 0xc7b49d); o.kvader(x0 - 0.03, x1 + 0.03, -0.7, F + 0.6, z0 - 0.05, z1 + 0.05, 0x9d9082); o.kvader(x0 - 0.12, x0 + 0.28, F + 0.6, H + 0.75, z0 - 0.12, z1 + 0.12, 0xc2af99); b.box(x0 + 0.08, H + 0.8, (z0 + z1) / 2, 0.5, 0.1, z1 - z0 + 0.34, BET);
    b.box((x0 + x1) / 2 + 0.3, H - 0.4, (z0 + z1) / 2, x1 - x0 + 0.5, 0.22, z1 - z0 + 1.5, BET).box((x0 + x1) / 2 + 0.3, H - 0.26, (z0 + z1) / 2, x1 - x0 + 0.4, 0.08, z1 - z0 + 1.4, TM); o.kvader(x1, 50, -0.7, F + 4.6, z0 + 0.15, z1 - 0.1, 0xcdbca5); b.box(46.6, F + 4.7, 1.25, 7.4, 0.2, 6.3, BET).box(46.6, F + 4.83, 1.25, 7.3, 0.07, 6.2, TM); const pas = (x, z, w, d) => b.box(x, F + 3.5, z, w + (d ? 0 : 0.16), 0.86, d ? w + 0.16 : 0.05, 0xd2cdbf).box(x + (d ? 0.02 : 0), F + 3.5, z - (d ? 0 : 0.02), d ? 0.05 : w, 0.7, d ? w : 0.05, 0x343d42).box(x + (d ? 0.04 : 0), F + 3.5, z - (d ? 0 : 0.04), d ? 0.05 : 0.06, 0.7, d ? 0.06 : 0.05, 0xd2cdbf); pas(44.8, z0 + 0.13, 1.7); pas(47.9, z0 + 0.13, 1.7); pas(50.02, 0, 1.7, 1); pas(50.02, 2.6, 1.7, 1); b.box(41.6, F + 1.5, z0 - 0.02, 1.7, 3, 0.07, 0x5f676b).box(41.6, F + 1.5, z0 - 0.06, 0.03, 2.9, 0.03, 0x3d4447);
    const X = x0 - 0.13; b.box(X, F + 1.72, 2.05, 0.06, 3.44, 2.7, 0x8e979f); for (const s of [-1, 1]) { b.box(X - 0.04, F + 1.7, 2.05 + s * 0.65, 0.05, 3.3, 1.24, 0xb4bcc6); for (const y of [0.05, 1.1, 2.15, 3.33]) b.box(X - 0.075, F + y, 2.05 + s * 0.65, 0.03, 0.09, 1.24, 0xa2abb6); } b.box(X - 0.08, F + 1.75, 1.5, 0.02, 0.36, 0.26, 0xd4502a).box(X - 0.09, F + 1.82, 1.44, 0.02, 0.18, 0.12, 0xf2efe4).box(X - 0.1, F + 1.12, 1.95, 0.05, 0.05, 0.16, 0x3b3f42);
    for (let i = 0; i < 4; i++) { const x = x0 + 2 + i * 2.15; b.box(x, F + 2.3, z1 + 0.01, 1.05, 2.3, 0.05, 0x6d6a60).box(x, F + 2.2, z1 + 0.03, 0.95, 2.1, 0.04, 0x9fa58c).box(x, F + 3.05, z1 + 0.05, 0.55, 0.5, 0.04, 0xe2e2dc).box(x, F + 3.05, z1 + 0.07, 0.42, 0.37, 0.03, 0x39424a).box(x, F + 1.1, z1 + 0.09, 1.2, 0.06, 0.18, BET); for (let k = 1; k < 8; k++) b.box(x, F + 1.15 + k * 0.26, z1 + 0.052, 0.95, 0.015, 0.01, 0x7f856f); }
    b.rod([x0 + 0.35, F, z1 + 0.14], [x0 + 0.35, H - 0.5, z1 + 0.14], 0.055, 0xb9b39c, 8); for (const x of [35.6, 38.4]) okno(x, z0, -1, 1.1, 1.2, F + 3.2); for (const x of [36.5, 38, 39.5]) b.rod([x, H - 0.25, 0.4], [x, H + 0.7, 0.4], 0.07, 0x6b2f22, 6).box(x, H + 0.75, 0.4, 0.5, 0.06, 0.3, TM); }
  // --- stožiare: pruhované trakčné s výložníkom, lampy na dvore, priehradové s vedením
  for (const [x, z, s] of [[13.2, -5.1, -1], [15.5, -19.4, 1], [-44, -4.6, -1]]) { const k = z + s * (z < -10 ? 5.6 : 4.8); b.rod([x, -0.4, z], [x, 8.3, z], 0.15, 0x3a322d, 10); for (let i = 0; i < 12; i++) b.rod([x, 0.36 + i * 0.17, z], [x, 0.53 + i * 0.17, z], 0.158, i % 2 ? 0x1b1c1d : 0xf0c31a, 10); b.rod([x, 6.95, z], [x, 6.95, k], 0.03, 0x5b4a40).rod([x, 5.9, z], [x, 6.9, k], 0.025, 0x5b4a40).rod([x, 6.95, z], [x, 6.95, z + s * 0.5], 0.075, 0x6b2f22, 8); }
  for (const [x, z] of [[11.6, -4.9], [29, -4.9], [21, 11.6]]) { const s = z < 0 ? 1 : -1; b.box(x, F, z, 0.5, 0.14, 0.5, BET).rod([x, F, z], [x, F + 5.2, z], 0.055, 0x9aa2a6, 8).rod([x, F, z], [x, F + 1, z], 0.085, 0x9aa2a6, 8).box(x, F + 5.22, z + s * 0.25, 0.26, 0.09, 0.75, 0x5d666b); svetla.push([x, F + 5.16, z + s * 0.3, 0.2, 0.5]); }
  priehrada(b, 31.6, -4.6, 0.2, 10.5); priehrada(b, 34.5, -22.6, -0.6, 11.4); priehrada(b, 40.5, -4.9, 0.2, 9.4); priehrada(b, 30.7, 26.3, -1, 40, 1.15, 0.42, true); for (const e of [-1.5, 0, 1.5]) for (const h of [0, -1.6]) { const A = [31.6 + e, 11.1 + h, -4.6], B = [34.5 + e, 11.2 + h, -22.6]; let p = A; for (let i = 1; i <= 6; i++) { const t = i / 6, q = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t - 2.4 * t * (1 - t), A[2] + (B[2] - A[2]) * t]; b.rod(p, q, 0.012, 0x222222, 3); p = q; } if (!h) b.rod(A, [38 + e, F + 6.75, 0.4], 0.012, 0x222222, 3); }
  // --- kryté schodiská od cesty: na prvé nástupište a na druhé cez spojovaciu podestu
  schodisko(b, 54.6, -7.95, 0.74, -6.65); b.box(53.95, 0.3, -7.95, 1.4, 0.86, 2.9, 0x9d988c);
  schodisko(b, 56.4, -21.9, 0.72, -6.6); b.box(54.6, 0.27, -20.4, 3.7, 0.88, 5.8, 0x9d988c); for (const [p, q] of [[[56.4, 0.7, -17.6], [56.4, 0.7, -20.5]], [[52.9, 0.7, -17.55], [56.4, 0.7, -17.55]], [[52.9, 0.7, -23.25], [56.4, 0.7, -23.25]]]) { for (const h of [0.55, 1.05]) b.rod([p[0], p[1] + h, p[2]], [q[0], q[1] + h, q[2]], 0.028, 0x5a4438, 5); for (const t of [0, 0.5, 1]) b.rod([p[0] + (q[0] - p[0]) * t, 0.6, p[2] + (q[2] - p[2]) * t], [p[0] + (q[0] - p[0]) * t, 1.78, p[2] + (q[2] - p[2]) * t], 0.035, 0x5a4438, 5); }
  // --- graffiti: g(šírka, výška, smer, x, y, z, kresba); smer 0 = juh, π = ku koľaji, ±π/2 = východ a západ
  const V = Math.PI / 2, g = (w, h, sm, x, y, z, f) => G.add(obraz(w, h, w > 2.4 ? 1024 : 512, sm, x, y, z, f));
  g(3.05, 1.75, V, 4.735, F + 1.28, 3.02, GR.vlaky); g(1.05, 0.8, V, 4.742, F + 1.75, 0.68, GR.p1); g(3.6, 1.6, Math.PI, 2, F + 1.5, -0.385, GR.rusen);
  g(3.1, 1.2, Math.PI, -10, F + 0.68, -1.79, GR.liptov); g(2.3, 1.1, Math.PI, -13.4, F + 1.3, -1.79, GR.p3); g(3.4, 1.15, Math.PI, -20.1, F + 0.66, -3.44, GR.gorila); g(3.4, 1.2, Math.PI, -26.7, F + 0.68, -1.84, GR.r350); g(3, 1.2, Math.PI, -33.5, F + 1, -1.84, GR.p4);
  g(3, 1.2, 0, -5, F + 0.68, 4.64, GR.trat); g(3.2, 1.2, 0, -13, F + 0.68, 4.64, GR.rusen); g(2, 1.1, 0, -9, F + 0.9, 4.64, GR.p2); g(3.6, 1.6, V, -27.36, F + 1.15, 7.1, GR.vlachy); g(3.2, 1.4, 0, 2.4, F + 1.05, 4.64, GR.p3);
  for (const [x, f] of [[4.42, GR.p1], [-1.7, GR.p5], [-7.8, GR.p1], [-13.9, GR.p5]]) g(0.48, 0.7, V, x + 0.265, F + 1.35, -4.1, f), g(0.48, 0.7, Math.PI, x, F + 1.5, -4.365, f); g(0.48, 0.7, V, 4.685, F + 1.4, -1.55, GR.p5);
  g(1.9, 1.35, -V, 33.24, F + 0.72, -0.55, vlacik); g(1.2, 0.8, -V, 33.24, F + 1.95, -0.75, GR.p1); g(2.4, 1.3, -V, 33.19, F + 0.95, 2.05, GR.p4); g(4.6, 1.7, Math.PI, 37.2, F + 1.35, -1.76, GR.liptov); g(4.4, 1.8, Math.PI, 46.4, F + 1.4, -1.6, GR.gorila); g(3.6, 1.6, V, 50.05, F + 1.3, 1.6, GR.rusen); g(1.4, 0.9, Math.PI, 41.6, F + 1.5, -1.81, GR.p1);
  g(2.8, 1.5, 0, -30.5, 1.35, -18.91, GR.trat); g(2.6, 1.4, 0, -27.6, 1.35, -18.91, GR.r350); g(3.4, 1.5, Math.PI, -29, 1.35, -18.99, GR.gorila);
  return { G, b, o, t, svetla };
}

export const vlachy = {
  nazov: 'Liptovské Vlachy', p: [194747001, 490877774], os: [17.3, -3.5], podlazia: 1, zem: 0.28, // zem = výška terénu okolo budovy nad koľajnicou
  /** obrysy častí budovy: x0, x1, z0, z1 */ casti: [[-17.6, 4.7, -4.4, 4.6], [-22.6, -17.6, -3.4, 4.6], [-37.2, -22.6, -1.8, 4.6], [-40.2, -27.4, 3.3, 9.5], [33.3, 50, -1.7, 4.2]],
  obrys: [[4.7, -4.4], [4.7, 4.6], [-27.4, 4.6], [-27.4, 9.5], [-40.2, 9.5], [-40.2, 3.3], [-37.2, 3.3], [-37.2, -1.8], [-22.6, -1.8], [-22.6, -3.4], [-17.6, -3.4], [-17.6, -4.4]],
  /** spevnená rovina okolo budovy */ plocha: [-42, 53, -4.9, 12.5],
  postav,
};
