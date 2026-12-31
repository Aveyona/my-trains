// Automobilka v Devínskej Novej Vsi (závod od roku 1971, autá od roku 1982): karosárne, lakovňa, montážna hala, krytá nakládka nových áut na vlak a lanovka z montáže na skúšobnú dráhu.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky 2017 (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/devinska-areal.py do udaje-devinska-areal.js.
// Oba komíny (152 m a 84 m) kreslí src/priemysel.js. Lanovka jazdila od roku 2002, podľa správ ju už rozobrali. Odhad: farby a okná stien, brány, tvar podpier a kabín, počet a farby áut. V hre nie sú logá ani značky.
import { hala, kv, nadstavba, novy } from './svit-areal.js';
import { H } from './udaje-devinska-areal.js';

const KX = 111320 * Math.cos(48.233 * Math.PI / 180), KZ = 111200, BET = 0xb5b1a5, OC = 0x858d90, TM = 0x474d50, SKLO = 0x2b363d, AUTA = [0xe8e9e7, 0xe8e9e7, 0x2a2d30, 0x8d9295, 0xb9bdbf, 0x1d2126, 0x33506e, 0x8c2a26];
/** zem v mieste u, v podľa štyroch rohov časti (metre nad nm) */
const zemV = (D, V, u, v) => { const s = Math.min(1, Math.max(0, (u - D.u[0]) / (D.u[1] - D.u[0]))), t = Math.min(1, Math.max(0, (v - V[0]) / (V[1] - V[0]))), [a, b, c, d] = D.g; return (a * (1 - s) + b * s) * (1 - t) + (d * (1 - s) + c * s) * t; };
/** nové auto: karoséria a presklená kabína, dlhšou stranou pozdĺž u alebo v */
function auto(b, x, z, y, poU, c) { const [l, w] = poU ? [2.25, 0.92] : [0.92, 2.25], [m, n] = poU ? [1.25, 0.78] : [0.78, 1.25]; kv(b, x - l, x + l, y + 0.25, y + 0.95, z - w, z + w, c); kv(b, x - m, x + m, y + 0.95, y + 1.5, z - n, z + n, SKLO); }
/** státia nových áut zo snímky: [u0, u1, v0, v1, 1 = autá stoja pozdĺž u, plnosť] */
const STATIA = [[434, 480, -610, -543, 1, 0.55], [488, 536, -610, -463, 1, 0.75], [545, 594, -762, -622, 0, 0.55], [488, 534, -690, -622, 0, 0.85], [380, 426, -490, -460, 1, 0.7], [451, 482, -766, -722, 1, 0.85], [140, 222, -788, -716, 0, 0.55]];
/** podpera lanovky a výška lana nad morom */
const PODPERY = [[374, 183.6], [494, 184.6], [602, 185.6], [672, 184.8]], LANO = -517;

const RUCNE = {
  // lanovka z montážnej haly ponad vlečku a parkovisko na skúšobnú dráhu
  sever1(q, X, y, D, V) { lanovka(q, X, y, D, V, 293, 530); },
  sever2(q, X, y, D, V) { lanovka(q, X, y, D, V, 530, 742); const { b } = q; for (const v of [LANO - 5, LANO + 5]) kv(b, X(706), X(716), y(170), y(171), v - 1.4, v + 1.4, BET); },
};
const vyskaLana = (u) => { const B = [[284, 181], ...PODPERY, [700, 178.5], [716, 172.5], [742, 172.5]]; for (let i = 1; i < B.length; i++) if (u <= B[i][0]) { const [a, c] = [B[i - 1], B[i]], t = Math.max(0, (u - a[0]) / (c[0] - a[0])); return a[1] + (c[1] - a[1]) * t - (c[0] - a[0] > 60 ? 4 * t * (1 - t) * 1.3 : 0); } return 172.5; };
function lanovka(q, X, y, D, V, a, c) {
  const { b } = q, n = Math.round((c - a) / 12); for (const s of [-5.2, -3.6, 3.6, 5.2]) for (let i = 0; i < n; i++) { const p = a + (c - a) * i / n, r = a + (c - a) * (i + 1) / n; b.rod([X(p), y(vyskaLana(p)), LANO + s], [X(r), y(vyskaLana(r)), LANO + s], 0.05, TM, 4); }
  for (const [u, h] of PODPERY) { if (u < a || u >= c) continue; const g = zemV(D, V, u, LANO), k = y(h); for (const s of [-1, 1]) { b.rod([X(u), g - 1, LANO + s * 7], [X(u), k + 1, LANO + s * 6.2], 0.42, OC, 8); for (const t of [3.6, 5.2]) kv(b, X(u) - 1.6, X(u) + 1.6, k - 0.05, k + 0.3, LANO + s * t - 0.15, LANO + s * t + 0.15, TM); } b.rod([X(u), k + 1, LANO - 6.6], [X(u), k + 1, LANO + 6.6], 0.36, OC, 8); kv(b, X(u) - 1.2, X(u) + 1.2, g - 1, g + 0.4, LANO - 8.2, LANO + 8.2, BET); }
  // osem kabín: otvorená plošina s jedným autom zavesená na dvoch lanách
  for (let i = 0; i < 8; i++) { const u = 322 + (i >> 1) * 108 + (i % 2) * 46, s = i % 2 ? 4.4 : -4.4; if (u < a || u >= c || u > 695) continue; const h = y(vyskaLana(u)) - 5, z = LANO + s; kv(b, X(u) - 3, X(u) + 3, h, h + 0.25, z - 1.4, z + 1.4, OC); for (const e of [-2.8, 2.8]) for (const f of [-1.3, 1.3]) b.rod([X(u) + e, h, z + f], [X(u) + e * 0.6, h + 5, z + f * 0.6], 0.07, OC, 4); kv(b, X(u) - 3, X(u) + 3, h + 3, h + 3.15, z - 1.45, z + 1.45, 0x2f5fa8); auto(b, X(u), z, h + 0.1, 1, AUTA[(i * 3) % 8]); }
}

