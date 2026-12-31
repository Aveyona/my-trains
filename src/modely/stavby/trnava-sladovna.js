// Sladovňa v Trnave: humná a sušiareň sladu, veža so sladovým silom, dve plechové silá na jačmeň a obilné silo, pod ktorého krídlom prechádzajú dve koľaje vlečky.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), vyrába ich tools/trnava-sladovna.py do udaje-trnava-sladovna.js.
// Odhad: farby a okná stien, brány, nízke stavby pri sušiarni (laser tam zachytil paru), vnútro prejazdu s násypkami. V hre nie je názov ani logo firmy.
import * as THREE from 'three';
import { dymKomina } from '../../dym.js';
import { novy, kv, valec, naStene, silo, most, rury } from './teplaren-kosice.js';
import { O } from './udaje-trnava-sladovna.js';

const PI = Math.PI, OK = 0x2b363d, SI = 0xb4babb, SI2 = 0x838b8e, TM = 0x474d50, KREM = 0xe3d3b0, BROS = 0xd9ac86, BET = 0xc3bcab, ZL = 0xd8a92c, BRA = 0x6f8791, PLECH = 0xc9ced0;
const KZ = 111200, kx = (la) => 111320 * Math.cos(la * PI / 180);

/** budova s plochou strechou a atikou; pole = farebné polia medzi oknami, dno = od akej výšky ju vidno */
function dom(q, [n, x0, x1, z0, z1, hd, f], okna = [], dno = -4, stena = KREM) {
  const { b } = q, h = hd / 10; kv(b, x0, x1, dno, h - 0.05, z0, z1, stena); kv(b, x0 + 0.3, x1 - 0.3, h - 0.1, h + 0.04, z0 + 0.3, z1 - 0.3, parseInt(f, 16)); for (const [a, e, t, u] of [[x0, x1, z0, z0 + 0.3], [x0, x1, z1 - 0.3, z1], [x0, x0 + 0.3, z0, z1], [x1 - 0.3, x1, z0, z1]]) kv(b, a, e, h - 0.1, h + 0.45, t, u, SI);
  for (const [i, y0, y1, krok, sir, od = 0, po = 1] of okna) { const [a, c] = i < 2 ? [z0, z1] : [x0, x1], A = a + (c - a) * od, L = (c - a) * (po - od), m = Math.max(1, Math.round(L / krok)), k = L / m; for (let j = 0; j < m; j++) naStene(b, [x0, x1, z0, z1], i, A + (j + 0.5) * k - sir / 2, A + (j + 0.5) * k + sir / 2, y0, y1, OK); }
}
const pas = (b, k, i, y0, y1, c, d = 0.05) => naStene(b, [k[1], k[2], k[3], k[4]], i, i < 2 ? k[3] : k[1], i < 2 ? k[4] : k[2], y0, y1, c, d);
/** zvislé rebrá komôr obilného sila */
function rebra(b, k, i, y0, y1, krok, c) { const [a, e] = i < 2 ? [k[3], k[4]] : [k[1], k[2]], n = Math.round((e - a) / krok), s = (e - a) / n; for (let j = 0; j <= n; j++) { const t = Math.min(e - 0.25, Math.max(a + 0.25, a + j * s)); if (i < 2) kv(b, (i ? k[2] : k[1] - 0.3), (i ? k[2] + 0.3 : k[1]), y0, y1, t - 0.25, t + 0.25, c); else kv(b, t - 0.25, t + 0.25, y0, y1, i === 2 ? k[3] - 0.3 : k[4], i === 2 ? k[3] : k[4] + 0.3, c); } }
function vrata(q, r, i, m, w, h) { naStene(q.b, r, i, m - w / 2, m + w / 2, 0, h, BRA, 0.1); q.svetla.push(i < 2 ? [i ? r[1] + 0.4 : r[0] - 0.4, h + 0.7, m, 0.4, 0.8] : [m, h + 0.7, i === 2 ? r[2] - 0.4 : r[3] + 0.4, 0.8, 0.4]); }

