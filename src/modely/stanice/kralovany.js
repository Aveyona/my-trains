// Kraľovany: dlhá prízemná hala s červenou strechou za plochým prestrešením nástupišťa a na východe žltý poschodový blok s kamenným prízemím.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Strana od cesty je zjednodušená.
// Os x = východ pozdĺž koľají, z = od koľají na juh (prvá koľaj je asi na -6), počiatok je západný roh prestrešenia.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xd9c790, KA = 0x7a6f60, HN = 0x4a3f38, KR = 0x8a3f38, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: KA, vs: 0.8, RAM: 0x6b5240, KR, LEM: 0x5a2c28, DR: 0x5a4436 }, textMat), { b, okno, dvere, na } = S, X = 94.6, W = 126.3, T = nazov.toUpperCase();
  // hala: nízke predné steny, vyššia zadná časť so sedlovou strechou
  S.stena(0.2, 16, 0, 6.2, F + 3.9); S.stena(16, 31, 0, 6.2, F + 3.9); S.stena(20.4, 31, 6.2, 18.3, F + 3.6); S.stena(31, X, 0, 13.4, F + 4.4); S.stena(35.6, 88.6, 13.4, 24.2, F + 4.4); S.plocha(0.2, 31, 0, 6.2, F + 3.9, { c: 0x8d8577, h: 0.25 }); S.plocha(20.4, 31, 6.2, 18.3, F + 3.6, { c: 0x8d8577, h: 0.25 }); S.sedlo(0, 31, X, 0.6, 24.2, F + 4.5, F + 7.8, { pe: 0.3, pr: 0.2 }); for (const x of [48, 71]) S.komin(x, 9, F + 6, F + 8.8, { c: 0xe0dccf, w: 1.6, d: 1 });
  for (let i = 0; i < 28; i++) { const x = 2.2 + i * 3.3, d = i % 5 === 2; d ? dvere('N', 0, x, 1.9, 2.5, { sklo: 1 }) : okno('N', 0, x, F + 2, 1.8, 1.7, { n: 2 }); if (x > 38 && x < 87) i % 6 === 3 ? dvere('S', 24.2, x, 2, 2.6, { sklo: 1 }) : okno('S', 24.2, x, F + 2.1, 1.6, 1.6); }
  // prestrešenie
  b.box(47.4, F + 3.75, -1.5, 95, 0.5, 3.4, 0x8f8a80).box(47.4, F + 3.46, -1.5, 94.8, 0.08, 3.2, 0x4d453e).box(47.4, F + 4.02, -1.5, 94.6, 0.04, 3, 0x57524b); for (let i = 0; i <= 19; i++) b.box(0.8 + i * 4.9, F + 1.6, -2.7, 0.24, 3.8, 0.24, HN); S.tab(T, 4.4, 0.85, 56, F + 4.45, -3.1, PI, { bg: '#e6e2d5', fg: '#33302c' });
  for (let i = 0; i < 9; i++) { const x = 6 + i * 10; S.svetlo(x, F + 3.42, -1.6); if (i % 2) S.lavicka(x + 2, -0.7, { w: 2.2 }); } for (const x of [22, 58, 88]) { b.box(x, F + 0.1, -2.55, 0.4, 0.5, 0.4, 0xa8a396).rod([x, F + 0.3, -2.55], [x, F + 0.7, -2.55], 0.55, 0xb7b2a5, 12).rod([x, F + 0.7, -2.55], [x, F + 0.92, -2.55], 0.4, 0x5f8a42, 9); }
  // východný blok: kamenné prízemie, pás okien na poschodí
  { const E = F + 6.9; S.stena(X, W, 0, 13.4, E); b.box((X + W) / 2, F + 1.75, 6.7, W - X + 0.12, 3.5, 13.52, KA); for (let y = 0.35; y < 3.5; y += 0.45) b.box((X + W) / 2, F + y, -0.07, W - X, 0.03, 0.02, 0x5a5146); for (let i = 0; i < 26; i++) na('N', -0.06, X + 0.7 + i * 1.2, F + 0.5 + (i * 7 % 6) * 0.5, 0.01, 0.03, 0.42, 0.02, 0x5a5146); S.plocha(X, W, 0, 13.4, E, { c: 0xcfc6ae, h: 0.35, pe: 0.5 }); b.box((X + W) / 2, F + 3.65, -0.7, W - X, 0.3, 1.6, 0xd5ccb2);
    for (let i = 0; i < 9; i++) { const x = X + 2.2 + i * 3.4; okno('N', 0, x, F + 5.3, 1.9, 1.6, { n: 2 }); i === 3 || i === 6 ? dvere('N', -0.06, x, 1.2, 2.3, { sklo: 1 }) : okno('N', -0.06, x, F + 2, 1.7, 1.4); okno('S', 13.4, x, F + 5.3, 1.9, 1.6); okno('S', 13.5, x, F + 2, 1.7, 1.4); } for (const z of [3.4, 9.6]) okno('V', W, z, F + 5.3, 1.6, 1.5); b.box(110, F + 2.7, -0.2, 0.7, 0.7, 0.16, 0x3a3d3e).box(110, F + 2.7, -0.29, 0.58, 0.58, 0.02, 0xf1f1ea); }
  S.stena(W, 130.6, 0.2, 7.9, F + 3.2); S.plocha(W, 130.6, 0.2, 7.9, F + 3.2, { c: 0x8d8577, h: 0.2 }); S.dlazba(-1, 128, -3.25, 0.1, { c: 0x8f887b, k: 3 }); S.dlazba(36, 88, 24.2, 26.4, { c: 0x8f887b }); return S.von();
}
export const kralovany = {
  nazov: 'Kraľovany', p: [191289866, 491526697], os: [0.99259, -0.12152], podlazia: 1, zem: 0.25,
  casti: [[0, 94.6, -3.2, 13.4], [35.6, 88.6, 13.4, 24.3], [94.6, 126.4, -0.8, 13.4], [126.4, 131, 0, 8], [20.4, 31, 6, 18.3]], obrys: [[0, 0], [126.3, 0], [126.3, 13.4], [88.6, 13.4], [88.6, 24.2], [35.6, 24.2], [35.6, 13.4], [0, 6.4]], plocha: [-2, 132, -3.3, 27], stred: [62, 8], dosah: 60,
  perony: { dlazba: 0x8f887d, hrana: 0xa29a8c, bok: 0x6b6458, pas: [0xe6e2d6, 0x6b645a], krok: 1.2 }, dlazba: [-1, 128, -3.25, 0, F], postav,
};
