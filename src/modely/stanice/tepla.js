// Liptovská Teplá: poschodová budova so štítmi, prízemné krídlo s krytým nástupišťom na drevených stĺpoch, východná prístavba a susedný sklad.
// Pôdorys je z OpenStreetMap, vzhľad podľa troch fotografií (od koľají, od východu a zo dvora). Výšky a štít do dvora sú overené výškovým modelom DMP 1.0 (© ÚGKK SR, CC BY 4.0) a pohľadom z ulice (august 2025).
// Zadná strana skladu a časť dvora za stromami sú odhad.
// Os x = východ pozdĺž koľaje, z = od koľaje na juh (krajná koľaj je na -6,6), y = 0 temeno koľajnice, počiatok je v línii steny pri koľaji.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, obraz } from './spolocne.js';
import { priehrada } from './vlachy.js';
import { zahon } from './zahon.js';

const F = 0.3, OM = 0xe2dcc6, OM2 = 0xd2ccb6, SOK = 0x56645c, HN = 0x5a3826, HT = 0x3d2a20, SK = 0x222c32, TM = 0x43464a, KR = 0x6f6453, KR2 = 0x555c58, BET = 0xa39d90, DLA = 0x958c82, ZL = 0x5f8074, SV = 0xc9cccb;
const EV = F + 8.45, HR = F + 10.55; // odkvap a hrebeň poschodovej časti
const STROM = [-10.2, 11.6, 0.75]; // strom pred stanicou podľa výškového modelu, údaj je aj v data/stanice/liptovska-tepla.json

/** šikmá strešná doska: body v rovine, hrúbka smerom dole */
export function doska(b, P, h, hore, hrana) {
  const u = P[1].map((v, i) => v - P[0][i]), w = P[2].map((v, i) => v - P[0][i]); if (u[2] * w[0] - u[0] * w[2] < 0) P = [...P].reverse(); const D = P.map(([x, y, z]) => [x, y - h, z]);
  for (let i = 1; i < P.length - 1; i++) { b.tri(P[0], P[i], P[i + 1], hore); b.tri(D[0], D[i + 1], D[i], hrana); } for (let i = 0; i < P.length; i++) { const j = (i + 1) % P.length; b.quad(P[i], D[i], D[j], P[j], hrana); }
}
/** valbová strecha nad obdĺžnikom, hrebeň v smere dlhšej strany */
export function valba(b, x0, x1, z0, z1, y, h, c = KR2, e = HN) {
  const s = Math.min(x1 - x0, z1 - z0) / 2, X = x1 - x0 > z1 - z0, A = X ? [x0 + s, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z0 + s], B = X ? [x1 - s, y + h, (z0 + z1) / 2] : [(x0 + x1) / 2, y + h, z1 - s], a = [x0, y, z0], q = [x1, y, z0], d = [x1, y, z1], f = [x0, y, z1];
  if (X) { doska(b, [a, q, B, A], 0.14, c, e); doska(b, [d, f, A, B], 0.14, c, e); doska(b, [f, a, A], 0.14, c, e); doska(b, [q, d, B], 0.14, c, e); } else { doska(b, [a, q, A], 0.14, c, e); doska(b, [d, f, B], 0.14, c, e); doska(b, [f, a, A, B], 0.14, c, e); doska(b, [q, d, B, A], 0.14, c, e); }
}

