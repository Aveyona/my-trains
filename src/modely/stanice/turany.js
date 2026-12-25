// Turany: poschodová budova so sedlovou strechou a písmenami názvu, na západe nízka hala s vystúpenou časťou strechy a krytým vchodom.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Zadná strana je zjednodušená.
// Os x = západ pozdĺž koľají, z = od koľají na sever (prvá koľaj je na -7,5), počiatok je juhovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xd6cbb6, KR = 0x7d3834, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x9b9080, vs: 0.55, RAM: 0x5f4338, KR, LEM: 0x57292a, DR: 0x5a3d32, OD: 0x9c4038 }, textMat), { b, o, okno, dvere } = S, A = 31.7, W = 56.4, H = 13.4, E = F + 7.4, R = F + 10, T = nazov.toUpperCase();
  S.stena(0, A, 0, H, E); S.sedlo(0, 0, A, 0, H, E, R, { pe: 0.8, pr: 0.5 }); S.komin(14.6, 5.4, R - 1.4, R + 1.2, { c: 0xb9b0a0, w: 1.4, d: 0.9 }); for (const x of [0.5, A - 0.2]) S.zvod(x, -0.1, E, 0x9c4038);
  for (let i = 0; i < 10; i++) { const x = 2.2 + i * 3; okno('N', 0, x, F + 5.6, i > 5 ? 1.9 : 1.5, 1.8); okno('S', H, x, F + 5.6, 1.6, 1.7); i === 4 ? dvere('S', H, x, 1.8, 2.5, { sklo: 1 }) : okno('S', H, x, F + 2, 1.6, 1.7); if (i > 5 && i !== 8) okno('N', 0, x, F + 2, 1.7, 1.8); }
  dvere('N', 0, 26.2, 1.5, 2.5, { sklo: 1 }); b.box(26.2, F + 2.85, -0.7, 2.4, 0.12, 1.5, 0x57292a); b.box(8.8, F + 2.55, -0.04, 15, 1.15, 0.12, 0x3b2f2a); for (let i = 0; i < 7; i++) b.box(8.8, F + 2.06 + i * 0.16, -0.12, 15, 0.05, 0.08, 0x6b564a); for (let i = 0; i < 10; i++) b.box(1.6 + i * 1.6, F + 2.55, -0.12, 0.08, 1.2, 0.1, 0x57463c);
  for (let i = 0; i < T.length; i++) S.tab(T[i], 0.72, 0.85, 28.9 - i * 1.02, F + 4.05, -0.08, PI, { bg: '#2f3a44' }); b.box(27.9, F + 3, -0.12, 0.75, 0.75, 0.14, 0x3a3d3e).box(27.9, F + 3, -0.2, 0.62, 0.62, 0.02, 0xf1f1ea); S.tab(T, 3, 0.75, A + 0.08, F + 6.1, 4, PI / 2, { bg: '#2f3a44' }); okno('V', A, 8.4, F + 6.2, 1.4, 1); for (const z of [3.5, 9]) { okno('Z', 0, z, F + 5.6, 1.4, 1.6); okno('Z', 0, z, F + 2, 1.4, 1.6); }
  // nízka hala: strecha presahuje nad krytý vchod, nad ňou nízka presvetlená nadstavba
  S.stena(A, W, 3.2, 16.5, F + 3.7); S.stena(40, W, 0.9, 3.2, F + 3.6); S.pult(A - 0.2, W + 0.6, 9.8, F + 6, -0.2, F + 3.5); S.pult(A - 0.2, W + 0.6, 9.8, F + 6, 17.2, F + 3.7); for (const [x, s] of [[W, 1]]) S.stit([[x, F + 3.6, 0.9], [x, F + 3.6, 16.5], [x, F + 5.9, 9.8]], OM); o.kvader(A, 46, F + 5, F + 6.7, 6.6, 13, OM); S.pult(A, 46.6, 13.6, F + 7.2, 5.9, F + 6.7); for (let i = 0; i < 6; i++) okno('N', 6.6, A + 2 + i * 2.2, F + 6.1, 1.5, 0.75, { n: 2, p: 0, par: 0 });
  for (const x of [34, 37]) x === 34 ? dvere('N', 3.2, x, 1.8, 2.6, { sklo: 1 }) : okno('N', 3.2, x, F + 2, 1.6, 1.7); for (const x of [42.4, 46, 49.6]) okno('N', 0.9, x, F + 2, 1.7, 1.6); dvere('N', 0.9, 53.8, 1.6, 2.5, { sklo: 1 }); for (const x of [34.6, 40, 45.4, 50.8]) okno('S', 16.5, x, F + 2, 1.7, 1.6); for (const z of [4.6, 9, 13]) okno('V', W, z, F + 2, 1.5, 1.5); for (const x of [36, 39.4]) b.box(x, F + 1.7, 0.2, 0.2, 3.4, 0.2, 0x57292a);
  for (const x of [33.4, 38.4, 43.6]) S.lavicka(x, x < 40 ? 2.2 : 0.2, { w: 2 }); S.lavicka(29.4, -0.7, { w: 1.8 }); for (const x of [36, 47]) S.svetlo(x, F + 3.35, 0.6); S.kos(31, -0.8); S.dlazba(-1, W + 1, -3.4, 3.2, { c: 0x969083 }); for (let x = 0; x < W; x += 1.6) b.box(x, F + 0.01, -3.3, 0.8, 0.02, 0.2, 0xd9b52c); S.dlazba(0, A, H, H + 2, { c: 0x969083 }); return S.von();
}
export const turany = {
  nazov: 'Turany', p: [190385561, 491100590], os: [-0.88072, 0.47363], podlazia: 2, zem: 0.25,
  casti: [[0, 31.7, 0, 13.4], [31.7, 56.5, 0, 16.5]], obrys: [[0, 0], [31.8, 0], [31.8, 3.2], [56.5, 3.2], [56.5, 16.5], [31.3, 16.5], [31.3, 13.4], [0, 13.4]], plocha: [-2, 58, -3.5, 18], stred: [28, 7], dosah: 60,
  perony: { dlazba: 0x948d81, hrana: 0xa39b8c, bok: 0x6b6458, pas: [0xe6e2d6, 0x5f594f], krok: 1.2 }, dlazba: [-1, 57.4, -3.4, 0, F], postav,
};
