// Podtureň: žltá budova s vysokou valbovou strechou a nízkym predsunutým prízemím s plochou strechou.
// Pôdorys je z OpenStreetMap, vzhľad od koľaje podľa verejnej fotografie zo severozápadu. Zadná strana a juhovýchodný koniec sú doplnené.
// Os x = juhovýchod pozdĺž koľaje, z = od koľaje na juhozápad (bližšia koľaj je na -9,1, druhá na -13,3).
import { stavebnica } from './stavebnica.js';

const F = 0.3, ZL = 0xe9d264, PI = Math.PI, HN = 0x4a2f26;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM: ZL, SOK: 0x5b3a30, vs: 0.55, RAM: 0x5a3a2c, OD: 0x6b4a3c, KR: 0x5a4a3c, LEM: 0x5a3426, DR: 0x4a2f26 }, textMat), { b, okno, dvere } = S, H = F + 4.3, P = F + 3.3;
  S.stena(-21.9, -10.5, 0.4, 10.5, H); S.valba(-21.9, -10.5, 0.4, 10.5, H, F + 9.1, { pe: 0.7, h0: 5.6, h1: 5.6 }); S.komin(-18.4, 4.2, F + 7, F + 9.4); S.komin(-15.4, 6, F + 8, F + 9.8); S.komin(-11.6, 3, F + 5.4, F + 7.4);
  S.stena(-10.5, -1.6, 0.6, 9.5, H - 0.5); S.sedlo(0, -10.6, -1.6, 0.6, 9.5, H - 0.5, F + 6.6, { c: 0x7d4232, st0: 0 }); // spojovacia časť s červenou krytinou
  // predsunuté prízemie s plochou strechou
  S.stena(-13.5, 7.3, -1.1, 5.3, P); S.plocha(-13.5, 7.3, -1.1, 5.3, P, { c: HN, pe: 0.3 }); b.box(-3.1, P + 0.12, -1.1, 21.2, 0.24, 0.7, 0xb98f3c);
  dvere('Z', -13.5, -0.2, 0.95, 2.3, { sklo: 1 }); b.box(-14, F + 0.08, -0.2, 1, 0.16, 1.6, 0x9a9286); for (const x of [-11.8, -9.8]) okno('N', -1.1, x, F + 1.95, 0.95, 1.5, { n: 1, mreza: 1 }); dvere('N', -1.1, -7.6, 1.1, 2.3, { sklo: 1 }); for (const x of [-5.4, -3.2, 1.2, 3.4, 5.6]) okno('N', -1.1, x, F + 1.95, 1.1, 1.5, { mreza: 1 }); dvere('N', -1.1, -1, 1.5, 2.3, { sklo: 1 }); okno('V', 7.3, 2, F + 1.9, 1.4, 1.4); for (const x of [0, 4]) okno('S', 5.3, x, F + 1.9, 1.3, 1.3);
  okno('Z', -21.9, 3.4, F + 2.3, 0.5, 1.1, { n: 1, p: 0 }); okno('Z', -21.9, 7.4, F + 2.1, 1.2, 1.5); for (const x of [-20, -17.6, -15.2]) okno('N', 0.4, x, F + 2.2, x < -19 ? 0.7 : 0.9, 1.5, { n: 1 }); for (const x of [-20, -16.6, -13]) okno('S', 10.5, x, F + 2.1, 1.2, 1.5); for (const x of [-8.4, -4]) okno('S', 9.5, x, F + 1.95, 1.2, 1.4); dvere('S', 9.5, -6.2);
  S.tab('PODTUREŇ', 2.6, 0.56, -2.8, P - 0.42, -1.16); for (const [x, z, y] of [[-21.8, 0.25, H], [-13.7, 0.25, H], [7.2, -1.25, P]]) S.zvod(x, z, y - 0.1); S.svetlo(-9, P - 0.4, -1.1); S.svetlo(-14, F + 2.7, -0.2);
  // drevená prístavba pri severozápadnom štíte
  b.box(-23.5, F + 1, 6, 3, 2, 4.4, 0x5b4a3c).box(-23.6, F + 2.1, 6, 3.5, 0.12, 5, 0x3d322a); for (let i = 0; i < 9; i++) b.box(-25.02, F + 1, 4 + i * 0.5, 0.03, 2, 0.04, 0x3d322a);
  S.dlazba(-15, 9, -2.9, -1.1, { c: 0x9a9286 }); S.lavicka(-5.4, -1.9, { w: 1.5 }); S.kos(-8.7, -1.7); for (const x of [-16, 8, 34, 58]) S.nizka(x, 0, -4.4, -1); b.box(-19, 0.3, -3.6, 0.5, 0.9, 0.22, 0xdedcd2).rod([-19, 0.74, -3.71], [-19, 0.74, -3.49], 0.25, 0xdedcd2, 14); // lampy a kilometrovník
  return S.von();
}
export const podturen = {
  nazov: 'Podtureň', p: [196952679, 490590202], os: [0.50546, 0.86285], podlazia: 1, zem: 0.22,
  casti: [[-21.9, -10.5, 0.4, 10.5], [-13.5, 7.3, -1.1, 5.4], [-10.5, -1.6, 5, 9.5], [-25, -21.9, 3.8, 8.2]], obrys: [[-21.9, 0.4], [-13.5, -1.1], [7.3, -1.1], [7.3, 5.4], [-1.6, 9.5], [-10.5, 10.5], [-21.9, 10.5]], plocha: [-26, 10, -3.4, 12], stred: [-8, 4],
  perony: { dlazba: 0xa39480, hrana: 0xa39480, bok: 0x6d665b, pas: [0xeceae2, 0xa39480], krok: 1.3 }, dlazba: [-15, 9, -3.1, -1.1, F], postav,
};