function postav(nazov, textMat) {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [], PI = Math.PI;
  const sok = (x0, x1, z0, z1, h = 0.62) => b.box((x0 + x1) / 2, F + h / 2 - 0.4, (z0 + z1) / 2, x1 - x0 + 0.08, h + 0.8, z1 - z0 + 0.08, SOK), stena = (x0, x1, z0, z1, top, c = OM) => { sok(x0, x1, z0, z1); o.kvader(x0, x1, F + 0.6, top, z0, z1, c); };
  // kváder na stene: d = strana (N ku koľaji, S dvor, W, E), k = rovina steny, u = poloha pozdĺž nej, v = vysunutie
  const na = (d, k, u, y, v, w, h, hr, c) => (d === 'N' ? b.box(u, y, k - v, w, h, hr, c) : d === 'S' ? b.box(u, y, k + v, w, h, hr, c) : b.box(d === 'W' ? k - v : k + v, y, u, hr, h, w, c));
  const okno = (d, k, u, y, w = 1.05, h = 1.35, mreza = 0) => { na(d, k, u, y, 0.02, w + 0.16, h + 0.16, 0.08, HN); na(d, k, u, y, 0.045, w, h, 0.06, SK); na(d, k, u, y, 0.07, 0.07, h, 0.04, HN); na(d, k, u, y + h * 0.17, 0.07, w, 0.06, 0.04, HN); na(d, k, u, y - h / 2 - 0.11, 0.08, w + 0.24, 0.05, 0.18, SOK); if (mreza) { for (let i = 0; i <= 8; i++) na(d, k, u - w / 2 + w * i / 8, y, 0.13, 0.02, h + 0.1, 0.02, 0x2b2a29); for (const e of [-0.4, 0, 0.4]) na(d, k, u, y + h * e, 0.13, w + 0.1, 0.03, 0.02, 0x2b2a29); } };
  const dvere = (d, k, u, w = 1, sklo = 1, c = HN) => { na(d, k, u, F + 1.08, 0.02, w + 0.16, 2.2, 0.08, HT); na(d, k, u, F + 1.05, 0.05, w, 2.1, 0.06, c); if (sklo) for (const e of w > 1.2 ? [-w / 4, w / 4] : [0]) na(d, k, u + e, F + 1.42, 0.085, (w > 1.2 ? w / 2 : w) - 0.26, 1.05, 0.02, SK); na(d, k, u + w * 0.36, F + 1, 0.1, 0.05, 0.16, 0.05, SV); };
  const zvod = (x, z, y1, c = 0x6f8790) => b.rod([x, F, z], [x, y1, z], 0.055, c, 8), tabula = (w, h, sm, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(nazov.toUpperCase(), { bg: '#1b3f94', fg: '#ffffff', w: 1024, h: Math.round(1024 * h / w) })); m.position.set(x, y, z); m.rotation.y = sm; G.add(m); };

  // --- poschodová časť so štítmi ku koľaji a do dvora
  stena(-1.8, 6.2, 0, 11.1, EV); { const s = new THREE.Shape([[-1.8, EV], [6.2, EV], [2.2, HR - 0.1]].map((p) => new THREE.Vector2(...p))), g = new THREE.ExtrudeGeometry(s, { depth: 11.1, bevelEnabled: false }); o.geo(g, OM); o.u.push(...[...(g.index ? g.toNonIndexed() : g).attributes.uv.array].map((v) => v / 1.1)); }
  { const sk = (HR - EV) / 4, z0 = -0.8, z1 = 11.9, y = EV - sk * 0.75 + 0.16; for (const s of [-1, 1]) { const X = 2.2 + s * 4.75; doska(b, [[2.2, HR + 0.16, z0], [2.2, HR + 0.16, z1], [X, y, z1], [X, y, z0]], 0.13, KR2, HN); b.rod([X + s * 0.06, y - 0.06, z0], [X + s * 0.06, y - 0.06, z1], 0.07, 0x6f8790, 6); for (const [z, q] of [[-0.4, 1], [11.5, 1]]) for (const k of [0.35, 2.3, 4.1]) b.box(2.2 + s * k, HR - sk * k - 0.06, z, 0.12, 0.16, 0.75, HN); for (let z = 0.8; z < 11; z += 1.15) b.box(2.2 + s * 4.35, y + 0.02, z, 0.8, 0.12, 0.1, HN); } }
  for (const x of [-0.1, 4.5]) okno('N', 0, x, F + 6, 1.45, 1.8); b.box(2.2, F + 4.75, -0.03, 8.02, 0.34, 0.06, ZL).box(-1.83, F + 4.75, 0.6, 0.06, 0.34, 1.2, ZL);
  okno('W', -1.8, 5.7, F + 6, 1, 2); okno('W', -1.8, 5.7, F + 1.85, 0.8, 1.5); dvere('W', -1.8, 9.1, 0.8, 0, HT); okno('E', 6.2, 3, F + 6, 0.8, 1.4); tabula(4.7, 0.62, -PI / 2, -1.9, F + 4.7, 3); b.box(-1.84, F + 4.7, 3, 0.1, 0.72, 4.84, 0x33383c);
  // dvorový štít: vysoké okno s oblým balkónom, svietidlá, tabuľa
  na('S', 11.1, 1.2, F + 5.4, 0.02, 0.98, 2.5, 0.08, HN); na('S', 11.1, 1.2, F + 5.4, 0.045, 0.8, 2.34, 0.06, SK); for (const y of [4.7, 5.3, 5.9]) na('S', 11.1, 1.2, F + y, 0.075, 0.8, 0.05, 0.04, HN);
  { const N = 14, P = (i, r, y) => { const a = PI * i / N; return [1.2 - Math.cos(a) * r * 1.25, y, 11.1 + Math.sin(a) * r * 0.85]; }, y = F + 3.95; for (let i = 0; i < N; i++) { b.tri([1.2, y, 11.1], P(i, 1, y), P(i + 1, 1, y), 0xd9d5c6); b.quad(P(i, 1, y), P(i, 0.96, y - 0.14), P(i + 1, 0.96, y - 0.14), P(i + 1, 1, y), 0xd9d5c6); b.quad(P(i, 0.96, y - 0.14), P(i, 0.35, y - 0.42), P(i + 1, 0.35, y - 0.42), P(i + 1, 0.96, y - 0.14), 0xc9c4b2); for (let k = 0; k < 5; k++) b.rod(P(i, 0.95 + k * 0.022, y + 0.16 + k * 0.17), P(i + 1, 0.95 + k * 0.022, y + 0.16 + k * 0.17), 0.013, 0x6a6350, 4); } for (const i of [1, 4, 7, 10, 13]) b.rod(P(i, 0.95, y), P(i, 1.04, y + 0.86), 0.015, 0x6a6350, 4); }
  b.box(2.45, F + 7.5, 11.2, 0.72, 0.72, 0.2, 0xe9ebec); G.add(obraz(0.6, 0.6, 128, 0, 2.45, F + 7.5, 11.31, tabulka)); svetla.push([2.45, F + 7.15, 11.22, 0.5, 0.1]);
  const lampa = (x, z, dx, dz) => { b.rod([x, F + 3.83, z], [x + dx * 0.3, F + 3.95, z + dz * 0.3], 0.02, 0xd8d8d2, 5); b.box(x + dx * 0.3, F + 3.77, z + dz * 0.3, 0.22, 0.26, 0.22, 0xe4e3db); svetla.push([x + dx * 0.3, F + 3.62, z + dz * 0.3, 0.16, 0.16]); }; lampa(-1.45, 11.12, 0, 1); lampa(5.85, 11.12, 0, 1); lampa(-1.82, 10.7, -1, 0);
  t.kvader(-1.9, 6.3, -0.5, F + 0.1, 11.1, 11.55); zvod(-1.95, 11.2, EV - 0.4); zvod(6.35, 11.2, EV - 0.4, SV); zvod(-1.95, 0.15, EV - 0.4);

  // --- prízemné krídlo, výklenok so vchodom a východná prístavba
  stena(6.2, 20.2, 0, 6.35, F + 3.4); o.kvader(6.2, 20.2, F + 2.9, F + 4, 0, 2.4, OM); stena(20.2, 24.55, 2.4, 6.35, F + 3.4); o.kvader(20.2, 24.55, F + 2.9, F + 4, 2.4, 3, OM); stena(24.55, 28.6, -3.38, 6.35, F + 3.2, OM2); o.kvader(24.55, 28.6, F + 2.9, F + 3.7, -1.4, 3.6, OM2); stena(28.6, 34.7, -2.5, 3.3, F + 3.25, OM2);
  { const zr = 1.2, yr = F + 4.5, sf = 1.3 / 4.95, Y = (z) => yr - (zr - z) * sf, ye = F + 3.55; doska(b, [[-2.15, Y(0), 0], [6.2, Y(0), 0], [6.2, Y(-3.75), -3.75], [-2.15, Y(-3.75), -3.75]], 0.12, KR, HN); doska(b, [[6.2, yr, zr], [28.75, yr, zr], [28.75, Y(-3.75), -3.75], [6.2, Y(-3.75), -3.75]], 0.12, KR, HN); doska(b, [[6.2, yr, zr], [28.75, yr, zr], [28.75, ye, 6.95], [6.2, ye, 6.95]], 0.12, KR2, HN);
    const y3 = Y(-3.1), xr = 30.9, xe = 35.3; doska(b, [[28.75, yr, zr], [xr, yr, zr], [xe, y3, -3.1], [28.75, y3, -3.1]], 0.12, KR2, HN); doska(b, [[28.75, yr, zr], [xr, yr, zr], [xe, y3, 3.95], [28.75, y3, 3.95]], 0.12, KR2, HN); doska(b, [[xr, yr, zr], [xe, y3, -3.1], [xe, y3, 3.95]], 0.12, KR2, HN);
    b.rod([-2.15, Y(-3.75) - 0.08, -3.82], [28.75, Y(-3.75) - 0.08, -3.82], 0.06, TM, 6).rod([28.75, y3 - 0.08, -3.17], [xe, y3 - 0.08, -3.17], 0.06, TM, 6).rod([6.2, ye - 0.08, 7.02], [28.75, ye - 0.08, 7.02], 0.06, TM, 6);
    for (let x = -1.6; x < 28.6; x += 0.9) b.rod([x, Y(-0.4) - 0.2, -0.4], [x, Y(-3.6) - 0.2, -3.6], 0.045, HN, 4); // krokvy pod strechou
    for (const x of [11.0, 14.6]) b.rod([x, Y(-1.9), -1.9], [x, F + 4.8, -2.1], 0.035, TM); b.box(12.8, F + 4.5, -2.12, 4.7, 0.76, 0.06, SV); tabula(4.6, 0.66, PI, 12.8, F + 4.5, -2.17); o.kvader(17.6, 18.2, F + 3.9, F + 4.95, 1.5, 2.1, OM2); b.box(17.9, F + 5, 1.8, 0.75, 0.1, 0.75, BET); }
  // stĺpy krytého nástupišťa s vzperami, nosník, bočná presklená stena a mreža pri poschodovej časti
  const ST = [-1.7, 2.65, 7.05, 11.4, 15.75, 20.1]; for (const x of ST) { b.box(x, F + 1.47, -3.35, 0.17, 2.94, 0.17, HT).box(x, F + 0.06, -3.35, 0.3, 0.12, 0.3, BET); for (const s of [-1, 1]) if (x + s * 0.7 > -1.9) b.rod([x, F + 2.35, -3.35], [x + s * 0.6, F + 2.91, -3.35], 0.045, HT, 4); } b.box(11.4, F + 3, -3.35, 26.3, 0.18, 0.16, HT);
  b.box(-1.82, F + 0.5, -1.7, 0.08, 1, 3.3, 0x6e665a).box(-1.82, F + 1.95, -1.7, 0.04, 1.8, 3.3, 0x5d6157); for (const z of [-3.3, -2.2, -1.1, -0.05]) b.box(-1.82, F + 1.45, z, 0.1, 2.9, 0.08, HT); b.rod([-1.78, F, -3.62], [-1.78, F + 2.7, -3.62], 0.065, 0xe6e6e0, 8);
  for (let x = -1.55; x < 2.6; x += 0.2) b.rod([x, F, -3.32], [x, F + 2.65, -3.32], 0.011, 0xd9d2b8, 4); for (let y = 0.1; y < 2.7; y += 0.32) b.rod([-1.6, F + y, -3.32], [2.6, F + y, -3.32], 0.011, 0xd9d2b8, 4); b.box(1.3, F + 0.45, -3.62, 1.5, 0.75, 0.34, 0xc8741f); b.box(1.3, F + 0.83, -3.62, 1.42, 0.02, 0.27, 0x3f3125); zahon(b, 0.62, 1.98, -3.74, -3.5, F + 0.83, { sem: 31, hust: 26, vys: 0.8 });
  // stena pod strechou: okná, dvere, vývesky, lavičky
  dvere('N', 0, 3.4, 1, 1); okno('N', 0, 0.6, F + 1.65, 1.3, 1.3, 1); okno('N', 0, 5.3, F + 1.7, 1.25, 1.4); dvere('N', 0, 7.6, 1.5); okno('N', 0, 10, F + 1.7, 1.1, 1.4); okno('N', 0, 12.7, F + 1.7, 1.1, 1.4); dvere('N', 0, 14.6, 1.5); okno('N', 0, 16.7, F + 1.7, 1.1, 1.4); okno('N', 0, 18.9, F + 1.7, 0.95, 1.4); dvere('N', 2.4, 21.6, 1.1, 0); okno('N', 2.4, 23.4, F + 1.7, 0.9, 1.2);
  for (const [x, c] of [[4.35, 0xe8e6da], [8.8, 0xd9c34a], [11.35, 0xe8e6da]]) { na('N', 0, x, F + 1.7, 0.03, 0.72, 0.95, 0.05, 0x4d5357); na('N', 0, x, F + 1.7, 0.06, 0.62, 0.84, 0.02, c); }
  for (const x of [5.2, 9.4, 12.2, 14.1, 17.2, 19.1]) { b.box(x, F + 0.45, -0.62, 1.7, 0.04, 0.42, 0x777d80).box(x, F + 0.76, -0.4, 1.7, 0.42, 0.04, 0x777d80, 0, 0.12); for (const s of [-0.7, 0.7]) b.box(x + s, F + 0.22, -0.6, 0.05, 0.44, 0.38, 0x4c5154); } for (const x of [1.5, 9.2, 13.6, 18]) { b.box(x, F + 2.86, -1.8, 0.24, 0.09, 1.1, 0xe6e6de); svetla.push([x, F + 2.79, -1.8, 0.2, 1]); }
  // prístavba: zamrežované okná ku koľaji, názov a dvere na východe, odkvapové rúry
  okno('N', -3.38, 26.5, F + 1.7, 0.95, 1.35, 1); for (const x of [30.1, 33.2]) okno('N', -2.5, x, F + 1.7, 0.95, 1.35, 1); zvod(24.72, -3.5, F + 2.85); zvod(28.45, -3.5, F + 2.85); zvod(34.6, -2.62, F + 2.9);
  b.box(34.74, F + 2.42, 0.35, 0.07, 0.86, 5.5, SV); tabula(5.4, 0.78, PI / 2, 34.79, F + 2.42, 0.35); dvere('E', 34.7, 2.05, 1, 0, HT); for (let i = 0; i < 7; i++) na('E', 34.7, 1.6 + i * 0.15, F + 1.05, 0.14, 0.02, 2, 0.02, 0x2b2a29); na('E', 34.7, 3, F + 1.4, 0.06, 0.3, 0.4, 0.1, 0xc9b27a);
  // dvorová strana
  dvere('S', 6.35, 7.15, 1.5); for (const x of [9.6, 10.9, 14, 15.3, 18.6, 22, 25.8]) okno('S', 6.35, x, F + 1.65, 0.85, 1.35); okno('E', 28.6, 5, F + 1.7, 0.8, 1.2); okno('S', 3.3, 31.6, F + 1.7, 1, 1.2, 1); na('S', 6.35, 8.35, F + 2.35, 0.03, 0.3, 0.14, 0.03, 0x33383b); zvod(28.7, 6.5, F + 2.9, SV);

  // --- dláždené nástupište pri budove s výstražným pásom, betónové hrany, záhradky a plot
  b.box(22.4, F - 0.6, 1.2, 4.4, 1.2, 2.5, DLA);
  b.box(16, F - 0.6, -2.45, 60, 1.2, 4.9, DLA).box(16, F - 0.58, -4.86, 60, 1.2, 0.26, 0xb7b1a3); for (let i = 0; i < 46; i++) b.box(-1.5 + i * 0.6, F + 0.004, -3.78, 0.3, 0.012, 0.16, i % 2 ? 0xd9b92a : 0x34332f); for (let x = -13; x < 46; x += 2) b.box(x, F + 0.003, -2.45, 0.03, 0.01, 4.6, 0x7f776d);
  { const z = -2.05; for (let i = 0; i <= 4; i++) { const x = 34.95 + i * 2.3; b.box(x, F + 0.62, z, 0.34, 1.24, 0.34, 0xa89f8f).box(x, F + 1.27, z, 0.42, 0.08, 0.42, 0xbab2a2); if (i === 4) break; b.box(x + 1.15, F + 0.2, z, 2, 0.4, 0.22, 0x9d9484); for (const h of [0.5, 1.12]) b.rod([x + 0.15, F + h, z], [x + 2.15, F + h, z], 0.018, 0x2f3133, 4); for (let k = 1; k < 14; k++) b.rod([x + 0.15 + k * 0.143, F + 0.45, z], [x + 0.15 + k * 0.143, F + 1.18, z], 0.009, 0x2f3133, 3); } }
  for (const [x0, x1, z0, z1] of [[-7.2, -3.4, 0.6, 6.6], [-3.6, -2.05, 9.3, 11.9]]) { b.box((x0 + x1) / 2, F + 0.12, (z0 + z1) / 2, x1 - x0, 0.6, z1 - z0, 0x8a5a4a).box((x0 + x1) / 2, F + 0.41, (z0 + z1) / 2, x1 - x0 - 0.4, 0.06, z1 - z0 - 0.4, 0x3f3125); zahon(b, x0 + 0.25, x1 - 0.25, z0 + 0.25, z1 - 0.25, F + 0.44, { sem: x0 < -5 ? 7 : 19 }); }
  { const [x, z, a] = STROM; for (const e of [-1, 1]) b.box(x, F + 0.02, z + e * a, 2 * a + 0.12, 0.2, 0.12, BET).box(x + e * a, F + 0.02, z, 0.12, 0.2, 2 * a, BET); b.box(x, F + 0.01, z, 2 * a, 0.12, 2 * a, 0x4a3b2c); } // obruba okolo stromu na ploche je odhad
  b.rod([-2.6, F, -0.6], [-2.6, F + 0.9, -0.6], 0.29, 0x2f66b0, 12); b.box(-3.4, F + 0.45, -0.5, 0.5, 0.9, 0.5, 0xe9eaea);
  for (let x = 22; x < 43; x += 0.62) b.box(x, F + 1, 13.6 - (x - 22) * 0.04, 0.46, 2, 0.05, (x * 50 | 0) % 3 ? 0x23482f : 0x2c5638); for (const h of [0.4, 1.6]) b.box(32.4, F + h, 13.26, 21, 0.09, 0.05, 0x1d3a27, 0.04);

  // --- susedný sklad s garážami a vyšším zadným traktom
  stena(44.7, 72.3, -1.3, 12.4, F + 4.1); valba(b, 44, 73, -2.1, 13.1, F + 4.1, 1.95); stena(44.6, 59.1, 12.4, 27.7, F + 7.4); valba(b, 43.9, 59.8, 11.7, 28.4, F + 7.4, 1.65); o.kvader(49.4, 50.6, F + 6, F + 9.6, 12.6, 13.8, OM2); b.box(50, F + 9.65, 13.2, 1.4, 0.12, 1.4, BET);
  for (let i = 0; i < 4; i++) { const x = 50.6 + i * 4.4; na('N', -1.3, x, F + 1.45, 0.02, 2.9, 2.9, 0.05, 0x3a3f3e); na('N', -1.3, x, F + 1.35, 0.05, 2.6, 2.7, 0.05, i % 2 ? 0x2f6b48 : 0x8a918f); na('N', -1.3, x, F + 1.35, 0.08, 0.04, 2.7, 0.02, 0x2a2e2d); b.box(x + 2.2, F + 1.6, -1.42, 0.36, 3.2, 0.24, OM); } okno('N', -1.3, 46.9, F + 1.8, 1.1, 1.2, 1); na('N', -1.3, 69.8, F + 1.2, 0.04, 1.6, 2.4, 0.06, 0x2f6b48); for (const x of [45, 58.5, 72]) zvod(x, -1.45, F + 3.4);
  for (const z of [15.5, 19, 22.5, 26]) { okno('W', 44.6, z, F + 1.7, 1, 1.2); okno('W', 44.6, z, F + 5.4, 1, 1); okno('E', 59.1, z, F + 5.4, 1, 1); } for (const x of [47.5, 51.8, 56]) { okno('S', 27.7, x, F + 1.7, 1.1, 1.2); okno('S', 27.7, x, F + 5.4, 1.1, 1); } for (const x of [62, 65.5, 69]) okno('S', 12.4, x, F + 1.8, 1.2, 1.1);

  // --- priehradové a pruhované stožiare, lampy
  priehrada(b, 40.4, -3.4, F, 9.6); priehrada(b, -24, -3.2, -0.3, 11.3);
  { const x = 31.3, z = -4.3; b.rod([x, -0.4, z], [x, 9, z], 0.13, 0x3a322d, 10); for (let i = 0; i < 8; i++) b.rod([x, F + 0.9 + i * 0.17, z], [x, F + 1.07 + i * 0.17, z], 0.137, i % 2 ? 0x1b1c1d : 0xf0c31a, 10); }
  priehrada(b, -12, -29, -0.55, 10);
  // vysoké lampy s ohnutým koncom a zvonovým tienidlom, spodok natretý na bielo; k = kam svietia
  const lampy = []; for (const [x, z, y, k] of [[43.6, -4.1, 0.3, -1], [-10.5, -4.1, 0.3, -1], [-16, 9, 0, -1], [-38, -28.6, -0.7, 1], [6, -28.6, -0.7, 1], [52, -28.6, -0.6, 1]]) {
    const H = y + 8.2, C = 0x6d7274, P = (a) => [x, H + Math.sin(a) * 0.5, z + k * (0.5 - Math.cos(a) * 0.5)]; b.box(x, y - 0.55, z, 0.5, 1.2, 0.5, BET).rod([x, y, z], [x, y + 2.1, z], 0.085, 0xdedfda, 10).rod([x, y + 2.1, z], [x, H, z], 0.06, C, 8);
    for (let i = 0; i < 7; i++) b.rod(P(PI * i / 7), P(PI * (i + 1) / 7), 0.04, C, 6); const X = z + k; b.rod([x, H, X], [x, H - 0.22, X], 0.07, 0x4a4d4c, 8); for (const [h, r] of [[0.3, 0.11], [0.4, 0.16], [0.5, 0.21]]) b.rod([x, H - h + 0.1, X], [x, H - h, X], r, 0x4a4d4c, 12); svetla.push([x, H - 0.53, X, 0.28, 0.28]); lampy.push([x, H - 0.55, X]); }
  // betónové zábrany s výstražným pruhom medzi parkoviskom a koľajou
  for (let x = -16.5; x > -40; x -= 3.7) { if (Math.abs(x + 24) < 2) continue; for (const e of [-0.52, 0.52]) { b.box(x + e, -0.55, -4.15, 1, 0.9, 0.36, 0xa7a294); for (let i = 0; i < 5; i++) b.box(x + e - 0.4 + i * 0.2, -0.17, -4.15, 0.2, 0.15, 0.38, (i + (e > 0)) % 2 ? 0xe2c42e : 0x3b3a36); } }
  return { G, b, o, t, svetla, lampy };
}
/** svetelná tabuľa nad balkónom */
function tabulka(g, w, h) { // modrý okrídlený znak a pod ním skratka, ako na budove
  g.fillStyle = '#f3f5f7'; g.fillRect(0, 0, w, h); g.fillStyle = '#24509b'; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo(w * 0.2, h * (0.2 + i * 0.1)); g.lineTo(w * 0.56, h * (0.36 + i * 0.05)); g.lineTo(w * 0.56, h * (0.42 + i * 0.05)); g.closePath(); g.fill(); }
  g.beginPath(); g.arc(w * 0.66, h * 0.42, w * 0.12, 0, 7); g.fill(); g.fillStyle = '#f3f5f7'; g.beginPath(); g.arc(w * 0.66, h * 0.42, w * 0.05, 0, 7); g.fill(); g.fillStyle = '#24509b'; g.font = `bold ${h * 0.24}px Arial`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ŽSR', w / 2, h * 0.76); }

