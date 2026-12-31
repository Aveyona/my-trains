// Vodné dielo Liptovská Mara: zemná hrádza s cestou na korune, vtokový objekt v nádrži s modrým mostom a elektráreň pod hrádzou.
// Obrysy a koruna hrádze sú z OpenStreetMap (ODbL, © prispievatelia OpenStreetMap), tvary a farby podľa fotografií, sklony a lavičky podľa správy VÚVH.
// Body sú v metroch od miesta [19,4839; 49,0970]: x = východ, z = juh. Osi modelov: x = pozdĺž hrádze na juhovýchod, z = po vzdušnej strane k odpadovému kanálu.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const KX = 72950, KY = 111200, UX = 0.3195, UZ = 0.9476;
const BET = 0xbdb9ac, BET2 = 0x9d998c, MOK = 0x6f6f66, MO = 0x2f62ad, ZLT = 0xc8b65a, ZAB = 0xc9a53a, RU = 0xcf968a, RU2 = 0xa87468, SKL = 0x46525a, RAM = 0x8f8a7d, STR = 0x4b4d51, OC = 0x8d9599, TM = 0x3d4246;
const geo = ([x, z]) => [Math.round(194839000 + x / KX * 1e7), Math.round(490970000 - z / KY * 1e7)];
/** bod mapy do osí modelu a späť */
const osi = (O) => ({ dnu: ([x, z]) => [(x - O[0]) * UX + (z - O[1]) * UZ, -(x - O[0]) * UZ + (z - O[1]) * UX], von: (u, v) => [O[0] + u * UX - v * UZ, O[1] + u * UZ + v * UX] });

// --- hrádza
const KORUNA = [[-61.9, -510.2], [-56.6, -499.5], [-52.3, -488.3], [40.7, -208.7], [56.7, -164.2], [85.7, -73.2], [120.6, 28.8], [139.8, 87.4], [152.7, 128.8], [158.5, 149.3], [171.1, 196], [178.1, 226.3], [182, 247.3], [190, 295.2], [195.3, 331.7], [197.5, 352.9], [200.5, 392.9], [208, 533.9]];
const BREH = [[-47.5, -528.2], [-39.3, -500.5], [71.2, -161.9], [74.8, -155.2], [176.2, 147.9], [206.4, 290.9], [215.4, 378.4], [223.3, 523], [223.7, 536]];
const TELESO = [[-47.5, -528.2], [-39.3, -500.5], [71.2, -161.9], [74.8, -155.2], [176.2, 147.9], [206.4, 290.9], [215.4, 378.4], [223.3, 523], [223.7, 546], [172.3, 505.4], [148.4, 290.5], [107.7, 208.1], [35.6, 59.2], [55.6, 51.8], [-28.7, -198.2], [-58.5, -189.2], [-102, -356], [-82.8, -474], [-55.3, -520], [-47.5, -528.2]];
/** rovnobežka s korunou: d > 0 na vzdušnú stranu */
const posun = (P, d) => P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [p[0] - (b[1] - a[1]) / l * d, p[1] + (b[0] - a[0]) / l * d]; });
const nahusti = (P, k) => { const o = [P[0]]; for (let i = 1; i < P.length; i++) { const n = Math.max(1, Math.ceil(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) / k)); for (let j = 1; j <= n; j++) o.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * j / n, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * j / n]); } return o; };
const vnutri = (P, [x, z]) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };
/** časti čiary, ktoré ležia na telese hrádze */
const naTelese = (P) => { const o = []; let q = []; for (const p of P) if (vnutri(TELESO, p)) q.push(p); else { if (q.length > 2) o.push(q); q = []; } if (q.length > 2) o.push(q); return o; };

