// Vodná elektráreň Bešeňová. Pôdorys, výška hladín a hrádze sú z mapy; vzhľad je zatiaľ odhad, spresní sa podľa fotografií.
// Os x = pozdĺž hrádze na severovýchod, z = proti prúdu k nádrži a trati (koľaj je na +25), y = 0 temeno koľajnice. Hladina nádrže −6,1, odpadový kanál −17,8.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const BET = 0xa8a499, BET2 = 0x938f85, TM = 0x4a4c4b, OM = 0xe6e0d0, OC = 0x8b9499, ZL = 0xd9a520, SK = 0x33434d, VODA = 0x1f3f49;

function postav() {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.6), t = new Mur(0.62), svetla = [];
  const kv = (x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
  const zabr = (P, c = OC) => { for (let i = 1; i < P.length; i++) { const [x0, y0, z0] = P[i - 1], [x1, y1, z1] = P[i], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 2)); for (const h of [0.55, 1.05]) b.rod([x0, y0 + h, z0], [x1, y1 + h, z1], 0.028, c, 5); for (let k = 0; k <= n; k++) { const e = k / n; b.rod([x0 + (x1 - x0) * e, y0 + (y1 - y0) * e, z0 + (z1 - z0) * e], [x0 + (x1 - x0) * e, y0 + (y1 - y0) * e + 1.05, z0 + (z1 - z0) * e], 0.028, c, 5); } } };
  // --- spodná stavba: vtokový objekt s korunou na úrovni hrádze, blok strojovne, výtoky do kanála
  kv(-17.3, 11, -14, -0.45, 6, 20.3, BET); kv(-15.6, 9, -20, -8.2, -10.3, 6, BET); kv(-17.6, 11.3, -0.45, -0.2, 5.8, 20.5, BET2);
  for (const x of [-9.8, 3.2]) { kv(x - 4, x + 4, -19.6, -14.6, -10.36, -10.2, 0x15191b); kv(x - 4.4, x + 4.4, -14.6, -14.2, -10.9, -10.2, BET2); } for (const x of [-15.2, -3.3, 8.6]) kv(x - 0.9, x + 0.9, -20, -8.2, -13.6, -10.2, BET); // piliere medzi výtokmi
  kv(-16.1, 9.5, -8.4, -8.0, -13.8, -7.8, BET2); zabr([[-16, -8, -13.7], [9.4, -8, -13.7]]); for (const x of [-9.8, 3.2]) { kv(x - 3.8, x + 3.8, -8, -7.55, -13.2, -12.5, 0x5b6a70); b.box(x, -7.1, -12.8, 1.3, 0.9, 0.7, ZL); } // plošina s hradením
  // --- strojovňa: hala s pásom okien a plochou strechou
  o.kvader(-15.5, 8.9, -8.2, 2.6, -7.8, 6.2, OM); kv(-15.8, 9.2, 2.6, 3.0, -8.1, 6.5, BET2); kv(-15.6, 9, 3.0, 3.1, -7.9, 6.3, TM);
  for (let i = 0; i < 7; i++) { const x = -13.8 + i * 3.5; kv(x - 0.2 - 1.55, x - 1.35, -8.2, 2.6, -8.05, -7.75, BET); kv(x - 1.2, x + 1.5, -5.6, 1.4, -7.9, -7.78, SK); for (let k = 1; k < 5; k++) kv(x - 1.2, x + 1.5, -5.6 + k * 1.4 - 0.04, -5.6 + k * 1.4 + 0.04, -7.94, -7.78, 0xd9dcd6); kv(x + 0.11, x + 0.19, -5.6, 1.4, -7.94, -7.78, 0xd9dcd6); } kv(8.7, 9.0, -8.2, 2.6, -8.05, -7.75, BET);
  for (let i = 0; i < 6; i++) kv(-13.8 + i * 3.9, -11.4 + i * 3.9, 0.7, 1.9, 6.18, 6.28, SK); kv(-15.62, -15.48, -8, -3.6, -3, 1, 0x5f7480); // okná nad korunou a montážne vráta
  for (const x of [-11, -3.3, 4.4]) { b.rod([x, 3, -1], [x, 3.7, -1], 0.35, OC, 10); b.box(x, 3.8, -1, 0.95, 0.12, 0.95, OC); }
  // --- prevádzková prístavba
  o.kvader(8.9, 19, -14, -1.4, -12.1, 4.4, 0xd8cfba); kv(8.7, 19.3, -1.4, -1.0, -12.4, 4.7, BET2); kv(8.9, 19.1, -1, -0.9, -12.2, 4.5, TM);
  for (const y of [-9.6, -6.6, -3.6]) { for (let i = 0; i < 4; i++) { const x = 10.4 + i * 2.35; kv(x - 0.75, x + 0.75, y, y + 1.5, -12.2, -12.08, 0xe9e7df); kv(x - 0.65, x + 0.65, y + 0.1, y + 1.4, -12.24, -12.08, SK); } for (let i = 0; i < 6; i++) { const z = -10.4 + i * 2.6; kv(18.98, 19.1, y, y + 1.5, z - 0.75, z + 0.75, 0xe9e7df); kv(18.98, 19.14, y + 0.1, y + 1.4, z - 0.65, z + 0.65, SK); } }
  // --- vtok: hladina pred hrablicami, hrablice, portálový žeriav na koľajniciach, zábradlie
  kv(-13.5, 8.5, -6.3, -6.1, 20.2, 24.5, VODA); for (const x of [-8.6, 3.4]) { kv(x - 3.6, x + 3.6, -12, -0.45, 20.28, 20.42, 0x1a2022); for (let i = 0; i <= 24; i++) b.box(x - 3.6 + i * 0.3, -3.4, 20.5, 0.05, 6, 0.1, 0x5a6468); }
  for (const z of [9.5, 17.5]) kv(-17, 10.8, -0.2, -0.08, z - 0.06, z + 0.06, 0x6b5d52); { const X = -6; for (const z of [9.5, 17.5]) for (const s of [-1.7, 1.7]) { b.rod([X + s, 0.1, z], [X + s * 0.75, 5.6, z], 0.16, ZL, 8); b.box(X + s, 0.1, z, 0.9, 0.4, 0.3, TM); } for (const s of [-1.28, 1.28]) kv(X + s - 0.2, X + s + 0.2, 5.5, 6.1, 8.8, 20.9, ZL); b.box(X, 6.5, 14, 2.4, 0.9, 2, 0xc9cdca); b.box(X + 2.1, 4.6, 10.6, 1.5, 1.8, 1.6, ZL).box(X + 2.1, 4.8, 10.6, 1.54, 0.9, 1.3, SK); b.rod([X, 6, 14], [X, 2.6, 14], 0.03, 0x222222, 4); }
  zabr([[-17.5, -0.2, 6.6], [-17.5, -0.2, 20.4], [11.2, -0.2, 20.4], [11.2, -0.2, 6]]);
  // --- oporné múry odpadového kanála podľa mapy
  const mur = (P) => { for (let i = 1; i < P.length; i++) { const [x0, z0, h0] = P[i - 1], [x1, z1, h1] = P[i], L = Math.hypot(x1 - x0, z1 - z0), nx = -(z1 - z0) / L * 0.4, nz = (x1 - x0) / L * 0.4; const A = [x0 - nx, 0, z0 - nz], B = [x1 - nx, 0, z1 - nz], C = [x1 + nx, 0, z1 + nz], D = [x0 + nx, 0, z0 + nz], y = (p, h) => [p[0], h, p[2]]; b.quad(y(B, -20), y(A, -20), y(A, h0), y(B, h1), BET); b.quad(y(D, -20), y(C, -20), y(C, h1), y(D, h0), BET); b.quad(y(A, h0), y(D, h0), y(C, h1), y(B, h1), BET2); b.quad(y(C, -20), y(B, -20), y(B, h1), y(C, h1), BET); } zabr(P.map(([x, z, h]) => [x, h, z])); };
  mur([[-28, -51, -13.2], [-17, -40.9, -12.4], [-14.9, -10.3, -8.4]]); mur([[11.2, -12.4, -9.5], [10.6, -41.5, -13.2]]);
  // --- rozvodňa vedľa kanála
  o.kvader(30, 48.6, -15, -5.6, -35.6, -21, 0xdcd4c2); kv(29.6, 49, -5.6, -5.2, -36, -20.6, BET2); kv(29.8, 48.8, -5.2, -5.1, -35.8, -20.8, TM); o.kvader(21.2, 30, -15, -8, -26.1, -19.7, 0xd2c9b5); kv(20.9, 30.2, -8, -7.7, -26.4, -19.4, BET2);
  for (let i = 0; i < 5; i++) { const x = 32 + i * 3.6; kv(x - 1, x + 1, -8.4, -7, -35.72, -35.56, SK); kv(x - 1.2, x + 1.2, -12, -9.2, -21.04, -20.9, i % 2 ? 0x7f8b90 : 0x6d7a80); } for (let i = 0; i < 4; i++) kv(29.9, 30.02, -8.4, -7, -34 + i * 3 - 0.9, -34 + i * 3 + 0.9, SK);
  for (const [x, z] of [[-16.6, 12], [10.3, 12], [-15, -13], [8.4, -13]]) { const y = z > 0 ? -0.2 : -8; b.rod([x, y, z], [x, y + 5, z], 0.06, OC, 8); b.box(x, y + 5.05, z, 0.8, 0.1, 0.3, 0x3a4044); svetla.push([x, y + 4.97, z, 0.6, 0.24]); }
  return { G, b, o, t, svetla };
}

