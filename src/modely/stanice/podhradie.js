// Spišské Podhradie: dlhá prízemná budova so sedlovou strechou, radom komínov, prestrešením na oceľových stĺpikoch a červeným zábradlím.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií od koľají aj zozadu.
// Os x = juh pozdĺž koľají, z = od koľají na západ (prvá koľaj je na -7,3), počiatok je severovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xd3cfc6, KR = 0x5d5a58, CR = 0x9b3f3a, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0xb3aca0, vs: 0.4, RAM: 0xe3dfd2, KR, LEM: 0x7a332d, DR: 0x3f352f, OD: 0x8f4a42 }, textMat), { b, okno, dvere } = S, W = 30.9, D = 10.4, E = F + 3.9, R = F + 7.7, T = nazov.toUpperCase();
  S.stena(0, W, 0, D, E); S.sedlo(0, 0, W, 0, D, E, R, { pe: 0.6, pr: 0.7 }); for (const [x, h] of [[4, 1.9], [11, 1.4], [15.4, 1.4], [20, 1.3], [24.6, 1.3], [28, 1.2]]) S.komin(x, 5.8, R - 0.7, R + h, { c: x < 5 ? 0x4a403a : 0x7a5648, w: 0.7, d: 0.8 }); for (const x of [8, 17.6]) b.box(x, E + 1.6, 1.6, 0.9, 0.5, 0.8, 0x4a4644);
  okno('N', 0, 3.4, F + 1.95, 1.15, 2, { c: 0xe6dfc6 }); dvere('N', 0, 7, 1.7, 2.7, { c: 0x2f2a27 }); for (const [i, x] of [10.4, 13, 15.6, 18.2, 20.8, 23.4, 26, 28.8].entries()) i === 1 || i === 4 || i === 6 ? dvere('N', 0, x, 1.1, 2.4, { sklo: i === 4 ? 1 : 0 }) : okno('N', 0, x, F + 1.95, 1, 1.8); for (const [i, x] of [2.2, 5.4, 8.4, 11.6, 14.4, 17.2, 20, 22.8, 25.6, 28.6].entries()) i === 7 ? dvere('S', D, x, 1.2, 2.6) : okno('S', D, x, F + 1.95, 0.95, 1.9); for (const [d, k, s] of [['Z', 0, -1], ['V', W, 1]]) { okno(d, k, 7.6, F + 2, 0.8, 1); dvere(d, k, 4, 1, 2.3); b.rod([k + s * 0.02, F + 5.7, 5.2], [k + s * 0.07, F + 5.7, 5.2], 0.34, 0x3a3530, 16); }
  // prestrešenie a zábradlie
  S.pult(9.2, W + 0.2, 0, F + 3.75, -2.9, F + 3, { c: 0x5d5a58, l: CR, pod: 0x7a4a42 }); b.box(20, F + 2.9, -2.6, 21.6, 0.2, 0.1, CR); for (let i = 0; i <= 6; i++) b.box(9.6 + i * 3.5, F + 1.4, -2.6, 0.1, 3.1, 0.1, CR); S.tab(T, 5, 0.6, 21, F + 3.1, -3, PI, { bg: '#e9e4d6', fg: '#4a3f38' }); for (const x of [12, 18, 25]) { S.svetlo(x, F + 2.95, -1.3); S.lavicka(x, -0.5, { w: 2, c: 0x8f897d }); }
  for (const [a, c] of [[-4, 11.4], [13.4, 21], [23, W + 1]]) for (let x = a; x < c - 0.2; x += 1.9) { const e = Math.min(c, x + 1.8), m = (x + e) / 2; for (const y of [0.15, 0.55, 0.95]) b.box(m, F + y, -3.4, e - x, 0.05, 0.05, CR); for (const q of [x, m, e]) b.box(q, F + 0.5, -3.4, 0.06, 1.1, 0.06, CR); } for (const x of [2.4, 5]) b.box(x, F + 0.15, -2.6, 0.4, 0.5, 0.4, 0xa8a396).rod([x, F + 0.35, -2.6], [x, F + 0.75, -2.6], 0.6, 0x57493f, 12).rod([x, F + 0.75, -2.6], [x, F + 0.95, -2.6], 0.45, 0x5f8a42, 9);
  S.dlazba(-1, W + 1.2, -3.2, 0, { c: 0x948b7d }); S.jz(-7, 0, -3, -1); S.jz(36, 0, -3, -1); return S.von();
}
export const podhradie = {
  nazov: 'Spišské Podhradie', p: [207558912, 489958875], os: [0.06246, 0.99805], podlazia: 1, zem: 0.25,
  casti: [[0, 30.9, -2.8, 10.4]], obrys: [[0, 0], [30.9, 0], [30.9, 10.4], [0, 10.4]], plocha: [-2, 33, -3.6, 12], stred: [15, 5], dosah: 60,
  perony: { dlazba: 0x948b7d, hrana: 0xa29886, bok: 0x6b6458, pas: [0xb0a693, 0xb0a693], krok: 1.2 }, dlazba: [-1, 32, -3.2, 0, F], postav,
};
