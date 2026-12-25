// Margecany: poschodová budova s valbovou strechou a vikiermi na západe, nízka hala s prestrešením, menší poschodový blok a nízke krídlo na východe.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií od koľají, od západu a zo vzduchu. Strana od mesta je zjednodušená.
// Os x = východ pozdĺž koľají, z = od koľají na juh k mestu (prvá koľaj je na -16,4), počiatok je severozápadný roh budovy.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xd9ae72, KR = 0x7a4636, HN = 0x4e3526, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8d8478, vs: 0.7, RAM: 0x4a3a30, KR, LEM: 0x4a2c24, DR: 0x4a3226 }, textMat), { b, okno, dvere } = S, T = nazov.toUpperCase(), M = { bg: '#2f66b4' };
  // západný blok
  { const E = F + 7.8, R = F + 12; S.stena(0, 20.9, 0, 13.2, E); S.valba(0, 20.9, 0, 13.2, E, R, { pe: 0.8 }); b.box(10.4, F + 4, 6.6, 21.06, 0.12, 13.36, 0xc79a60); for (const x of [2.6, 4, 5.4]) okno('N', 0, x, F + 5.7, 1.15, 1.6); for (const x of [3, 5]) okno('N', 0, x, F + 2, 1.3, 1.6); for (const x of [9.4, 12.8, 16, 18.8]) { okno('N', 0, x, F + 5.7, 1.2, 1.6); x === 12.8 ? dvere('N', 0, x, 1.7, 2.5, { sklo: 1 }) : okno('N', 0, x, F + 2, 1.2, 1.6); }
    for (const z of [3.4, 5.2]) okno('Z', 0, z, F + 5.8, 1.15, 1.3); for (const z of [5, 6.6, 8.2]) okno('Z', 0, z, F + 2.1, 1.1, 1.3); dvere('Z', 0, 2.6, 1.5, 2.4, { sklo: 1 }); b.box(-0.8, F + 3.1, 5, 1.6, 0.16, 8, 0xb08a5c); for (let i = 0; i < 6; i++) { okno('S', 13.2, 2.4 + i * 3.2, F + 5.7, 1.2, 1.6); i === 2 ? dvere('S', 13.2, 8.8, 1.8, 2.5, { sklo: 1 }) : okno('S', 13.2, 2.4 + i * 3.2, F + 2, 1.2, 1.6); }
    S.tab(T, 4.4, 0.85, -0.08, F + 7, 4.4, -PI / 2, M); for (const x of [7.4, 13.6]) for (const s of [1, -1]) { const z = s > 0 ? 1.9 : 11.3; b.box(x, E + 1.55, z, 2.6, 1.5, 2.2, OM).box(x, E + 2.4, z + s * 0.3, 3.1, 0.18, 3, KR); okno(s > 0 ? 'N' : 'S', s > 0 ? 0.8 : 12.4, x, E + 1.6, 1.7, 1, { par: 0 }); } for (const [x, z] of [[6.4, 6], [9.6, 7.6], [14.4, 6]]) S.komin(x, z, R - 1.4, R + 1, { c: x === 14.4 ? 0xb0aca2 : 0x8f5442, w: 0.8, d: 0.7 }); b.rod([11.6, R, 6.6], [11.6, R + 1.5, 6.6], 0.05, 0x3a3d3e, 6).rod([11.6, R + 1.5, 6.6], [11.6, R + 1.75, 6.6], 0.42, 0x3a3d3e, 12); }
  // stredná hala s prestrešením
  S.stena(20.9, 50.7, 0, 12.5, F + 4.6); S.sedlo(0, 20.9, 50.7, 0, 12.5, F + 4.6, F + 8, { pe: 0.4, pr: 0, st0: 0, st1: 0 }); S.pult(20.9, 64.3, 0, F + 4.3, -3.9, F + 3.4, { l: HN, pod: 0x6b4c38 }); for (let i = 0; i <= 10; i++) S.stlp(21.4 + i * 4.24, -3.6, F + 3.4, { c: HN, r: 0.13 }); b.box(42.6, F + 3.25, -3.6, 43.4, 0.24, 0.16, HN); S.tab(T, 4.2, 0.8, 38, F + 3.85, -4.1, PI, M);
  for (let i = 0; i < 9; i++) { const x = 23 + i * 3.2, d = i === 2 || i === 5; d ? dvere('N', 0, x, 1.9, 2.6, { sklo: 1 }) : okno('N', 0, x, F + 2, 1.7, 1.7, { n: 3 }); d ? dvere('S', 12.5, x, 1.9, 2.6, { sklo: 1 }) : okno('S', 12.5, x, F + 2, 1.7, 1.7, { n: 3 }); }
  // východný poschodový blok a nízke krídlo
  { const E = F + 7, R = F + 10.6; S.stena(50.7, 64.3, 0, 12.2, E); S.valba(50.7, 64.3, 0, 12.2, E, R, { pe: 0.7 }); for (const x of [53, 56, 59, 62]) { okno('N', 0, x, F + 5.4, 1.2, 1.5); okno('N', 0, x, F + 2, 1.2, 1.5); okno('S', 12.2, x, F + 5.4, 1.2, 1.5); okno('S', 12.2, x, F + 2, 1.2, 1.5); } for (const z of [4, 8]) { okno('V', 64.3, z, F + 5.6, 1.2, 1.3); okno('Z', 50.7, z, F + 6, 1, 0.9, { n: 1, p: 0 }); } S.komin(55, 5, R - 1.5, R + 1); }
  S.stena(64.3, 90.5, -3.9, 7.8, F + 3.9, 0xe0d6bd); S.plocha(64.3, 90.5, -3.9, 7.8, F + 3.9, { c: 0xcfc9b8, h: 0.35 }); for (let i = 0; i < 7; i++) for (const [d, k] of [['N', -3.9], ['S', 7.8]]) i === 3 && d === 'S' ? dvere(d, k, 77.4, 2, 2.5, { sklo: 1 }) : okno(d, k, 66.6 + i * 3.6, F + 2.1, 1.9, 1.5, { n: 3 });
  // nízka prístavba na západe
  S.stena(-9.4, 0, 9.7, 13.3, F + 3.9); S.plocha(-9.4, 0, 9.7, 13.3, F + 3.9, { c: 0x9b7a50, h: 0.2, pe: 0.12 }); dvere('N', 9.7, -1.6, 0.9, 2.1); okno('N', 9.7, -4.4, F + 2.4, 0.7, 0.8, { n: 1, p: 0 }); okno('N', 9.7, -7.4, F + 2.6, 0.9, 0.5, { n: 1, p: 0 });
  // lavičky, staré návestidlo a kvetináče na trávniku pri západnom čele
  { const x = -12, z = 3; b.box(x, 0.1, z, 0.5, 0.6, 0.5, 0x7c776c).rod([x, 0, z], [x, F + 5, z], 0.09, 0x3a4144, 8).rod([x - 0.03, F + 5.4, z], [x + 0.03, F + 5.4, z], 0.62, 0xe9e6dc, 20).rod([x - 0.05, F + 5.4, z], [x + 0.05, F + 5.4, z], 0.5, 0xe0ad2a, 20); for (const [a, c] of [[-8, 1], [-9, 6], [-15, 0], [-17, 6]]) b.box(a, 0.35, c, 1.3, 0.55, 0.9, 0x8f897d).box(a, 0.7, c, 1.1, 0.24, 0.7, 0x6b8f45); }
  for (const x of [24, 32, 41, 50, 60]) { S.svetlo(x, F + 3.5, -1.6); S.lavicka(x + 2, -0.7, { w: 2.2 }); } S.kos(29, -2.6); S.kos(46, -2.6); S.dlazba(-1, 92, -6.4, 0, { c: 0x969083 }); S.dlazba(0, 64, 12.6, 15, { c: 0x969083 }); for (const x of [-6, 34, 70]) S.jz(x, 0, -9.4, -1); return S.von();
}
export const margecany = {
  nazov: 'Margecany', p: [210130144, 488944434], os: [0.92293, 0.38497], podlazia: 2, zem: 0.22,
  casti: [[0, 64.3, 0, 13.2], [20.9, 64.3, -3.9, 0], [64.3, 90.5, -3.9, 7.8], [-9.4, 0, 9.7, 13.3]], obrys: [[0, 0], [64.3, 0], [64.3, 12.2], [0, 13.2]], plocha: [-3, 93, -7, 16], stred: [36, 6], dosah: 60,
  perony: { dlazba: 0x979186, hrana: 0xa39b8d, bok: 0x6d665b, pas: [0xe6c43a, 0x6b645a], krok: 1.2 }, dlazba: [-1, 92, -6.4, 0, F], postav,
};