export const tepla = {
  nazov: 'Liptovská Teplá', p: [194166431, 490995803], os: [0.97822, -0.20758], podlazia: 2, zem: 0.28,
  /** pri koľaji aj s presahom strechy, aby v nej nestál stĺp trakcie */ casti: [[-1.8, 6.2, -3.85, 11.1], [6.2, 24.55, -3.85, 6.35], [24.55, 28.6, -3.85, 6.35], [28.6, 34.7, -2.5, 3.3], [44.7, 72.3, -1.3, 12.4], [44.6, 59.1, 12.4, 27.7]],
  obrys: [[-1.8, -3.4], [28.6, -3.4], [28.6, -2.5], [34.7, -2.5], [34.7, 3.3], [28.6, 3.3], [28.6, 6.35], [6.2, 6.35], [6.2, 11.1], [-1.8, 11.1]],
  plocha: [-14, 74, -4.9, 14], plochy: [[43, 61, 14, 29, 0.28], [-14, 24, 14, 20, 0.28]],
  /** ostrovné nástupištia: farby podľa fotografie, bez lámp a lavičiek */ perony: { dlazba: 0x8a7565, hrana: 0xa29b8c, bok: 0x857f72 },
  /** nástupište pri budove a jeho výška */ dlazba: [-14, 46, -4.99, 0, 0.3],
  postav,
};
