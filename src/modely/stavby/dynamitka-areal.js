// Bývalá chemická továreň v Bratislave na Vinohradoch (založená v roku 1873, stará Dynamitka) a tepláreň pri Novom Meste: výrobné haly, sklady a kotolne.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/dynamitka-areal.py do udaje-dynamitka-areal.js. Komíny, nádrže a potrubia kreslí src/priemysel.js.
// Odhad: farby a okná stien a brány. V hre nie je meno firmy.
import { O, UH } from './udaje-dynamitka-areal.js';
import { hala, nadstavba, novy } from './svit-areal.js';

const KX = 74226, KZ = 111200, OSI = UH.map((u) => [Math.cos(u * Math.PI / 180), Math.sin(u * Math.PI / 180)]);
const P = (o, u, v) => [Math.round((17.1515 + (u * OSI[o][0] - v * OSI[o][1]) / KX) * 1e7), Math.round((48.1795 - (u * OSI[o][1] + v * OSI[o][0]) / KZ) * 1e7)];
/** veľká strecha z polí rôznych farieb podľa leteckej snímky */
function polia(b, k) { const [nu, nv, ...F] = k[8], w = (k[1] - k[0] - 0.8) / nu, d = (k[3] - k[2] - 0.8) / nv, y = k[4] + 0.05; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const x = k[0] + 0.4 + i * w, z = k[2] + 0.4 + j * d; b.quad([x, y, z + d], [x + w, y, z + d], [x + w, y, z], [x, y, z], parseInt(F[j * nu + i], 16)); } }
export const DYNAMITKA_AREAL = O.map((D, i) => {
  const [a, c, e, f] = D.r, m = (a + c) / 2, n = (e + f) / 2, X = (u) => u - m, Z = (v) => v - n, K = D.k.map((k) => [X(k[0]), X(k[1]), Z(k[2]), Z(k[3]), k[4] / 10, k[5] / 10, k[6], k[7], k[8]]), p = P(D.o, m, n);
  return { nazov: (p[1] < 481770000 && p[0] > 171525000 ? 'Tepláreň pri Novom Meste ' : 'Chemická továreň ') + (i + 1), druh: 'továrenský areál', p, os: OSI[D.o], podlazia: 1, nm: D.nm, zem: 0, dominanta: 3500, stred: [0, 0], obrys: [[X(a), Z(e)], [X(c), Z(e)], [X(c), Z(f)], [X(a), Z(f)]], skryte: D.s.map((q) => [X(q[0]), Z(q[1])]),
    casti: K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), stropy: K.filter((k) => k[7]).map((k) => k.slice(0, 5)),
    postav() { const q = novy(); for (const k of K) { hala(q, k, K); if (k[8]) polia(q.b, k); } for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), Z(k[2]), Z(k[3]), k[4] / 10, k[5] / 10]); return q; } };
});
