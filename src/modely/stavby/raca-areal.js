// Tri závody pri stanici Bratislava-Rača, každý mal vlastnú vlečku: bývalý mäsokombinát (Na pántoch 18, dnes sklady), bývalý terminál pohonných hmôt a bývalý veľkosklad železa pri Púchovskej. Medzi nimi sú sklady s ďalšou vlečkou.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky z roku 2017 (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/raca-areal.py do udaje-raca-areal.js.
// Odhad: farby a okná stien, brány, tvar stáčacej lávky a potrubia v termináli. V hre nie sú logá firiem.
import { hala, kv, nadstavba, novy, valec } from './svit-areal.js';
import { R } from './udaje-raca-areal.js';

const KX = 74205, KZ = 111200, BET = 0xb5b1a5, OC = 0x858d90, TM = 0x474d50, RUR = 0x8a5a48, ZL = 0xd2a21c;
/** nádrž na požiarnu vodu s rebríkom */
function nadrz(b, x, z, r, g, h) { valec(b, x, z, g - 1, g + 0.3, r + 0.3, r + 0.3, BET, 24, true); valec(b, x, z, g + 0.3, g + h - 0.4, r, r, 0xd5d8d6, 28); valec(b, x, z, g + h - 0.4, g + h, r, 0.4, 0xc3c8c8, 28, true); for (let i = 1; i < 5; i++) valec(b, x, z, g + h * i / 5, g + h * i / 5 + 0.1, r + 0.05, r + 0.05, OC, 28); b.rod([x + r + 0.3, g, z], [x + r + 0.3, g + h + 0.4, z], 0.1, TM, 4); }
const RUCNE = {
  // nádrže na požiarnu vodu pri halách
  maso0(q, X, y) { nadrz(q.b, X(-154), -148, 5.5, y(135.4), 8); nadrz(q.b, X(-240), 42, 7.5, y(135.4), 8); },
  // stáčacia lávka medzi koľajami, hadicové ramená a potrubie k čerpacej hale
  terminal0(q, X, y) {
    const { b, svetla } = q, g = y(136.4), v = 43.6, a = -126, e = -88; kv(b, X(a), X(e), g + 3.3, g + 3.45, v - 0.5, v + 0.5, OC); for (const s of [-0.5, 0.5]) b.rod([X(a), g + 4.4, v + s], [X(e), g + 4.4, v + s], 0.04, ZL, 4);
    for (let u = a + 1; u <= e; u += 9) { b.rod([X(u), g - 1, v], [X(u), g + 4.4, v], 0.12, TM, 5); b.rod([X(u) + 1.5, g + 3.4, v], [X(u) + 1.5, g + 5, v], 0.07, RUR, 5); b.rod([X(u) + 1.5, g + 5, v], [X(u) + 3, g + 4.8, v], 0.07, RUR, 5); }
    b.rod([X(a), g + 3.1, v], [X(e), g + 3.1, v], 0.12, RUR, 6); b.rod([X(e), g + 3.1, v], [X(e), g + 0.5, v], 0.12, RUR, 6); svetla.push([X(-107), g + 4.6, v, 0.6, 0.3]);
  },
};

const MENA = { maso: 'Mäsokombinát Rača', hala: 'Sklad Rača, veľká hala', mraziaren: 'Mraziareň Rača', sklady: 'Sklady Na pántoch', zelezo: 'Veľkosklad železa Rača', terminal: 'Terminál pohonných hmôt Rača' };
export const RACA_AREAL = Object.entries(R).flatMap(([meno, c]) => c.d.map((D, i) => {
  const a = c.uhol * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), m = (D.u[0] + D.u[1]) / 2, X = (u) => u - m, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]), r = (D.u[1] - D.u[0]) / 2, V = c.v;
  return { nazov: MENA[meno] + (c.d.length > 1 ? ' ' + (i + 1) : ''), druh: 'továrenský areál', p: [Math.round((c.lo + m * C / KX) * 1e7), Math.round((c.la - m * S / KZ) * 1e7)], os: [C, S], podlazia: 1, nm: D.nm, zem: 0, dominanta: 3000, stred: [0, 0], obrys: [[-r, V[0]], [r, V[0]], [r, V[1]], [-r, V[1]]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() { const q = novy(); for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]); RUCNE[meno + i]?.(q, X, (h) => h - D.nm); return q; } };
}));
// Závod na transformátory pri Bratislave-Rači (nová prevádzka otvorená v roku 1967): veľká hala s krytou loďou, cez ktorú prechádza vlečka, východná hala, dlhý sklad popri záhradkách, výšková administratíva, nádrže na olej a remíza na konci krátkej koľaje.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/raca-areal.py do udaje-raca-areal.js.
// Odhad: farby a okná stien, brány, mostový žeriav, nádrž pod remízou, hotové transformátory na dvore. V hre nie je meno ani logo firmy.
import { hala, kv, nadstavba, novy, valec } from './svit-areal.js';
import { most } from './hricov-areal.js';
import { R } from './udaje-raca-areal.js';