const P0 = [194472700, 490969400], OS = [0.62, -0.785], KX = 72950, KY = 111200;
/** bod v osiach stavby na zemepisné súradnice */
const geo = (u, v) => { const L = Math.hypot(...OS), a = OS[0] / L, c = OS[1] / L; return [Math.round(P0[0] + (u * a - v * c) / KX * 1e7), Math.round(P0[1] - (u * c + v * a) / KY * 1e7)]; };
export const besenova = {
  nazov: 'Vodná elektráreň Bešeňová', druh: 'vodná elektráreň', p: P0, os: OS, podlazia: 1, dosah: 90,
  casti: [[-17.4, 11.1, -13.8, 20.4], [8.9, 19.1, -12.2, 4.5], [30, 48.6, -35.6, -21], [21.2, 30, -26.1, -19.7]],
  obrys: [[-17.4, 20.4], [-17.4, 5.9], [-15.6, 5.9], [-15.6, -13.8], [8.9, -13.8], [8.9, -12.2], [19.1, -12.2], [19.1, 4.5], [11.1, 4.5], [11.1, 20.4]],
  /** svahy hrádze a brehy sú zatrávnené, v hrubej mape sú označené ako polia */
  okolie: () => ({ travniky: [[[-150, -30], [-90, -70], [-13, -75], [30, -70], [75, -62], [130, -25], [130, 21], [40, 21], [-40, 21], [-150, 5], [-150, -30]], [[-150, 30], [-40, 31], [40, 31], [130, 38], [130, 95], [-150, 85], [-150, 30]]].map((q) => q.map((k) => geo(...k))) }),
  postav,
};
