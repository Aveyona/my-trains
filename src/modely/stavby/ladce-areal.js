// Cementáreň pri stanici Ladce (založená v roku 1889): slinková hala, výmenníková veža s rotačnou pecou, silo surovinovej múčky, slinkové silo s modrou strechou, guľatý sklad, nakladacie silá pri staničných koľajach a pásový most z lomu Butkov, ktorý miestni volajú Alveg.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/ladce-areal.py do udaje-ladce-areal.js. Výška hlavného komína 86 m je z posudku EIA.
// Odhad: farby a okná stien, brány, rozdelenie poschodí výmenníkovej veže, sklon pece, počet rúr na mostoch. V hre nie je logo firmy.
import * as THREE from 'three';
import { O, ALVEG } from './udaje-ladce-areal.js';
import { kv, valec, naStene, kryje, hala, nadstavba, novy } from './svit-areal.js';
import { okna, nadrz, most, dopravnik, kopy, stiepka } from './mondi-areal.js';
import { dymKomina } from '../../dym.js';

const PI = Math.PI, A = -47.4 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 72969, KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xc3bfb3, BET2 = 0xaaa69a, MOD = 0x8fb9cc, PEC = 0x8a4a3a;
const P = (u, v) => [Math.round((18.2925 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.0322 - (u * SA + v * CA) / KZ) * 1e7)];
const prstence = (b, x, z, r, y0, y1, k, c = SI2, n = 28) => { for (let y = y0; y < y1; y += k) valec(b, x, z, y, y + 0.16, r, r, c, n); };
const zabradlie = (b, x, z, r, y, n = 16) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI, Q = (e, h) => [x + Math.cos(e) * r, y + h, z + Math.sin(e) * r]; b.rod(Q(a, 0), Q(a, 1.1), 0.04, TM, 4); b.rod(Q(a, 1.1), Q(c, 1.1), 0.04, TM, 4); } };
/** krytý most medzi dvomi bodmi, farba w */
const pas = (b, a, c, w = 4.2, f = 'c4c8c9', S = []) => dopravnik(b, [a[0], a[1], c[0], c[1], a[2], c[2], w, f, S]);
/** strecha nad nakladacou koľajou: oceľové stĺpy po stranách, dolu voľný prejazd */
function prestresok(q, [x0, x1, z0, z1], g, y0, y1) { const { b } = q; kv(b, x0, x1, y0, y1, z0, z1, 0xc9c6bb); kv(b, x0 - 0.2, x1 + 0.2, y1, y1 + 0.25, z0 - 0.2, z1 + 0.2, SI2); for (const x of [x0 + 2.5, (x0 + x1) / 2, x1 - 2.5]) valec(b, x, (z0 + z1) / 2, y0 - 1, y0, 0.3, 0.6, SI, 12); for (const i of [2, 3]) naStene(b, [x0, x1, z0, z1], i, x0 + 0.8, x1 - 0.8, y0 + 1.6, y0 + 2.8, OK); q.svetla.push([(x0 + x1) / 2, y0 - 0.15, (z0 + z1) / 2, 2, 0.4]); }
/** hala, cez ktorú prechádzajú koľaje: plné dlhé steny, na čelách veľké vráta */
function vlecna(q, [x0, x1, z0, z1, h, g, f]) { const { b, svetla } = q, y = g + 6.6; kv(b, x0, x1, h - 0.5, h, z0, z1, parseInt(f, 16)); for (const z of [z0, z1 - 0.3]) kv(b, x0, x1, g - 3, h - 0.4, z, z + 0.3, 0xcac7bb); for (const x of [x0, x1 - 0.3]) { kv(b, x, x + 0.3, y, h - 0.4, z0, z1, 0xcac7bb); svetla.push([x < (x0 + x1) / 2 ? x - 0.4 : x + 0.7, y + 1, (z0 + z1) / 2, 0.4, 0.9]); } for (const i of [2, 3]) naStene(b, [x0, x1, z0, z1], i, x0 + 1, x1 - 1, h - 2.4, h - 1.2, OK); }

