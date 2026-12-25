// Liptovské Vlachy: prízemná budova zastávky s plochou strechou a krytou čakárňou na stĺpoch.
// Pôdorys je z OpenStreetMap, východný koniec budovy podľa fotografie. Západný koniec na fotografii nevidno, je doplnený v rovnakom štýle.
// Os x = východ pozdĺž koľaje, z = od koľaje na juh (koľaj je na -10), y = 0 temeno koľajnice, počiatok je roh čakárne.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { Mur, obraz } from './spolocne.js';

const F = 0.34, STR = F + 3.3; // podlaha a spodok strechy
const OM = 0xdec8ac, OM2 = 0xcbb79d, BET = 0x9d988c, CER = 0x8f2f2b, TM = 0x4a4c4b, SV = 0xb4ab98, ASF = 0x5f5d5a;

function graffiti(g, w, h) { // vlastný nápis, nie kópia toho z fotografie
  const r = (() => { let s = 7; return () => (s = s * 16807 % 2147483647) / 2147483647; })(); g.lineJoin = 'round'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let i = 0; i < 26; i++) { g.fillStyle = ['#6b2d78', '#8fb53a', '#6b2d78', '#c04a97'][i % 4]; const x = w * (0.08 + 0.84 * i / 25), y = h * (0.24 + Math.sin(i * 0.9) * 0.05); g.beginPath(); g.arc(x, y, h * (0.05 + r() * 0.06), 0, 7); g.fill(); }
  [...'VLAKY'].forEach((z, i) => { g.save(); g.translate(w * (0.14 + i * 0.18), h * (0.56 + (i % 2 ? 0.03 : -0.03))); g.rotate((r() - 0.5) * 0.22); g.font = `900 ${h * 0.62}px Arial Black, Arial, sans-serif`; for (const [c, l] of [['#5e2769', 0.17], ['#17191c', 0.1]]) { g.strokeStyle = c; g.lineWidth = h * l; g.strokeText(z, 0, 0); } const q = g.createLinearGradient(0, -h * 0.3, 0, h * 0.3); q.addColorStop(0, '#a9dcf2'); q.addColorStop(1, '#3f86bd'); g.fillStyle = q; g.fillText(z, 0, 0); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = h * 0.012; g.strokeText(z, -h * 0.012, -h * 0.012); g.restore(); });
}

