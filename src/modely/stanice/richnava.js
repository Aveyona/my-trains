// Richnava: malá zastávka s valbovou strechou a krytým rohom na štyroch hranatých stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií. Zadná strana je zjednodušená.
// Os x = západ pozdĺž koľají, z = od koľají na sever (prvá koľaj je na -6,8), počiatok je juhovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.3, OM = 0xe3c9a0, KR = 0x54433a, SV = 0xb9b0a0, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x9c968a, vs: 0.9, RAM: 0x7a5a42, KR, LEM: 0x4a3a30, DR: 0x5c3f30 }, textMat), { b, o, okno, dvere } = S, W = 17.1, D = 9.8, XP = 8.4, ZP = 3, E = F + 3.9, T = nazov.toUpperCase(), M = { bg: '#dfd9c6', fg: '#3b3b38' };
  S.stena(0, XP, 0, D, E); S.stena(XP, W, ZP, D, E); o.kvader(XP, W, F + 3.1, E, 0, ZP, OM); S.valba(0, W, 0, D, E, F + 7.2, { pe: 0.6 }); S.komin(6.4, 5.4, F + 5.6, F + 7.7, { c: 0x9b8f80, w: 0.9 });
  for (const x of [XP + 0.3, 11.2, 14, W - 0.3]) b.box(x, F + 1.5, 0.3, 0.52, 3.3, 0.52, SV).box(x, F + 0.2, 0.3, 0.6, 0.5, 0.6, 0x8d877b); b.box((XP + W) / 2, F + 3.05, 1.5, W - XP, 0.08, 2.9, 0xd9cdb2);
  okno('N', ZP, 15.4, F + 1.8, 1.4, 1.7, { mreza: 1 }); dvere('N', ZP, 12.6, 1.3, 2.3, { sklo: 1 }); okno('N', ZP, 10, F + 1.8, 1.2, 1.6, { mreza: 1 }); for (const x of [6.6, 4.4]) okno('N', 0, x, F + 1.9, 1.3, 1.7); dvere('N', 0, 2, 1, 2.2); for (const [d, k] of [['Z', 0], ['V', W]]) if (d === 'Z') for (const z of [3, 7]) okno(d, k, z, F + 1.9, 1.2, 1.5); for (const x of [3, 7, 11, 15]) okno('S', D, x, F + 2.1, 1, 1.2);
  S.tab(T, 2.6, 0.45, W + 0.08, F + 3.05, 4.4, PI / 2, M); S.tab(T, 2.4, 0.45, 10.4, F + 3.35, -0.72, PI, M); S.lavicka(14, 2.4, { w: 2 }); S.svetlo(12.6, F + 3, 1.2); S.kos(9.4, 1.6);
  S.dlazba(-0.6, W + 0.8, -2.4, 3, { c: 0x9d9689 }); S.zabradlie([[W + 0.6, -2.2], [W + 0.6, 2.8]], { c: 0x8a918c }); for (let i = 0; i < 7; i++) b.box(W + 1 + i * 0.3, F - 0.35 - i * 0.12, -1, 0.3, 0.7, 2, 0xa39d90); S.jz(-6, 0, -1.6, -1); return S.von();
}
export const richnava = {
  nazov: 'Richnava', p: [209261692, 489227594], os: [-0.99527, -0.09714], podlazia: 1, zem: 0.2,
  casti: [[0, 17.1, 0, 9.8]], obrys: [[0, 0], [17.1, 0], [17.1, 9.8], [0, 9.8]], plocha: [-2, 19, -2.6, 11.4], stred: [8, 5], dosah: 60,
  perony: { dlazba: 0x948d81, hrana: 0xa09888, bok: 0x6b6458, pas: [0xb0a898, 0xb0a898], krok: 1.2 }, dlazba: [-0.6, 17.9, -2.4, 3, F], postav,
};