const MENA = { zapad: 'Automobilka, sklady dielov', sever: 'Automobilka, montáž', juh: 'Automobilka, lakovňa a haly', stred: 'Automobilka, karosáreň' };
const osi = (c) => { const a = c.uhol * Math.PI / 180, C = Math.cos(a), S = Math.sin(a); return { C, S, P: (u, v) => [Math.round((c.lo + (u * C - v * S) / KX) * 1e7), Math.round((c.la - (u * S + v * C) / KZ) * 1e7)] }; };
export const DEVINSKA_AREAL = Object.entries(H).flatMap(([meno, c]) => c.d.map((D, i) => {
  const { C, S, P } = osi(c), m = (D.u[0] + D.u[1]) / 2, V = c.v, w = (V[0] + V[1]) / 2, X = (u) => u - m, r = (D.u[1] - D.u[0]) / 2, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]);
  return { nazov: MENA[meno] + ' ' + (i + 1), druh: 'továrenský areál', p: P(m, 0), os: [C, S], podlazia: 1, nm: D.nm, zem: 0, dominanta: 3500, stred: [0, w], obrys: [[-r, V[0]], [r, V[0]], [r, V[1]], [-r, V[1]]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() { const q = novy(); for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]); const F = RUCNE[meno + i]; if (F) F(q, X, (h) => h - D.nm, D, V); return q; } };
}));
// nové autá na parkoviskách sú samostatná stavba, zďaleka sa nekreslia
{
  const c = H.sever, D = c.d[1], { C, S, P } = osi(c), m = 440, w = -620, X = (u) => u - m, Z = (v) => v - w;
  DEVINSKA_AREAL.push({ nazov: 'Automobilka, nové autá', druh: 'parkovisko', p: P(m, w), os: [C, S], podlazia: 1, nm: D.nm, zem: 0, stred: [0, 0], obrys: [[X(330), Z(-770)], [X(596), Z(-770)], [X(596), Z(-455)], [X(330), Z(-455)]], casti: [],
    postav() {
      const q = novy(); let n = 7; const nah = () => (n = (n * 16807) % 2147483647) / 2147483647;
      for (const [a, e, f, g, poU, pl] of STATIA) { const [kr, sl] = [2.7, 5.4]; for (let i = 0, r = 0; poU ? f + i < g : a + i < e; i += r % 2 ? kr + 2.6 : kr, r++) { const L = (poU ? e - a : g - f), pocet = Math.floor(L / sl), obs = Math.round(pocet * Math.min(1, pl * (0.6 + nah() * 0.8))), far = AUTA[Math.floor(nah() * 8)]; for (let j = 0; j < obs; j++) { const u = poU ? e - (j + 0.5) * sl : a + i + 1, v = poU ? f + i + 1 : g - (j + 0.5) * sl; auto(q.b, X(u), Z(v), zemV(D, c.v, u, v), poU, nah() < 0.5 ? far : AUTA[Math.floor(nah() * 8)]); } } }
      return q;
    } });
}
