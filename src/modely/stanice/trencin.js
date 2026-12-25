// Trenčín: tehlové prízemie pod dlhým prestrešením na oceľových stĺpikoch, nad ním dva krémové poschodové bloky s pásmi okien.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií spred modernizácie. Rozdelenie okien a strana od parku sú odhad.
// Os x = východ pozdĺž koľají, z = od koľají na juh (prvá koľaj je na -9), počiatok je severozápadný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.4, TE = 0x8a4638, OM = 0xe3d8bd, HN = 0x4a3a33, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM: TE, SOK: 0x7d756a, vs: 0.6, RAM: 0xe6e2d6, LEM: 0x7a4338, DR: 0x5a3a30 }, textMat), { b, o, t, okno, dvere } = S, W = 106.8, T = nazov.toUpperCase(), M = { bg: '#2549a0' };
  const teh = (x0, x1, z0, z1, y) => S.stena(x0, x1, z0, z1, y, 0xffffff, t); teh(-36.7, 0, 0.1, 6.2, F + 3.9); teh(0, 70.1, 0, 13.6, F + 4.4); teh(16, 53.6, 13.6, 15.5, F + 4.4); teh(70.1, W, 0, 6.1, F + 4.1); S.plocha(-36.7, 0, 0.1, 6.2, F + 3.9, { h: 0.25 }); S.plocha(0, 70.1, 0, 13.6, F + 4.4, { h: 0.25 }); S.plocha(16, 53.6, 13.6, 15.5, F + 4.4, { h: 0.25 }); S.plocha(70.1, W, 0, 6.1, F + 4.1, { h: 0.25 });
  // poschodové bloky
  for (const [x0, x1, z0, z1, n, h] of [[36, 69, 1.4, 12.6, 12, 9.2], [3, 21, 1.8, 12, 6, 8]]) { o.kvader(x0, x1, F + 4.3, F + h, z0, z1, OM); S.plocha(x0, x1, z0, z1, F + h, { pe: 0.35, c: 0x9a4f42, h: 0.28 }); for (const [d, k, s] of [['N', z0, -1], ['S', z1, 1]]) { b.box((x0 + x1) / 2, F + 6.5, k + s * 0.02, x1 - x0 - 1.4, 1.75, 0.06, 0x8f4a3d); S.rad(d, k + s * 0.03, x0 + 1, x1 - 1, F + 6.5, 1.75, 1.45, n, { par: 0 }); } for (const [d, k] of [['Z', x0], ['V', x1]]) for (const z of [4.6, 9]) okno(d, k, z, F + 6.5, 1.5, 1.45); }
  S.tab(T, 4.6, 0.95, 52.5, F + 8.3, 1.32, PI, M); S.tab(T, 3.4, 0.8, 12, F + 7.45, 1.72, PI, M);
  for (let i = 0; i < 41; i++) { const x = -34 + i * 3.45; i % 5 === 3 ? dvere('N', x < 0 ? 0.1 : 0, x, 1.8, 2.6, { sklo: 1 }) : okno('N', x < 0 ? 0.1 : 0, x, F + 2.1, 1.7, 1.7, { n: 2 }); } for (let i = 0; i < 20; i++) { const x = 1.8 + i * 3.48, k = x > 16.6 && x < 53 ? 15.5 : 13.6; i === 9 || i === 10 ? dvere('S', k, x, 2, 2.7, { sklo: 1 }) : okno('S', k, x, F + 2.1, 1.7, 1.7); } S.rad('S', 6.1, 71, 106, F + 2.1, 1.6, 1.6, 9); S.rad('S', 6.2, -36, -1, F + 2, 1.5, 1.4, 9);
  // prestrešenie so vzperami
  S.pult(-36, W + 1, 0, F + 3.6, -5.6, F + 4.15, { c: 0x5a524b, l: HN, pod: 0x8a7a68 }); for (let i = 0; i <= 26; i++) { const x = -34.6 + i * 5.4; b.box(x, F + 1.85, -3.6, 0.16, 4.1, 0.16, 0x7a4a3c).rod([x, F + 2.8, -3.6], [x, F + 3.95, -5], 0.05, 0x7a4a3c, 4).rod([x, F + 2.8, -3.6], [x, F + 3.7, -2.2], 0.05, 0x7a4a3c, 4).box(x, F + 3.82, -2.8, 0.12, 0.16, 5.4, 0x7a4a3c); } S.tab(T, 4.2, 0.85, 90, F + 3.6, -5.74, PI, M); S.tab(T, 4.2, 0.85, 20, F + 3.6, -5.74, PI, M);
  for (let i = 0; i < 12; i++) { S.svetlo(-30 + i * 11.6, F + 3.55, -2); S.lavicka(-26 + i * 11.6, -0.7, { w: 2.2 }); } for (const x of [8, 34, 60, 88]) S.kos(x, -3); S.dlazba(-37, W + 1.5, -6.9, 0.1, { c: 0x968f84, k: 3 }); S.dlazba(0, 70, 13.6, 18, { c: 0x968f84, k: 3 }); return S.von();
}
export const trencin = {
  nazov: 'Trenčín', p: [180512164, 488964541], os: [0.98860, 0.15054], podlazia: 2, zem: 0.28,
  casti: [[-36.7, 106.8, -5.6, 6.2], [0, 70.1, 6.2, 15.5]], obrys: [[0, 0], [106.8, 0], [106.8, 6.1], [70.1, 6.1], [70.1, 13.2], [53.6, 15.5], [16, 15.5], [0, 13.9]], plocha: [-38, 109, -7, 18.4], stred: [35, 6], dosah: 60,
  perony: { dlazba: 0x968f84, hrana: 0xa39b8c, bok: 0x6f685c, pas: [0xe6e2d6, 0x6b645a], krok: 1.2 }, dlazba: [-37, 108, -6.9, 0, F], postav,
};