/** vysoká výrobná stavba cementárne: betón alebo plech bez kancelárskych okien, zvislé rebrá, úzky pás okien pod strechou, dolu brány */
function vyrobna(q, k, K) {
  const { b, svetla } = q, [x0, x1, z0, z1, h, g, f] = k, n = Math.abs(x0 * 7 + z0 * 3 | 0), D = Math.max(x1 - x0, z1 - z0), c = D > 100 ? 0xcfcabb : [0xd6d1c3, 0xc9c5b8, 0xcfcdc4, 0xd9d3c2][n % 4], R = D > 100 ? 0xb3ae9f : 0xb9b4a5;
  kv(b, x0, x1, g - 4, h - 0.05, z0, z1, c); kv(b, x0 - 0.2, x1 + 0.2, h - 0.05, h + 0.3, z0 - 0.2, z1 + 0.2, SI2); kv(b, x0 + 0.2, x1 - 0.2, h + 0.2, h + 0.35, z0 + 0.2, z1 - 0.2, parseInt(f, 16));
  for (let i = 0; i < 4; i++) {
    const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 5 || h - od < 3) continue; const m = Math.max(1, Math.round(L / 6.5));
    for (let s = 0; s <= m; s++) { const t = a + 0.3 + (L - 0.6) * s / m; naStene(b, k, i, t - 0.28, t + 0.28, od, h - 0.1, R, 0.16); } if (L > 9) naStene(b, k, i, a + 1, e - 1, h - 2.6, h - 1.4, OK, 0.09);
    if (od < g + 1 && L > 9) { for (let s = 6; s < L - 4; s += 26) naStene(b, k, i, a + s, a + s + 4.2, g - 0.3, g + 4.8, SI2, 0.2); svetla.push(i < 2 ? [i ? x1 + 0.5 : x0 - 0.5, g + 6, (z0 + z1) / 2, 0.4, 0.9] : [(x0 + x1) / 2, g + 6, i === 2 ? z0 - 0.5 : z1 + 0.5, 0.9, 0.4]); }
    if (n % 3 === 1 && L > 12) for (let y = Math.max(od, g) + 8; y < h - 6; y += 8) naStene(b, k, i, a + L * 0.36, a + L * 0.64, y, y + 1.4, OK, 0.09);
  }
}

