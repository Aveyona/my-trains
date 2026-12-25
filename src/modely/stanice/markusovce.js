// Markušovce: biela poschodová budova so sedlovou strechou, vysokým tehlovým komínom na čele, presklenou predsieňou a nízkymi prístavbami.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií z oboch strán. Zadná strana je zjednodušená.
// Os x = západ pozdĺž koľají, z = od koľají na sever (prvá koľaj je na -5,1), počiatok je roh východnej prístavby v čele budovy.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xeae7df, KR = 0x7b5044, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x9a6a58, vs: 0.35, RAM: 0xe9e6de, KR, LEM: 0x5a3328, DR: 0x6b4436 }, textMat), { b, okno, dvere } = S, A = 12.2, B = 38.8, H = 11.6, E = F + 7.7, R = F + 10.9, T = nazov.toUpperCase(), M = { bg: '#2f55a8' };
  S.stena(A, B, 0, H, E); S.sedlo(0, A, B, 0, H, E, R, { pe: 0.9, pr: 0.7 }); for (let i = 0; i < 9; i++) { const x = A + 1.9 + i * 2.86; okno('N', 0, x, F + 5.7, 0.95, 1.75, { n: 1 }); okno('S', H, x, F + 5.7, 1.1, 1.5); if (i !== 3) okno('N', 0, x, F + 1.95, 0.95, 1.5, { n: 1 }); i === 4 ? dvere('S', H, x, 1.5, 2.4, { sklo: 1 }) : okno('S', H, x, F + 1.95, 1.1, 1.5); }
  // presklená predsieň, tabule, komín na východnom čele
  b.box(22.9, F + 1.35, -0.8, 2.5, 2.7, 1.6, 0x6b4436).box(22.9, F + 2.78, -0.85, 2.9, 0.16, 2, 0x4a2f26); for (const x of [22.1, 23.7]) okno('N', -1.6, x, F + 1.6, 0.6, 1.8, { n: 1, p: 0, par: 0, c: 0x4a2f26 }); dvere('N', -1.6, 22.9, 0.8, 2.2, { sklo: 1, c: 0x6b4436, r: 0x4a2f26 }); S.tab(T, 2.6, 0.6, 22.9, F + 3.4, -0.08, PI, M);
  S.tab(T, 4, 0.95, A - 0.08, F + 4.3, 3.4, -PI / 2, M); S.tab(T, 4, 0.95, B + 0.08, F + 4.4, 3.2, PI / 2, M); b.box(A - 0.45, F + 5.8, 6.4, 0.9, 11.6, 1.5, 0x8f5f44).box(A - 0.45, F + 11.7, 6.4, 1.1, 0.25, 1.7, 0x6d4432); for (let y = 0.5; y < 11.4; y += 0.45) b.box(A - 0.45, F + y, 6.4, 0.92, 0.025, 1.52, 0xa98a72); okno('Z', A, 3.8, F + 6, 0.9, 1.4, { n: 1 }); b.rod([B, F + 9.2, 5.8], [B + 0.05, F + 9.2, 5.8], 0.34, 0x4a453f, 16); S.komin(30, 6.6, R - 1, R + 0.8);
  // nízke prístavby
  S.stena(0, A, 7.2, H, F + 3.4); S.plocha(0, A, 7.2, H, F + 3.4, { c: 0xb9b5ab, h: 0.2 }); okno('N', 7.2, 8.6, F + 2.2, 1.6, 0.7, { p: 0 }); for (let i = 0; i < 9; i++) b.box(0.8 + i * 0.55, F + 1.5, 7.15, 0.5, 2.7, 0.06, 0x7a3a34);
  S.stena(B, 45.6, 1, 6.5, F + 3.1); S.plocha(B, 45.6, 1, 6.5, F + 3.1, { c: 0xc9c5ba, h: 0.18 }); dvere('N', 1, 40.6, 0.9, 2.1, { c: 0xb98a6a }); okno('N', 1, 43.4, F + 1.9, 1, 1.2); okno('V', 45.6, 3.8, F + 1.9, 0.9, 1.1);
  for (const x of [16, 27, 33]) { S.lavicka(x, -0.7, { w: 1.9 }); S.svetlo(x, F + 3.5, 0); } S.kos(20.6, -0.9); S.dlazba(A - 1, 47, -2.6, 0.1, { c: 0x979185 }); S.dlazba(A, B, H, H + 1.8, { c: 0x979185 }); S.jz(8.6, 0, -1.9, -1); S.jz(50, 0, -1.9, -1); return S.von();
}
export const markusovce = {
  nazov: 'Markušovce', p: [206346092, 489102760], os: [-0.87112, -0.49107], podlazia: 2, zem: 0.25,
  casti: [[12.2, 38.8, -1.6, 11.6], [0, 12.2, 5.6, 11.6], [38.8, 45.6, 1, 6.5]], obrys: [[0, 7.2], [12.2, 7.2], [12.2, 0], [38.8, 0], [38.8, 1], [45.6, 1], [45.6, 6.5], [38.8, 6.5], [38.8, 11.6], [0, 11.6]], plocha: [-2, 48, -2.7, 13.6], stred: [25, 5], dosah: 60,
  perony: { dlazba: 0x8f897e, hrana: 0xa19a8c, bok: 0x6b6458, pas: [0xe9e7df, 0x5f594f], krok: 1.2 }, dlazba: [11.2, 47, -2.6, 0, F], postav,
};
