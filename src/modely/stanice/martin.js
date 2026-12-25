// Martin: dlhá biela poschodová budova s červenou sedlovou strechou, radom komínov a prestrešením na hnedých stĺpikoch po celej dĺžke.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Strana od mesta je zjednodušená.
// Os x = sever pozdĺž koľají, z = od koľají na východ (prvá koľaj je na -5,3), počiatok je juhozápadný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xece9e0, KR = 0x7d3f38, HN = 0x5a3830, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8a7a70, vs: 0.6, RAM: 0x5f4338, KR, LEM: 0x57302a, DR: 0x5a3a30 }, textMat), { b, okno, dvere } = S, A = 7.5, B = 57.8, W = 66.9, D = 11.6, E = F + 7.7, R = F + 10.9, T = nazov.toUpperCase(), M = { bg: '#e9e6dc', fg: '#3a322c' };
  S.stena(A, B, 0, D, E); S.sedlo(0, A, B, 0, D, E, R, { pe: 0.9, pr: 0.7 }); for (const x of [11, 15, 22, 29, 35, 42, 48, 54]) S.komin(x, x % 2 ? 4.6 : 7, R - 1.3, R + 0.9, { c: x < 16 ? 0x8f5a48 : 0x7a6a60, w: 0.7, d: 0.7 });
  for (let i = 0; i < 18; i++) { const x = A + 1.6 + i * 2.76; okno('N', 0, x, F + 6, 0.9, 1.55, { n: 1 }); okno('S', D, x, F + 6, 1, 1.5); i % 5 === 2 ? dvere('N', 0, x, 1.5, 2.6, { sklo: 1 }) : okno('N', 0, x, F + 2, 1.2, 1.7); i === 8 || i === 9 ? dvere('S', D, x, 1.8, 2.6, { sklo: 1 }) : okno('S', D, x, F + 2, 1.2, 1.7); }
  S.tab(T, 3, 0.65, A - 0.08, F + 6.5, 6, -PI / 2, M); S.tab(T, 3, 0.65, B + 0.08, F + 6.5, 6, PI / 2, M); S.tab(T, 2.8, 0.6, 33, F + 7.2, -0.1, PI, M); okno('Z', A, 3, F + 6, 0.9, 1.4, { n: 1 }); okno('V', B, 9, F + 6, 0.9, 1.4, { n: 1 });
  // nízke časti na oboch koncoch, prestrešenie
  S.stena(0.1, A, 0, 9.1, F + 3.6); S.pult(-0.3, A, 9.4, F + 4.9, -0.2, F + 3.9); S.stena(B, W, 0, D, F + 3.6); S.pult(B, W + 0.4, D + 0.2, F + 4.9, -0.2, F + 3.9); for (const [d, k] of [['Z', 0.1], ['V', W]]) for (const z of [2.6, 6]) okno(d, k, z, F + 2, 1.2, 1.4); for (const x of [2.4, 5, 60, 63.6]) { okno('N', 0, x, F + 2, 1.2, 1.5); } okno('S', 9.1, 3.8, F + 2, 1.2, 1.4); okno('S', D, 62, F + 2, 1.2, 1.4); S.stena(28, 30.4, D, 12.8, F + 3); S.plocha(28, 30.4, D, 12.8, F + 3, { h: 0.2 });
  S.pult(-1.5, W + 0.5, 0, F + 4.2, -3, F + 3.35, { c: 0x6f3a34, l: HN, pod: 0x7a5a48 }); b.box(W / 2 - 0.5, F + 3.22, -2.7, W + 1.6, 0.2, 0.12, HN); for (let i = 0; i <= 18; i++) { const x = -1.2 + i * 3.77; b.box(x, F + 1.6, -2.7, 0.14, 3.5, 0.14, HN); for (const s of [-1, 1]) b.rod([x, F + 2.7, -2.7], [x + s * 0.55, F + 3.2, -2.7], 0.035, HN, 4); }
  for (let i = 0; i < 7; i++) { S.svetlo(5 + i * 9.4, F + 3.5, -1.2); S.lavicka(8.4 + i * 8.3, -0.6, { w: 1.9 }); } S.kos(20, -1.9); S.kos(46, -1.9); S.dlazba(-3, W + 2, -3.5, 0.1, { c: 0x968f84 }); S.dlazba(A, B, D, D + 2, { c: 0x968f84 }); S.jz(-7, 0, -2.4, -1); S.jz(W + 7, 0, -2.4, -1); return S.von();
}
export const martin = {
  nazov: 'Martin', p: [189155458, 490645946], os: [0.16816, -0.98576], podlazia: 2, zem: 0.25,
  casti: [[0, 66.9, -2.9, 11.7]], obrys: [[0, 0], [66.9, 0], [66.9, 11.7], [7.5, 11.5], [7.5, 9.2], [0, 9.1]], plocha: [-3.5, 69, -3.5, 14], stred: [33, 5], dosah: 60,
  perony: { dlazba: 0x948d81, hrana: 0xa39b8c, bok: 0x6b6458, pas: [0xe6e2d6, 0x6b645a], krok: 1.2 }, dlazba: [-3, 68.9, -3.5, 0, F], postav,
};
