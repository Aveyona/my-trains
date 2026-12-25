// Kostoľany nad Hornádom: nízka budova s plochou strechou a hnedým lemom, presklená hala, prestrešenie smerom ku koľajam a prístrešok pri podchode.
// Pôdorys je z OpenStreetMap, vzhľad od koľají podľa verejných fotografií. Rozdelenie okien a zadná strana sú odhad.
// Os x = juh pozdĺž koľají, z = od koľají na západ (prvá koľaj je na -18,5), počiatok je severovýchodný roh.
import { stavebnica } from './stavebnica.js';

const F = 0.35, OM = 0xcfc9bb, HN = 0x54402f, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM, SOK: 0x8a8377, vs: 0.5, RAM: 0x5a4a3c, LEM: HN, DR: 0x4a3a30 }, textMat), { b, okno, dvere } = S, T = 'KOSTOĽANY', M = { bg: '#2549a0' }, H = F + 3.9;
  S.stena(0.1, 55.5, 1.3, 13.7, H); S.stena(6, 23.9, 13.7, 19.8, H); S.stena(47.8, 55.5, 13.7, 16.7, H); for (const q of [[0.1, 55.5, 1.3, 13.7], [6, 23.9, 13.7, 19.8], [47.8, 55.5, 13.7, 16.7]]) S.plocha(...q, H, { h: 0.7, pe: 0.5 }); S.stena(28, 44, 4, 12, F + 5.4, 0xdedad0); S.plocha(28, 44, 4, 12, F + 5.4, { c: 0xb9b3a6, h: 0.25 });
  // presklená čakáreň pod prestrešením, zvyšok s oknami
  for (let i = 0; i < 9; i++) { const x = 1.8 + i * 2.45; i === 2 || i === 6 ? dvere('N', 1.3, x, 2, 2.7, { sklo: 1, c: 0x4f5a5c }) : okno('N', 1.3, x, F + 1.95, 2.2, 2.7, { n: 2, p: 1, par: 0 }); } for (let i = 0; i < 9; i++) { const x = 25.6 + i * 3.3; i === 4 ? dvere('N', 1.3, x, 1.1, 2.2) : okno('N', 1.3, x, F + 2.3, i < 4 ? 1.7 : 1.1, 1.4); okno('S', 13.7, 25.6 + i * 2.6, F + 2.1, 1.6, 1.5); } for (let i = 0; i < 5; i++) i === 2 ? dvere('S', 19.8, 15, 2.2, 2.6, { sklo: 1 }) : okno('S', 19.8, 8.4 + i * 3.3, F + 2, 1.8, 1.7); for (const z of [4, 8, 12]) { okno('Z', 0.1, z, F + 2.1, 1.6, 1.5); okno('V', 55.5, z, F + 2.1, 1.6, 1.5); }
  // prestrešenie pred halou a prístrešok nad schodiskom do podchodu
  b.box(7.1, F + 3.95, -1.9, 32.4, 0.6, 7, HN).box(7.1, F + 3.62, -1.9, 32.2, 0.08, 6.8, 0x8d8577).box(7.1, F + 4.27, -1.9, 32, 0.04, 6.6, 0x55504a); for (let i = 0; i < 8; i++) b.box(-8.4 + i * 4.4, F + 1.7, -4.9, 0.18, 3.9, 0.18, 0x3f3a36); S.tab(T, 3.6, 0.8, -9.2, F + 3.4, -2, -PI / 2, M); S.tab(T, 4.4, 0.8, 16, F + 3.95, -5.48, PI, M);
  b.box(3.6, F + 3.35, -11.4, 13.4, 0.45, 8, HN).box(3.6, F + 3.1, -11.4, 13.2, 0.06, 7.8, 0x8d8577); for (const x of [-2.4, 3.6, 9.6]) for (const z of [-14.6, -8.2]) b.box(x, F + 1.4, z, 0.2, 3.7, 0.2, 0x3f3a36); for (let i = 0; i < 40; i++) b.box(-2 + i * 0.29, F + 0.65, -14.7, 0.2, 1.3, 0.07, i % 2 ? 0xb9b6ac : 0xa5a297); S.tab(T, 4.6, 0.8, 3.6, F + 3.35, -15.45, PI, M); b.box(3.6, F + 0.02, -11.4, 9, 0.04, 2.6, 0x3a3835); S.zabradlie([[-0.9, -12.8], [8.1, -12.8], [8.1, -10], [-0.9, -10]], { c: 0x5a6a70 });
  for (const x of [-4, 4, 12, 20]) { S.svetlo(x, F + 3.6, -1.6); S.lavicka(x + 2, 0.5, { w: 2 }); } S.kos(8, -4, 0x9b968b); for (const x of [30, 36]) b.box(x, F + 0.2, -2, 1.6, 0.6, 1, 0xb0aa9d).box(x, F + 0.6, -2, 1.4, 0.3, 0.8, 0x5f8a42);
  S.dlazba(-10, 25, -16, 1.3, { c: 0x9b958a }); S.dlazba(25, 56, -1.4, 1.3, { c: 0x9b958a }); S.jz(-14, 0, -12, -1); S.jz(40, 0, -10, -1); return S.von();
}
export const kostolany = {
  nazov: 'Kostoľany nad Hornádom', p: [212455808, 487956573], os: [0.29755, 0.95471], podlazia: 1, zem: 0.25,
  casti: [[0, 55.5, 1.3, 13.7], [-9, 23.2, -5.3, 1.3], [-3, 10.2, -15.4, -7.5], [6, 23.9, 13.7, 19.8], [47.8, 55.5, 13.7, 16.7]], obrys: [[0, 1.3], [55.5, 1.3], [55.5, 16.7], [24, 19.8], [0, 16.8]], plocha: [-11, 57, -16.4, 21], stred: [25, 6], dosah: 60,
  perony: { dlazba: 0x968f84, hrana: 0xa39b8c, bok: 0x6d665b, pas: [0xe6e2d6, 0x7d766a], krok: 1.2 }, dlazba: [-10, 25, -16, 1.3, F], postav,
};