const RUCNE = {
  // guľatý sklad: šestnásťboká stavba s kužeľovou strechou, 27 m
  1(q, X, y) { const { b } = q, x = X(-127), z = -118, n = 14, g = y(249.8); valec(b, x, z, g - 3, y(259), 29.5, 29.5, 0xc9c6ba, n); valec(b, x, z, y(259), y(269.5), 30, 19, 0x9fa6a6, n); valec(b, x, z, y(269.5), y(275.5), 19, 2.2, 0xc4c5bd, n); valec(b, x, z, y(275), y(277), 2.2, 2.2, SI2, 12); prstence(b, x, z, 29.6, g + 3, y(259), 3, BET2, n); for (let i = 0; i < 3; i++) q.lampy.push([x + Math.cos(i * 2.1) * 31, g + 6, z + Math.sin(i * 2.1) * 31]); },
  2(q, X, y) {
    const { b, svetla } = q, x = X(-36.5), z = 29, g = y(249.4), h = y(295); // slinkové silo
    valec(b, x, z, g - 3, h, 20.8, 20.8, 0xd0ccc0, 44); prstence(b, x, z, 20.9, g + 6, h, 6.5, BET2, 44); valec(b, x, z, h, y(311), 21.1, 7, MOD, 44); valec(b, x, z, y(310.5), y(316), 6.6, 6.6, 0xdcdfdd, 8); valec(b, x, z, y(316), y(316.4), 7, 7, SI2, 8, true); zabradlie(b, x, z, 20.9, h, 30); for (let i = 0; i < 24; i++) { const a = i / 24 * 2 * PI, c = Math.cos(a), s = Math.sin(a); b.rod([x + c * 21, h + 0.2, z + s * 21], [x + c * 7, y(311.2), z + s * 7], 0.12, 0x6f9db2, 4); }
    const n = [X(-15.5), -13.5], t = [X(3), -53]; valec(b, n[0], n[1], y(301), y(306.5), 5.4, 5.4, 0xd5d8d6, 8); for (const [dx, dz] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) b.box(n[0] + dx, (g + y(301)) / 2 - 1, n[1] + dz, 0.9, y(301) - g + 2, 0.9, BET2); for (let e = g + 10; e < y(300); e += 10) kv(b, n[0] - 3.4, n[0] + 3.4, e, e + 0.7, n[1] - 3.4, n[1] + 3.4, BET2); // stredná podpera mosta
    kv(b, t[0] - 6, t[0] + 6, g - 2, y(295), t[1] - 6, t[1] + 6, 0xcdcabf); kv(b, t[0] - 6.2, t[0] + 6.2, y(295), y(295.4), t[1] - 6.2, t[1] + 6.2, SI2); for (let e = 0; e < 8; e++) for (let i = 0; i < 4; i++) naStene(b, [t[0] - 6, t[0] + 6, t[1] - 6, t[1] + 6], i, (i < 2 ? t[1] : t[0]) - 4, (i < 2 ? t[1] : t[0]) + 4, g + 4 + e * 5.2, g + 5.6 + e * 5.2, OK);
    pas(b, [t[0] + 0.5, t[1] + 4, y(294)], [...n, y(304.5)]); pas(b, [...n, y(304.5)], [x + 3.4, z - 5, y(315)]);
    const s = [X(-45), 5]; kv(b, s[0] - 3.2, s[0] + 3.2, g - 2, y(317), s[1] - 3.2, s[1] + 3.2, 0xc9ccca); kv(b, s[0] - 3.5, s[0] + 3.5, y(317), y(317.4), s[1] - 3.5, s[1] + 3.5, SI2); for (let e = g + 4; e < y(314); e += 5) naStene(b, [s[0] - 3.2, s[0] + 3.2, s[1] - 3.2, s[1] + 3.2], 0, s[1] - 1.6, s[1] + 1.6, e, e + 1.8, OK); pas(b, [s[0], s[1] + 2, y(315)], [x - 2.5, z - 6, y(315)], 3); // schodisková veža
    svetla.push([x, y(316.8), z, 0.9, 0.9], [s[0], y(317.8), s[1], 0.6, 0.6]);
    for (const v of [-48, -21.5]) { kv(b, X(-66), X(12), y(270.6), y(272), v - 1, v + 1, 0x7f928c); for (const u of [-65, -30, -21, 9]) b.box(X(u), (g + y(270.6)) / 2 - 1, v, 1, y(270.6) - g + 2, 1.2, BET2); } // žeriavová dráha
    kv(b, X(-25), X(-22), y(272), y(274.5), -49, -20.5, 0xd2a92f); kv(b, X(-24.6), X(-22.4), y(274.5), y(276), -39, -34, SI2); // mostový žeriav
  },
  3(q, X, y) {
    const { b, svetla } = q, g = y(249.7);
    // výmenníková veža: betónový skelet, na poschodiach cyklóny
    const [x0, x1, z0, z1] = [X(129), X(149.5), -108, -89.5], F = [262, 274, 286, 298, 310, 319]; for (const x of [x0 + 0.7, (x0 + x1) / 2, x1 - 0.7]) for (const z of [z0 + 0.7, z1 - 0.7]) b.box(x, (g - 2 + y(319)) / 2, z, 1.3, y(319) - g + 2, 1.3, BET); for (const f of F) kv(b, x0, x1, y(f) - 0.8, y(f), z0, z1, BET2);
    for (let i = 0; i < 5; i++) { const f = y(F[i]), H = i < 4 ? 11 : 8; for (const [dx, dz] of [[5.5, 4.8], [15, 13.6]]) { valec(b, x0 + dx, z0 + dz, f + 0.4, f + 4, 0.8, 3.4, 0xb7a896, 16); valec(b, x0 + dx, z0 + dz, f + 4, f + H - 0.6, 3.4, 3.4, 0xc2b6a4, 16); valec(b, x0 + dx, z0 + dz, f + H - 0.7, f + H - 0.6, 3.4, 0.2, 0xb7a896, 16, true); } b.rod([x0 + 5.5, f + H - 2, z0 + 4.8], [x0 + 15, f + H - 2, z0 + 13.6], 1.1, 0xb7a896, 10); for (const z of [z0, z1]) for (const e of [0.6, 1.1]) b.rod([x0, f + e, z], [x1, f + e, z], 0.05, 0xd2b23a, 4); for (const x of [x0, x1]) b.rod([x, f + 1.1, z0], [x, f + 1.1, z1], 0.05, 0xd2b23a, 4); svetla.push([x0 + 10, f - 1, z0 + 0.4, 1.2, 0.3], [x0 + 10, f - 1, z1 - 0.4, 1.2, 0.3]); }
    kv(b, x0 + 6, x1 - 2, y(319), y(325.5), z0 + 3, z1 - 3, 0xc9ccca); kv(b, x0 + 5.7, x1 - 1.7, y(325.5), y(325.8), z0 + 2.7, z1 - 2.7, SI2); kv(b, x1, x1 + 2.4, g - 2, y(322), z0 + 6, z0 + 9, SI); // výťah
    kv(b, x0 + 3, x0 + 16, g - 2, y(262), z0 + 2, z1 - 2, 0xc6c3b7);
    // oblúkové potrubie plynov z hlavy veže k odlučovaču
    const O4 = [[132, -98, 306], [125, -106, 299], [117, -117, 291], [109, -124, 284], [99, -126, 281]]; for (let i = 1; i < O4.length; i++) { const [a, c] = [O4[i - 1], O4[i]]; b.rod([X(a[0]), y(a[2]), a[1]], [X(c[0]), y(c[2]), c[1]], 1.5, SI, 14); } for (const [u, v, h] of [[118, -116, 291], [109, -124, 283]]) for (const s of [-2, 2]) b.rod([X(u + s), g - 1, v - s * 0.7], [X(u), y(h), v], 0.32, SI2, 6);
    // rotačná pec na betónových pilieroch, k výmenníku stúpa
    const K = (u) => 262.2 + (u - 72) * 0.035; b.rod([X(72), y(K(72)), -94], [X(130), y(K(130)), -94], 2.2, PEC, 26); for (const u of [78, 98, 119]) { kv(b, X(u) - 1.8, X(u) + 1.8, g - 2, y(K(u)) - 2.7, -97.5, -90.5, BET2); b.rod([X(u) - 0.5, y(K(u) - 0.02), -94], [X(u) + 0.5, y(K(u) + 0.02), -94], 2.65, TM, 26); } b.rod([X(107), y(K(107)), -94], [X(108.4), y(K(108.4)), -94], 2.9, SI2, 26); kv(b, X(65), X(73), g - 2, y(267), -98.5, -89.5, 0xc6c3b7);
    // silo surovinovej múčky, 71 m
    const m = X(121); valec(b, m, 1, g - 3, y(317.5), 7.6, 7.6, 0xd3cfc3, 30); prstence(b, m, 1, 7.7, g + 8, y(316), 9, BET2, 30); valec(b, m, 1, y(317.5), y(317.8), 7.9, 7.9, SI2, 30); zabradlie(b, m, 1, 7.6, y(317.8), 18); kv(b, m - 3, m + 3, y(317.8), y(320.4), -2, 4, SI); b.rod([m + 7.9, g, 1], [m + 7.9, y(318), 1], 0.16, TM, 5); svetla.push([m, y(320.9), 1, 0.6, 0.6]);
    // odprašovací komín s potrubím
    const k = X(36); valec(b, k, -117, g - 2, y(283.5), 1.7, 1.4, 0xd5d4cb, 18); b.rod([X(39), y(280), -117.5], [X(47), y(270), -97], 1.5, SI, 14); q.G.add(dymKomina(k, y(284), -117, 2, 1, 8, 40));
    // vodojem na štíhlej nohe
    const w = X(161), v = -164.5; valec(b, w, v, g - 2, y(275), 1.5, 1.3, 0xd6d3c7, 16); valec(b, w, v, y(273), y(277.5), 1.4, 5, 0xd6d3c7, 8); valec(b, w, v, y(277.5), y(282.3), 5, 5, 0xe2e0d6, 8); valec(b, w, v, y(282.3), y(283.6), 5.1, 0.8, SI2, 8, true);
    // nakladacie veže pri silách a prístrešky nad koľajami
    kv(b, X(12), X(24.5), g - 2, y(286), -232.4, -219.6, 0xcfccc0); kv(b, X(11.7), X(24.8), y(286), y(286.4), -232.7, -219.3, SI2); for (let e = 0; e < 6; e++) naStene(b, [X(12), X(24.5), -232.4, -219.6], 3, X(14), X(22.5), g + 5 + e * 5, g + 6.6 + e * 5, OK);
    prestresok(q, [X(12), X(25), -245, -232.4], g, y(256.6), y(261.5)); prestresok(q, [X(91), X(103), -262, -246], g, y(256.6), y(261.8)); kv(b, X(91), X(103), y(256.6), y(273.5), -246, -236, 0xcfccc0); for (const u of [92, 102]) for (const z of [-237, -245.4]) b.box(X(u), (g + y(256.6)) / 2 - 1, z, 0.7, y(256.6) - g + 2, 0.7, BET2); kv(b, X(92), X(101), y(281), y(286), -235, -224, SI);
    pas(b, [X(24), -227, y(267)], [X(92), -236, y(267)], 4); pas(b, [X(-34), -217.5, y(281.5)], [X(13), -225.5, y(281.5)], 3.2); pas(b, [X(98), -224, y(281.6)], [X(104.5), -200, y(281.6)], 3.2);
  },
  4(q, X, y) { // hlavný komín 86 m a hlavice síl suroviny
    const { b, svetla } = q, x = X(224.5), z = -112.5, g = y(250.7), h = g + 86; valec(b, x, z, g - 3, h, 3.3, 1.9, 0xcfccc2, 26); for (const [a, c] of [[60, 66], [72, 78]]) valec(b, x, z, g + a, g + c, 3.3 - a / 86 * 1.4 + 0.06, 3.3 - c / 86 * 1.4 + 0.06, 0xb5402f, 26); valec(b, x, z, h - 1.2, h, 2.2, 2.2, SI2, 26); valec(b, x, z, h - 0.05, h + 0.02, 1.5, 1.5, TM, 20, true); for (const e of [28, 56, 82]) { valec(b, x, z, g + e, g + e + 0.2, 4, 4, SI2, 20); zabradlie(b, x, z, 4, g + e + 0.2, 12); }
    b.rod([x - 14, y(268), z + 1], [x - 2.4, y(268), z], 1.7, SI, 14); q.G.add(dymKomina(x, h + 1, z, 3.2, 1.6, 14, 70)); svetla.push([x + 2.5, h - 1, z, 0.5, 0.5], [x + 3.4, g + 57, z, 0.4, 0.4]);
    kv(b, X(217), X(223), y(285.5), y(289), -8, 24, SI);
  },
};

