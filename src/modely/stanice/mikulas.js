// Liptovský Mikuláš: hala so šikmou strechou a pásom okien pri hrebeni, dvojpodlažné západné krídlo, dlhé kryté nástupište s dreveným podhľadom, drevená budova na východe.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa fotografií z Wikimedia Commons, strana od mesta podľa verejných snímok. Reklamy a nápisy obchodov sú vynechané.
// Os x = východ pozdĺž koľají, z = od koľají na juh k mestu (prvá koľaj je na -8,6, druhá na -13,2), y = 0 temeno koľajnice, počiatok je v línii steny pri nástupišti, kde hala prechádza do nižšej časti.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from './spolocne.js';
import { doska } from './tepla.js';
import { lampaJZ } from '../../trolej.js';
import { rucicky, tabulaVlakov } from '../../stanicne-hodiny.js';

const F = 0.35, OM = 0xf0efe9, SOK = 0x3b302c, KAM = 0xc9b48d, HN = 0x3a2822, KR = 0x6d4640, KR2 = 0x704a40, KR3 = 0x7c4b3c, POD = 0x8a5230, LEM = 0x5b2a22, SK = 0x20282c, OC = 0x2b2523, DLA = 0x7f7a6b, BET = 0xa8a294, TRA = 0xc4b49a, MO = 0x2a4a9a, PI = Math.PI;
const ZE = -5.7, YE = F + 3.75, SN = 0.293, Y = (z) => YE + (z - ZE) * SN;

