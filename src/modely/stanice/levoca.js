// Levoča: poschodová budova s priečnym štítom uprostred, radom komínov a dreveným prestrešením so zábradlím na celú dĺžku.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Zadná strana je zjednodušená.
// Os x = severozápad pozdĺž koľají, z = od koľají na severovýchod (prvá koľaj je na -9,2), počiatok je roh budovy.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xb39c6e, KR = 0x7a6358, HN = 0x57342b, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8f8268, vs: 0.6, RAM: 0xe6dcc4, KR, LEM: 0x57342b, DR: 0x5a3b2e }, textMat), { b, okno, dvere, na } = S, W = 33.2, Z0 = 0.7, Z1 = 9.8, E = F + 7, R = F + 10, T = nazov.toUpperCase();
  const ram = (d, k, x, y, w, h) => { na(d, k, x, y, 0.004, w + 0.42, h + 0.42, 0.05, 0xd9cba6); okno(d, k, x, y, w, h); };
  S.stena(0, W, Z0, Z1, E); S.sedlo(0, 0, W, Z0, Z1, E, R, { pe: 0.8, pr: 0.6 }); S.stena(11.1, 22.2, 0, 12.6, E); S.sedlo(1, 0, 12.6, 11.1, 22.2, E, R + 0.7, { pe: 0.7, pr: 0.7 }); for (const x of [3, 8.4, 25, 29.6]) S.komin(x, 5.4, R - 0.6, R + 1.5, { c: 0x9b4f3c, w: 0.8, d: 0.8 }); S.komin(19.6, 6, R - 0.2, R + 2, { c: 0x9b4f3c, w: 0.9, d: 0.9 });
  for (const x of [2, 5, 8.4, 24.6, 28, 31.2]) { ram('N', Z0, x, F + 5.35, 0.95, 1.4); ram('S', Z1, x, F + 5.35, 0.95, 1.4); x === 5 || x === 28 ? dvere('N', Z0, x, 1.3, 2.4, { sklo: 1 }) : ram('N', Z0, x, F + 1.95, 1, 1.6); ram('S', Z1, x, F + 1.95, 1, 1.6); } for (const x of [13, 16.6, 20.2]) { ram('N', 0, x, F + 5.35, 0.95, 1.4); ram('S', 12.6, x, F + 5.35, 0.95, 1.4); x === 16.6 ? (dvere('N', 0, x, 1.6, 2.5, { sklo: 1 }), dvere('S', 12.6, x, 1.6, 2.5, { sklo: 1 })) : (ram('N', 0, x, F + 1.95, 1, 1.6), ram('S', 12.6, x, F + 1.95, 1, 1.6)); } for (const k of [0, 12.6]) b.rod([16.6, F + 8.3, k + (k ? 0.02 : -0.02)], [16.6, F + 8.3, k + (k ? 0.08 : -0.08)], 0.45, 0xd9cba6, 16); for (const [d, k] of [['Z', 0], ['V', W]]) for (const z of [3, 7]) ram(d, k, z, F + 5.35, 0.95, 1.4);
  S.tab(T, 3, 0.7, W + 0.08, F + 6.8, 5.2, PI / 2, { bg: '#e6e0cd', fg: '#33302c' }); S.tab(T, 3, 0.7, -0.08, F + 6.8, 5.2, -PI / 2, { bg: '#e6e0cd', fg: '#33302c' });
  // prestrešenie
  S.pult(-0.6, W + 0.6, 0.4, F + 4.1, -3.8, F + 3.2, { c: 0x6d5a50, l: HN, pod: 0x6b4c38 }); b.box(W / 2, F + 3.05, -3.4, W + 1, 0.24, 0.16, HN); for (let i = 0; i <= 9; i++) { const x = -0.2 + i * 3.73; S.stlp(x, -3.4, F + 3.1, { c: HN, r: 0.12, vz: 0.7 }); if (i && i !== 3 && i !== 7) { const a = x - 3.5, c = x - 0.2; for (const y of [0.25, 0.95]) b.box((a + c) / 2, F + y, -3.4, c - a, 0.07, 0.07, 0xd9d2c0); for (let q = a; q <= c; q += 0.26) b.box(q, F + 0.6, -3.4, 0.05, 0.7, 0.04, 0xd9d2c0); } } S.tab(T, 2.8, 0.6, 16.6, F + 3.5, -4, PI, { bg: '#e6e0cd', fg: '#33302c' });
  for (const x of [3.4, 12, 21, 30]) { S.svetlo(x, F + 3.2, -1.6); S.lavicka(x + 1.6, -0.5, { w: 1.9 }); } S.kos(10, -2.8);
  // nízke prístavby na oboch koncoch
  S.stena(W, 40.4, 0.9, 5.2, F + 3); S.plocha(W, 40.4, 0.9, 5.2, F + 3, { c: 0x6d5a50, h: 0.2 }); S.stena(-6.8, 0, 0.8, Z1, F + 3.2); S.plocha(-6.8, 0, 0.8, Z1, F + 3.2, { c: 0x6d5a50, h: 0.2 }); okno('N', 0.9, 36.8, F + 1.9, 1.2, 1.2); okno('N', 0.8, -3.4, F + 1.9, 1.4, 1.3); S.dlazba(-1, W + 1, -4.6, 0.7, { c: 0x968c7b }); S.dlazba(0, W, Z1, 14, { c: 0x968c7b }); S.jz(-10, 0, -3, -1); S.jz(44, 0, -3, -1); return S.von();
}
export const levoca = {
  nazov: 'Levoča', p: [205889709, 490175803], os: [-0.86379, -0.50386], podlazia: 2, zem: 0.25,
  casti: [[0, 33.2, -3.6, 12.6], [33.2, 40.5, 0.8, 5.2], [-6.8, 0, 0.7, 9.8]], obrys: [[0, 0.7], [11.1, 0], [22.2, 0], [33.2, 0.8], [33.2, 9.8], [22.3, 12.6], [11, 12.6], [0, 9.8]], plocha: [-8, 42, -4.8, 15], stred: [17, 5], dosah: 60,
  perony: { dlazba: 0x948a7a, hrana: 0xa29886, bok: 0x6b6458, pas: [0xb0a693, 0xb0a693], krok: 1.2 }, dlazba: [-1, 34.2, -4.6, 0, F], postav,
};