const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.6), t: new Mur(0.62), svetla: [] });
const pomoc = (b) => {
  const kv = (x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
  /** zábradlie po bodoch [x, y, z] */
  const zab = (P, c, k = 2.4, h = 1.1) => { for (let i = 1; i < P.length; i++) { const [x0, y0, z0] = P[i - 1], [x1, y1, z1] = P[i], L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / k)), a = Math.atan2(-(z1 - z0), x1 - x0); for (const e of [h, h * 0.52]) b.box((x0 + x1) / 2, (y0 + y1) / 2 + e, (z0 + z1) / 2, L, 0.06, 0.06, c, a); for (let j = 0; j < n; j++) b.box(x0 + (x1 - x0) * j / n, y0 + (y1 - y0) * j / n + h / 2, z0 + (z1 - z0) * j / n, 0.06, h, 0.06, c, a); } };
  return { kv, zab };
};
const lampa = (q, x, z, dx, dz, H = 7) => { q.b.rod([x, 0, z], [x, H, z], 0.07, 0x9aa2a6, 6); q.b.rod([x, H, z], [x + dx, H + 0.15, z + dz], 0.045, 0x9aa2a6, 5); q.b.box(x + dx, H + 0.12, z + dz, 0.55, 0.12, 0.55, TM); q.svetla.push([x + dx, H + 0.04, z + dz, 0.4, 0.4]); };