function sladovna(q, K) {
  const { b } = q, [sever, prist, rez, zapad, hala, vychod, nad1, varna, varna2, schody, slad, veza, rad, rad2, rz1, rz2, rz3, rv, radS, radV, radJ] = K, r = (k) => k.slice(1, 5);
  dom(q, sever, [[2, 0.2, 1.4, 5, 3.4], [1, 0, 1.4, 6, 3]]); dom(q, prist, [[1, 0, 1.4, 4, 2]]); dom(q, rez, [[0, 3, 4.4, 5, 3], [0, 7.4, 8.8, 5, 3], [2, 7.4, 8.8, 5, 3]]); vrata(q, r(rez), 0, -48, 4, 3.4);
  dom(q, hala, [[2, 9.4, 10.8, 6, 4.6]]); for (const u of [-20, -11]) { kv(b, u - 3, u + 3, 0.3, 2.6, -34.5, -31.6, SI); for (let j = 0; j < 4; j++) valec(b, u - 2.2 + j * 1.5, -33, 2.6, 2.9, 0.55, 0.55, TM, 10, true); } // chladiče humien na severnej stene
  dom(q, zapad, [[0, 2, 3.4, 5.2, 3], [0, 6.5, 7.9, 5.2, 3], [0, 11, 12.4, 5.2, 3], [1, 14, 15.6, 5.2, 2.4, 0.15], [2, 12, 13.4, 5, 2]], -4, BROS);
  dom(q, vychod, [[1, 1.4, 3, 3.5, 1.9], [1, 5, 6.6, 3.5, 1.9], [1, 8.6, 10.2, 3.5, 1.9], [1, 12, 13.4, 3.5, 1.9], [2, 5, 6.6, 3.5, 1.9, 0.3]]); for (const y of [3.8, 7.4, 10.9]) pas(b, vychod, 1, y, y + 0.5, 0xa8513c, 0.09); dom(q, nad1, [], 14); // tehlové pásy na východnej stene
  dom(q, varna, [[1, 2, 5, 5, 2.6], [1, 8, 11, 5, 2.6], [1, 14, 17, 5, 2.6], [3, 14.5, 17, 5, 2.6, 0, 0.45]]); dom(q, varna2, [[1, 4, 6, 4, 2.2], [1, 10, 12, 4, 2.2], [3, 10, 12, 5, 2.4, 0, 0.25]]); dom(q, schody, [[3, 20.6, 22, 3, 1.4], [3, 23.4, 24.8, 3, 1.4]], 18); for (const u of [23.5, 34.5]) { valec(b, u, 22.5, 19.5, 20.3, 2.3, 2.3, PLECH, 22); valec(b, u, 22.5, 20.3, 21, 2.3, 0.4, 0xe4e8ea, 22, true); }
  dom(q, slad, [[2, 21, 22.6, 6, 2.2], [3, 21, 22.6, 6, 2.2], [0, 3, 4.6, 5, 2], [0, 21, 22.6, 5, 2]]); for (const i of [0, 3]) rebra(b, slad, i, -2, 20, 4.6, BROS);
  dom(q, veza, [2, 6, 10, 14, 18, 22].flatMap((y) => [[2, y + 2, y + 3.6, 4.6, 2.4], [3, y + 2, y + 3.6, 4.6, 2.4], ...(y > 17 ? [[0, y + 2, y + 3.6, 5, 2.4], [1, y + 2, y + 3.6, 5, 2.4]] : [])]), -4, BROS); for (const u of [-1, 1, 3]) b.rod([u, 27.7, 9.5], [u, 29.6, 9.5], 0.3, SI2, 8);
  // rad dielní a skladov pri ceste
  dom(q, rad, [[1, 1.4, 3, 5, 3.2, 0, 0.5], [0, 1.4, 3, 6, 3.4]]); dom(q, rad2, [[1, 1.6, 3.4, 5, 2.6], [1, 6, 7.6, 5, 2.6]]); for (const k of [rz1, rz2, rz3]) dom(q, k, [[0, 8, 9.4, 4, 3]], 6); dom(q, rv, [[1, 2, 3.6, 5, 2.6], [1, 7, 8.6, 5, 2.6]]); dom(q, radS, [[0, 2, 3.8, 4.5, 2.4], [0, 7, 8.6, 4.5, 2.4], [0, 12, 13.6, 4.5, 2.4], [2, 7, 8.6, 4.5, 2.4], [2, 12, 13.6, 4.5, 2.4]]); dom(q, radV, [[1, 1.4, 3, 4, 2.2], [2, 1.4, 3, 4, 2.2]]); dom(q, radJ, [[3, 8, 9.6, 4, 2.4], [1, 8, 9.6, 5, 2.6]], 10); for (const v of [-10, 14, 36]) vrata(q, r(rad), 0, v, 3.6, 3.6);
  // spojovacia budova medzi vežou a obilným silom
  kv(b, -4.4, 8, -4, 10.4, 28.3, 43, KREM); kv(b, -5.6, 7, -4, 10.4, 43, 49.3, KREM); kv(b, -4.5, 8.1, 10.4, 10.7, 28.3, 43.1, 0x55595a); kv(b, -5.7, 7.1, 10.4, 10.7, 42.9, 49.4, 0x55595a); for (let v = 30; v < 42; v += 3) for (const y of [2, 7]) naStene(b, [-4.4, 8, 28, 43], 1, v, v + 1.9, y, y + 1.8, OK);
  // nízke stavby pri sušiarni, odvetrávanie a para
  kv(b, 20, 30, -4, 8.4, 36.4, 45, KREM); kv(b, 19.8, 30.2, 8.4, 8.8, 36.2, 45.2, 0xd8cfbd); kv(b, 9.6, 17.6, -4, 6, 37, 43.4, KREM); kv(b, 9.4, 17.8, 6, 6.4, 36.8, 43.6, 0xa09a92); for (const u of [22.5, 27.5]) { kv(b, u - 1.4, u + 1.4, 8.8, 11.4, 39, 42, SI); kv(b, u - 1.6, u + 1.6, 11.4, 11.6, 38.8, 42.2, SI2); } q.G.add(dymKomina(25, 11.4, 40.5, 2, 3, 14, 40)); kv(b, 28.6, 35.6, -4, 3.4, 48, 58, KREM); kv(b, 28.3, 35.9, 3.4, 3.7, 47.7, 58.3, 0x77756e); naStene(b, [28.6, 35.6, 48, 58], 1, 51, 54, 0, 2.6, BRA); rury(b, [[9, 45.5], [37, 45.5]], 4.2, 2);
  // silá na jačmeň s mostíkom na vrchu
  for (const u of [-29.6, -14]) { silo(b, u, 36.7, 7.6, 31.4, PLECH); for (let j = 0; j < 14; j++) { const a = j / 14 * 2 * PI; b.rod([u + Math.cos(a) * 7.7, 0, 36.7 + Math.sin(a) * 7.7], [u + Math.cos(a) * 7.7, 27, 36.7 + Math.sin(a) * 7.7], 0.12, SI2, 4); } } kv(b, -33, -3.4, 31.6, 33.2, 35.9, 37.5, SI); kv(b, -4.6, -3, 9, 33.2, 35.6, 37.8, SI2);
  // dopravníkové mosty z veže
  most(b, [1, 23, 27], [-1, 23, 53], 1.3, PLECH, 99); most(b, [4, 18.4, 9], [57, 15.2, -38], 1, PLECH, 99); most(b, [-2, 18.4, 9], [-33, 17.4, -12], 0.8, PLECH, 99); most(b, [-2, 15.5, 9], [-32, 10.4, -42], 0.8, PLECH, 99);
  for (const [u, v] of [[-45, 0], [-45, -45], [46, 0], [46, 35]]) { b.rod([u, -2, v], [u, 8.4, v], 0.12, SI2, 6); kv(b, u - 0.5, u + 0.5, 8.3, 8.5, v - 0.25, v + 0.25, TM); q.lampy.push([u, 8, v]); }
}

