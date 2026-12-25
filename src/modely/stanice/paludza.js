// Výhybňa Paludza: prízemná prevádzková budova s plochou strechou, presklenou dopravnou kanceláriou a technologickou časťou.
// Pôdorys, nástupištia a cesty sú z OpenStreetMap. Fotografia nebola k dispozícii, preto je vzhľad ODHAD podľa bežných prevádzkových budov výhybní na tejto trati.
// Budova stojí severne od trate: os x = západ pozdĺž koľají, z = od koľají na sever (bližšia koľaj je na -15), y = 0 temeno koľajnice, počiatok je juhovýchodný roh.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { Mur } from './spolocne.js';
import { priehrada } from './vlachy.js';

const F = 0.3, OM = 0xe9e5d8, SOK = 0x77736a, HN = 0x4a3228, SK = 0x232b30, KOV = 0x6d7f8a, BET = 0xa39d90, DLA = 0x928c80, SV = 0xcfd3d3, PI = Math.PI;

function postav(nazov, textMat) {
  const G = new THREE.Group(), b = new Builder(), o = new Mur(1.1), t = new Mur(0.62), svetla = [], lampy = [];
  const na = (d, k, u, y, v, w, h, hr, c) => (d === 'N' ? b.box(u, y, k - v, w, h, hr, c) : d === 'S' ? b.box(u, y, k + v, w, h, hr, c) : b.box(d === 'V' ? k - v : k + v, y, u, hr, h, w, c)); // N = ku koľajám, S = dozadu, V = -x, Z = +x
  const okno = (d, k, u, y, w, h, n = 2, mreza = 0) => { na(d, k, u, y, 0.02, w + 0.14, h + 0.14, 0.07, SV); na(d, k, u, y, 0.045, w, h, 0.05, SK); for (let i = 1; i < n; i++) na(d, k, u - w / 2 + w * i / n, y, 0.07, 0.07, h, 0.03, SV); na(d, k, u, y - h / 2 - 0.1, 0.07, w + 0.2, 0.05, 0.18, 0x9aa1a2); if (mreza) { const m = Math.round(w / 0.16); for (let i = 0; i <= m; i++) na(d, k, u - w / 2 + w * i / m, y, 0.12, 0.018, h, 0.018, 0x3a3d3e); } };
  const dvere = (d, k, u, w, h = 2.1, c = HN) => { na(d, k, u, F + h / 2, 0.02, w + 0.14, h + 0.1, 0.07, SV); na(d, k, u, F + h / 2, 0.05, w, h, 0.05, c); if (w > 1.3) na(d, k, u, F + h / 2, 0.08, 0.03, h, 0.02, 0x2b2320); na(d, k, u + w * 0.34, F + 1.05, 0.09, 0.05, 0.14, 0.05, 0xd5d8d8); };
  const stena = (x0, x1, z0, z1, top) => { b.box((x0 + x1) / 2, F - 0.1, (z0 + z1) / 2, x1 - x0 + 0.08, 1.2, z1 - z0 + 0.08, SOK); o.kvader(x0, x1, F + 0.5, top, z0, z1, OM); };
  const strecha = (x0, x1, z0, z1, y) => { b.box((x0 + x1) / 2, y + 0.16, (z0 + z1) / 2, x1 - x0 + 0.9, 0.34, z1 - z0 + 0.9, 0x5c4a3e).box((x0 + x1) / 2, y + 0.35, (z0 + z1) / 2, x1 - x0 + 0.98, 0.05, z1 - z0 + 0.98, SV).box((x0 + x1) / 2, y + 0.37, (z0 + z1) / 2, x1 - x0 + 0.7, 0.04, z1 - z0 + 0.7, 0x4c4b48); };

  // --- vyššia technologická časť na západe, nižšia prevádzková, prístavok na východe
  const H1 = F + 3.55, H2 = F + 4.3; stena(0, 17, 0, 12.3, H1); stena(17, 29, -0.2, 12.3, H2); stena(-4.8, 0, 5.2, 12.3, F + 3); strecha(0, 16.6, 0, 12.3, H1); strecha(17, 29, -0.2, 12.3, H2); strecha(-4.8, -0.5, 5.2, 12.3, F + 3);
  // dopravná kancelária: presklený výstupok ku koľajam
  stena(4.2, 10.4, -1.5, 0, H1); b.box(7.3, H1 + 0.16, -0.95, 7, 0.34, 2, 0x5c4a3e).box(7.3, H1 + 0.35, -0.95, 7.08, 0.05, 2.08, SV); okno('N', -1.5, 7.3, F + 2.05, 5.5, 1.55, 5); okno('V', 4.2, -0.75, F + 2.05, 1, 1.55, 1); okno('Z', 10.4, -0.75, F + 2.05, 1, 1.55, 1); b.box(7.3, F + 0.95, -1.53, 6.2, 0.4, 0.05, HN);
  okno('N', 0, 1.5, F + 2.05, 1.5, 1.35); dvere('N', 0, 3.3, 0.95); okno('N', 0, 12.2, F + 2.05, 1.8, 1.35, 3); okno('N', 0, 15.2, F + 2.05, 1.8, 1.35, 3); for (const x of [19.4, 23.2]) dvere('N', -0.2, x, 1.9, 2.6, KOV); for (const x of [21.3, 25.6, 27.6]) okno('N', -0.2, x, F + 3.1, 1.1, 0.6, 1, 1); for (const x of [18.8, 27.2]) { na('N', -0.2, x, F + 1.1, 0.03, 0.9, 0.6, 0.05, 0x8f9698); for (let i = 0; i < 5; i++) na('N', -0.2, x, F + 0.88 + i * 0.11, 0.07, 0.84, 0.03, 0.03, 0x6d7274); }
  for (const x of [2, 5.2, 8.4, 11.6, 14.8]) okno('S', 12.3, x, F + 2.05, 1.5, 1.35); dvere('S', 12.3, 20, 1.9, 2.6, KOV); okno('S', 12.3, 25, F + 3, 1.8, 0.6, 2, 1); for (const z of [3, 9]) okno('Z', 29, z, F + 3.1, 1.2, 0.6, 1, 1); dvere('N', 5.2, -2.6, 0.95); okno('V', -4.8, 8.8, F + 1.95, 1.2, 1.1); okno('V', 0, 2.5, F + 2.05, 1.5, 1.35);
  b.box(12.4, H1 + 0.9, 7.4, 0.7, 1.4, 0.7, 0x9b5a45).box(12.4, H1 + 1.65, 7.4, 0.9, 0.1, 0.9, BET); for (const x of [3, 9, 20, 26]) b.rod([x, H1 + 0.3, 9], [x, H1 + 0.95, 9], 0.09, 0x8b9192, 8); b.rod([28, H2 + 0.3, 11], [28, H2 + 6.5, 11], 0.05, SV, 6).rod([27.2, H2 + 5.6, 11], [28.8, H2 + 5.6, 11], 0.02, SV, 4).rod([27.4, H2 + 6.1, 11], [28.6, H2 + 6.1, 11], 0.02, SV, 4);
  for (const [x, z, y] of [[0.1, -0.12, H1], [16.8, -0.32, H1], [28.9, -0.32, H2]]) b.rod([x, F, z], [x, y, z], 0.05, SV, 8);
  // názov, svetlá, lavička
  const tab = (w, h, sm, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat('PALUDZA', { bg: '#27407f', fg: '#ffffff', w: 512, h: Math.round(512 * h / w) })); m.position.set(x, y, z); m.rotation.y = sm; G.add(m); }; b.box(7.3, F + 3.2, -1.55, 3.3, 0.62, 0.06, SV); tab(3.2, 0.54, PI, 7.3, F + 3.2, -1.6); b.box(29.03, F + 2.4, 6, 0.06, 0.62, 3.3, SV); tab(3.2, 0.54, PI / 2, 29.08, F + 2.4, 6);
  for (const [x, z] of [[3.3, -0.2], [21.3, -0.4]]) { b.box(x, F + 2.75, z - 0.1, 0.3, 0.16, 0.24, 0xe4e3db); svetla.push([x, F + 2.66, z - 0.12, 0.26, 0.2]); lampy.push([x, F + 2.6, z - 0.2]); } b.box(13.7, F + 0.46, -0.6, 1.9, 0.06, 0.42, 0x6d4a34).box(13.7, F + 0.8, -0.38, 1.9, 0.3, 0.05, 0x6d4a34); for (const s of [-0.75, 0.75]) b.box(13.7 + s, F + 0.22, -0.55, 0.08, 0.45, 0.4, BET);

  // --- betónový chodník okolo budovy a cestička ku koľajam
  b.box(12.1, F - 0.55, -1.6, 36, 1.1, 3.4, DLA).box(-2.6, F - 0.55, 3.2, 5.2, 1.1, 6.4, DLA).box(30.2, F - 0.55, 6, 2.2, 1.1, 14, DLA); for (let x = -5; x < 30; x += 2) b.box(x, F + 0.003, -1.6, 0.03, 0.01, 3.4, 0x7d766d); b.box(29, F - 0.42, -5.5, 1.8, 0.86, 4.7, DLA);
  // transformátor v ohrade a káblové skrine pri západnej strane
  { const x = 35.6, z = 7.4, y = 0; b.box(x, y - 0.2, z, 3.4, 0.9, 2.6, BET).box(x, y + 1.15, z, 2.2, 1.7, 1.4, 0x6f8378).box(x, y + 2.1, z, 1.2, 0.3, 0.7, 0x5e7066); for (let i = 0; i < 7; i++) for (const s of [-1, 1]) b.box(x - 0.9 + i * 0.3, y + 1.1, z + s * 0.82, 0.05, 1.3, 0.25, 0x5e7066); for (const s of [-0.6, 0, 0.6]) b.rod([x + s, y + 2.2, z], [x + s, y + 2.75, z], 0.05, 0x7a3f2c, 6); } for (const x of [31.9, 33]) b.box(x, 0.7, 0.4, 0.8, 1.6, 0.5, 0xa7aca9);
  // stožiare a lampy
  priehrada(b, -9, -5.2, -0.6, 11.6, 0.6, 0.36, false, 0x9aa1a4);
  for (const [x, z, k] of [[-2, -4, -1], [16, -4, -1], [36, -4, -1], [48, -10, -1]]) { const H = 6.8; b.box(x, -0.4, z, 0.45, 1.1, 0.45, BET).rod([x, 0, z], [x, H, z], 0.07, 0xa7acad, 8).rod([x, H, z], [x, H + 0.25, z + k * 0.9], 0.04, 0xa7acad, 6).box(x, H + 0.24, z + k * 1.1, 0.28, 0.12, 0.6, 0xc9ccca); svetla.push([x, H + 0.17, z + k * 1.1, 0.22, 0.5]); lampy.push([x, H + 0.1, z + k * 1.1]); }
  return { G, b, o, t, svetla, lampy };
}

export const paludza = {
  nazov: 'Výhybňa Paludza', p: [195216151, 490911280], os: [-0.98631, -0.16488], podlazia: 1, zem: 0.22,
  casti: [[0, 17, -1.5, 12.3], [17, 29, -0.2, 12.3], [-4.8, 0, 5.2, 12.3], [33.8, 37.4, 6, 8.8]],
  obrys: [[0, 0], [29, -0.2], [29, 12.3], [-4.8, 12.3], [-4.8, 5.2], [0, 5.2]],
  plocha: [-7, 39, -4, 13.5], stred: [12, 6],
  dlazba: [-5.9, 30.1, -3.3, 0, F],
  postav,
};