const OH = [106.9, -193.1], H = osi(OH), HL = -3.3; // hladina nádrže pod korunou
export const maraHradza = {
  nazov: 'Priehrada Liptovská Mara', druh: 'priehrada', p: geo(OH), os: [UX, UZ], podlazia: 1, nm: 565.3, dominanta: 5500, zem: 0,
  casti: [[0, 48.6, -18.6, 0], [68.4, 95.7, -18.6, 0]], obrys: [[-3, 3], [6, 3], [6, 41], [17, 41], [17, 3], [98, 3], [98, -21], [-3, -21]], oblast: 1, stred: [0, 0], bezMostov: 1,
  /** koruna je rovná v celej dĺžke */ pasy: KORUNA.slice(1).map((p, i) => [...H.dnu(KORUNA[i]), ...H.dnu(p), 4.1, 0]), plochy: [[4, 20, 49, 58, 0]],
  okolie: () => {
    const g = (P) => P.map(geo), K = nahusti(KORUNA, 12), W = posun(KORUNA, -3.9), o = [{ p: g(TELESO), farba: '#66823a', maska: '#ff0000' }, { p: g([...W, ...[...BREH].reverse(), W[0]]), farba: '#85837d', maska: '#000000', kamen: 1 }];
    for (const d of [24, 46, 68]) for (const q of naTelese(posun(K, d))) o.push({ p: g(q), farba: '#4a6328', w: 3.4 }, { p: g(q), farba: '#8f9270', maska: '#500000', w: 1 }); // lavičky po desiatich metroch výšky
    for (const s of [90, 330, 590, 845, 1010]) { let z = s; for (let i = 1; i < KORUNA.length; i++) { const a = KORUNA[i - 1], b = KORUNA[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (z > l) { z -= l; continue; } const x = a[0] + (b[0] - a[0]) * z / l, y = a[1] + (b[1] - a[1]) * z / l, nx = -(b[1] - a[1]) / l, nz = (b[0] - a[0]) / l; for (const q of naTelese(Array.from({ length: 24 }, (_, k) => [x + nx * (4 + k * 3), y + nz * (4 + k * 3)]))) o.push({ p: g(q), farba: '#aeab9c', maska: '#000000', w: 0.9 }); break; } } // žľaby po svahu
    o.push({ p: g(KORUNA), farba: '#a09d92', maska: '#000000', w: 8 }, { p: g(KORUNA), farba: '#6e6e70', maska: '#000000', w: 6.6 }, { p: g([H.von(1, 57), H.von(6, 44), H.von(17, 43), H.von(27, 56), H.von(1, 57)]), farba: '#6e6e70', maska: '#000000' });
    return { povrchy: o };
  },
  postav() {
    const q = novy(), { b } = q, { kv, zab } = pomoc(b);
    // --- koruna: oceľové zábradlie na vzdušnej strane, betónový múrik na návodnej, lampy
    const cis = (P) => P.map((p) => { const [x, z] = H.dnu(p); return [x, 0, z]; }); zab(cis(posun(KORUNA, 3.7)), 0x7f8f86, 3);
    { const M = nahusti(posun(KORUNA, -3.7), 30).map((p) => H.dnu(p)); for (let i = 1; i < M.length; i++) { const [x0, z0] = M[i - 1], [x1, z1] = M[i], cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; if (cx > 0 && cx < 26 && Math.abs(cz - 48) < 14) continue; const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0); b.box(cx, 0.32, cz, L, 1, 0.32, BET, a).box(cx, 0.86, cz, L, 0.1, 0.46, BET2, a); } }
    { const L = nahusti(posun(KORUNA, 3.4), 42).map((p) => H.dnu(p)); for (let i = 1; i < L.length; i++) lampa(q, L[i][0], L[i][1], 0.1, -1.5, 6); }
    // --- vtokový objekt: dva betónové bloky, medzi nimi priehradový most
    const blok = (x0, x1, z0, z1, n) => { kv(x0, x1, -30, -0.35, z0, z1, BET); kv(x0 - 0.35, x1 + 0.35, -0.35, 0.35, z0 - 0.35, z1 + 0.35, BET2); kv(x0 - 0.04, x1 + 0.04, HL - 6, HL + 0.75, z0 - 0.04, z1 + 0.04, MOK); // mokrý pás pri hladine
      const w = (x1 - x0) / n; for (let i = 0; i < n; i++) { const c = x0 + w * (i + 0.5); kv(c - w * 0.32, c + w * 0.32, HL - 5, -1.1, z0 - 0.08, z0 + 0.2, TM); for (let k = 0; k <= 8; k++) kv(c - w * 0.32 + k * w * 0.08 - 0.05, c - w * 0.32 + k * w * 0.08 + 0.05, HL - 5, -1.1, z0 - 0.2, z0 - 0.06, OC); kv(c - w * 0.42, c + w * 0.42, 0.35, 0.6, z0 + 2, z0 + 7, MO); for (let k = 0; k < 5; k++) kv(c - w * 0.42, c + w * 0.42, 0.6, 0.72, z0 + 2.3 + k, z0 + 2.45 + k, 0x86a2c6); kv(c - w * 0.36, c + w * 0.36, 0.35, 0.5, z1 - 5, z1 - 2, 0x7d8588); }
      for (let i = 0; i <= n; i++) kv(x0 + w * i - 0.45, x0 + w * i + 0.45, -12, 0.3, z0 - 0.7, z0 + 0.1, BET); };
    blok(0, 26, -17.4, -0.6, 3); blok(24, 48.6, -18.8, -2.4, 3); blok(68.4, 95.7, -18.6, -1, 3);
    zab([[0, 0.35, -0.8], [0, 0.35, -17.2], [24, 0.35, -17.2], [24, 0.35, -18.6], [48.4, 0.35, -18.6], [48.4, 0.35, -16]], ZAB); zab([[7.4, 0.35, -0.8], [0, 0.35, -0.8]], ZAB); zab([[15.6, 0.35, -0.8], [25.8, 0.35, -0.8], [25.8, 0.35, -2.6], [48.4, 0.35, -2.6], [48.4, 0.35, -5]], ZAB); zab([[68.6, 0.35, -5], [68.6, 0.35, -1.2], [95.5, 0.35, -1.2], [95.5, 0.35, -18.4], [68.6, 0.35, -18.4], [68.6, 0.35, -15.6]], ZAB);
    // strojovne a domčeky na blokoch
    const dom = (x0, x1, z0, z1, h, c = 0xe8e6de) => { kv(x0, x1, 0.35, h, z0, z1, c); kv(x0 - 0.25, x1 + 0.25, h, h + 0.25, z0 - 0.25, z1 + 0.25, 0x7d8387); kv(x0 + 0.6, x1 - 0.6, h - 1.9, h - 0.8, z1, z1 + 0.05, SKL); kv(x0 - 0.05, x0, 0.4, 2.4, (z0 + z1) / 2 - 0.5, (z0 + z1) / 2 + 0.5, 0x55707f); };
    dom(38, 46.6, -10.4, -4, 5.2); dom(1.6, 5.4, -9, -4.6, 3.4, 0x8c4a37); dom(76, 88, -10.6, -4.6, 4.2); dom(90, 94, -16.6, -12.6, 3, 0xcfccc0);
    // žltý portálový žeriav na koľajniciach pozdĺž bloku
    for (const z of [-3.6, -14.6]) kv(1, 47.6, 0.35, 0.5, z - 0.08, z + 0.08, 0x6b5d52);
    { const X = 21, T = 11.4, y = 0.5; for (const z of [-3.6, -14.6]) { for (const s of [-2.8, 2.8]) { b.box(X + s, y + 0.4, z, 1.5, 0.7, 0.6, TM); b.rod([X + s, y + 0.6, z], [X + s * 0.55, y + T, z], 0.32, ZLT, 8); } kv(X - 2.8, X + 2.8, y + 0.9, y + 1.4, z - 0.2, z + 0.2, ZLT); b.rod([X - 2.3, y + 3.2, z], [X + 1.7, y + 8.6, z], 0.13, ZLT, 5).rod([X + 2.3, y + 3.2, z], [X - 1.7, y + 8.6, z], 0.13, ZLT, 5); kv(X - 2.1, X + 2.1, y + T - 0.5, y + T, z - 0.3, z + 0.3, ZLT); }
      for (const s of [-1.5, 1.5]) kv(X + s - 0.32, X + s + 0.32, y + T, y + T + 1.3, -23.5, 1.6, ZLT); for (let z = -23.4; z < 1.8; z += 2.49) kv(X - 1.5, X + 1.5, y + T + 0.1, y + T + 0.35, z, z + 0.2, 0xa8984a); kv(X - 2.6, X + 2.6, y + T + 1.3, y + T + 1.4, -23.5, 1.6, 0x8d8a62); zab([[X - 2.6, y + T + 1.4, 1.6], [X - 2.6, y + T + 1.4, -23.5], [X + 2.6, y + T + 1.4, -23.5], [X + 2.6, y + T + 1.4, 1.6], [X - 2.6, y + T + 1.4, 1.6]], ZLT);
      b.box(X, y + T + 2.5, -12, 3.2, 2.2, 3.4, 0xd9d3b4).box(X + 0.2, y + T + 2.2, -17.5, 2.4, 1.5, 2.2, 0x8f9a86); b.box(X + 2.9, y + 8.6, -5.8, 2, 2.4, 2.2, ZLT).box(X + 2.9, y + 9, -5.8, 2.05, 1, 1.8, SKL); for (const s of [-0.5, 0.5]) b.rod([X + s, y + T, -19.8], [X + s, 3, -19.8], 0.035, 0x222222, 4); b.box(X, 2.7, -19.8, 1.6, 0.6, 0.5, 0xb5342a); }
    { const nos = (x, z0, z1, c) => { kv(x - 0.18, x + 0.18, -1.5, 0.95, z0, z1, c); for (const y of [-1.5, 0.87]) kv(x - 0.38, x + 0.38, y, y + 0.12, z0, z1, c); for (let z = z0 + 1; z < z1; z += 2.2) kv(x - 0.34, x + 0.34, -1.4, 0.88, z, z + 0.08, c); }; // most z koruny: dva modré plné nosníky, svetlá mostovka
      nos(8.2, -0.8, 48.8, MO); nos(14.8, -0.8, 48.8, MO); kv(8.3, 14.7, -0.35, 0.02, -0.8, 50, 0xb9bab4); kv(8.5, 14.5, 0.02, 0.06, -0.8, 50, 0x8c8d8c); for (const x of [8.2, 14.8]) zab([[x, 0.95, 48.6], [x, 0.95, -0.6]], 0xdfe3e4, 2.2, 0.5); kv(6.4, 16.6, -9, -0.4, 45.6, 49.4, BET); }
    { const x0 = 48.4, x1 = 68.6, n = 6, d = (x1 - x0) / n; for (const z of [-15.4, -5.4]) { for (const y of [-1.2, 1.6]) kv(x0, x1, y, y + 0.28, z - 0.15, z + 0.15, MO); for (let i = 0; i <= n; i++) b.box(x0 + i * d, 0.3, z, 0.2, 3, 0.2, MO); for (let i = 0; i < n; i++) b.rod([x0 + i * d, i % 2 ? 1.7 : -1, z], [x0 + (i + 1) * d, i % 2 ? -1 : 1.7, z], 0.1, MO, 5); }
      for (let i = 0; i <= n; i++) kv(x0 + i * d - 0.12, x0 + i * d + 0.12, -1.1, -0.85, -15.4, -5.4, MO); for (let i = 0; i < n; i++) b.rod([x0 + i * d, -0.95, -15.4], [x0 + (i + 1) * d, -0.95, -5.4], 0.09, MO, 5).rod([x0 + i * d, -0.95, -5.4], [x0 + (i + 1) * d, -0.95, -15.4], 0.09, MO, 5); kv(x0, x1, 0.1, 0.3, -7.4, -5.4, OC); zab([[x0, 0.3, -7.4], [x1, 0.3, -7.4]], ZAB); }
    // --- plávajúce mólo pre lode
    for (let i = 0; i < 5; i++) kv(28.6 + i * 5.8, 34.1 + i * 5.8, HL - 0.4, HL + 0.45, 31.8, 34.2, i ? 0xa39d8c : 0xc4c0b2); zab([[28.8, HL + 0.45, 32], [57, HL + 0.45, 32]], OC); for (const x of [34, 55.4]) { b.quad([x - 0.6, HL + 0.5, 34], [x - 0.6, HL + 0.9, 44], [x + 0.6, HL + 0.9, 44], [x + 0.6, HL + 0.5, 34], OC); b.quad([x + 0.6, HL + 0.42, 34], [x + 0.6, HL + 0.82, 44], [x - 0.6, HL + 0.82, 44], [x - 0.6, HL + 0.42, 34], OC); }
    { const L = [[-1.8, 0.3], [-1.5, -0.9], [0, -1], [3, 0], [0, 1], [-1.5, 0.9]]; for (const [cx, cz, c] of [[37, 30, 0xf0f0ea], [47, 30.1, MO]]) for (let i = 1; i < L.length; i++) { const [x0, z0] = L[i - 1], [x1, z1] = L[i], P = (x, z, y) => [cx + x, HL + y, cz + z]; b.quad(P(x0, z0, 0.9), P(x1, z1, 0.9), P(x1 * 0.8, z1 * 0.7, -0.3), P(x0 * 0.8, z0 * 0.7, -0.3), c); b.quad(P(x0 * 0.8, z0 * 0.7, -0.3), P(x1 * 0.8, z1 * 0.7, -0.3), P(x1, z1, 0.9), P(x0, z0, 0.9), c); b.tri(P(0, 0, 0.6), P(x1, z1, 0.9), P(x0, z0, 0.9), 0xb9b3a2); } }
    for (const [x, z] of [[2, -2], [46.6, -3.2], [70.2, -2.2], [94, -2.4]]) { b.rod([x, 0.35, z], [x, 6.4, z], 0.07, 0x9aa2a6, 6).box(x, 6.45, z, 0.9, 0.14, 0.4, TM); q.svetla.push([x, 6.36, z, 0.7, 0.3]); }
    return q;
  },
};