function obilneSilo(q, K) {
  const { b, svetla } = q, [prejazd, kridlo, nad, hala, striedka, rampa] = K, [, x0, x1, z0, z1, hd, f] = prejazd, h = hd / 10, V = 5.8, T = 0.5, S = -24.9, J = -14.4;
  // krídlo nad koľajami: steny len pri okrajoch, nad 5,8 m pokračuje budova
  kv(b, x0, x1, V, h - 0.05, z0, z1, KREM); kv(b, x0, x1, -4, V, z0, S, KREM); kv(b, x0, x1, -4, V, J, z1 + 0.1, KREM); kv(b, x0 + 0.3, x1 - 0.3, h - 0.1, h + 0.04, z0 + 0.3, z1, parseInt(f, 16)); for (const [a, e, t, u] of [[x0, x1, z0, z0 + 0.3], [x0, x0 + 0.3, z0, z1], [x1 - 0.3, x1, z0, z1]]) kv(b, a, e, h - 0.1, h + 0.45, t, u, SI);
  for (const i of [0, 1]) { for (const [a, c] of [[S - 0.35, S], [J, J + 0.35]]) naStene(b, [x0, x1, z0, z1], i, a, c, 0, V, ZL, 0.08); naStene(b, [x0, x1, z0, z1], i, S - 0.35, J + 0.35, V, V + 0.5, ZL, 0.08); for (const y of [9, 13, 17]) for (let v = z0 + 2; v < z1 - 1; v += 3.4) naStene(b, [x0, x1, z0, z1], i, v - 0.9, v + 0.9, y, y + 1.6, OK, 0.05); } rebra(b, prejazd, 2, -2, h - 3, 3.8, BROS);
  // vnútri prejazdu: násypky sladu nad koľajami, rošty na jačmeň medzi koľajnicami a svetlá
  for (const [v, u0] of [[-21.75, -16], [-21.8, -10], [-17.05, -16], [-17.3, -10]]) { valec(b, u0, v, 4.75, V, 0.28, 0.75, SI2, 10); kv(b, u0 - 1.6, u0 + 1.6, -0.34, -0.2, v - 0.5, v + 0.5, TM); } for (const u of [-18, -8]) svetla.push([u, V - 0.2, -19.4, 0.4, 1.6]);
  dom(q, kridlo, [[0, 9, 10.6, 4, 2], [0, 13, 14.6, 4, 2], [0, 17, 18.6, 4, 2], [3, 9, 10.6, 4, 2], [3, 13, 14.6, 4, 2], [3, 17, 18.6, 4, 2]]); dom(q, nad, [[0, 23.4, 24.4, 3, 1.8], [2, 23.4, 24.4, 3, 1.8]], 23);
  dom(q, hala, [[2, 19.6, 20.9, 4, 2], [3, 19.6, 20.9, 4, 2]], -4, BET); for (const i of [2, 3]) { rebra(b, hala, i, -2, 18.6, 3.9, KREM); pas(b, hala, i, 18.6, 19, BROS, 0.32); } for (const v of [-11, -7, -3]) for (const y of [4, 9, 14, 19]) naStene(b, hala.slice(1, 5), 1, v - 0.9, v + 0.9, y, y + 1.6, OK); b.rod([46.3, 0, -1], [46.3, 22.6, -1], 0.14, TM, 4); for (const u of [42.8, 44.6]) b.rod([u, 22.9, -14.6], [u, 22.9, 0.6], 0.07, ZL, 4);
  // strieška nad koľajami a cestou, príjem jačmeňa z áut
  { const [, a, e, c, d, y] = striedka, Y = y / 10; b.quad([a, Y - 0.5, c], [a, Y - 0.5, d], [e, Y + 0.5, d], [e, Y + 0.5, c], parseInt(striedka[6], 16)); b.quad([e, Y + 0.35, c], [e, Y + 0.35, d], [a, Y - 0.65, d], [a, Y - 0.65, c], SI); for (const v of [c + 0.4, -13.8, -6, d - 0.4]) { b.rod([a + 0.4, -2, v], [a + 0.4, Y - 0.6, v], 0.16, SI2, 6); b.rod([a + 0.4, Y - 0.6, v], [e, Y + 0.3, v], 0.1, SI2, 5); } svetla.push([-24.5, Y - 0.5, -9, 1, 0.4]); }
  dom(q, rampa, [[3, 3.6, 4.6, 5, 3.4]]); for (const u of [-18, -8]) vrata(q, rampa.slice(1, 5), 3, u, 3.6, 3.3); q.lampy.push([-30, 7, 4], [20, 9, 3]);
}