const KX = 74194, KZ = 111200, STENA = 0xd3cdbd, BET = 0xb5b1a5, OC = 0x858d90, TM = 0x474d50, ZL = 0xd2a21c, OKNO = 0x2b363d, TR = 0x6f7f78;
/** zvislý múr s bránou: rovina x, od z0 po z1, otvor g0 až g1 do výšky y1 */
function stit(b, x, z0, z1, g0, g1, y0, y1, vrch, c) { kv(b, x - 0.2, x + 0.2, y0 - 2, vrch, z0, g0, c); kv(b, x - 0.2, x + 0.2, y0 - 2, vrch, g1, z1, c); kv(b, x - 0.2, x + 0.2, y1, vrch, g0, g1, c); for (const z of [g0, g1]) kv(b, x - 0.3, x + 0.3, y0, y1, z - 0.15, z + 0.15, ZL); }
/** olejový transformátor: nádoba, rebrá chladičov, dilatačná nádoba a tri priechodky */
function trafo(b, x, z, g, m) { kv(b, x - 1.5 * m, x + 1.5 * m, g + 0.25, g + 2.1 * m, z - 0.7 * m, z + 0.7 * m, TR); for (const s of [-1, 1]) { kv(b, x - 1.4 * m, x + 1.4 * m, g, g + 0.25, z + s * 0.5 * m - 0.12, z + s * 0.5 * m + 0.12, TM); for (let i = 0; i < 6; i++) kv(b, x + (-1.25 + i * 0.5) * m - 0.05, x + (-1.25 + i * 0.5) * m + 0.05, g + 0.5, g + 1.9 * m, z + s * 0.7 * m, z + s * 1.05 * m, 0x5f6e68); } b.rod([x - 1.2 * m, g + 2.7 * m, z - 0.35 * m], [x + 0.7 * m, g + 2.7 * m, z - 0.35 * m], 0.26 * m, TR, 10); for (let i = -1; i < 2; i++) { valec(b, x + i * 0.75 * m, z + 0.3 * m, g + 2.1 * m, g + 2.95 * m, 0.13 * m, 0.07 * m, 0x7a3f28, 8, true); } }