const OE = [-49.1, -131.4], E = osi(OE), VH = -4.9; // hladina odpadového kanála pod nádvorím
export const maraElektraren = {
  nazov: 'Vodná elektráreň Liptovská Mara', druh: 'vodná elektráreň', p: geo(OE), os: [UX, UZ], podlazia: 3, nm: 524.6, dominanta: 3000, zem: 0,
  casti: [[0, 125, -26, 0], [125, 162, -21, 0]], obrys: [[-14, 15.5], [165, 15.5], [165, -28.5], [-14, -28.5]], oblast: 1, stred: [0, 0], plochy: [[-22, 164, -22.5, -0.5, 0], [100, 164, -0.5, 14, 0], [-22, -1, -1, 4, 0]],
  okolie: () => { const g = (P) => P.map(([u, v]) => geo(E.von(u, v))); return { povrchy: [{ p: g([[-22, -28], [164, -28], [164, 14], [100, 14.5], [100, 0], [0, 0], [0, 14.5], [-22, 14.5], [-22, -28]]), farba: '#77756f', maska: '#000000' }] }; },
  postav() {
    const q = novy(), { b, o } = q, { kv, zab } = pomoc(b), T = 13.6;
    // --- strojovňa: ružová omietka, čierna plochá strecha, presklená stena k nádvoriu
    o.kvader(0, 125, -1, T, -17, -0.35, RU); kv(-0.3, 125.3, T, T + 0.55, -17.3, 0.35, RU2); kv(0.3, 124.7, T + 0.5, T + 0.62, -16.7, -0.25, STR); for (let i = 0; i < 5; i++) kv(14 + i * 24, 17 + i * 24, T + 0.6, T + 1.1, -10, -7.4, i === 2 ? 0xdfe3e4 : 0x6b6f72);
    kv(0.8, 124.2, 0.9, 11.9, -0.37, -0.22, SKL); for (let x = 0.8; x <= 124.3; x += 1.543) kv(x - 0.05, x + 0.05, 0.9, 11.9, -0.24, -0.1, RAM); for (let y = 0.9; y < 12; y += 1.1) kv(0.8, 124.2, y - 0.04, y + 0.04, -0.24, -0.12, RAM); for (let i = 0; i <= 20; i++) kv(0.4 + i * 6.2 - 0.22, 0.4 + i * 6.2 + 0.22, 0, 12.2, -0.4, 0.12, 0x7d6a63); kv(0, 125, 11.9, T, -0.36, 0.1, RU);
    let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 150; i++) { const x = 0.85 + (r() * 80 | 0) * 1.543, y = 0.94 + (r() * 10 | 0) * 1.1; kv(x, x + 1.44, y, y + 1.02, -0.22, -0.19, [0x5f7078, 0x37424a, 0x7a898c, 0x545a52][r() * 4 | 0]); } // rôzne staré tabule skla
    kv(-0.06, 0.02, 0, 4.4, -6.2, -2.2, 0x3f7fa8); for (const z of [-13, -10.6, -8.2]) { kv(-0.5, 0, 7.4, 7.7, z - 0.9, z + 0.9, TM); b.rod([-0.4, 7.7, z], [-0.4, 8.7, z], 0.13, 0x6b2f22, 6); }
    // --- nižší prístavok na strane hrádze: sivomodrá plechová strecha
    o.kvader(0, 125, -1, 6.6, -26, -17, 0xcfa196); kv(-0.3, 125, 6.6, 6.95, -26.3, -17, 0x7f95ad); for (let x = 2; x < 124; x += 4.1) kv(x, x + 0.12, 6.95, 7.06, -26.2, -17, 0x6c8198); kv(28, 64, 6.95, 8.6, -25, -20.5, 0xe2e6e8); kv(27.8, 64.2, 8.6, 8.8, -25.2, -20.3, 0xf2f4f4);
    // --- administratívna budova s pásovými oknami
    const A = 12.4; o.kvader(125, 162, -1, A, -21, -1, RU); kv(124.7, 162.3, A, A + 0.5, -21.3, -0.7, RU2); kv(125.2, 161.8, A + 0.45, A + 0.56, -20.8, -1.2, 0x5d6568); kv(140, 146, A + 0.5, A + 2.8, -14, -9, 0x9a9c98);
    for (const y of [1.3, 4.3, 7.3, 10]) { kv(126.5, 160.5, y, y + 1.55, -1.04, -0.9, 0xe6e2d8); kv(161.94, 162.08, y, y + 1.55, -20, -2, 0xe6e2d8); for (let i = 0; i < 16; i++) kv(126.7 + i * 2.12, 128.55 + i * 2.12, y + 0.12, y + 1.43, -0.92, -0.86, SKL); for (let i = 0; i < 8; i++) kv(162.06, 162.12, y + 0.12, y + 1.43, -19.8 + i * 2.24, -17.8 + i * 2.24, SKL); } kv(140, 146, 3, 3.25, -1, 2.2, BET2); kv(141, 145, 0, 2.8, -0.95, -0.82, 0x55707f); for (const x of [140.3, 145.7]) b.rod([x, 0, 2], [x, 3, 2], 0.09, OC, 6);
    // --- nádvorie nad vodou: doska na pilieroch, žeriavová dráha, žlté čiary, zábradlie
    kv(-0.5, 100, -1.1, 0.02, -0.4, 15.5, 0x807e78); kv(-0.5, 100, -1.5, 0.12, 15.1, 15.6, BET); kv(-0.5, 100, -14, -1.1, 0.4, 1, TM); for (let x = 2; x < 100; x += 8.75) { kv(x - 0.75, x + 0.75, -14, -1.1, 11, 15.45, BET2); kv(x - 0.8, x + 0.8, VH - 3, VH + 0.6, 10.9, 15.5, MOK); } kv(99.2, 100, -14, 0, 0, 15.5, BET2); kv(-0.8, 0, -14, 0, 0, 15.5, BET2);
    zab([[-0.4, 0.1, 15.35], [99.9, 0.1, 15.35]], ZAB, 2); kv(-0.4, 99.9, 0.1, 0.42, 15.3, 15.4, ZAB); for (const z of [8.2, 10]) kv(-18, 124, 0.02, 0.06, z - 0.05, z + 0.05, 0x5b5552); for (const z of [6.7, 11.6]) kv(0, 124, 0.02, 0.035, z - 0.07, z + 0.07, 0xcdb03c); for (let i = 0; i < 8; i++) kv(104 + i * 2.6, 104.12 + i * 2.6, 0.01, 0.035, 0.6, 5.4, 0xd8d8d2);
    // --- štyri blokové transformátory s vývodmi
    for (const x of [21, 46, 71, 94]) {
      kv(x - 3.6, x + 3.6, 0, 0.35, 0.8, 5.8, 0x8d887c); kv(x - 1.9, x + 1.9, 0.6, 3.6, 1.9, 4.5, 0xb4b8b6); kv(x - 2.05, x + 2.05, 3.6, 3.75, 1.8, 4.6, 0x9a9f9e); for (const e of [-1, 1]) for (let i = 0; i < 7; i++) kv(x + e * 2.75 - 0.6, x + e * 2.75 + 0.6, 0.9, 3.3, 1.9 + i * 0.38, 2.02 + i * 0.38, 0xc6cac8); b.rod([x - 1.6, 4.5, 2.3], [x + 1.6, 4.5, 2.3], 0.42, 0xb4b8b6, 10);
      for (const e of [-1.2, 0, 1.2]) { b.rod([x + e, 3.7, 3.7], [x + e, 5.5, 3.9], 0.14, 0x6b2f22, 7); for (let k = 0; k < 4; k++) b.rod([x + e, 4 + k * 0.35, 3.74 + k * 0.04], [x + e, 4.06 + k * 0.35, 3.75 + k * 0.04], 0.24, 0x7c3a2b, 8); b.rod([x + e, 5.5, 3.9], [x + e * 1.6, 8.6, 3], 0.025, 0x222222, 4).rod([x + e * 1.6, 8.6, 3], [x + e * 1.6, 9.6, 0], 0.025, 0x222222, 4); }
      for (const e of [-3.4, 3.4]) for (const z of [1.2, 5]) b.rod([x + e, 0, z], [x + e, 8.8, z], 0.12, OC, 5); for (const z of [1.2, 5]) kv(x - 3.6, x + 3.6, 8.6, 8.9, z - 0.13, z + 0.13, OC); for (const e of [-3.4, 0, 3.4]) kv(x + e - 0.12, x + e + 0.12, 8.6, 8.85, 1.2, 5, OC); for (const e of [-1.9, 0, 1.9]) b.rod([x + e, 7.7, 3], [x + e, 8.6, 3], 0.11, 0x6b2f22, 6);
      kv(x + 5, x + 7.4, 0, 1.5, 1.4, 3.4, 0xb5543a); kv(x + 4.9, x + 7.5, 1.5, 1.62, 1.3, 3.5, 0x8d3f2b); zab([[x - 4.4, 0, 0.9], [x - 4.4, 0, 6.3], [x + 8.2, 0, 6.3], [x + 8.2, 0, 0.9]], 0x6f6552, 2.1, 1.6);
    }
    for (let x = 8; x < 100; x += 22) lampa(q, x, 14.4, 0, -1.2, 7.5); lampa(q, 112, 13, 0, -1.2, 7.5); lampa(q, 134, 13, 0, -1.2, 7.5); lampa(q, -10, 13, 0, -1.2, 7.5);
    // --- oporný múr pod svahom hrádze, múr v kanáli a nábrežie
    kv(-21, 163, -2, 4, -29, -28.4, BET2); kv(-21, 163, 4, 4.2, -29.15, -28.25, BET); zab([[-21, 4.2, -28.7], [163, 4.2, -28.7]], OC, 3); for (let x = -14; x < 162; x += 8) kv(x - 0.3, x + 0.3, -1, 3.9, -28.45, -28.15, BET);
    b.box(-2.3, VH - 3, 39, 1.3, 9, 47, 0x55544d, 0.049).box(-2.3, VH + 1.55, 39, 1.6, 0.25, 47, BET2, 0.049); { const L = Math.hypot(3.5, 45.3), a = Math.atan2(-45.3, -3.5); b.box(98.2, -6.4, 38.1, L, 13.2, 0.9, 0x6a675d, a); zab([[99.9, 0.2, 15.5], [96.4, 0.2, 60.8]], ZAB, 2.4); }
    // --- dvor na severnom konci: vývodové stožiare, zelený sklad, rozvádzače
    for (const z of [2, 6.5, 11]) { b.rod([-13, 0, z], [-13, 9.5, z], 0.14, 0x6b5b45, 6); kv(-13.1, -12.9, 8.9, 9.1, z - 1.1, z + 1.1, OC); for (const e of [-0.9, 0, 0.9]) b.rod([-13, 9.1, z + e], [-0.4, 8.7, -13 + (z - 2) / 4.5 * 2.4 + e * 0.3], 0.02, 0x222222, 3); }
    kv(-21, -16.5, 0, 2.6, 9, 13.6, 0x4f8a4c); kv(-21.2, -16.3, 2.6, 2.8, 8.8, 13.8, 0x3f7040); kv(-7, -3, 0, 2, -2, 0.4, 0xc7ccca); kv(-9, -5.6, 0, 1.2, 7, 9, 0x6fa7bd); kv(-6, -2, 0, 3.6, 3.4, 5.6, 0xb4b8b6);
    return q;
  },
};
