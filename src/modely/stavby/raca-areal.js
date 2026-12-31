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