export const TRNAVA_SLADOVNA = O.map((D, i) => {
  const a = D.st * PI / 180, os = [Math.cos(a), Math.sin(a)], K = D.k;
  return { nazov: D.n, druh: i ? 'obilné silo' : 'sladovňa', p: [Math.round(D.lo * 1e7), Math.round(D.la * 1e7)], os, podlazia: 1, nm: D.nm, zem: 0, dominanta: i ? 4000 : 6000, stred: [0, 0], obrys: i ? [[-30, -13.9], [0, -13.9], [0, -15.2], [46.5, -15.2], [46.5, 10], [-30, 10]] : [[-47, -70], [79, -70], [79, 67], [47, 67], [47, 47], [-5, 47], [-38, 44], [-47, 30]], skryte: i ? D.s : D.s.concat([[16, 37], [2, 35], [32, 53]]),
    casti: K.filter((k) => k[0] !== 'striedka' && k[0] !== 'prejazd').map((k) => k.slice(1, 5)).concat(i ? [[-20.6, -5.2, -27.2, -24.9]] : [[-4.4, 8, 28.3, 49], [-37.5, -6, 29, 44.5], [20, 30, 36.4, 45], [9.6, 17.6, 37, 43.4]]), stropy: i ? [[-20.6, -5.2, -24.9, -14.4, 5.6]] : [],
    postav() { const q = novy(); (i ? obilneSilo : sladovna)(q, K); return q; } };
});
