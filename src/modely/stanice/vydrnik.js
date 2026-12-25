// Vydrník: prízemná budova s miernym spádom strechy, drevenými panelmi s lomeným vzorom medzi oknami a predsadenou bunkou s dverami.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií spred modernizácie trate. Zadná strana je zjednodušená.
// Os x = západ pozdĺž koľají, z = od koľají na sever (prvá koľaj je na -10,5), počiatok je juhovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xd6d4cb, HN = 0x7a3f33, PI = Math.PI;
const lomeny = (g, w, h) => { g.fillStyle = '#cfcabb'; g.fillRect(0, 0, w, h); g.strokeStyle = '#7a4a3e'; g.lineWidth = w * 0.045; for (let y = -h * 0.4; y < h * 1.3; y += w * 0.11) { g.beginPath(); g.moveTo(0, y); g.lineTo(w / 4, y + w * 0.25); g.lineTo(w / 2, y); g.lineTo(w * 0.75, y + w * 0.25); g.lineTo(w, y); g.stroke(); } };
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8d887d, vs: 0.5, RAM: 0xe6e3d9, LEM: 0x6b3a30, DR: 0x4a2f28, OD: 0x8a4a3c }, textMat), { b, okno, dvere } = S, W = 21.9, Z0 = 1.7, Z1 = 11.2, T = nazov.toUpperCase();
  S.stena(0, W, Z0, Z1, F + 3.5); S.pult(-0.4, W + 0.5, Z1 + 0.4, F + 4.4, -0.1, F + 3.55, { c: 0x5a5650, l: HN, pod: 0xb9b3a4 }); for (const [x, s] of [[0, -1], [W, 1]]) S.stit([[x, F + 3.4, Z0], [x, F + 3.4, Z1], [x, F + 4.2, Z1], [x, F + 3.55, Z0]], OM); b.box(W / 2, F + 3.75, Z1, W, 0.9, 0.1, OM);
  // zľava pri pohľade od koľají: dvere, okná a panely, vpravo predsadená bunka
  dvere('N', Z0, 20.2, 1.3, 2.4, { sklo: 1, r: HN }); for (const x of [18.2, 15.8, 12.6, 10.4, 7.4]) okno('N', Z0, x, F + 1.95, 1.25, 1.6, { c: 0xc9c2b2, mreza: x < 11 ? 0xe6e3d9 : 0 }); okno('N', Z0, 5, F + 1.95, 1.5, 1.7, { c: 0xb39a7a }); for (const x of [14.2, 8.9]) S.obr(1.45, 2, 512, PI, x, F + 1.95, Z0 - 0.05, lomeny); S.obr(0.9, 2, 512, PI, 21.3, F + 1.95, Z0 - 0.05, lomeny);
  S.stena(-0.1, 3.6, 0, Z0, F + 3.5); dvere('N', 0, 1.9, 1.2, 2.4, { c: 0x2b2623 }); b.quad([0.7, F + 2.75, -0.8], [3.1, F + 2.75, -0.8], [3.1, F + 3.2, 0], [0.7, F + 3.2, 0], 0x9fb0aa); b.quad([0.7, F + 3.2, 0], [3.1, F + 3.2, 0], [3.1, F + 2.75, -0.8], [0.7, F + 2.75, -0.8], 0x8a9a94);
  for (const x of [5.6, 9.6, 13.6, 17.6, 21.6]) b.rod([x, F, 0.15], [x, F + 3.5, 0.15], 0.04, HN, 6); S.tab(T, 1.9, 0.42, 18, F + 3.15, 0.05, PI, { bg: '#e9e7df', fg: '#33302c' }); S.tab(T, 1.7, 0.6, W + 0.08, F + 2.9, 4, PI / 2, { bg: '#e9e7df', fg: '#33302c' });
  for (const x of [17.2, 13, 9.6, 6.4]) S.lavicka(x, 1.1, { w: 2, c: 0x7a4a38 }); S.kos(11.4, 0.9, 0x8f8a80); for (const x of [6, 12, 18]) S.svetlo(x, F + 3.2, 0.9); for (const [x, z] of [[4.4, 7], [11.4, 6.4], [17.4, 7]]) S.komin(x, z, F + 3.8, F + 5.1, { c: 0xaaa598, w: 0.7 });
  for (const [d, k] of [['Z', 0], ['V', W]]) for (const z of [4, 6.4, 8.8]) okno(d, k, z, F + 1.95, 1, 1.4); for (const x of [3, 7, 11, 15, 19]) x === 11 ? dvere('S', Z1, x, 1.2, 2.2) : okno('S', Z1, x, F + 1.95, 1.2, 1.4);
  S.dlazba(-1.2, W + 1.4, -1.8, Z0, { c: 0x9a958a }); for (let x = -1; x < 5; x += 0.8) b.box(x, F + 0.01, -1.72, 0.4, 0.02, 0.16, 0xd9b52c); S.jz(27, 0, -1.6, -1); S.jz(-8, 0, -1.6, -1); return S.von();
}
export const vydrnik = {
  nazov: 'Vydrník', p: [204083962, 489946806], os: [-0.9023, -0.4311], podlazia: 1, zem: 0.25,
  casti: [[-0.1, 21.9, -0.1, 11.2]], obrys: [[0, 0], [21.9, 0], [21.9, 11.2], [0, 11.2]], plocha: [-2, 24, -2, 13], stred: [11, 5.5], dosah: 60,
  perony: { dlazba: 0x8f8a80, hrana: 0x9c8b7e, bok: 0x6b6458, pas: [0xe2dfd4, 0x8a6a5c], krok: 1.2 }, dlazba: [-1.2, 23.3, -1.8, 1.7, F], postav,
};