function postav(nazov, textMat) {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [], S = 0.42; // S = výška tehlového sokla
  const stena = (x0, x1, z0, z1, top = STR, col = OM) => { t.kvader(x0 - 0.03, x1 + 0.03, -0.7, F + S, z0 - 0.03, z1 + 0.03); o.kvader(x0, x1, F + S, top, z0, z1, col); };
  // --- murivo podľa pôdorysu
  stena(0, 4.7, -0.35, 4.6); stena(-17.6, 0, -1.7, 4.6); stena(-22.6, -17.6, -3.4, 4.6); stena(-37.2, -22.6, -1.8, 4.6); stena(-40.2, -27.4, 3.3, 9.5, STR - 0.45, OM2);
  // --- čakáreň: podlaha, stĺpy s tehlovou pätkou, preklady
  b.box(-6.35, F - 0.55, -3.05, 22.5, 1.1, 2.72, 0x5b4d47).box(2.4, F - 0.55, -1.02, 4.99, 1.1, 1.4, 0x5b4d47); b.box(-14, F - 0.62, -4.9, 53, 1.16, 1.0, ASF).box(-30, F - 0.62, -3.1, 14.8, 1.16, 2.7, ASF);
  const stlp = (x, z, s = 0.52) => { t.kvader(x - s / 2 - 0.05, x + s / 2 + 0.05, F - 0.1, F + 0.46, z - s / 2 - 0.05, z + s / 2 + 0.05); o.kvader(x - s / 2, x + s / 2, F + 0.46, F + 2.66, z - s / 2, z + s / 2, OM); };
  for (const x of [4.42, -1.7, -7.8, -13.9]) stlp(x, -4.1); stlp(4.42, -1.55);
  o.kvader(-17.6, 4.7, F + 2.66, STR, -4.36, -3.84, OM2); o.kvader(4.16, 4.7, F + 2.66, STR, -3.84, -0.35, OM); for (const x of [-1.7, -7.8, -13.9]) o.kvader(x - 0.2, x + 0.2, F + 2.8, STR, -3.84, -1.7, OM2);
  t.kvader(-0.42, 0.05, F, F + 1.75, -1.76, -1.3); b.box(-6.5, STR - 0.03, -2.2, 22.2, 0.05, 4.2, 0x8a867d);
  // --- strecha: betónová doska, dvojitý červený lem, tmavá krytina, bleskozvod
  const strecha = (x0, x1, z0, z1, y = STR) => { const X = (x0 + x1) / 2, Z = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0; b.box(X, y + 0.08, Z, w - 0.1, 0.16, d - 0.1, BET).box(X, y + 0.2, Z, w, 0.13, d, CER).box(X, y + 0.33, Z, w + 0.1, 0.14, d + 0.1, 0x9c3632).box(X, y + 0.42, Z, w - 0.1, 0.06, d - 0.1, TM); };
  strecha(-18, 5.45, -4.95, 5.35); strecha(-23.4, -17, -4.952, 5.352); strecha(-37.9, -22.8, -2.5, 5.348); strecha(-40.9, -26.7, 2.7, 10.15, STR - 0.45);
  const yb = STR + 0.62; for (let x = -37; x < 5; x += 3) { b.rod([x, STR + 0.4, 0.4], [x, yb, 0.4], 0.012, TM, 4); if (x < 3) b.rod([x, yb, 0.4], [x + 3, yb, 0.4], 0.008, TM, 4); }
  for (const [x, z] of [[-12, 2.4], [-25, 1.6]]) o.kvader(x - 0.35, x + 0.35, STR + 0.4, STR + 1.35, z - 0.3, z + 0.3, OM2), b.box(x, STR + 1.4, z, 0.86, 0.1, 0.76, BET);
  // --- východná stena: zamurované dvere so strieškou, schody, zábradlie, graffiti
  b.box(4.71, F + 0.45 + 1.03, 0.68, 0.05, 2.06, 1.12, SV).box(5.0, F + 2.72, 0.6, 0.86, 0.12, 1.95, BET).box(5.02, F + 2.81, 0.6, 0.92, 0.05, 2.02, CER); { const y0 = F + 2.84, y1 = F + 3.06, A = [4.72, y1, -0.35], B = [4.72, y1, 1.5], C = [5.44, y0, 1.6], D = [5.44, y0, -0.4]; b.quad(A, B, C, D, CER); b.tri(B, [4.72, y0, 1.6], C, CER); b.tri(A, D, [4.72, y0, -0.4], CER); }
  for (let i = 0; i < 3; i++) b.box(4.72 + (1.05 - i * 0.32) / 2, F + 0.075 + i * 0.15, 0.68, 1.05 - i * 0.32, 0.15, 1.42 - i * 0.05, i % 2 ? 0x8b867a : BET);
  for (const z of [-0.08, 1.44]) { const P = (k, h) => [4.76 + k * 1.0, F + 0.45 * (1 - k) + h, z]; b.rod(P(0, 1.0), P(1, 0.92), 0.02, 0xa0483f).rod(P(0, 0.12), P(1, 0.1), 0.015, 0xa0483f); for (let i = 0; i <= 8; i++) b.rod(P(i / 8, 0), P(i / 8, 1 - i * 0.01), i % 8 ? 0.009 : 0.02, 0xa0483f, 4); }
  G.add(obraz(2.75, 1.45, 1024, Math.PI / 2, 4.712, F + 1.15, 3.02, graffiti));
  // odkvapová rúra na rohu čakárne a na zadnej stene
  for (const [x, z] of [[4.62, -4.42], [-18.2, 4.7], [-8.5, 4.7]]) b.rod([x, F, z], [x, STR, z], 0.045, 0x3d3f40, 8);
  // --- okná a dvere (nz = strana, kam pozerajú)
  const okno = (x, z, nz, w = 1.2, h = 1.15, y = F + 1.95, zad = 0) => { b.box(x, y, z + nz * 0.02, w + 0.14, h + 0.14, 0.07, 0xd9d4c6).box(x, y, z + nz * 0.045, w, h, 0.05, zad ? SV : 0x222c33).box(x, y - h / 2 - 0.1, z + nz * 0.07, w + 0.24, 0.05, 0.16, CER); if (!zad) b.box(x, y, z + nz * 0.07, 0.05, h, 0.03, 0xd9d4c6).box(x, y + h * 0.18, z + nz * 0.07, w, 0.04, 0.03, 0xd9d4c6); };
  const dvere = (x, z, nz, col = 0x6b3a2c) => b.box(x, F + 1.04, z + nz * 0.02, 1.12, 2.12, 0.08, 0xd9d4c6).box(x, F + 1.02, z + nz * 0.05, 0.96, 2.02, 0.06, col).box(x + 0.36, F + 1.02, z + nz * 0.1, 0.04, 0.16, 0.05, 0xb9bcc0);
  okno(-3.4, -1.7, -1); dvere(-5.9, -1.7, -1); okno(-8.6, -1.7, -1, 1.2, 1.15, F + 1.95, 1); okno(-11.2, -1.7, -1); dvere(-15.2, -1.7, -1, 0x55605a); okno(-20.1, -3.4, -1, 2.6, 1.3); for (const x of [-25, -28.4, -31.8, -35.2]) okno(x, -1.8, -1);
  for (const x of [-3, -7, -11, -15]) okno(x, 4.6, 1); dvere(-20.4, 4.6, 1); okno(-24.6, 4.6, 1); for (const x of [-30.5, -34, -37.5]) okno(x, 9.5, 1, 1, 0.9, F + 1.85); b.box(-27.37, F + 1.9, 6.6, 0.05, 0.9, 0.45, 0xb9c4c8);
  // --- tehlový pás a lavička v čakárni
  t.kvader(-2.4, -0.42, F, F + 1.2, -1.77, -1.68); for (const x of [-10, -12.9]) { b.box(x, F + 0.46, -2.1, 1.7, 0.05, 0.42, 0x2f3133).box(x, F + 0.78, -1.86, 1.7, 0.36, 0.05, 0x2f3133); for (const s of [-0.7, 0.7]) b.box(x + s, F + 0.23, -2.08, 0.06, 0.46, 0.4, 0x232526); } b.box(2.9, F + 0.46, -0.78, 1.7, 0.05, 0.42, 0x2f3133).box(2.9, F + 0.78, -0.5, 1.7, 0.36, 0.05, 0x2f3133); for (const s of [-0.7, 0.7]) b.box(2.9 + s, F + 0.23, -0.74, 0.06, 0.46, 0.4, 0x232526);
  // --- názov zastávky smerom ku koľaji a svetlá v čakárni
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.5), textMat(nazov, { h: 150 })); m.position.set(-4.75, STR - 0.32, -4.375); m.rotation.y = Math.PI; G.add(m); } for (const x of [1.4, -4.7, -10.8]) svetla.push([x, STR - 0.09, -2.9, 1.2, 0.18]); svetla.push([5.0, F + 2.63, 0.6, 0.25, 0.25]);
  // --- plechový prístrešok na protiľahlom nástupišti
  { const X = -29, Z = -18.2, Y = 0.38, d = 0x3b2422; b.box(X, Y + 1.1, Z - 0.75, 6, 2.1, 0.06, d).box(X, Y + 2.24, Z, 6.3, 0.08, 1.8, 0x5a2a26).box(X, Y + 0.45, Z - 0.5, 5.4, 0.06, 0.38, 0x6d4a2c); for (const s of [-3, 3]) b.box(X + s, Y + 1.1, Z, 0.06, 2.1, 1.5, d); for (const s of [-3, 0, 3]) b.rod([X + s, Y, Z + 0.72], [X + s, Y + 2.2, Z + 0.72], 0.035, TM); }
  return { G, b, o, t, svetla };
}

export const vlachy = {
  nazov: 'Liptovské Vlachy', p: [194747001, 490877774], os: [17.3, -3.5], podlazia: 1, zem: 0.28, // zem = výška terénu okolo budovy nad koľajnicou
  /** obrysy častí budovy: x0, x1, z0, z1 */ casti: [[-17.6, 4.7, -4.4, 4.6], [-22.6, -17.6, -3.4, 4.6], [-37.2, -22.6, -1.8, 4.6], [-40.2, -27.4, 3.3, 9.5]],
  obrys: [[4.7, -4.4], [4.7, 4.6], [-27.4, 4.6], [-27.4, 9.5], [-40.2, 9.5], [-40.2, 3.3], [-37.2, 3.3], [-37.2, -1.8], [-22.6, -1.8], [-22.6, -3.4], [-17.6, -3.4], [-17.6, -4.4]],
  /** spevnená rovina okolo budovy */ plocha: [-42, 26, -4.9, 11.5],
  postav,
};
