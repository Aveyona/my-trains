// Strojársky areál v Považskej Bystrici (závod založený v roku 1929, neskôr Považské strojárne, dnes desiatky menších firiem) s teplárňou: výrobné haly, administratívna budova a kotolňa.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/strojarne-areal.py do udaje-strojarne-areal.js. Chladiacu vežu, malé komíny a potrubia kreslí src/priemysel.js.
// Komín s výškou 201 m tu nie je: od augusta 2016 sa búral (TASR). Odhad: farby a okná stien, brány a materiál komína teplárne. V hre nie je meno firmy.
import { O, UH } from './udaje-strojarne-areal.js';
import { hala, nadstavba, novy, valec } from './svit-areal.js';

const KX = 72969, KZ = 111200, OSI = UH.map((u) => [Math.cos(u * Math.PI / 180), Math.sin(u * Math.PI / 180)]);
const P = (o, u, v) => [Math.round((18.4215 + (u * OSI[o][0] - v * OSI[o][1]) / KX) * 1e7), Math.round((49.1246 - (u * OSI[o][1] + v * OSI[o][0]) / KZ) * 1e7)];
/** veľká strecha z polí rôznych farieb podľa leteckej snímky */
function polia(b, k) { const [nu, nv, ...F] = k[8], w = (k[1] - k[0] - 0.8) / nu, d = (k[3] - k[2] - 0.8) / nv, y = k[4] + 0.05; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const x = k[0] + 0.4 + i * w, z = k[2] + 0.4 + j * d; b.quad([x, y, z + d], [x + w, y, z + d], [x + w, y, z], [x, y, z], parseInt(F[j * nu + i], 16)); } }
/** betónový komín teplárne, 80 m, poloha a výška z merania (18.41881, 49.11745) */
function komin(q, x, z, g, h) { const { b } = q, r = (t) => 3.6 - 1.2 * t; valec(b, x, z, g - 3, g + h, 3.7, 2.4, 0xb9b5aa, 24); valec(b, x, z, g + h - 0.1, g + h, 2.1, 2.1, 0x2b2c2d, 24, true); for (const t of [0.5, 0.95]) { valec(b, x, z, g + h * t, g + h * t + 0.3, r(t) + 0.9, r(t) + 0.9, 0x6b7174, 24, true); for (const s of [0, 2.1, 4.2]) q.lampy.push([x + Math.cos(s) * (r(t) + 0.9), g + h * t + 1.1, z + Math.sin(s) * (r(t) + 0.9)]); } }
const kominUV = (o) => { const x = (18.41881 - 18.4215) * KX, z = (49.1246 - 49.11745) * KZ, [c, s] = OSI[o]; return [x * c + z * s, -x * s + z * c]; };
/** skupina s teplárňou: tá, v ktorej je najvyššia hala smeru 2 */ const TEPL = O.reduce((n, D, i) => D.o === 2 && (n < 0 || Math.max(...D.k.map((k) => k[4] - k[5])) > Math.max(...O[n].k.map((k) => k[4] - k[5]))) ? i : n, -1);
export const STROJARNE_AREAL = O.map((D, i) => {
  const [a, c, e, f] = D.r, m = (a + c) / 2, n = (e + f) / 2, X = (u) => u - m, Z = (v) => v - n, K = D.k.map((k) => [X(k[0]), X(k[1]), Z(k[2]), Z(k[3]), k[4] / 10, k[5] / 10, k[6], k[7], k[8]]);
  return { nazov: 'Strojársky areál ' + (i + 1), druh: 'továrenský areál', p: P(D.o, m, n), os: OSI[D.o], podlazia: 1, nm: D.nm, zem: 0, dominanta: i === TEPL ? 6000 : 3500, stred: [0, 0], obrys: [[X(a), Z(e)], [X(c), Z(e)], [X(c), Z(f)], [X(a), Z(f)]], skryte: D.s.map((q) => [X(q[0]), Z(q[1])]),
    casti: K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), stropy: K.filter((k) => k[7]).map((k) => k.slice(0, 5)),
    postav() {
      const q = novy(); for (const k of K) { hala(q, k, K); if (k[8]) polia(q.b, k); } for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), Z(k[2]), Z(k[3]), k[4] / 10, k[5] / 10]);
      if (i === TEPL) { const [u, v] = kominUV(D.o); komin(q, X(u), Z(v), 281 - D.nm, 80); } return q; } };
});
