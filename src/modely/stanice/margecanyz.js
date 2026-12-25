// Margecany zastávka: poschodový domček s nízkou časťou, presklenou dopravnou kanceláriou a krytým podstenom na stĺpoch.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejných fotografií z oboch strán. Strana od vody je zjednodušená.
// Os x = východ pozdĺž koľají, z = od koľají na juh, počiatok je severozápadný roh nízkej časti.
import { stavebnica } from './stavebnica.js';

const F = 0.3, OM = 0xeceae3, KR = 0x4c4640, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0xa79f90, vs: 1, RAM: 0x4a3a30, KR, LEM: 0x4a3b32, DR: 0x4a372c, OD: 0x6d5a4c }, textMat), { b, o, okno, dvere } = S, X = 15.3, X1 = 24.8, Z1 = 8.8, [t0, t1] = [nazov.split(' ')[0].toUpperCase(), 'ZASTÁVKA'], TB = { bg: '#55564f', fg: '#e9e6d6' };
  // poschodová časť na východe
  { const E = F + 6.1, R = F + 9.5; S.stena(X, X1, -0.6, 9.1, E); S.sedlo(0, X, X1, -0.6, 9.1, E, R, { pe: 0.55, pr: 0.35 }); b.box(X1 + 0.03, E, 4.25, 0.12, 0.1, 9.8, 0xb9b3a6); okno('N', -0.6, 23, F + 4.7, 1.1, 1.6); okno('N', -0.6, 17, F + 4.7, 1.3, 1.6); for (const x of [19.4, 21]) okno('N', -0.6, x, F + 5.1, 0.75, 0.75, { n: 1, p: 0 }); for (const x of [16.6, 19.2, 21, 23.2]) x === 16.6 ? dvere('N', -0.6, x, 1, 2.2) : okno('N', -0.6, x, F + 1.95, 0.95, 1.6);
    S.tab(t0, 3, 0.52, 20.2, F + 4.05, -0.7, PI, TB); S.tab(t1, 2.6, 0.52, 20.2, F + 3.4, -0.7, PI, TB); S.tab(t0 + ' ' + t1, 4.6, 0.6, X1 + 0.08, F + 3.7, 3.4, PI / 2, { bg: '#dcd8cc', fg: '#4a4a46' }); okno('V', X1, 6, F + 4.7, 1, 1.5); dvere('V', X1, 3, 0.95, 2.1); okno('V', X1, 7, F + 1.95, 0.9, 1.3); for (const x of [17.4, 20, 22.6]) { okno('S', 9.1, x, F + 4.7, 1, 1.5); okno('S', 9.1, x, F + 1.95, 1, 1.5); } for (const x of [18, 21]) S.komin(x, 5.4, R - 1, R + 1.1, { c: 0xb6b0a4, w: 0.9, d: 0.8 }); }
  // nízka časť: podsteň so stĺpmi, zapustená stena, presklený výklenok
  { const E = F + 3.5, R = F + 6.8, z0 = -0.3, zs = 2.6; S.stena(0, X, zs, Z1, E); o.kvader(0, 1, F, E, z0, zs, OM); b.box(0.5, F + 0.5, 1.1, 1.08, 1, 2.9, 0xa79f90); S.sedlo(0, 0, X, z0, Z1, E, R, { pe: 0.5, pr: 0.35, st1: 0 }); b.box(X / 2, E - 0.05, 1.1, X, 0.12, 2.9, 0xd9d5c9).box(X / 2, E - 0.2, z0 + 0.1, X, 0.3, 0.2, OM); for (const x of [3.6, 7.6, 11.4]) b.box(x, F + 1.65, z0 + 0.2, 0.36, 3.5, 0.36, OM).box(x, F + 0.4, z0 + 0.2, 0.42, 1, 0.42, 0xa79f90);
    for (const x of [2.6, 5, 10.2]) okno('N', zs, x, F + 1.95, 1, 1.7); dvere('N', zs, 7.6, 1, 2.2); okno('Z', 0, 4.3, F + 5, 0.6, 0.9, { n: 1 }); dvere('Z', 0, 1.6, 0.9, 2.1); S.lavicka(4, 1.9, { w: 2.2 }); S.kos(9, 1.8); S.svetlo(6, E - 0.2, 1.4); S.komin(11, 4.6, R - 1.2, R + 0.9, { c: 0xb6b0a4 }); S.komin(1.6, 7, F + 4.4, R + 0.9, { c: 0xa19a8d, w: 0.7 });
    S.stena(11.7, X, -2.9, zs, F + 3.1); b.box(13.5, F + 0.55, -2.95, 3.9, 1.1, 0.2, 0xb39a7c); okno('N', -2.9, 13.5, F + 2, 3, 1.6, { n: 6 }); okno('Z', 11.7, -1.5, F + 2, 1.9, 1.6, { n: 3 }); S.pult(11.4, X + 0.3, -0.3, F + 3.75, -3.4, F + 3.15); b.box(13.5, F + 3.12, -3, 4, 0.16, 0.7, 0xd9d5c9); }
  S.dlazba(0.4, 11.7, -0.5, 2.7, { c: 0x9b9285 }); S.dlazba(X, X1 + 1, -2, -0.6, { c: 0x9b9285 }); S.disk(28, 0, -2.4, 5); S.disk(-7, 0, -2.4, 5); return S.von();
}
export const margecanyz = {
  nazov: 'Margecany zastávka', p: [210407776, 488894715], os: [0.917, 0.399], podlazia: 2, zem: 0.2,
  casti: [[15.3, 24.8, -0.6, 9.1], [0, 15.3, -0.4, 8.8], [11.7, 15.3, -3.2, -0.4]], obrys: [[0, 0], [24.8, -0.6], [24.8, 9.1], [0, 8.8]], plocha: [-2, 27, -3.6, 10], stred: [14, 4], dosah: 60,
  perony: { dlazba: 0x8f8578, hrana: 0x99907f, bok: 0x6b6458, pas: [0x9a9284, 0x9a9284], krok: 1.2 }, dlazba: [0.4, 11.7, -0.5, 2.6, F], postav,
};
