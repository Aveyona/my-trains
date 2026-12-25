// Vrútky: dlhá historická budova s poschodovou strednou časťou, štítovými rizalitmi s okrúhlymi oknami, tehlovohnedými lemami a prestrešením na celú dĺžku.
// Pôdorys je z OpenStreetMap, vzhľad od koľají aj od mesta podľa verejných fotografií. Rozdelenie okien je zjednodušené, reklamy sú vynechané.
// Os x = juhovýchod pozdĺž koľají, z = od koľají na juhozápad k mestu (prvá koľaj je na -9,9), počiatok je severný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.45, OM = 0xe3cda2, TE = 0x7d4338, KR = 0x6b4538, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: TE, vs: 0.9, RAM: 0x5f3f34, KR, LEM: 0x4d2f28, DR: 0x5a3328 }, textMat), { b, okno, dvere, na } = S, A = 31, B = 88.9, Z0 = 0.5, Z1 = 12, E = F + 9, R = F + 12.8, T = nazov.toUpperCase(), M = { bg: '#2f66b4' };
  const ram = (d, k, x, y, w, h) => { na(d, k, x, y + h / 2 + 0.2, 0.05, w + 0.44, 0.16, 0.12, TE); okno(d, k, x, y, w, h, { c: 0x5f3f34 }); }, pas = (x0, x1, k, s) => { for (const [y, h] of [[4.5, 0.22], [8.7, 0.3]]) b.box((x0 + x1) / 2, F + y, k + s * 0.06, x1 - x0, h, 0.12, TE); for (const x of [x0, x1]) for (let y = 1; y < 8.6; y += 0.7) b.box(x, F + y, k + s * 0.05, 0.6, 0.34, 0.12, TE); };
  // stredná poschodová časť
  S.stena(A, B, Z0, Z1, E); S.sedlo(0, A, B, Z0, Z1, E, R, { pe: 0.8, pr: 0.6, st0: 1, st1: 1 }); pas(A, B, Z0, -1); pas(A, B, Z1, 1);
  for (const [x0, x1, za, zb, d] of [[31, 42, 0, 14.6, 1], [78.4, 88.9, 0, 14.8, 1], [55, 64, -0.05, 6, 0]]) { const m = (x0 + x1) / 2; S.stena(x0, x1, za, zb, E); S.sedlo(1, za, zb, x0, x1, E, R + 0.5, { pe: 0.6, pr: 0.6, st1: d }); for (const [k, s, i] of [[za, -1, 1], [zb, 1, d]]) if (i) { pas(x0, x1, k, s); b.rod([m, F + 10.6, k + s * 0.02], [m, F + 10.6, k + s * 0.1], 0.6, TE, 20).rod([m, F + 10.6, k + s * 0.08], [m, F + 10.6, k + s * 0.14], 0.42, 0x2a2623, 20); for (const x of [m - 2.6, m, m + 2.6]) ram(s < 0 ? 'N' : 'S', k, x, F + 6.6, 1.15, 2.1); for (const x of [m - 2.6, m + 2.6]) ram(s < 0 ? 'N' : 'S', k, x, F + 2.3, 1.2, 2.2); dvere(s < 0 ? 'N' : 'S', k, m, 1.5, 2.9, { sklo: 1 }); } }
  for (let i = 0; i < 22; i++) { const x = 33 + i * 2.6; for (const [d, k] of [['N', Z0], ['S', Z1]]) { if (x < 43 || x > 77.6 || (d === 'N' && x > 54 && x < 65)) continue; ram(d, k, x, F + 6.6, 1.1, 2.1); i % 4 === 2 ? dvere(d, k, x, 1.5, 2.9, { sklo: 1 }) : ram(d, k, x, F + 2.3, 1.15, 2.2); } }
  for (const x of [37, 50, 60, 72, 83]) S.komin(x, 6.6, R - 0.6, R + 1.4, { c: 0x9b5a48, w: 1, d: 0.8 }); S.tab(T, 3.6, 0.8, 59.5, F + 4.95, -0.2, PI, M); S.tab(T, 3.4, 0.8, 58, F + 5.1, Z1 + 0.14, 0, M); S.stena(67, 78.4, Z1, 16.7, F + 4.6); S.plocha(67, 78.4, Z1, 16.7, F + 4.6, { c: TE, h: 0.35 }); for (const x of [69, 72.8, 76.4]) x === 72.8 ? dvere('S', 16.7, x, 2, 2.8, { sklo: 1 }) : ram('S', 16.7, x, F + 2.4, 1.6, 2);
  // prízemné krídla
  for (const [x0, x1, z0, z1] of [[9.8, A, 0.7, 11.9], [B, 128.6, 0.3, 11.9]]) { S.stena(x0, x1, z0, z1, F + 5); S.sedlo(0, x0, x1, z0, z1, F + 5, F + 7.8, { pe: 0.7, pr: 0.4 }); for (const [k, s] of [[z0, -1], [z1, 1]]) b.box((x0 + x1) / 2, F + 4.8, k + s * 0.06, x1 - x0, 0.26, 0.12, TE); const n = Math.floor((x1 - x0) / 2.9); for (let i = 0; i < n; i++) { const x = x0 + (i + 0.5) * (x1 - x0) / n; for (const [d, k] of [['N', z0], ['S', z1]]) i % 5 === 3 ? dvere(d, k, x, 1.5, 2.9, { sklo: 1 }) : ram(d, k, x, F + 2.4, 1.2, 2.2); } } S.stena(0, 9.8, 0.5, 5.3, F + 3.8); S.plocha(0, 9.8, 0.5, 5.3, F + 3.8, { c: TE }); for (const x of [2.5, 6.8]) okno('N', 0.5, x, F + 2.1, 1.2, 1.5); for (const z of [3.6, 8.6]) ram('V', 128.6, z, F + 2.4, 1.2, 2.2);
  // prestrešenie na liatinových stĺpoch
  S.pult(1, 128, -0.1, F + 4.4, -6.2, F + 3.7, { c: 0x57504a, l: 0x6b3f33, pod: 0xb08a4c }); b.box(64.5, F + 3.55, -4.9, 127, 0.28, 0.18, 0x5a4a3a); for (let i = 0; i <= 28; i++) { const x = 1.8 + i * 4.5; b.rod([x, F, -4.9], [x, F + 3.5, -4.9], 0.1, 0x4a4038, 8).rod([x, F, -4.9], [x, F + 0.5, -4.9], 0.17, 0x4a4038, 8); for (const s of [-1, 1]) b.rod([x, F + 2.7, -4.9], [x + s * 0.8, F + 3.45, -4.9], 0.05, 0x4a4038, 4); }
  S.tab(T, 3, 0.75, 1, F + 3.3, -3, -PI / 2, M); S.tab(T, 3, 0.75, 128.1, F + 3.3, -3, PI / 2, M); for (let i = 0; i < 12; i++) { const x = 6 + i * 10.6; S.svetlo(x, F + 3.8, -2.6); if (i % 2) S.lavicka(x + 2, -0.8, { w: 2.2 }); } for (const x of [26, 56, 96]) S.kos(x, -4.2);
  S.dlazba(-1, 129, -7.4, 0.6, { c: 0x9b9182, k: 3 }); S.dlazba(10, 128.6, 11.9, 13.4, { c: 0x9b9182, k: 3 }); for (const [x, z] of [[-25, -3], [140, -3]]) S.jz(x, 0, z, -1); return S.von();
}
export const vrutky = {
  nazov: 'Vrútky', p: [189234281, 491152748], os: [0.86152, 0.50772], podlazia: 2, zem: 0.28,
  casti: [[9.8, 128.6, 0, 12], [0, 9.8, 0.3, 5.5], [31, 42, 12, 14.6], [67, 88.9, 12, 16.7], [1, 128, -5.4, 0]], obrys: [[0, 0.3], [128.6, 0.3], [128.6, 11.9], [88.1, 14.7], [79.4, 16.7], [67, 16.7], [67, 12], [30.9, 14.5], [9.8, 11.9], [9.8, 5.1], [0, 5.5]], plocha: [-2, 130, -7.4, 18], stred: [62, 6], dosah: 60,
  perony: { dlazba: 0x9d9384, hrana: 0xa8a092, bok: 0x736c60, pas: [0xe6e2d6, 0x5f594f], krok: 1.2 }, dlazba: [-1, 129, -7.4, 0.3, F], postav,
};
