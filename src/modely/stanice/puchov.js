// Púchov: trojpodlažný biely blok s vysunutým tmavým tehlovým poschodím a nízka krémová hala s nadstavbou, prestrešením a názvom.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Strana od mesta je zjednodušená.
// Os x = sever pozdĺž koľají, z = od koľají na východ (prvá koľaj je na -3,1), počiatok je juhozápadný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, BI = 0xecebe6, OM = 0xe5d9b4, TM = 0x4d3a34, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM: BI, SOK: 0x6b5248, vs: 0.6, RAM: 0x4a4644, LEM: 0x57504a, DR: 0x4a3a34 }, textMat), { b, o, t, okno, dvere } = S, T = nazov.toUpperCase(), M = { bg: '#2f5fa8' };
  // trojpodlažný blok, na juhu biele schodisko
  S.stena(0, 38, 0, 21.6, F + 11.2); S.plocha(0, 38, 0, 21.6, F + 11.2, { pe: 0.1, h: 0.2, c: 0xb9b5ab }); b.box(23, F + 9.3, -0.3, 29.8, 3.7, 0.7, TM).box(23, F + 9.3, 21.9, 29.8, 3.7, 0.7, TM).box(38.2, F + 9.3, 10.8, 0.5, 3.7, 22.6, TM); for (let y = 0.2; y < 3.6; y += 0.3) { b.box(23, F + 7.5 + y, -0.66, 29.8, 0.03, 0.02, 0x6d564d); b.box(23, F + 7.5 + y, 22.26, 29.8, 0.03, 0.02, 0x6d564d); }
  for (const [d, k, q] of [['N', 0, -0.65], ['S', 21.6, 22.25]]) { S.rad(d, q, 9.4, 37, F + 9.4, 2.1, 1.7, 7, { n: 2 }); S.rad(d, k, 9.4, 37, F + 5.6, 2.1, 1.7, 7, { n: 2 }); for (const y of [5.4, 9]) okno(d, k, 4.2, F + y, 2.6, 2.3, { n: 2 }); for (const x of [22, 28, 34]) okno(d, k, x, F + 2.7, 2.6, 0.7, { n: 3, p: 0 }); okno(d, k, 11.4, F + 2.1, 2.2, 1.9); dvere(d, k, 4.2, 2.2, 2.8, { sklo: 1 }); dvere(d, k, 16, 1.3, 2.4); } for (const y of [2.2, 5.6, 9.2]) S.rad('Z', 0, 2, 20, F + y, 1.8, 1.6, 5); S.rad('V', 38, 2, 20, F + 5.6, 1.8, 1.6, 5);
  // hala: zapustená stena pod strechou, nadstavba s názvom, sivá hala vzadu, spojovací trakt
  const st = (x0, x1, z0, z1, y) => S.stena(x0, x1, z0, z1, F + y, OM); st(38, 47.7, 3, 10.3, 4); S.plocha(38, 47.7, 3, 10.3, F + 4, { h: 0.25 }); st(47.7, 89.4, 3, 10.3, 4.4); st(59.4, 89.4, 10.3, 16.2, 4.4); st(71.1, 89.4, 16.2, 21.8, 6.6); S.plocha(47.7, 89.4, 3, 16.2, F + 4.4, { h: 0.25 }); S.plocha(71.1, 89.4, 16.2, 21.8, F + 6.6, { h: 0.25, c: 0x9aa0a0 }); o.kvader(54, 80, F + 4.3, F + 7.6, 3.6, 12, OM); S.plocha(54, 80, 3.6, 12, F + 7.6, { h: 0.35, pe: 0.5, c: 0x6b625a }); for (const x of [56, 66, 78]) S.komin(x, 9, F + 7.6, F + 9, { c: 0x8a8078 }); st(89.4, 96, 0, 18.1, 6.2); S.plocha(89.4, 96, 0, 18.1, F + 6.2, { h: 0.3 });
  for (const [a, c] of [[55, 62], [71, 79]]) b.box((a + c) / 2, F + 6, 3.56, c - a, 1.4, 0.1, 0x4a4644); S.rad('N', 3.56, 55, 62, F + 6, 1.1, 1.2, 5, { n: 1, p: 0, par: 0 }); S.rad('N', 3.56, 71, 79, F + 6, 1.1, 1.2, 6, { n: 1, p: 0, par: 0 }); for (const x of [64.4, 69]) okno('N', 3.6, x, F + 6, 2.2, 1.3, { n: 2 }); S.rad('S', 12, 55, 71, F + 6, 1.7, 1.2, 7); S.tab(T, 3.2, 0.9, 66.7, F + 7.35, 3.05, PI, M);
  for (let i = 0; i < 14; i++) { const x = 39.6 + i * 3.6; i % 4 === 2 ? dvere('N', 3, x, 2, 2.7, { sklo: 1 }) : okno('N', 3, x, F + 2.1, 2, 1.7, { n: 3 }); } for (const x of [73, 77, 81, 85]) x === 77 || x === 81 ? dvere('S', 21.8, x, 2.4, 2.8, { sklo: 1 }) : okno('S', 21.8, x, F + 2.2, 2.2, 2); for (const y of [2.1, 4.9]) { okno('N', 0, 91.4, F + y, 1.4, 1.5); okno('N', 0, 94.2, F + y, 1.4, 1.5); for (const z of [3, 7, 11, 15]) okno('V', 96, z, F + y, 1.4, 1.5); }
  S.krov(39, 89.2, -1, 3, F + 3.75, { l: 0x4a403a, pod: 0x8a7f70, st: 0x4a3f39, Z: [-0.2], k: 6.2, h: 0.45 }); for (const x of [44, 52, 62, 71, 80, 86]) S.lavicka(x, 2.3, { w: 2.2 }); S.kos(48, 1.8); S.kos(76, 1.8); for (const x of [2, 6.4]) b.box(x, F + 0.3, -0.7, 0.6, 0.6, 0.6, 0xa39d90).box(x, F + 1.1, -0.7, 0.55, 1.1, 0.55, 0x3f6b3a);
  S.dlazba(-1, 97, -1.35, 3, { c: 0x968f84 }); for (let x = 0; x < 96; x += 1.6) b.box(x, F + 0.01, -1.25, 0.8, 0.02, 0.16, 0xd9a52c); S.dlazba(0, 38, 21.6, 24, { c: 0x968f84 }); S.dlazba(59, 96, 21.8, 26, { c: 0x968f84 }); return S.von();
}
export const puchov = {
  nazov: 'Púchov', p: [183275130, 491134006], os: [0.27459, -0.96156], podlazia: 3, zem: 0.25,
  casti: [[0, 38.4, -0.6, 22], [38, 89.4, -0.9, 10.3], [59.4, 89.4, 10.3, 21.8], [89.4, 96, 0, 18.1]], obrys: [[0, 0], [96, 0], [96, 18.1], [89.4, 21.8], [71.1, 21.8], [71.1, 16.2], [59.4, 10.3], [47.7, 10.3], [38, 21.6], [0, 21.6]], plocha: [-2, 98, -1.4, 26], stred: [45, 8], dosah: 60,
  perony: { dlazba: 0x968f84, hrana: 0xb08a4a, bok: 0x6b6458, pas: [0xd9a52c, 0x3f3a34], krok: 1.2 }, dlazba: [-1, 97, -1.35, 0, F], postav,
};
