// Okoličné: pôvodná žltá staničná budova so sedlovou strechou, výklenkom dopravnej kancelárie a zvonom na štíte. Budovu po požiari zbúrali začiatkom roku 2024, model ju ukazuje v pôvodnej podobe.
// Koľaje, nástupištia a cesty sú z OpenStreetMap, vzhľad podľa verejnej fotografie od priecestia. Pôdorys zbúranej budovy je odhadnutý z fotografie, zadná a východná strana sú doplnené.
// Os x = východ pozdĺž koľaje, z = od koľaje na juh (bližšia koľaj je na -3,8, druhá na -8,4), počiatok je pri nástupišti 7 m od priecestia.
import { stavebnica } from './stavebnica.js';

const F = 0.32, ZL = 0xf0c12c, SOK = 0x4a3a33, TM = 0x5f564d, H = F + 3.55, PI = Math.PI;
function postav(nazov, textMat) {
  const S = stavebnica({ F, OM: ZL, SOK, vs: 0.35, RAM: 0x5a3a2c, OD: 0xa3a9ab, KR: 0x5b4636, LEM: 0x6b4230, DR: 0x5a3a2c }, textMat), { b, okno, dvere } = S, x0 = 1, x1 = 16.5, z0 = 2, z1 = 9;
  S.stena(x0, x1, z0, z1, H); S.sedlo(0, x0, x1, z0, z1, H, F + 6.9, { pe: 0.75, pr: 0.75 }); for (const s of [-1, 1]) b.box(x0 - 0.02, F + 3.4, 5.5 + s * 3.75, 0.5, 0.5, 0.9, 0x6b4230); // drevené debnenie rohov štítu
  for (const [e, y] of [[-0.45, 0], [0.45, 0]]) b.rod([x0 - 0.8, H - 0.35 + y, 5.5 + e * 9.3], [x0 - 0.8, F + 7, 5.5], 0.09, 0x6b4230, 5); // veterné dosky
  // tmavší východný koniec a výklenok dopravnej kancelárie so strieškou
  S.stena(13.4, x1 + 0.02, z0 - 0.04, z1 + 0.02, H - 0.05, TM); S.stena(10.3, 13.4, 1.05, z0, F + 2.95); b.box(11.85, F + 3.05, 1.5, 3.7, 0.2, 1.5, 0x4a3026);
  okno('N', 1.05, 12.2, F + 1.75, 1.25, 1.35, { n: 3, mreza: 1, c: 0xd9d5c6 }); okno('Z', 10.3, 1.55, F + 1.75, 0.55, 1.35, { n: 1, mreza: 1, c: 0xd9d5c6 }); S.tab('OKOLIČNÉ', 2, 0.58, 12.1, F + 2.72, 1.02); okno('N', z0 - 0.04, 14.9, F + 1.75, 0.8, 1.3, { n: 1, mreza: 1 });
  okno('N', z0, 5.3, F + 1.75, 1.5, 1.6, { c: 0x6b4634 }); S.na('N', z0, 9.1, F + 1.75, 0.03, 0.7, 1.05, 0.05, 0x7d8a90); S.na('N', 1.05, 11, F + 0.45, 0.05, 0.4, 0.9, 0.15, 0x7d9aa8);
  // štít k priecestiu: okná, názov, zvon, tabuľka
  okno('Z', x0, 4.6, F + 1.75, 1.3, 1.65, { c: 0x6b4634 }); okno('Z', x0, 8, F + 1.9, 0.6, 1.5, { n: 1, c: 0x6b4634 }); S.na('Z', x0, 5.7, F + 5.1, 0.02, 0.35, 0.7, 0.05, 0x5a2f26); S.tab('OKOLIČNÉ', 2.5, 0.68, x0 - 0.05, F + 4.1, 4.4, -PI / 2);
  b.rod([x0, F + 3.55, 2.55], [x0 - 0.55, F + 3.55, 2.55], 0.03, 0x4a3026, 5).rod([x0 - 0.5, F + 3.5, 2.55], [x0 - 0.5, F + 3.35, 2.55], 0.11, 0x6b4a30, 10).rod([x0 - 0.5, F + 3.35, 2.55], [x0 - 0.5, F + 3.12, 2.55], 0.19, 0x6b4a30, 12); S.na('Z', x0, 6.9, F + 3.15, 0.03, 0.95, 0.65, 0.06, 0x8d9396);
  for (const x of [4, 7.4, 13.8]) okno('S', z1, x, F + 1.75, 1.2, 1.5, { c: 0x6b4634 }); dvere('S', z1, 10.6, 1); okno('V', x1 + 0.02, 5.6, F + 1.75, 1.2, 1.4, { c: 0x6b4634 }); S.zvod(x0 + 0.1, z0 - 0.2, H - 0.3); S.zvod(x0 + 0.1, z1 + 0.2, H - 0.3);
  S.komin(4.2, 5.2, F + 6, F + 7.9); S.komin(10.2, 5.4, F + 6.2, F + 7.7, { w: 0.9 }); b.rod([10.6, F + 7.7, 5.4], [10.6, F + 8.5, 5.4], 0.02, 0x8d9498, 4);
  S.svetlo(9.4, F + 2.9, z0); S.lavicka(18.6, 1.2); S.lavicka(21, 1.2); S.kos(0.4, 1.2, 0x7d8478);
  // dlažba medzi nástupišťom a domom, zábradlie pri ceste, lampy s diskom, výstražný stĺpik priecestia
  S.dlazba(-1, 24, -0.3, 2, { c: 0x9a9286, k: 1.6 }); S.zabradlie([[-0.6, 1.6], [-0.6, 10], [8, 13]], { c: 0x6b5a4a, h: 0.9, y: 0.25 }); for (const x of [0.4, 27, 52]) S.disk(x, x < 1 ? F : 0, 0.7); for (const x of [-20, 40]) S.jz(x, -0.45, -11.6, 1);
  return S.von();
}
export const okolicne = {
  nazov: 'Okoličné', p: [196516051, 490766123], os: [0.9481, 0.31797], podlazia: 1, zem: 0.25,
  casti: [[1, 16.5, 1, 9]], obrys: [[1, 2], [16.5, 2], [16.5, 9], [1, 9]], plocha: [-2.5, 24, -0.5, 11], stred: [9, 5],
  perony: { dlazba: 0x9a9082, hrana: 0xa09686, bok: 0x7d766a, pas: [0xe6e4dc, 0x9a9082], krok: 1.4 }, dlazba: [-1, 24, -0.6, 2, F], postav,
};
