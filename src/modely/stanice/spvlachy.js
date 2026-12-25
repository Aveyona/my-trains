// Spišské Vlachy: poschodová budova so sedlovou strechou, dlhé prestrešenie na oceľových stĺpikoch, nízka prístavba a samostatný dom s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Zadná strana je zjednodušená.
// Os x = pozdĺž koľají na severozápad, z = od koľají k budove (prvá koľaj je na -3), počiatok je roh prestrešenia.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xcfccc3, KR = 0x6e6257, HN = 0x8a5a44, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8b8377, vs: 0.6, RAM: 0xe6e2d8, KR, LEM: 0x4c3d34, DR: 0x5a3a2c }, textMat), { b, okno, dvere } = S, X1 = 20.3, Z0 = 4.2, Z1 = 14, E = F + 7, R = F + 10.4, T = nazov.toUpperCase();
  S.stena(0, X1, Z0, Z1, E); S.sedlo(0, 0, X1, Z0, Z1, E, R, { pe: 0.9, pr: 0.7 }); for (const x of [4.2, 9.6, 13.4]) S.komin(x, 8.6, R - 0.9, R + 1.2, { w: 0.7, d: 0.7 }); b.rod([X1 + 0.02, F + 8.6, 9.1], [X1 + 0.06, F + 8.6, 9.1], 0.3, 0x2a2a28, 14).rod([-0.06, F + 8.6, 9.1], [-0.02, F + 8.6, 9.1], 0.3, 0x2a2a28, 14);
  for (let i = 0; i < 6; i++) { const x = 2 + i * 3.25; okno('N', Z0, x, F + 5.3, 0.95, 1.55); okno('S', Z1, x, F + 5.3, 0.95, 1.55); i === 1 || i === 4 ? dvere('S', Z1, x, 1.5, 2.4, { sklo: 1 }) : okno('S', Z1, x, F + 1.95, 1.05, 1.5); }
  for (const [i, x] of [2, 5, 7.6, 10.6, 13.4, 16.2, 18.6].entries()) i % 3 === 1 ? dvere('N', Z0, x, 1.3, 2.4, { sklo: 1 }) : okno('N', Z0, x, F + 1.95, 1.1, 1.5); for (const z of [6.4, 11.8]) okno('Z', 0, z, F + 5.3, 0.95, 1.55);
  S.tab(T, 5.4, 0.6, X1 + 0.08, F + 6, 9.1, PI / 2, { bg: '#d8d5cb', fg: '#3a3a38' }); S.tab(T, 5.4, 0.6, -0.08, F + 6, 9.1, -PI / 2, { bg: '#d8d5cb', fg: '#3a3a38' }); S.tab(T, 3.4, 0.42, 6.4, F + 4.05, Z0 - 0.12, PI, { bg: '#d8d5cb', fg: '#3a3a38' });
  // nízka prístavba s pultom a prestrešenie po celej dĺžke
  S.stena(X1, 34.7, Z0, 9.4, F + 3.3); S.pult(X1, 34.9, 9.6, F + 4.1, Z0 - 0.2, F + 3.55, { pod: 0x8b8377 }); S.komin(29, 7, F + 3.6, F + 4.8, { c: 0x8f8a80 }); for (const [i, x] of [22.4, 25, 28, 31, 33.4].entries()) i % 2 ? dvere('N', Z0, x, 1, 2.1) : okno('N', Z0, x, F + 2.1, 0.8, 0.9, { n: 1, p: 0 });
  S.pult(-0.3, 35, Z0, F + 3.75, 0, F + 3.15, { c: 0x8f5f4a, l: HN, pod: 0x7a5a48 }); b.box(17.3, F + 3, 0.1, 35, 0.26, 0.1, HN); for (let i = 0; i <= 11; i++) { const x = 0.2 + i * 3.12; b.rod([x, F - 0.3, 0.15], [x, F + 3.1, 0.15], 0.055, HN, 6); }
  { const g = [[0.2, 9.5], [12.7, 22], [25.2, 34.5]]; for (const [a, c] of g) { S.zabradlie([[a, 0.15], [c, 0.15]], { c: HN, h: 0.95, n: 1.56 }); } S.zabradlie([[34.5, 0.15], [34.5, 4]], { c: HN, h: 0.95 }); }
  for (const x of [3, 9, 15, 21, 27, 33]) S.svetlo(x, F + 3.05, 2.4); for (const x of [3.4, 9, 15, 24]) S.lavicka(x, 3.5, { w: 2 }); S.kos(12, 3.6);
  // samostatný dom s plochou strechou
  S.stena(34.8, 53, Z0, 15, F + 4.1, 0xd5d2ca); S.plocha(34.8, 53, Z0, 15, F + 4.1, { c: 0xe2dfd6, h: 0.35 }); for (const x of [37.6, 41, 44.4, 47.8, 51]) { okno('N', Z0, x, F + 2.1, 1.1, 1.6, { mreza: 0x7a2f28, c: 0x7a2f28 }); okno('S', 15, x, F + 2.1, 1.1, 1.6); }
  S.dlazba(-1, 35.4, -0.6, Z0, { c: 0x948b7f }); S.dlazba(-1, 21, Z1, Z1 + 1.8, { c: 0x948b7f }); S.jz(-6, 0, 1.4, -1); S.jz(56, 0, 1.6, -1); return S.von();
}
export const spvlachy = {
  nazov: 'Spišské Vlachy', p: [208039248, 489357598], os: [-0.72199, 0.69191], podlazia: 2, zem: 0.25,
  casti: [[0, 20.3, 0, 14], [20.3, 34.8, 0, 9.4], [34.8, 53, 4.2, 15]], obrys: [[0, 0], [34.8, 0], [34.8, 4.2], [53, 4.2], [53, 15], [34.8, 15], [34.8, 9.4], [20.3, 9.4], [20.3, 14], [0, 14]], plocha: [-3, 55, -0.8, 16.5], stred: [24, 7], dosah: 50,
  perony: { dlazba: 0x948b80, hrana: 0xa39a8c, bok: 0x6d665b, pas: [0xe4e1d6, 0x8a6a58], krok: 1.2 }, dlazba: [-1, 35.4, -0.6, 4.2, F], postav,
};
