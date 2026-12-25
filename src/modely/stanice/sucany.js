// Sučany: prízemná budova s vysokým štítom, zeleným lemom strechy, radom komínov a krytým vchodom uprostred.
// Pôdorys je z OpenStreetMap, vzhľad podľa verejnej fotografie zo západu. Východné čelo a zadná strana sú odhad.
// Os x = východ pozdĺž koľají, z = od koľají na juh (prvá koľaj je na -8,3), počiatok je severozápadný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xc6bdab, ZE = 0x4d5f4c, KR = 0x8d8a84, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x9b9282, vs: 0.6, RAM: 0xa08a62, KR, LEM: ZE, DR: 0x5a4a38, OD: ZE }, textMat), { b, okno, dvere } = S, W = 33.7, Z0 = 2.6, Z1 = 13.4, E = F + 4.3, R = F + 9.2, T = nazov.toUpperCase();
  S.stena(0, W, Z0, Z1, E); S.sedlo(0, 0, W, Z0, Z1, E, R, { pe: 0.8, pr: 0.6 }); for (const [x, s] of [[0, -1], [W, 1]]) { b.rod([x + s * 0.02, F + 6.6, 8], [x + s * 0.06, F + 6.6, 8], 0.48, 0x6d6456, 18).rod([x + s * 0.04, F + 6.6, 8], [x + s * 0.09, F + 6.6, 8], 0.34, 0x33302c, 18); S.tab(T, 2.2, 0.6, x + s * 0.08, F + 4.9, 4.9, s * PI / 2, { bg: '#2b62b8' }); }
  for (const x of [5, 10.6, 16.4, 22.4, 28.6]) S.komin(x, 8.4, R - 0.8, R + 0.9, { c: 0xa89c8c, w: 0.75, d: 0.75 });
  for (const x of [2, 4.6, 7.2, 9.8, 19.6, 22.2, 24.8, 27.4, 30, 32]) okno('N', Z0, x, F + 2.15, 1, 2.1); for (let i = 0; i < 10; i++) i === 5 ? dvere('S', Z1, 18.3, 1.6, 2.6, { sklo: 1 }) : okno('S', Z1, 2 + i * 3.25, F + 2.15, 1.05, 2); for (const [d, k] of [['V', W]]) for (const z of [5, 11]) okno(d, k, z, F + 2.15, 1, 2);
  // krytý vchod s presklenou verandou
  S.stena(11.3, 17.8, 0.1, Z0, F + 0.4); for (const x of [11.5, 13.6, 15.6, 17.6]) S.stlp(x, 0.2, F + 3.4, { c: 0x5a4a38, vz: 0.5 }); S.pult(10.9, 18.2, Z0, F + 4.2, -0.4, F + 3.4, { c: 0x6d6a64, l: ZE }); okno('N', 0.2, 12.5, F + 1.9, 1.6, 1.8, { n: 3 }); okno('N', 0.2, 16.6, F + 1.9, 1.6, 1.8, { n: 3 }); dvere('N', Z0, 14.6, 1.6, 2.6, { sklo: 1 });
  S.lavicka(20.8, 2, { w: 2 }); S.lavicka(8.4, 2, { w: 2 }); S.kos(18.8, 1.4); S.svetlo(14.6, F + 3.4, 1); S.zabradlie([[-14, 0.6], [-1, 0.6], [6, 0.6]], { c: 0x8f8a58, h: 1 }); S.dlazba(6.4, W + 1, -1.6, Z0, { c: 0x969083 }); S.dlazba(0, W, Z1, Z1 + 1.6, { c: 0x969083 });
  // smerová tabuľa
  { for (const x of [-9.6, -5.2]) b.rod([x, -0.4, -1], [x, F + 2.4, -1], 0.06, 0x3a352e, 6); S.tab('← SMER KOŠICE', 4.2, 0.75, -7.4, F + 1.9, -1.06, PI, { bg: '#b9a066', fg: '#2f2b26' }); } S.jz(-3, 0, -2.6, -1); S.jz(38, 0, -2, -1); return S.von();
}
export const sucany = {
  nazov: 'Sučany', p: [189880646, 491036546], os: [0.95170, 0.30701], podlazia: 1, zem: 0.25,
  casti: [[0, 33.7, 2.6, 13.4], [11.3, 17.8, 0, 2.6]], obrys: [[0, 2.7], [11.3, 2.7], [11.3, 0], [17.8, 0], [17.8, 2.6], [33.7, 2.6], [33.7, 13.4], [0, 13.4]], plocha: [-2, 36, -2, 15], stred: [17, 8], dosah: 60,
  perony: { dlazba: 0x948d81, hrana: 0xa39b8c, bok: 0x6b6458, pas: [0xe6e2d6, 0x7d766a], krok: 1.2 }, dlazba: [6.4, 34.7, -1.6, 2.6, F], postav,
};
