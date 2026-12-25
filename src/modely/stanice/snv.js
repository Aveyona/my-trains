// Spišská Nová Ves: dlhá poschodová budova so sedlovou strechou, prestrešené nástupište s drevenými stĺpmi a bielym zábradlím, ktoré pokračuje aj za budovu.
// Pôdorys je z OpenStreetMap, vzhľad po obnove (ružová omietka, červená strecha) podľa verejných fotografií. Strana od mesta je zjednodušená.
// Os x = východ pozdĺž koľají, z = od koľají na juh k mestu (prvá koľaj je na -6,6), počiatok je severozápadný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xdfb7a2, KR = 0x9c3d34, DR = 0x4a332a, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x9b8a80, vs: 0.6, RAM: 0xf0ece4, KR, LEM: 0x7c2f28, DR: 0x6b4a3a }, textMat), { b, okno, dvere } = S, W = 54.8, H = 10.7, E = F + 7.3, R = F + 10.3, T = nazov.toUpperCase();
  S.stena(0, W, 0, H, E); S.sedlo(0, 0, W, 0, H, E, R, { pe: 0.7, pr: 0.5 }); b.box(W / 2, F + 3.95, -0.04, W, 0.12, 0.1, 0xefe3d8);
  // poschodie: dvojice a trojice okien, prízemie pod strechou nástupišťa
  for (const x of [2.2, 4.4, 7.4, 9.2, 13.6, 15.4, 17.2, 21.6, 23.4, 27, 28.8, 32.4, 34.2, 38.4, 40.2, 42, 47.2, 51.6]) { okno('N', 0, x, F + 5.35, 1.1, 1.6); okno('S', H, x, F + 5.35, 1.1, 1.6); }
  for (let i = 0; i < 17; i++) { const x = 2.4 + i * 3.12, d = i % 4 === 1; d ? dvere('N', 0, x, 1.5, 2.6, { sklo: 1 }) : okno('N', 0, x, F + 1.95, 1.3, 1.6); i === 5 || i === 11 ? dvere('S', H, x, 1.9, 2.6, { sklo: 1 }) : okno('S', H, x, F + 1.95, 1.3, 1.6); }
  for (const [d, k] of [['V', W], ['Z', 0]]) for (const z of [3, 7.7]) { okno(d, k, z, F + 5.35, 1.1, 1.6); okno(d, k, z, F + 1.95, 1.1, 1.6); }
  S.tab(T, 6.4, 0.95, W + 0.08, F + 7.05, H / 2, PI / 2, { bg: '#2b62b8' }); S.tab(T, 6.4, 0.95, -0.08, F + 7.05, H / 2, -PI / 2, { bg: '#2b62b8' }); S.tab(T, 5.2, 0.7, 25, F + 4.55, -0.35, PI, { bg: '#2b62b8' }); S.komin(14, H / 2 + 1, R - 1.2, R + 1.1); S.komin(38, H / 2 + 1, R - 1.2, R + 1.1);
  for (const x of [12.2, 25.8, 39]) S.zvod(x, -0.08, E);
  // prestrešenie pred budovou a voľná hala za jej východným koncom
  S.pult(-0.6, W, -0.02, F + 4, -4.3, F + 3.2, { pod: DR }); S.pult(W, 71, 0.6, F + 4.15, -4.3, F + 3.2, { pod: DR }); S.pult(W, 71, 0.6, F + 4.15, 5.4, F + 3.2, { pod: DR }); S.stit([[71, F + 3.1, -4.1], [71, F + 4.05, 0.6], [71, F + 3.1, 5.2]], DR);
  const st = []; for (let x = 0; x <= 71; x += 3.55) st.push(x); for (const x of st) S.stlp(x, -4, F + 3.2, { c: DR, r: 0.1 }); for (const x of st) if (x > W) S.stlp(x, 5.1, F + 3.2, { c: DR, r: 0.1 }); b.box(35.2, F + 3.08, -4, 71.4, 0.2, 0.14, DR); b.box(63, F + 3.08, 5.1, 16, 0.2, 0.14, DR);
  for (let i = 1; i < st.length; i++) { if (i === 3 || i === 8 || i === 13 || i === 18) continue; const a = st[i - 1] + 0.25, c = st[i] - 0.25, m = (a + c) / 2; b.box(m, F + 0.92, -4, c - a, 0.07, 0.07, 0xeceae2).box(m, F + 0.2, -4, c - a, 0.06, 0.06, 0xeceae2); for (let x = a; x <= c; x += 0.3) b.box(x, F + 0.56, -4, 0.05, 0.7, 0.04, 0xeceae2); if (i % 2) b.box(m, F + 1.02, -4.1, c - a, 0.2, 0.22, 0x7a4a3c).box(m, F + 1.2, -4.1, c - a - 0.2, 0.18, 0.24, 0x567a3c); }
  for (const x of [6, 14, 22, 31, 40, 49, 58, 66]) S.svetlo(x, F + 3.4, -1.6); for (const x of [5, 11.6, 24, 33, 45]) S.lavicka(x, -0.6, { w: 2 }); for (const x of [59, 65]) S.lavicka(x, 1, { w: 2.2 }); S.kos(17, -3.4); S.kos(43, -3.4);
  // dlažba, prízemná budova na východe
  S.dlazba(-2, 72, -4.9, 0.2, { c: 0xa59a8c }); S.dlazba(W, 71.4, 0.2, 5.6, { c: 0xa59a8c }); S.dlazba(-1, 56, H, H + 2.2, { c: 0xa59a8c });
  S.stena(76, 100.6, 0.1, 5.9, F + 3.4); S.stena(71, 76, 0.1, 10.6, F + 3.4); S.plocha(71, 100.6, 0.1, 5.9, F + 3.4, { c: 0x8f8a80 }); S.plocha(71, 76, 5.9, 10.6, F + 3.4, { c: 0x8f8a80 }); for (let i = 0; i < 7; i++) okno('N', 0.1, 73.4 + i * 4, F + 1.9, 1.4, 1.3);
  for (const x of [-8, 86]) S.jz(x, 0, -3.6, -1); return S.von();
}
export const snv = {
  nazov: 'Spišská Nová Ves', p: [205603877, 489502799], os: [0.99007, 0.14059], podlazia: 2, zem: 0.25,
  casti: [[-1, 54.8, -4.2, 10.7], [54.8, 71, -4.2, 5.4], [71, 100.6, 0.1, 5.9], [71, 76, 5.9, 10.6]], obrys: [[0, 0], [54.8, 0], [54.8, 10.7], [0, 10.7]], plocha: [-3, 102, -4.6, 13.5], stred: [30, 5], dosah: 60,
  perony: { dlazba: 0xb9a887, hrana: 0xb3aa98, bok: 0x857d70, pas: [0xe6c43a, 0xd9d3c4], krok: 1.2, odstup: 0.3 }, dlazba: [-2, 72, -4.8, 0, F], postav,
};
