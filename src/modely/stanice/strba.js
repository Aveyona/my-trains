// Štrba: trojpodlažná budova s vysokou valbovou strechou a trojuholníkovými vikiermi, pás okien nad krytým nástupišťom, dlhé prestrešenie a nízka prístavba na východe.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa fotografií z Wikimedia Commons. Zadná strana je zjednodušená, hala ozubnicovej železnice v modeli nie je.
// Os x = západ pozdĺž koľají, z = od koľají na sever (prvá koľaj je na -4, druhá na -9,5), počiatok je juhovýchodný roh prístavby.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xe6e2cf, KR = 0x59604a, ZE = 0x2f5b45, RAM = 0x5a3a2c, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x7d776a, vs: 0.8, RAM, OD: 0x4d6b58, KR, LEM: ZE, DR: 0x5a3226 }, textMat), { b, o, okno, dvere, na } = S, X0 = 33, XM = 62.4, X1 = 75, ZP = 1.4, Z1 = 14.6, E = F + 9.7, R = F + 15.2;
  // západný blok na celú výšku, stredná časť s poschodím nad otvoreným prízemím, východný koniec
  S.stena(XM, X1, ZP, Z1, E); S.stena(X0, XM, 5.4, Z1, F + 4.2); o.kvader(X0, XM, F + 3.9, E, ZP, Z1, OM); S.valba(X0, X1, ZP, Z1, E, R, { pe: 0.75, h0: 6.4, h1: 6.4 });
  for (let i = 0; i < 9; i++) { const x = 37.6 + i * 3.9, k = (R - E) / 6.6, z = ZP + 1.5, y = E + 1.5 * k + 0.12, zb = z + 0.95 / k; S.stit([[x - 0.62, y, z], [x + 0.62, y, z], [x, y + 0.95, z]], 0x23302a); for (const s of [-1, 1]) { S.stit([[x + s * 0.8, y - 0.05, z - 0.12], [x, y + 1.05, z - 0.12], [x, y + 1.05, zb + 0.2]], KR); b.rod([x + s * 0.8, y - 0.02, z - 0.12], [x, y + 1.05, z - 0.12], 0.05, 0x6fa07a, 4); } }
  b.box(36, E + 1.3, 3.4, 4.6, 1.2, 3, 0x2a4a3a).box(36, E + 1.95, 3.2, 5.2, 0.12, 3.8, ZE); na('N', 1.9, 36, E + 1.35, 0.02, 3.4, 0.7, 0.05, 0x9fb1ba); S.komin(70.5, 6.6, R - 2.4, R + 1.6, { c: 0xa9382c, w: 1.9, d: 1.1 }); S.komin(41, 9.4, R - 2, R + 1, { c: 0xa9382c, w: 1.4, d: 0.9 });
  // okná: západný blok, pás okien strednej časti, východné okno
  for (const y of [1.9, 5.3, 8.1]) for (const [i, x] of [64.6, 67.2, 69.6, 73].entries()) if (y > 2 || i !== 2) okno('N', ZP, x, F + y, i === 3 ? 1.9 : 1.05, y > 7 ? 1.25 : 1.55, { n: i === 3 ? 3 : 1 }); for (const y of [2, 5.3, 8.1]) for (const z of [4, 8, 12]) okno('V', X1, z, F + y, 1.1, y > 7 ? 1.25 : 1.55, { n: 1 });
  for (let i = 0; i < 5; i++) { const x = 41.6 + i * 4.45; okno('N', ZP, x, F + 5.95, 3.75, 1.75, { n: 4 }); na('N', ZP, x + 2.23, F + 5.95, 0.03, 0.55, 1.9, 0.06, 0x7d7a5c); } okno('N', ZP, 36, F + 5.95, 2.7, 1.8, { n: 3 }); b.box(XM - 14.7, F + 4.65, ZP - 0.05, 29.4, 0.14, 0.12, 0x7da08a);
  // vchod so strieškou a dreveným zádverím, tabuľa ŠTRBA
  b.box(69.6, F + 1.3, 0.8, 2, 2.6, 1.2, 0x5a3226); dvere('N', 0.2, 69.6, 1.3, 2.1, { sklo: 1, r: 0x5a3226 }); S.sedlo(1, 0.1, 1.5, 68.4, 70.8, F + 2.6, F + 3.3, { pe: 0.2, pr: 0.2, st: 0x6b4634, st1: 0 }); S.tab(nazov.toUpperCase(), 2.7, 0.75, 52.7, F + 4.75, -0.35);
  // prízemie pod poschodím: tmavá zadná stena s dverami a oknami, stĺpy, dlhé prestrešenie
  for (let i = 0; i < 6; i++) { const x = 36 + i * 4.6; i % 2 ? dvere('N', 5.4, x, 1.8, 2.5, { sklo: 1, r: RAM }) : okno('N', 5.4, x, F + 1.95, 2, 1.7, { n: 3 }); } b.box((X0 + XM) / 2, F + 3.95, 3.4, XM - X0, 0.12, 4, 0x4a3a2e);
  S.pult(4.6, XM + 0.4, ZP + 0.1, F + 4.45, -0.5, F + 3.65, { l: ZE, pod: 0x5b4634 }); b.box(18.8, F + 4, 4.6, 28.4, 0.22, 7, 0x5b6a5c).box(18.8, F + 3.88, 4.6, 28.2, 0.06, 6.8, 0x5b4634); b.box(33.6, F + 3.5, 0.1, 57.4, 0.24, 0.2, 0x35453b);
  for (let i = 0; i < 12; i++) { const x = 5.4 + i * 5.1; b.box(x, F + 1.7, 0.1, 0.26, 3.4, 0.26, i % 3 ? 0x35453b : 0x6b2f24).box(x, F + 0.1, 0.1, 0.5, 0.2, 0.5, 0xa39d90); for (const s of [-1, 1]) b.rod([x, F + 2.8, 0.1], [x + s * 0.8, F + 3.42, 0.1], 0.06, 0x35453b, 4); }
  S.stena(5, X0, 7.2, 8, F + 3.9); for (const x of [8, 12, 16.4, 21, 25.6, 30]) x === 16.4 || x === 25.6 ? dvere('N', 7.2, x, 1.5, 2.3, { sklo: 1, r: RAM }) : okno('N', 7.2, x, F + 1.95, 1.5, 1.4, { n: 2 });
  for (const x of [10, 19, 28, 38, 47, 57]) { S.svetlo(x, F + 3.5, 2.6); S.lavicka(x + 2.2, x < X0 ? 6.4 : 4.6, { w: 2.2 }); } for (const x of [23, 44]) S.kos(x, 1.2, 0xcfd2cf); b.box(46, F + 3.1, 0.6, 0.14, 0.6, 0.6, 0x3a3d3e); for (const s of [-1, 1]) b.box(46 + s * 0.08, F + 3.1, 0.6, 0.01, 0.52, 0.52, 0xf1f1ea);
  // prístavba na východe, nízke krídlo na západe a zadný trakt
  S.stena(0, 5, 0, 8, F + 3.7); S.plocha(0, 5, 0, 8, F + 3.7, { c: 0xb9b6a6, h: 0.22, pe: 0.15 }); okno('Z', 0, 2.6, F + 1.9, 0.8, 1.4, { n: 1 }); S.tab(nazov.toUpperCase(), 1.9, 0.62, -0.06, F + 3, 4.6, -PI / 2); S.stena(-7, 0, 6.4, 8, F + 2.9); okno('N', 6.4, -4, F + 2.1, 0.9, 0.6, { p: 0, n: 1 });
  S.stena(76, 90, 5.6, 14.6, F + 4.4); S.plocha(76, 90, 5.6, 14.6, F + 4.4, { c: 0xc9c5b6, h: 0.3 }); for (const x of [78.5, 82, 85.5, 88.4]) okno('N', 5.6, x, F + 2.2, 1.4, 1.5, { c: 0xe9e7df }); S.stena(40, 74, Z1, 25, F + 6.4); S.plocha(40, 74, Z1, 25, F + 6.4, { c: 0xb9b6a6 }); for (let i = 0; i < 8; i++) for (const y of [1.9, 4.9]) okno('S', 25, 42.4 + i * 4.2, F + y, 1.8, 1.4);
  // dlažba, záhon z tvaroviek s kríkmi, historické návestidlá a drezina na výstavke
  S.dlazba(-1, 92, -1.75, 2, { c: 0xa57a68, k: 1.5 }); S.dlazba(5, XM, 2, 8, { c: 0x6d6a66, k: 3 }); for (let i = 0; i < 27; i++) b.box(64.5 + i * 0.95, F + 0.24, -0.15, 0.85, 0.5 + (i % 2) * 0.1, 0.4, 0x7a4a3c); for (const [x, s] of [[65.4, 1], [67, 1.1], [72, 1], [73.4, 0.85], [76.4, 0.8], [79, 0.9]]) b.geo(new b0(s * 0.75), 0x3f6b2e, new M4().makeScale(1.15, 0.85, 0.9).setPosition(x, F + 0.65, 0.65));
  { const x = 84, z = 2.4; b.box(x, F + 0.62, z, 2.6, 0.12, 1.5, 0x2b2320); for (const e of [-0.8, 0.8]) for (const s of [-0.6, 0.6]) b.rod([x + e, F + 0.32, z + s - 0.05], [x + e, F + 0.32, z + s + 0.05], 0.28, 0x1c1c1c, 12); b.rod([x + 2.6, F, z], [x + 2.6, F + 3.1, z], 0.06, 0x2f3437, 6).rod([x + 2.6, F + 3.4, z - 0.05], [x + 2.6, F + 3.4, z + 0.02], 0.5, 0xe39a1e, 18).rod([x + 2.6, F + 3.4, z - 0.03], [x + 2.6, F + 3.4, z + 0.03], 0.55, 0xf0efe9, 18); for (let i = 0; i < 9; i++) b.rod([x - 5, F + i * 0.6, z], [x - 5, F + 0.6 + i * 0.6, z], 0.08, i % 2 ? 0xf0f0ec : 0xc4261d, 8); b.box(x - 5.7, F + 5.1, z - 0.1, 1.5, 0.26, 0.05, 0xc4261d).box(x - 5.7, F + 5.1, z - 0.13, 1.1, 0.12, 0.03, 0xf0f0ec); }
  for (const [x, z] of [[2, -1], [96, -1], [-22, -3.4]]) S.jz(x, x < 0 ? -0.3 : F, z, -1); for (const x of [64.6, 73, 80]) S.lavicka(x, -0.9, { c: 0x8f8a80, w: 1.6 });
  return S.von();
}
import * as THREE from 'three'; const b0 = class extends THREE.IcosahedronGeometry { constructor(r) { super(r, 1); } }, M4 = THREE.Matrix4;
export const strba = {
  nazov: 'Štrba', p: [200661159, 490835205], os: [-0.84732, -0.53108], podlazia: 3, zem: 0.28,
  casti: [[0, 75, -0.6, 14.6], [75, 90, 5.6, 14.6], [40, 74, 14.6, 25], [-7, 0, 6, 8]], obrys: [[0, 0], [75, 0], [75, 5], [90, 5.6], [90, 18], [40, 25], [39, 8], [0, 8]], plocha: [-2, 93, -1.6, 15.5], stred: [48, 7],
  perony: { dlazba: 0xa67d6b, hrana: 0xb0a898, bok: 0x7d766a, pas: [0xe6c43a, 0xa67d6b], krok: 1, odstup: 0.35 }, dlazba: [-1, 92, -1.9, 2, F], postav,
};
