// Olcnava: malá zastávka s valbovou strechou, krytým vchodom na tehlovočervených pilieroch a tabuľou na odkvape.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií z jednej strany; ostatné steny sú odhad.
// Os x = juh pozdĺž koľají, z = od koľají na západ (prvá koľaj je asi na -14,5), počiatok je severovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.3, OM = 0xdfc08c, TE = 0x7d3a32, KR = 0x5f5b57, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0xa3937d, vs: 0.35, RAM: 0x5a3d30, KR, LEM: 0x4d4640, DR: 0x5a2f28 }, textMat), { b, o, okno, dvere } = S, W = 13.7, D = 8.6, A = 1.8, B = 8, ZP = 2.6, E = F + 3.3, T = nazov.toUpperCase();
  S.stena(B, W, 0, D, E); S.stena(0, A, -0.5, D, F + 3.7); S.plocha(0, A, -0.5, ZP, F + 3.7, { c: 0xb0a48f, h: 0.18, pe: 0.12 }); S.stena(A, B, ZP, D, E); o.kvader(A, B, F + 2.7, E, 0, ZP, OM); S.valba(0, W, 0, D, E, F + 6.6, { pe: 0.75 });
  for (const x of [A + 0.35, 4.2, B - 0.2]) b.box(x, F + 1.35, 0.3, 0.55, 2.7, 0.55, TE); b.box((A + B) / 2, F + 0.62, ZP - 0.03, B - A, 1.24, 0.06, TE).box((A + B) / 2, F + 2.68, 1.3, B - A, 0.08, 2.6, 0xcdbb9a); dvere('N', ZP - 0.06, 3.4, 1, 2.1); dvere('N', ZP - 0.06, 6.6, 1.2, 2.2, { sklo: 1 }); okno('N', ZP - 0.04, 5, F + 1.9, 0.9, 1);
  okno('N', 0, 12, F + 2.1, 1.5, 0.9); okno('N', 0, 9.6, F + 2.05, 0.6, 1.1, { n: 1 }); okno('N', -0.5, 0.95, F + 1.9, 0.9, 1.4); for (const z of [2.5, 6]) { okno('V', W, z, F + 1.95, 1.2, 1.3); okno('Z', 0, z + 0.6, F + 1.95, 1, 1.3); } for (const x of [3, 7, 11]) okno('S', D, x, F + 1.95, 1.2, 1.3);
  S.tab(T, 3.6, 0.6, 4.6, F + 2.98, -0.95, PI, { bg: '#eae5d6', fg: '#33302c' }); S.tab(T, 1.9, 0.45, -0.08, F + 2.9, 1.2, -PI / 2, { bg: '#eae5d6', fg: '#33302c' }); S.komin(9.6, 3.4, F + 4.8, F + 7.7, { c: 0x8f4f3c, w: 0.7 }); S.komin(6, 5, F + 5.4, F + 7.4, { c: 0x6d5a50, w: 0.7 }); S.komin(4, 5.4, F + 5, F + 7, { c: 0x7d4a3a, w: 0.7 });
  S.lavicka(6.4, 1.9, { w: 1.8 }); S.svetlo(4.8, F + 2.65, 1.1); S.dlazba(-0.4, B + 0.6, -1.6, ZP, { c: 0xa0917d }); S.disk(12.4, 0, -4.4, 5); S.disk(-7, 0, -6, 5); return S.von();
}
export const olcnava = {
  nazov: 'Olcnava', p: [207484397, 489264963], os: [-0.35918, 0.93327], podlazia: 1, zem: 0.2,
  casti: [[0, 13.7, -0.5, 8.6]], obrys: [[0, 0], [13.7, 0], [13.7, 8.6], [0, 8.6]], plocha: [-1.5, 15.2, -2.4, 10], stred: [7, 4], dosah: 70,
  perony: { dlazba: 0x948d81, hrana: 0xa09888, bok: 0x6b6458, pas: [0xb0a898, 0xb0a898], krok: 1.2 }, dlazba: [-0.4, 8.6, -1.6, 2.6, F], postav,
};
