// Lisková zastávka: prízemná budova s dvojicou valbových striech, predsunutá dopravná kancelária s názvom a kryté podstenie na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad od koľaje a okolie priecestia podľa fotografie. Zadná a západná strana na nej nie sú, sú doplnené v rovnakom štýle.
// Budova stojí severne od trate: os x = západ pozdĺž koľaje, z = od koľaje na sever (prvá koľaj je na -7,7, druhá na -12,3), y = 0 temeno koľajnice, počiatok je v línii stĺpov.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, obraz } from './spolocne.js';
import { priehrada } from './vlachy.js';
import { doska } from './tepla.js';
import { podpisy, napis } from './graffiti.js';

const F = 0.37, OM = 0xf0f0ea, SOK = 0x4f514b, HN = 0x3f2b22, HN2 = 0x55332a, SK = 0x232a2e, KR = 0x5c4c3a, BET = 0xa39d90, DLA = 0x948d84, ZL = 0x6f8376, SV = 0xd7dadb, E1 = F + 4.55, E2 = F + 4.1;
const P1 = podpisy(41, 1), P2 = podpisy(44, 3), N1 = napis('LISKOVÁ', 'ohen', 14);

function postav(nazov, textMat) {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [], lampy = [], PI = Math.PI;
  const stena = (x0, x1, z0, z1, top) => { b.box((x0 + x1) / 2, F, (z0 + z1) / 2, x1 - x0 + 0.08, 1.5, z1 - z0 + 0.08, SOK); o.kvader(x0, x1, F + 0.74, top, z0, z1, OM); };
  // kváder na stene: N = ku koľaji, S = dozadu, V = východ (-x), Z = západ (+x)
  const na = (d, k, u, y, v, w, h, hr, c) => (d === 'N' ? b.box(u, y, k - v, w, h, hr, c) : d === 'S' ? b.box(u, y, k + v, w, h, hr, c) : b.box(d === 'V' ? k - v : k + v, y, u, hr, h, w, c));
  const okno = (d, k, u, y, w, h, kr = 2, mreza = 0) => { na(d, k, u, y, 0.02, w + 0.14, h + 0.14, 0.07, HN); na(d, k, u, y, 0.045, w, h, 0.05, SK); for (let i = 1; i < kr; i++) na(d, k, u - w / 2 + w * i / kr, y, 0.07, 0.07, h, 0.03, HN); na(d, k, u, y - h / 2 - 0.1, 0.07, w + 0.2, 0.05, 0.16, SOK); if (mreza) { for (let i = 0; i <= Math.round(w / 0.16); i++) na(d, k, u - w / 2 + i * 0.16, y, 0.12, 0.018, h, 0.018, 0x2b2a29); na(d, k, u, y, 0.12, w, 0.03, 0.02, 0x2b2a29); } };
  const dvere = (d, k, u, w, sklo) => { na(d, k, u, F + 1.27, 0.02, w + 0.16, 2.58, 0.07, HN); na(d, k, u, F + 1.05, 0.05, w, 2.08, 0.05, HN2); na(d, k, u, F + 2.33, 0.05, w, 0.36, 0.05, SK); if (sklo) for (const e of w > 1.2 ? [-w / 4, w / 4] : [0]) na(d, k, u + e, F + 1.45, 0.08, (w > 1.2 ? w / 2 : w) - 0.26, 0.95, 0.02, SK); na(d, k, u + w * 0.06, F + 1.02, 0.1, 0.05, 0.16, 0.05, SV); };

  // --- murivo: západný blok, predsunutá kancelária, steny za podstením
  stena(8.3, 21.1, 0.3, 10.5, E1); stena(10.3, 14.9, -1.35, 0.3, F + 5.8); stena(-3.3, 8.3, 2.8, 10.5, E2 + 0.1); b.box(12.6, F + 5.86, -0.45, 4.9, 0.14, 2.1, 0xc9cfd0).box(12.6, F + 5.95, -0.45, 5, 0.05, 2.2, ZL);
  // --- strechy: vyššia valbová na západe, nižšia nad podstením; hnedá krytina, zelenkavé odkvapy
  { const y = E1, h = 4.15, x0 = 7.75, x1 = 21.75, z0 = -0.3, z1 = 11.15, zr = 5.42, a = [x0, y, z0], c = [x1, y, z0], d = [x1, y, z1], e = [x0, y, z1], A = [13.4, y + h, zr], B = [16.1, y + h, zr]; for (const P of [[a, c, B, A], [d, e, A, B], [e, a, A], [c, d, B]]) doska(b, P, 0.16, KR, HN); b.rod(A, B, 0.09, 0x4d3f30, 6); for (const [q, r] of [[a, A], [c, B], [d, B], [e, A]]) b.rod(q, r, 0.07, 0x4d3f30, 5); for (const [q, r] of [[a, c], [c, d], [d, e]]) b.rod([q[0], y - 0.1, q[2]], [r[0], y - 0.1, r[2]], 0.07, ZL, 6); }
  { const y = E2, h = 3.35, x0 = -6.75, x1 = 9.4, z0 = -0.75, z1 = 11.1, zr = 5.2, a = [x0, y, z0], c = [x1, y, z0], d = [x1, y, z1], e = [x0, y, z1], A = [-1.1, y + h, zr], B = [11, y + h, zr]; for (const P of [[a, c, [11, y, z0], B, A], [[11, y, z1], d, e, A, B], [e, a, A]]) doska(b, P.length === 5 ? [P[0], P[2] === c ? P[1] : P[2], P[3], P[4]] : P, 0.16, KR, HN); b.rod(A, B, 0.09, 0x4d3f30, 6).rod(a, A, 0.07, 0x4d3f30, 5).rod(e, A, 0.07, 0x4d3f30, 5); for (const [q, r] of [[a, [10.2, y, z0]], [e, a], [d, e]]) b.rod([q[0], y - 0.1, q[2]], [r[0], y - 0.1, r[2]], 0.07, ZL, 6); }
  for (const [x, z, y0, y1] of [[11.3, 2.6, E1 + 1.6, E1 + 4], [17.2, 7.4, E1 + 2, E1 + 4.5], [-0.6, 6.3, E2 + 2.2, E2 + 4.1]]) { b.box(x, (y0 + y1) / 2, z, 0.72, y1 - y0, 0.6, 0xa9aaa6).box(x, y1 + 0.05, z, 0.92, 0.12, 0.8, BET); for (const s of [-0.22, 0.22]) b.box(x + s, y1 + 0.2, z, 0.12, 0.2, 0.5, 0x8b8c88); b.box(x, y1 + 0.33, z, 0.86, 0.06, 0.74, BET); } b.rod([14.4, E1 + 4.1, 5.4], [14.4, E1 + 6.6, 5.4], 0.025, 0x6d7274, 4);
  // --- podstenie: drevený podhľad a obklad, biele stĺpy s tmavou pätkou aj na východnej strane
  b.box(1.1, E2 - 0.14, 1.1, 14.2, 0.06, 3.5, 0x6b4636).box(-4.9, E2 - 0.14, 6.6, 3.1, 0.06, 7.9, 0x6b4636); b.box(1.1, E2 - 0.55, -0.12, 14.3, 0.86, 0.1, 0x4c2e24).box(-6.05, E2 - 0.55, 5.1, 0.1, 0.86, 10.4, 0x4c2e24); for (let i = 1; i < 5; i++) b.box(1.1, E2 - 0.98 + i * 0.17, -0.18, 14.3, 0.015, 0.02, 0x36201a);
  for (const [x, z] of [[5.3, 0.15], [-1.1, 0.15], [-5.8, 0.15], [-5.8, 3.4], [-5.8, 6.7], [-5.8, 10]]) { o.kvader(x - 0.21, x + 0.21, F + 0.6, E2 - 0.15, z - 0.21, z + 0.21, OM); b.box(x, F + 0.28, z, 0.46, 0.72, 0.46, SOK); }
  b.rod([-6.35, F, -0.62], [-6.35, E2 - 0.7, -0.62], 0.055, SV, 8).rod([-6.35, E2 - 0.7, -0.62], [-6.6, E2 - 0.15, -0.75], 0.055, SV, 8); b.rod([21.2, F, 0.15], [21.2, E1 - 0.15, 0.15], 0.055, SV, 8);

  // --- okná a dvere
  okno('N', 0.3, 19.3, F + 2, 1.75, 1.4); okno('N', 0.3, 16.1, F + 2, 1.45, 1.4); okno('N', -1.35, 12.6, F + 2.15, 3.3, 1.55, 4, 1); okno('V', 10.3, -0.55, F + 2.1, 0.55, 1.5, 1); dvere('V', 8.3, 1.75, 0.95, 0);
  okno('N', 2.8, 6.1, F + 2.05, 1.65, 1.35, 3); dvere('N', 2.8, 3.3, 1.45, 1); dvere('N', 2.8, 0.2, 0.95, 0); na('N', 2.8, 0.2, F + 1.6, 0.09, 0.45, 0.6, 0.02, 0xcbbcae); okno('V', -3.3, 5, F + 2, 1.3, 1.3); dvere('V', -3.3, 7.8, 1, 0);
  for (const x of [-1, 2.4, 5.6, 10.5, 13.6, 17, 19.6]) okno('S', 10.5, x, F + 2, 1.3, 1.3); for (const z of [3, 7.4]) okno('Z', 21.1, z, F + 2, 1.4, 1.3);
  // --- názov, svietidlo, vývesky a lavičky
  const tab = (txt, w, h, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(txt, { bg: '#27407f', fg: '#ffffff', w: 512, h: Math.round(512 * h / w) })); m.position.set(12.6, y, -1.46); m.rotation.y = PI; G.add(m); }; b.box(12.6, F + 4.05, -1.4, 2.66, 0.76, 0.06, SV).box(12.6, F + 3.4, -1.4, 1.42, 0.52, 0.06, SV); tab('LISKOVÁ', 2.6, 0.7, F + 4.05); tab('zastávka', 1.36, 0.46, F + 3.4);
  b.rod([12.8, F + 4.95, -1.38], [12.8, F + 4.9, -1.75], 0.025, SV, 5).box(12.8, F + 4.84, -1.85, 0.3, 0.12, 0.4, 0xc3bb9a); svetla.push([12.8, F + 4.76, -1.85, 0.24, 0.3]); lampy.push([12.8, F + 4.7, -1.9]); for (const x of [4.4, -2.4]) { b.box(x, E2 - 0.22, 1.3, 1.1, 0.08, 0.22, 0xe6e6de); svetla.push([x, E2 - 0.28, 1.3, 1, 0.18]); }
  for (const [x, c] of [[1.75, 0xe9e6da], [4.7, 0xd8d3b9]]) na('N', 2.8, x, F + 1.75, 0.03, 0.62, 0.85, 0.05, 0x4d5357), na('N', 2.8, x, F + 1.75, 0.06, 0.54, 0.76, 0.02, c);
  for (const x of [1.75, -1.75, 5.8]) { for (const e of [-0.13, 0, 0.13]) b.box(x, F + 0.46, 2.2 + e, 1.75, 0.045, 0.1, 0x6d4a34); for (const e of [0.66, 0.82]) b.box(x, F + e, 2.47, 1.75, 0.1, 0.04, 0x6d4a34); for (const s of [-0.72, 0.72]) b.box(x + s, F + 0.23, 2.2, 0.07, 0.46, 0.42, 0x3a3d3e).box(x + s, F + 0.65, 2.48, 0.06, 0.5, 0.05, 0x3a3d3e); } b.rod([7.6, F, 0.9], [7.6, F + 0.8, 0.9], 0.22, 0x3e5a48, 10);
  G.add(obraz(1.6, 0.7, 512, PI, 20, F + 0.95, 0.24, P1)); G.add(obraz(1.1, 0.6, 512, PI / 2, 21.15, F + 1.3, 5.2, P1));

  // --- dlažba po nástupište a k ceste
  b.box(7.2, F - 0.6, -0.62, 30.4, 1.2, 6.9, DLA).box(-4.7, F - 0.6, 6.8, 6.6, 1.2, 8, DLA); for (let x = -7; x < 22; x += 2.4) b.box(x, F + 0.003, -0.62, 0.03, 0.01, 6.8, 0x7d766d);

  // --- betónový domček za cestou s graffiti a plechovými dverami
  { const x0 = -32.5, x1 = -23.5, z0 = 1.2, z1 = 4.6, y = -0.2; b.box(-28, y - 0.3, 2.9, 9.6, 1.2, 4, 0x8c877b); o.kvader(x0, x1, y + 0.3, y + 3.15, z0, z1, 0xc9bfa8); b.box(-28, y + 3.25, 2.9, 9.5, 0.2, 3.9, 0xaea797).box(-28, y + 3.4, 2.9, 9.3, 0.12, 3.7, 0x6d675c); for (const x of [-32.4, -26, -23.6]) b.box(x, y + 1.75, z0 - 0.03, 0.22, 2.8, 0.1, 0xb0a996); b.box(-31, y + 1.5, z0 - 0.04, 1.2, 2.2, 0.07, 0x86a3b4).box(-31.4, y + 1.45, z0 - 0.09, 0.05, 0.2, 0.04, 0x3b3f42); G.add(obraz(3.4, 1.3, 1024, PI, -27.9, y + 1.6, z0 - 0.03, P2)); G.add(obraz(2.9, 1.5, 1024, PI / 2, x1 + 0.03, y + 1.5, 2.9, N1)); for (const x of [-32, -30.2, -28.5]) b.rod([x, y + 0.3, 0.5], [x, y + 1.3, 0.5], 0.025, 0x7a4a3a, 5); for (const h of [0.8, 1.3]) b.rod([-32, y + h, 0.5], [-28.5, y + h, 0.5], 0.02, 0x7a4a3a, 5); }

  // --- stožiare a lampy: priehradový sivý pri druhom nástupišti, svetelná tabuľa odzadu, nízke lampy na nástupištiach
  priehrada(b, 2.2, -18.6, -0.35, 11.5, 0.75, 0.4, false, 0x9aa1a4);
  { const x = 8.4, z = -18.2; b.box(x, -0.3, z, 0.7, 0.8, 0.7, BET).rod([x, 0, z], [x, 7.6, z], 0.1, 0xaab0b2, 8).box(x, 6.6, z + 0.32, 1.1, 1.7, 0.4, 0x8f989b).box(x, 5.5, z + 0.1, 0.9, 0.08, 0.7, 0x8f989b); for (let y = 0.8; y < 6; y += 0.34) b.rod([x - 0.2, y, z - 0.14], [x + 0.2, y, z - 0.14], 0.016, 0xaab0b2, 4); }
  for (const [x, z, y, k] of [[-5.2, -3.2, F, -1], [17.5, -3.2, F, -1], [38, -3.4, 0, -1], [-6.6, -15.6, -0.1, 1], [16, -15.6, -0.1, 1], [38, -15.6, -0.1, 1]]) { b.box(x, y - 0.4, z, 0.36, 0.9, 0.36, BET).rod([x, y, z], [x, y + 1.2, z], 0.075, 0xa7acad, 8).rod([x, y + 1.2, z], [x, y + 5.4, z], 0.05, 0xa7acad, 8).box(x, y + 5.45, z + k * 0.3, 0.3, 0.09, 0.8, 0x8d9294); svetla.push([x, y + 5.39, z + k * 0.35, 0.22, 0.5]); lampy.push([x, y + 5.35, z + k * 0.4]); }
  return { G, b, o, t, svetla, lampy };
}

export const liskova = {
  nazov: 'Lisková zastávka', p: [193537429, 490874576], os: [-0.93691, 0.34957], podlazia: 1, zem: 0.3,
  casti: [[8.3, 21.1, -1.35, 10.5], [-6, 8.3, -0.6, 10.5], [-32.5, -23.5, 1.2, 4.6]],
  obrys: [[-6, 0], [21.1, 0], [21.1, 10.5], [-6, 10.5]],
  plocha: [-8.5, 23, -4, 13],
  perony: { dlazba: 0x8d8b86, hrana: 0xb5b0a4, bok: 0x8b867a, pas: [0xaca697, 0xe9e3b4] },
  dlazba: [-8, 22.4, -4.07, 2.8, F],
  postav,
};