/** spevnené dvory závodu, na ktorých nemajú rásť stromy; osi areálu */
const DVORY = [[[-404, -46], [-300, -8], [-160, -22], [-60, -34], [-60, 100], [-404, 80]], [[-160, -84], [230, -72], [230, 98], [-60, 100], [-60, -34], [-160, -30]], [[-165, -150], [230, -128], [230, -72], [-165, -84]], [[-120, -212], [110, -250], [168, -236], [168, -172], [-10, -172], [-120, -170]]];
const VLECNE = (k) => k[7] === 1 && (k[1] - k[0]) * (k[3] - k[2]) > 500;
/** pásový most z lomu Butkov: nad poľom na podperách, v svahu za cestou nízko nad zemou; dva kusy, aby sa každý kreslil len zblízka */
const ALV = [[196.2, 97.3, 267.1, 250.4], [201.3, 136, 264, 250.4] /* pri plote nadväzuje na šikmý pás závodu, zmerané v laseri */, ...ALVEG.slice(1)], alveg = (Q, i) => {
  const S = Q[Q.length >> 1], [m, n] = [Math.round(S[0]), Math.round(S[1])], nm = S[3], R = Q.map(([u, v, h, g]) => [u - m, v - n, h - nm, g - nm]), A = R[0], Z = R[R.length - 1];
  return { nazov: 'Pás z lomu Butkov ' + (i + 1), druh: 'pásový dopravník', p: P(m, n), os: [CA, SA], podlazia: 1, nm, zem: 0, dominanta: 3000, stred: [0, 0], obrys: [[A[0] - 2.5, A[1]], [A[0] + 2.5, A[1]], [Z[0] + 2.5, Z[1]], [Z[0] - 2.5, Z[1]]], casti: [], stropy: [], uzemia: [],
    postav() {
      const q = novy(); for (let k = 0; k < R.length - 1; k++) { const a = R[k], c = R[k + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]); dopravnik(q.b, [a[0], a[1], c[0], c[1], a[2], c[2], 3.4, 'c9ccca', [[L / 2, (a[3] + c[3]) / 2]]]); if (a[2] - a[3] < 5) for (const s of [-1, 1]) q.b.rod([a[0] + s, a[3] - 1.5, a[1]], [a[0] + s, a[2] - 2.6, a[1]], 0.14, SI2, 5); }
      return q; } };
};
export const LADCE_AREAL = O.map((D, i) => {
  const [a, c] = D.u, m = (a + c) / 2, X = (u) => u - m, y = (h) => h / 10, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5]), k[6], k[7]]);
  const pod = (Q) => { let R = Q.map((p) => [...p]); for (const [s, e] of [[1, a], [-1, c]]) { const o = []; R.forEach((p, n) => { const r = R[(n + 1) % R.length], d = (p[0] - e) * s, f = (r[0] - e) * s; if (d >= 0) o.push(p); if (d * f < 0) { const t = d / (d - f); o.push([e, p[1] + (r[1] - p[1]) * t]); } }); R = o; if (R.length < 3) return null; } return R.map(([u, v]) => [X(u), v]); }, dvory = DVORY.map(pod).filter(Boolean);
  return { nazov: 'Cementáreň Ladce ' + (i + 1), druh: 'cementáreň', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: 5000, stred: [0, 0], obrys: [[X(a), -262], [X(c), -262], [X(c), 105], [X(a), 105]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: [...K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), ...D.c.map((k) => [X(k[0]) - k[2] * 0.9, X(k[0]) + k[2] * 0.9, k[1] - k[2] * 0.9, k[1] + k[2] * 0.9]), ...(i === 1 ? [[X(-155), X(-99), -146, -90]] : i === 2 ? [[X(-56), X(-17), 10, 48], [X(-3), X(9), -59, -47]] : i === 3 ? [[X(129), X(150), -108, -89], [X(114), X(128), -6, 8], [X(12), X(24), -232, -220]] : i === 4 ? [[X(221), X(228), -116, -109]] : [])],
    stropy: K.filter((k) => k[7]).map((k) => k.slice(0, 5)), uzemia: dvory, povrch: dvory.map((pts) => ({ pts, farba: '#a5a196', maska: '#000000' })),
    postav() {
      const q = novy(), { b } = q; for (const k of K) if (VLECNE(k)) vlecna(q, k); else if (!k[7] && k[4] - k[5] > 14 && k[0] + m < 235) vyrobna(q, k, K); else { hala(q, k, K); if (!k[7]) okna(q, k, K, 0); }
      for (const k of D.n) nadstavba(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5])]); for (const k of D.c) nadrz(q, [X(k[0]), k[1], k[2], y(k[3]), y(k[4]), k[5]]); D.p.forEach((k, n) => most(q, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), y(k[5]), k[6]], n)); for (const k of D.d) dopravnik(b, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), y(k[5]), k[6], k[7], k[8].map((s) => [s[0], y(s[1])])]);
      for (const k of D.h) stiepka(b, [X(k[0]), k[1], k[2], k[3], y(k[4]), k[5]]); if (D.w.length) q.G.add(kopy(D.w.map((w) => [X(w[0]), w[1], w[2], w[3] / 10, y(w[4])]))); if (RUCNE[i]) RUCNE[i](q, X, (h) => h - D.nm);
      return q; } };
});
LADCE_AREAL.push(alveg(ALV.slice(0, 15), 0), alveg(ALV.slice(14), 1));