function postav(nazov, textMat) {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [], lampy = [];
  // kváder na stene: N = ku koľajám, S = k mestu, V = východ (+x), Z = západ (-x); v = vysunutie
  const na = (d, k, u, y, v, w, h, hr, c) => (d === 'N' ? b.box(u, y, k - v, w, h, hr, c) : d === 'S' ? b.box(u, y, k + v, w, h, hr, c) : b.box(d === 'Z' ? k - v : k + v, y, u, hr, h, w, c));
  const okno = (d, k, u, y, w, h, n = 2, mreza = 0) => { na(d, k, u, y, 0.01, w + 0.16, h + 0.16, 0.06, HN); na(d, k, u, y, 0.03, w, h, 0.05, SK); for (let i = 1; i < n; i++) na(d, k, u - w / 2 + w * i / n, y, 0.06, 0.07, h, 0.03, HN); na(d, k, u, y - h / 2 - 0.09, 0.05, w + 0.24, 0.05, 0.14, HN); if (mreza) { const m = Math.round(w / 0.17); for (let i = 0; i <= m; i++) na(d, k, u - w / 2 + w * i / m, y, 0.1, 0.02, h + 0.06, 0.02, 0x191716); } };
  const dvere = (d, k, u, w, h = 2.35, sklo = 0, y = F) => { na(d, k, u, y + h / 2 + 0.04, 0.01, w + 0.18, h + 0.1, 0.06, HN); na(d, k, u, y + h / 2, 0.035, w, h, 0.05, sklo ? SK : 0x352722); if (sklo) { const n = Math.max(1, Math.round(w / 1)); for (let i = 0; i <= n; i++) na(d, k, u - w / 2 + w * i / n, y + h / 2, 0.06, 0.08, h, 0.03, HN); na(d, k, u, y + 2.12, 0.06, w, 0.08, 0.03, HN); for (let i = 0; i < n; i++) na(d, k, u - w / 2 + w * (i + 0.5) / n, y + 1.05, 0.07, 0.6, 0.05, 0.05, 0xb9bcbc); } else na(d, k, u + w * 0.36, y + 1.05, 0.08, 0.05, 0.14, 0.05, 0xc9cccc); };
  const nahor = (x0, x1, z, yf) => { b.quad([x0, yf, z], [x0, F + 0.3, z], [x1, F + 0.3, z], [x1, yf, z], OM); b.quad([x0, yf, z], [x1, yf, z], [x1, F + 0.3, z], [x0, F + 0.3, z], OM); };
  /** bočný štít: mnohouholník v rovine x */ const stit = (x, P, c) => { const Q = P.map(([z, y]) => [x, y, z]); for (let i = 1; i < Q.length - 1; i++) { b.tri(Q[0], Q[i], Q[i + 1], c); b.tri(Q[0], Q[i + 1], Q[i], c); } };
  const zvod = (x, z, y1) => b.rod([x, F, z], [x, y1, z], 0.06, HN, 8);

  // --- murivo haly: biela omietka, tmavý sokel s pásom kameňa pri dlažbe
  const stena = (x0, x1, z0, z1, top) => { b.box((x0 + x1) / 2, F - 0.2, (z0 + z1) / 2, x1 - x0 + 0.1, 0.9, z1 - z0 + 0.1, KAM).box((x0 + x1) / 2, F + 0.65, (z0 + z1) / 2, x1 - x0 + 0.06, 0.8, z1 - z0 + 0.06, SOK); o.kvader(x0, x1, F + 1.05, top, z0, z1, OM); };
  const ZR = 13, YR = Y(ZR), ZK = 12.5, YK = F + 6.75, ZJ = 21.9, YJ = F + 3.45;
  stena(-12.6, 40.6, 0, 20.3, F + 3.6); stena(40.6, 47.4, 0, 8.3, F + 3.6); stena(40.6, 41.8, 8.3, 13.8, F + 3.2); b.box(41.3, F + 3.27, 11.1, 1.7, 0.14, 5.7, KR);
  // horná strecha k nástupišťu: hala (0 až 40,6), nižší východný koniec, západná časť so sedlom
  doska(b, [[0, YE, ZE], [40.6, YE, ZE], [40.6, YR, ZR], [0, YR, ZR]], 0.16, KR, LEM); doska(b, [[40.6, YE, ZE], [48.4, YE, ZE], [48.4, Y(8.9), 8.9], [40.6, Y(8.9), 8.9]], 0.16, KR, LEM); nahor(40.6, 47.4, 8.3, Y(8.3) - 0.15);
  const ZW = 11.2, YW = Y(ZW) - 0.1; doska(b, [[-12.7, YE, ZE], [0, YE, ZE], [0, YW, ZW], [-12.7, YW, ZW]], 0.16, KR2, LEM); doska(b, [[-12.7, YJ, ZJ], [0, YJ, ZJ], [0, YW, ZW], [-12.7, YW, ZW]], 0.16, KR3, LEM); b.rod([-12.7, YW + 0.03, ZW], [0, YW + 0.03, ZW], 0.09, KR3, 6);
  doska(b, [[0, YJ, ZJ], [41.6, YJ, ZJ], [41.6, YK, ZK], [0, YK, ZK]], 0.16, KR2, LEM);
  // pás okien pod hrebeňom, pozerá k mestu
  b.box(20.3, (YK + YR) / 2 - 0.2, ZK - 0.25, 40.6, YR - YK - 0.1, 0.4, HN); { const n = 30, d = 39.6 / n; for (let i = 0; i < n; i++) { const x = 0.5 + (i + 0.5) * d; b.box(x, YK + 0.95, ZK - 0.02, d - 0.3, 0.85, 0.06, 0x7f929c); } } b.box(20.3, YR - 0.32, ZR + 0.03, 40.7, 0.62, 0.1, LEM); b.box(20.3, YK + 0.12, ZK + 0.05, 40.6, 0.24, 0.12, 0x9aa0a2);
  for (const [x, c] of [[40.58, OM], [0.02, HN]]) stit(x, [[0, F + 3.4], [20.3, F + 3.4], [20.3, YJ + 0.45], [ZK, YK - 0.1], [ZK, YR - 0.45], [ZK - 0.3, Y(ZK - 0.3) - 0.17], [0, Y(0) - 0.17]], c); stit(47.38, [[0, F + 3.4], [8.3, F + 3.4], [8.3, Y(8.3) - 0.17], [0, Y(0) - 0.17]], OM); stit(-12.61, [[0, F + 3.4], [20.3, F + 3.4], [20.3, YJ + 0.6], [ZW, YW - 0.17], [0, Y(0) - 0.17]], OM);
  for (let i = 0; i < 5; i++) { const x = 44 - i * 3.6, z = 3.4 + (i % 2) * 2.2; b.box(x, Y(z) + 0.25, z, 0.2, 0.5, 0.2, 0x9b9088).box(x, Y(z) + 0.55, z, 0.3, 0.07, 0.3, 0x77706a); } // vetracie komínky
  b.rod([-12.7, YE - 0.1, ZE - 0.08], [48.4, YE - 0.1, ZE - 0.08], 0.08, LEM, 6).rod([-12.7, YJ - 0.1, ZJ + 0.08], [41.6, YJ - 0.1, ZJ + 0.08], 0.08, HN, 6);
  { const m = (x, z, k) => { const y = YJ + (ZJ - z) * k; b.box(x, y + 0.1, z, 0.85, 0.08, 1.25, 0x3a4348, 0, Math.atan(k)); }; for (const x of [-10.4, -9.2, -5, -3.8]) m(x, 17.6, (YW - YJ) / (ZJ - ZW)); } // strešné okná
  // komín na východnom konci
  o.kvader(47.4, 49.2, F, F + 8.1, 0.2, 1.9, 0xc9c5bb); b.box(48.3, F + 8.2, 1.05, 2.15, 0.26, 2.05, 0x4a4642).box(48.3, F + 0.35, 1.05, 1.9, 0.9, 1.8, SOK);

  // --- dvojpodlažné krídlo: tmavočervený lem, pás úzkych okien, štíty
  { const x0 = -39.3, x1 = -12.6, z0 = 1.8, z1 = 16.3, zr = 9.6, yo = F + 6.5, yr = F + 10.4, sk = (yr - yo) / (zr - 0.9), yj = F + 6.9; stena(x0, x1, z0, z1, F + 6.6); doska(b, [[x0 - 0.7, yo, 0.9], [x1 + 0.7, yo, 0.9], [x1 + 0.7, yr, zr], [x0 - 0.7, yr, zr]], 0.16, KR3, LEM); doska(b, [[x0 - 0.7, yj, 17.2], [x1 + 0.7, yj, 17.2], [x1 + 0.7, yr, zr], [x0 - 0.7, yr, zr]], 0.16, KR, LEM); b.rod([x0 - 0.7, yr + 0.03, zr], [x1 + 0.7, yr + 0.03, zr], 0.09, KR, 6);
    const S = [[z0, F + 6.4], [z1, F + 6.4], [z1, yj + 0.2], [zr, yr - 0.17], [z0, yo + 0.2]]; stit(x1 + 0.01, S, OM); stit(x0 - 0.01, S, OM); { const T = [[z0, F + 3.8], [zr, F + 3.8], [zr, yr - 0.18], [z0, yo + 0.2]]; stit(x0 - 0.06, T, 0x2c2a2a); for (let z = 2.3; z < 9.5; z += 0.45) b.box(x0 - 0.07, (F + 3.8 + yo + (z - 0.9) * sk) / 2 - 0.1, z, 0.03, yo + (z - 0.9) * sk - F - 4.1, 0.03, 0x1d1c1c); }
    b.box((x0 + x1) / 2, F + 6.12, 1.35, x1 - x0 + 0.5, 0.95, 0.9, LEM); for (let x = x0; x < x1; x += 0.5) b.box(x, F + 6.12, 0.89, 0.02, 0.93, 0.02, 0x43201a); const n = 17, d = (x1 - x0 - 0.8) / n; b.box((x0 + x1) / 2, F + 5.05, z0 - 0.02, x1 - x0 - 0.5, 1.15, 0.06, SK); for (let i = 0; i <= n; i++) b.box(x0 + 0.4 + i * d, F + 5.05, z0 - 0.1, 0.5, 1.2, 0.22, OM);
    for (let i = 0; i < 9; i++) { const x = -36.5 + i * 2.7, z = 5.4; b.box(x, yo + (z - 0.9) * sk + 0.1, z, 0.85, 0.08, 1.3, 0x4a565c, 0, -Math.atan(sk)); } for (let i = 0; i < 8; i++) { const x = -37 + i * 3.2; okno('S', z1, x, F + 5.1, 1.6, 1.3); if (x < -32.5 || x > -26.5) okno('S', z1, x, F + 2.05, 1.6, 1.4); } okno('V', x1, 18.4 - 9, F + 7.6, 1.2, 1); for (const z of [11.6, 14.2]) for (const y of [2.05, 5.1]) okno('Z', x0, z, F + y, 1.3, 1.35);
    stena(-31.5, -27.6, 16.3, 18, F + 3); b.box(-29.55, F + 3.08, 17.5, 4.6, 0.16, 2.9, LEM); dvere('S', 18, -29.55, 1.7, 2.35, 1); stena(-36.4, -30.4, 0.6, 1.8, F + 3.7); okno('N', 0.6, -33.4, F + 2, 4.6, 1.6, 4);
    for (const x of [-15.4, -18.6, -20.9, -23.2]) okno('N', z0, x, F + 2.05, x > -16 ? 2.4 : 1.4, 1.4, x > -16 ? 2 : 1); dvere('N', z0, -26.6, 1.1); }

  // --- strana od nástupišťa: zamrežované okná vysoko v stene, dvere, vstup do haly
  for (const [a, c, n] of [[33.8, 36.5, 3], [30.6, 32.7, 2], [23.9, 26.6, 3], [20.8, 23.3, 3], [18, 20.1, 2], [14.5, 16.8, 2], [11.1, 13.7, 3], [7.8, 10.3, 2], [4.7, 6.8, 2]]) okno('N', 0, (a + c) / 2, F + 2.35, c - a - 0.15, 1.35, n, 1);
  na('N', 0, 45.2, F + 1.08, 0.03, 1.75, 2.15, 0.07, 0x211c1b); for (const s of [-0.42, 0.42]) na('N', 0, 45.2 + s, F + 0.45, 0.08, 0.36, 0.36, 0.02, 0xd9d8d2); dvere('N', 0, 38, 0.95, 2.1); dvere('N', 0, 29.4, 1.05); dvere('N', 0, 27.6, 0.9); for (const x of [2.4, -1.5]) dvere('N', 0, x, 2.5, 2.75, 1); for (const x of [-5.4, -7.4, -9.8, -11.3]) okno('N', 0, x, F + 1.95, 1.05, 1.75, 1); for (const x of [40.4, 32.9, 27, 17.4, 7.3, -3.6, -12.4]) zvod(x, -0.12, F + 3.6);

  // --- prestrešenie: drevený podhľad, nosník a oceľové stĺpy s ramenami, žiarivky
  const XK = -32; doska(b, [[XK, YE, ZE], [-12.7, YE, ZE], [-12.7, F + 4.5, 1.8], [XK, F + 4.5, 1.8]], 0.14, KR2, LEM); b.rod([XK, YE - 0.1, ZE - 0.08], [-12.7, YE - 0.1, ZE - 0.08], 0.08, LEM, 6); b.quad([XK, YE - 0.24, ZE + 0.06], [48.3, YE - 0.24, ZE + 0.06], [48.3, F + 3.72, 0], [XK, F + 3.72, 0], POD); b.quad([XK, F + 3.72, 0], [-12.6, F + 3.72, 0], [-12.6, F + 3.74, 1.8], [XK, F + 3.74, 1.8], POD); for (let z = ZE + 0.35; z < 0; z += 0.3) { const y = YE - 0.25 + (z - ZE) / 5.7 * 0.21; b.box((XK + 48.3) / 2, y, z, 48.3 - XK, 0.012, 0.03, 0x5f3620); }
  b.box((XK + 48.3) / 2, YE - 0.17, ZE + 0.03, 48.3 - XK, 0.34, 0.07, LEM); for (const [x, c] of [[XK, LEM], [48.35, LEM]]) stit(x, x > 0 ? [[ZE, YE - 0.3], [0, F + 3.6], [0, Y(0) - 0.05], [ZE, YE]] : [[ZE, YE - 0.3], [1.8, F + 3.6], [1.8, F + 4.45], [ZE, YE]], c); b.box((XK + 48.3) / 2, F + 3.38, -3.1, 48.3 - XK - 0.6, 0.24, 0.3, OC);
  for (let i = 0; i < 12; i++) { const x = 47.6 - i * 7.1; b.box(x, F + 1.65, -3.1, 0.34, 3.3, 0.34, OC).box(x, F + 0.05, -3.1, 0.5, 0.1, 0.5, 0x1f1b1a).box(x, F + 1.1, -3.31, 0.26, 0.7, 0.1, 0x3b3230); for (const s of [-1, 1]) { b.rod([x, F + 2.75, -3.1], [x, F + 3.42, -3.1 + s * 0.75], 0.11, OC, 4); b.box(x, F + 3.42, -3.1 + s * 1.15, 0.2, 0.18, 2.3, OC); } na('N', -3.27, x, F + 2.2, 0.01, 0.2, 0.3, 0.02, 0xe4e2d8); }
  for (let x = -29.6; x < 47; x += 3.55) for (const z of [-4.5, -1.5]) { const y = z < -3 ? F + 3.48 : F + 3.58; b.box(x, y, z, 1.25, 0.08, 0.2, 0xecece4); svetla.push([x, y - 0.06, z, 1.15, 0.16]); if (z < -3 && Math.round(x) % 2) lampy.push([x, y - 0.1, z]); }
  // názov na hrane strechy, smerové tabule, hodiny, odchodová tabuľa
  const tab = (txt, w, h, x, y, z, sm = PI, bg = '#2f56a5') => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(txt, { bg, fg: '#ffffff', w: 1024, h: Math.round(1024 * h / w) })); m.position.set(x, y, z); m.rotation.y = sm; G.add(m); };
  for (const x of [-6.5, 20.5]) { b.box(x, YE - 0.1, ZE - 0.24, 4.9, 0.95, 0.16, 0xc6c8c4); tab(nazov.toUpperCase(), 4.74, 0.8, x, YE - 0.1, ZE - 0.33); } b.box(-19, F + 5.05, 1.55, 4.7, 0.8, 0.1, 0xc6c8c4); tab(nazov.toUpperCase(), 4.6, 0.7, -19, F + 5.05, 1.49);
  for (const x of [-10.2, 9.6]) { b.box(x, F + 2.75, -3.6, 0.09, 0.42, 1.7, 0x23252c); for (const s of [-1, 1]) tab('VÝCHOD', 1.6, 0.36, x + s * 0.055, F + 2.75, -3.6, s * PI / 2, '#23304f'); for (const z of [-4.2, -3]) b.rod([x, F + 2.95, z], [x, F + 3.5, z], 0.02, OC, 4); }
  b.box(-7.2, F + 2.85, -3.6, 0.14, 0.62, 0.62, 0x3a3d3e); for (const s of [-1, 1]) b.box(-7.2 + s * 0.075, F + 2.85, -3.6, 0.01, 0.54, 0.54, 0xf1f1ea); for (const s of [-1, 1]) { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; b.box(-7.2 + s * 0.082, F + 2.85 + Math.cos(a) * 0.225, -3.6 + Math.sin(a) * 0.225, 0.01, i % 3 ? 0.03 : 0.045, i % 3 ? 0.03 : 0.045, 0x1c1c1c); } G.add(rucicky(-7.2 + s * 0.092, F + 2.85, -3.6, s * Math.PI / 2, 0.23)); } for (const x of [35.4, 5.6]) { b.box(x, F + 2.75, -2.1, 0.2, 0.72, 1.7, 0x1d1f20); for (const s of [-1, 1]) G.add(tabulaVlakov(nazov, 'svetelna', 1.6, 0.64, x + s * 0.106, F + 2.75, -2.1, s * Math.PI / 2)); for (const z of [-2.7, -1.5]) b.rod([x, F + 3.1, z], [x, F + 3.6, z], 0.02, OC, 4); }
  // lavičky a koše
  const lav = (x) => { for (const e of [0, 0.13, 0.26, 0.39]) b.box(x, F + 0.46, -0.98 + e, 2.3, 0.045, 0.1, 0x4a3b30); for (const e of [0.6, 0.74, 0.88]) b.box(x, F + e, -0.52 + (e - 0.6) * 0.3, 2.3, 0.1, 0.04, 0x4a3b30); for (const s of [-0.95, 0, 0.95]) b.box(x + s, F + 0.23, -0.78, 0.07, 0.46, 0.5, OC); }; for (const x of [32, 25.4, 22.4, 19, 15.8, 12.6, 9.4, -6.6, -9.4, -16]) lav(x); for (const x of [17.2, 5.2, -4.4]) b.rod([x, F, -1], [x, F + 0.95, -1], 0.24, 0xcfd2cf, 10); for (const [x, c] of [[34.7, 0xe9b521]]) b.box(x + 14.4, F + 0.5, -4.6, 1.2, 0.8, 0.8, c);

  // --- strana od mesta: kamenné piliere a sklo, vstup so schodmi, rohová výklenková časť, biela stena
  const zs = 20.3, T = F + 0.45; b.box(14, F + 1.75, zs + 0.03, 28.2, 3.45, 0.12, 0x2a221e); for (let i = 0; i <= 10; i++) o.kvader(-0.5 + i * 2.8, 0.25 + i * 2.8, F, F + 3.5, zs, zs + 0.32, TRA); for (let i = 0; i < 10; i++) { const x = 1.28 + i * 2.8; if (i === 1 || i === 2) dvere('S', zs + 0.08, x, 1.95, 2.75, 1, T); else if (i === 6) dvere('S', zs + 0.08, x, 1.95, 2.75, 1); else { okno('S', zs + 0.06, x, F + 1.95, 1.95, 2.1, 2); o.kvader(x - 1.02, x + 1.02, F, F + 0.8, zs, zs + 0.22, TRA); } }
  b.box(28.9, F + 1.75, 20.75, 4.6, 3.4, 1.5, HN); for (const x of [27.5, 28.9, 30.3]) b.box(x, F + 1.9, 21.52, 1.2, 2.1, 0.04, SK); b.box(28.9, F + 0.4, 21.53, 4.5, 0.75, 0.06, TRA); okno('S', zs, 33.6, F + 2.1, 3, 1.5, 3); dvere('S', zs, 37.4, 1); for (const x of [36, 39.2]) { na('S', zs, x, F + 1.95, 0.03, 1.1, 1.5, 0.06, 0x4b4f50); na('S', zs, x, F + 1.95, 0.07, 1, 1.4, 0.02, x < 37 ? 0xd9cfb4 : 0xa9bcc4); } for (const x of [-2.2, -4.9, -7.6, -10.3]) { okno('S', zs, x, F + 2, 1.7, 1.9, 2); } b.box(-6.3, F + 3.25, zs + 0.1, 12.4, 0.35, 0.1, HN);
  b.box(20.3, F + 3.05, zs + 0.45, 41, 0.6, 0.16, HN); for (let x = -12; x < 41; x += 2.7) b.box(x, F + 3.28, 21.1, 0.14, 0.22, 1.5, HN); tab('PRÍCHOD K VLAKOM', 3.6, 0.36, 5.4, F + 3.12, zs + 0.55, 0, '#4a4c4c');
  b.box(4.9, F + 0.1, 21.45, 10.4, 0.7, 2.4, BET); for (let i = 1; i < 3; i++) b.box(4.9, F + 0.1 - i * 0.15, 21.45 + i * 0.36, 10.4 + i * 0.1, 0.7, 2.4, 0xb4ae9f); for (const x of [0, 9.9]) { b.rod([x, T, 21], [x, T + 0.95, 21], 0.03, 0xb9bcbc, 6).rod([x, F, 23.4], [x, F + 0.9, 23.4], 0.03, 0xb9bcbc, 6).rod([x, T + 0.95, 21], [x, F + 0.9, 23.4], 0.03, 0xb9bcbc, 6); }
  for (const x of [12.4, 16.2, 20]) { b.box(x, F + 0.46, 25.2, 2, 0.07, 0.5, 0x35527c).box(x, F + 0.85, 25.45, 2, 0.6, 0.06, 0x35527c); for (const s of [-0.75, 0.75]) b.box(x + s, F + 0.2, 25.2, 0.3, 0.45, 0.45, BET); b.box(x + 1.6, F + 0.55, 25.3, 0.42, 0.8, 0.36, 0xb8322b); } for (const x of [18.5, 24.6]) { b.rod([x, F, 24.2], [x, F + 0.95, 24.2], 0.25, 0xd8dcdc, 10); b.box(x, F + 0.98, 24.2, 0.5, 0.06, 0.5, 0x2f63b3); }
  // stojany a bicykle pri okraji chodníka
  const kolo = (x, z, c) => { const R = 0.34, y = F + R; for (const s of [-0.53, 0.53]) { let p = null; for (let i = 0; i <= 12; i++) { const a = i * PI / 6, q = [x, y + Math.sin(a) * R, z + s + Math.cos(a) * R]; if (p) b.rod(p, q, 0.022, 0x1d1e1f, 4); p = q; } } const A = [x, y, z - 0.53], S = [x, y + 0.46, z - 0.2], H = [x, y + 0.48, z + 0.4], P = [x, y - 0.03, z - 0.08], E2 = [x, y, z + 0.53]; for (const [p, q] of [[A, S], [A, P], [P, S], [P, H], [S, H], [H, E2]]) b.rod(p, q, 0.022, c, 4); b.box(x, y + 0.6, z - 0.22, 0.14, 0.06, 0.26, 0x222222).rod(H, [x, y + 0.66, z + 0.38], 0.02, 0x8d9294, 4).rod([x - 0.27, y + 0.68, z + 0.36], [x + 0.27, y + 0.68, z + 0.36], 0.018, 0x26282a, 4); }; for (let i = 0; i < 17; i++) { const x = 25 + i * 0.85; b.rod([x + 0.3, F, 33.6], [x + 0.3, F + 0.6, 33.6], 0.025, 0x9aa1a4, 5).rod([x + 0.3, F, 34.5], [x + 0.3, F + 0.6, 34.5], 0.025, 0x9aa1a4, 5).rod([x + 0.3, F + 0.6, 33.6], [x + 0.3, F + 0.6, 34.5], 0.025, 0x9aa1a4, 5); if (i % 4 !== 3) kolo(x, 34.05, [0x2f5f9c, 0xb8322b, 0x2b2d2f, 0xd7dadb, 0x3d6b45][i % 5]); }

  // --- východná budova: omietnutý štít, drevené steny, sedlová strecha; bránka medzi budovami
  { const x0 = 50.4, x1 = 98.5, z0 = -5, z1 = 7.6, y = F + 3.35, yr = F + 6.3, zm = 1.3; b.box((x0 + x1) / 2, F, zm, x1 - x0 + 0.1, 1.5, z1 - z0 + 0.1, 0x8c8375); o.kvader(x0, x0 + 0.4, F + 0.7, y, z0, z1, 0xdcd6c8); b.box((x0 + x1) / 2 + 0.2, F + 2.05, zm, x1 - x0 - 0.4, 2.7, z1 - z0, 0xb07a4c); for (let x = x0 + 0.8; x < x1; x += 0.6) for (const z of [z0 - 0.02, z1 + 0.02]) b.box(x, F + 2.05, z, 0.035, 2.65, 0.03, 0x875833);
    for (const s of [-1, 1]) doska(b, [[x0 - 0.5, y - 0.15, zm + s * 7.1], [x1 + 0.5, y - 0.15, zm + s * 7.1], [x1 + 0.5, yr, zm], [x0 - 0.5, yr, zm]], 0.14, 0x5d4436, HN); b.rod([x0 - 0.5, yr + 0.03, zm], [x1 + 0.5, yr + 0.03, zm], 0.09, 0x4d382d, 6); stit(x0 + 0.01, [[z0, y - 0.1], [z1, y - 0.1], [zm, yr - 0.15]], 0xdcd6c8); stit(x1 - 0.01, [[z0, y - 0.1], [z1, y - 0.1], [zm, yr - 0.15]], 0xb07a4c);
    okno('Z', x0, -1.4, F + 2, 1.3, 1.45, 2, 1); for (const x of [55, 62, 69, 83, 90]) okno('N', z0, x, F + 2.2, 1.5, 1.1, 2); for (const x of [58.5, 76, 95]) dvere('N', z0, x, 1.6, 2.4); for (const x of [56, 66, 76, 86, 94]) okno('S', z1, x, F + 2.2, 1.5, 1.1, 2); dvere('S', z1, 71, 2.4, 2.5); for (const x of [57, 72, 87]) b.box(x, yr + 0.2, 2.2, 0.6, 1.3, 0.6, 0x9b5a45); }
  for (let x = 47.75; x < 50.4; x += 0.16) b.rod([x, F + 0.1, -0.6], [x, F + 1.75, -0.6], 0.012, 0x6b6259, 4); for (const y of [0.15, 1.7]) b.rod([47.6, F + y, -0.6], [50.4, F + y, -0.6], 0.025, 0x6b6259, 5);

  // modré depo na druhej strane koľají je v stavby/depa.js, vedie doň koľaj

  // --- dlažba nástupišťa po betónové dosky, zábradlie na západnom konci
  b.box(3, F - 0.6, -2, 91, 1.2, 4, DLA); for (let z = -3.9; z < 0; z += 0.4) b.box(3, F + 0.002, z, 91, 0.008, 0.014, 0x6b6759); for (let x = -42; x < 48; x += 2) b.box(x, F + 0.002, -2, 0.014, 0.008, 4, 0x6b6759);
  for (let x = -44; x > -62; x -= 2) { b.rod([x, F - 0.8, -3.2], [x, F + 1.05, -3.2], 0.035, 0x23302a, 5); if (x < -44) for (const y of [0.35, 0.7, 1.05]) b.rod([x, F + y, -3.2], [x + 2, F + y, -3.2], 0.025, 0x23302a, 5); }
  // stĺpy s výstražným náterom, osvetlenie
  for (const [x, z, H] of [[33.2, -5.35, 9.4], [-24.5, -5.35, 9.4]]) { b.box(x, F + 0.12, z, 0.6, 0.3, 0.6, 0xc9b23a).rod([x, F, z], [x, F + H, z], 0.15, 0x3f4244, 10); for (let i = 0; i < 6; i++) b.rod([x, F + 0.3 + i * 0.28, z], [x, F + 0.58 + i * 0.28, z], 0.157, i % 2 ? 0x1c1c1c : 0xe2c21f, 10); }
  for (const [x, z, y, k] of [[-54, -4.6, F, -1], [-72, -4.6, F, -1], [104, -4.6, F, -1], [-50, -33, -0.5, 1], [-10, -33, -0.5, 1], [3, 30, F, 1], [47.5, 26, F, -1], [28, 31, F, 1]]) { const p = lampaJZ(b, x, y, z, k * PI / 2); svetla.push([...p, 0.36, 0.36]); lampy.push([p[0], p[1] - 0.05, p[2]]); }
  return { G, b, o, t, svetla, lampy };
}

export const mikulas = {
  nazov: 'Liptovský Mikuláš', p: [196053467, 490920368], os: [0.94673, 0.32202], podlazia: 2, zem: 0.28,
  /** vrátane prestrešenia, aby v ňom nestál stĺp trakcie */ casti: [[-32, 48.5, -5.8, 0], [-12.6, 40.6, 0, 21.9], [40.6, 47.6, 0, 8.3], [-39.3, -12.6, 0.6, 18], [50.4, 98.5, -5.8, 7.8]],
  obrys: [[-39.3, 1.8], [-12.6, 0], [47.4, 0], [47.4, 8.3], [40.6, 8.3], [40.6, 20.3], [-12.6, 20.3], [-12.6, 16.3], [-39.3, 16.3]],
  plocha: [-43, 100, -4, 36], stred: [4, 9],
  perony: { dlazba: 0x9d988a, hrana: 0xa8a294, bok: 0x7d776c, pas: [0xe3c02a, 0xe3c02a], krok: 1.3, odstup: 0.75 },
  dlazba: [-42.5, 48.5, -4.2, 0, F],
  postav,
};