const RUCNE = [
  // remíza na konci krátkej koľaje: koľaj vchádza od západu a vnútri sa končí
  (q, X, y, D) => { const { b, svetla } = q, k = D.k.find((c) => c[7]), h = k[4] / 10, g = k[5] / 10, [x0, x1, z0, z1] = [X(k[0]), X(k[1]), k[2], k[3]]; kv(b, x0, x1, g - 2, h - 0.3, z0, z0 + 0.3, STENA); kv(b, x0, x1, g - 2, h - 0.3, z1 - 0.3, z1, STENA); kv(b, x1 - 0.3, x1, g - 2, h - 0.3, z0, z1, STENA); stit(b, x0 + 0.2, z0, z1, 11, 16.4, g, g + 5.2, h - 0.3, STENA); for (let i = 0; i < 3; i++) kv(b, x0 + 2 + i * 4.8, x0 + 5 + i * 4.8, g + 2.4, g + 4, z1, z1 + 0.05, OKNO); svetla.push([x0 - 0.4, g + 5.4, 13.7, 0.4, 0.8]); },
  // severná loď veľkej haly s vlečkou a mostovým žeriavom
  (q, X, y, D) => {
    const { b, svetla, lampy } = q, L = D.k.filter((c) => c[7]).sort((a, c) => a[0] - c[0]), g = 0.5, z1 = 54.4, od = X(L[0][0]), po = X(L[2][1]);
    L.forEach((k, i) => { const h = k[4] / 10 - 0.35, x0 = X(i ? L[i - 1][1] : k[0]), x1 = X(k[1]), z = k[2]; kv(b, x0, x1, g - 3, h, z, z + 0.3, STENA); kv(b, x0, x1, h - 0.1, h + 0.35, z, z1, OC); for (const [p, r] of [[2.6, 4.6], [7.4, 9]]) for (let x = x0 + 1; x < x1 - 4; x += 6) kv(b, x, Math.min(x + 4.8, x1 - 0.6), g + p, g + r, z - 0.05, z, OKNO); for (let x = x0 + 0.4; x < x1; x += 6) kv(b, x, x + 0.4, g - 1, h, z - 0.12, z + 0.5, BET); });
    // priečne steny nad nižšou strednou loďou a štíty s bránami
    for (const [i, x] of [[0, X(L[1][0]) - 0.4], [2, X(L[2][0]) - 0.6]]) kv(b, x, x + 0.4, L[1][4] / 10 - 0.4, L[i][4] / 10, L[i][2], z1, STENA);
    stit(b, od + 0.2, L[0][2], z1, 47.2, 53, g, g + 6, L[0][4] / 10 - 0.3, STENA); stit(b, po - 0.2, L[2][2], z1, 47.2, 53, g, g + 6, L[2][4] / 10 - 0.3, STENA);
    for (const z of [45.9, 53.9]) { kv(b, od + 1, po - 1, g + 8.2, g + 8.9, z - 0.2, z + 0.2, ZL); for (let x = od + 1.5; x < po; x += 12) kv(b, x - 0.2, x + 0.2, g - 1, g + 8.2, z - 0.2, z + 0.2, OC); }
    const m = X(-58); for (const s of [-1.4, 1.4]) kv(b, m + s - 0.25, m + s + 0.25, g + 8.9, g + 9.9, 45.7, 54.1, ZL); kv(b, m - 1.2, m + 1.2, g + 9.9, g + 10.7, 48.6, 51, TM); b.rod([m, g + 9.2, 47.4], [m, g + 6.6, 47.4], 0.05, TM, 4); for (let x = od + 14; x < po; x += 28) { lampy.push([x, g + 10.6, 49.8]); } svetla.push([od - 0.4, g + 6.6, 50, 0.4, 0.8], [po + 0.4, g + 6.6, 50, 0.4, 0.8]);
    for (let i = 0; i < 5; i++) trafo(b, X(30.5 + (i % 2) * 3.8), 60 + i * 5, g - 0.2, 0.8 + (i % 3) * 0.2); // hotové kusy na dvore vedľa haly
  },
  // päť nádrží na transformátorový olej v záchytnej vani, za nimi ramená plnenia pri koľaji
  (q, X, y) => { const { b } = q, g = y(136), v0 = 57.5, v1 = 86, a = X(60.5), c = X(81.6); for (const [p, r, s, t] of [[a, c, v0, v0 + 0.3], [a, c, v1 - 0.3, v1], [a, a + 0.3, v0, v1], [c - 0.3, c, v0, v1]]) kv(b, p, r, g - 1.5, g + 0.7, s, t, BET); for (const [u, v] of [[77, 62], [65, 71.5], [77, 71.5], [65, 81], [77, 81]]) { const x = X(u); valec(b, x, v, g - 1.5, g + 6.9, 3, 3, 0xdfe2df, 24); valec(b, x, v, g + 6.9, g + 7.9, 3, 0.4, 0xc9cecc, 24, true); b.rod([x + 3.2, g, v], [x + 3.2, g + 8.2, v], 0.09, TM, 4); } for (const s of [0, 0.7]) { b.rod([X(71 + s), g + 0.9, 84], [X(71 + s), g + 0.9, 54.8], 0.13, OC, 6); b.rod([X(71 + s), g + 0.9, 54.8], [X(71 + s), g - 1, 54.8], 0.13, OC, 6); } q.lampy.push([X(82), g + 5, 57]); },
];

export const RACA_AREAL = Object.values(R).flatMap((c) => c.d.map((D, i) => {
  const a = c.uhol * Math.PI / 180, C = Math.cos(a), S = Math.sin(a), m = (D.u[0] + D.u[1]) / 2, X = (u) => u - m, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]), r = (D.u[1] - D.u[0]) / 2, V = c.v;
  return { nazov: 'Závod na transformátory Bratislava-Rača ' + (i + 1), druh: 'továrenský areál', p: [Math.round((c.lo + m * C / KX) * 1e7), Math.round((c.la - m * S / KZ) * 1e7)], os: [C, S], podlazia: 1, nm: D.nm, zem: 0, dominanta: 3000, stred: [0, 0], obrys: [[-r, V[0]], [r, V[0]], [r, V[1]], [-r, V[1]]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: K.flatMap((k) => k[7] ? [[k[0], k[1], k[2], k[2] + 0.4]] : [k.slice(0, 4)]), stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() { const q = novy(); for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]); for (const k of D.p || []) most(q.b, [X(k[0]), k[1], X(k[2]), k[3], k[4] / 10, k[5] / 10, k[6] / 10]); RUCNE[i](q, X, (h) => h - D.nm, D); return q; } };
}));
