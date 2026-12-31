// Sklad dreva Piešťany: stohy guľatiny pri dvoch nakladacích koľajach, bočná rampa a severnejšie krytá hala s koľajou pod prístreškom.
// Rozloženie stohov, farby striech a plochy sú z leteckej snímky z roku 2017 (© GKÚ Bratislava, NLC, CC BY 4.0), výšky haly, rampy a stohov z laserového merania (© ÚGKK SR, CC BY 4.0), odčítava ich tools/piestany-sklad.py.
// Odhad: steny a brány haly, stĺpy prístrešku, hrúbka kmeňov. Koľaje v sieti hry sú asi o 2 m západnejšie než na snímke, preto je hrana rampy posunutá o meter.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';

const A = 10.4055 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), LO0 = 17.8172, LA0 = 48.6014, KX = 73590, KZ = 111200, NM = 161.3;
const TM = 0x43494b, OC = 0x7f878a, BET = 0xaba79c, OK = 0x2f3b40;
/** bod areálu (u na východ, v na juh od stredu, pozdĺž koľají) ako zemepisné súradnice × 1e7 */
export const piesGeo = (u, v) => [Math.round((LO0 + (u * CA - v * SA) / KX) * 1e7), Math.round((LA0 - (u * SA + v * CA) / KZ) * 1e7)];
export const PIES_OS = [CA, SA];
/** hrana rampy pri nakladacej koľaji, rozsah a výška nad koľajou */
export const PIES_RAMPA = { u: 35.2, v0: -72, v1: 78, y: 1.15 };
/** krytá hala: u, v, spodok strechy; po u = stena trvá sklad, východnejšie je prístrešok nad koľajou */
export const PIES_HALA = { u0: 34, u1: 52, stena: 46.4, v0: -243, v1: -167 };
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const kocka = (z) => () => ((z = (z * 1664525 + 1013904223) >>> 0) / 4294967296);
const FARBY = { s: [0x9c9384, 0x8b8374, 0xada596, 0x7d7566], o: [0xa9764f, 0xb7855b, 0x97663f, 0xa67d5c], b: [0xc9b89a, 0xb8a688, 0xd6c8ac, 0xab9a7e], t: [0x5f5a4e, 0x6d6759, 0x4f4b41, 0x7b7466] }, CELO = [0xd9bf92, 0xcfb185, 0xe0caa0, 0xc4a67a];
/** výška zeme v sklade: od koľají západnej časti stúpa k hrane rampy */
const zemU = (u) => Math.max(0, Math.min(1, (u - 5) / 9)) * PIES_RAMPA.y;

/** stoh guľatiny; os = 'v' alebo 'u' je smer kmeňov. Zblízka vidno každý kmeň na čelách, hore a na bokoch, vnútro je jeden kváder. */
function stoh(b, os, u0, u1, v0, v1, h, f, sem) {
  const r = kocka(sem), F = FARBY[f], V = os === 'v', [a0, a1, l0, l1] = V ? [u0, u1, v0, v1] : [v0, v1, u0, u1], g = zemU((u0 + u1) / 2), D = 0.44, n = Math.max(3, Math.round((a1 - a0) / D)), d = (a1 - a0) / n, m = Math.max(2, Math.round(h / D)), P = (a, y, l) => (V ? [a, y, l] : [l, y, a]);
  const Q = (p, q, s, t, c) => (V ? b.quad(p, q, s, t, c) : b.quad(t, s, q, p, c)); // v druhej osi je opačné poradie vrcholov
  const T = (p, q, s, c) => (V ? b.tri(p, q, s, c) : b.tri(s, q, p, c));
  for (let j = 0; j < m; j++) {
    const od = Math.max(0, j - 1), k = n - od, y = g + d * (j + 0.5), x0 = a0 + od * d / 2; // hore sa stoh zužuje
    for (let i = 0; i < k; i++) {
      const x = x0 + (i + 0.5) * d, R = d * (0.42 + r() * 0.1), z0 = l0 + r() * 0.35, z1 = l1 - r() * 0.35, c = F[r() * 4 | 0], e = CELO[r() * 4 | 0], kraj = i === 0 || i === k - 1, hore = j === m - 1;
      for (const [z, s] of [[z0, -1], [z1, 1]]) { const B = [0, 1, 2, 3, 4, 5].map((q) => P(x + Math.cos(q * Math.PI / 3) * R, y + Math.sin(q * Math.PI / 3) * R, z)); if (s < 0) B.reverse(); for (let q = 1; q < 5; q++) T(B[0], B[q], B[q + 1], e); }
      if (hore || kraj) { const U = hore ? [0, 1, 2] : i === 0 ? [2, 3, 4] : [5, 0]; for (const q of U) { const w = (t) => [x + Math.cos(t * Math.PI / 3) * R, y + Math.sin(t * Math.PI / 3) * R], [p1, y1] = w(q), [p2, y2] = w(q + 1); Q(P(p1, y1, z1), P(p1, y1, z0), P(p2, y2, z0), P(p2, y2, z1), c); } }
    }
  }
  const c = 0x3a332a, w = (a1 - a0) / 2 - 0.25, s = (a0 + a1) / 2, t = Math.max(0.3, w - (m - 2) * d / 2), H = g + d * (m - 0.6); // tmavé vnútro, aby medzi kmeňmi nebolo vidno skrz
  Q(P(s - t, H, l1 - 0.5), P(s + t, H, l1 - 0.5), P(s + t, H, l0 + 0.5), P(s - t, H, l0 + 0.5), c); Q(P(s - w, g, l1 - 0.5), P(s + w, g, l1 - 0.5), P(s + t, H, l1 - 0.5), P(s - t, H, l1 - 0.5), c); Q(P(s + w, g, l0 + 0.5), P(s - w, g, l0 + 0.5), P(s - t, H, l0 + 0.5), P(s + t, H, l0 + 0.5), c);
  Q(P(s + w, g, l1 - 0.5), P(s + w, g, l0 + 0.5), P(s + t, H, l0 + 0.5), P(s + t, H, l1 - 0.5), c); Q(P(s - w, g, l0 + 0.5), P(s - w, g, l1 - 0.5), P(s - t, H, l1 - 0.5), P(s - t, H, l0 + 0.5), c);
}
/** nízka hromada kôry a pilín */
function kopa(b, x, z, ru, rv, h, F, sem) { const r = kocka(sem), g = zemU(x), K = 14, S = (k, j) => { const a = j / K * 6.2832, o = 0.88 + 0.16 * Math.sin(j * 5 + k); return [x + Math.cos(a) * ru * k * o, g + h * (1 - k) * (k ? 1 : 1) - (k > 0.9 ? 0.15 : 0), z + Math.sin(a) * rv * k * o]; }; const V = [0.35, 0.7, 1].map((k) => Array.from({ length: K }, (_, j) => S(k, j))), top = [x, g + h * 0.86, z]; for (let j = 0; j < K; j++) { const i = (j + 1) % K; b.tri(top, V[0][i], V[0][j], F[r() * F.length | 0]); for (let k = 0; k < 2; k++) { b.tri(V[k][j], V[k][i], V[k + 1][i], F[r() * F.length | 0]); b.tri(V[k][j], V[k + 1][i], V[k + 1][j], F[r() * F.length | 0]); } } }

/** stohy podľa snímky: [smer kmeňov, u0, u1, v0, v1, výška, farba] */
const STOHY = [];
for (const [v, f] of [[-57, 's'], [-49, 's'], [-41, 'o'], [-35.5, 'o'], [-30, 'o'], [-24.8, 'o'], [-19.6, 'o'], [-14.2, 's'], [-9, 's'], [-3.8, 's'], [0.8, 'o'], [5.8, 's'], [15.4, 's'], [20.4, 's'], [25.4, 's'], [39.6, 's'], [49.2, 's']]) STOHY.push(['v', -39.5, -33.5, v - 2, v + 2, 1.8, f]);
for (const [u, v, f] of [[-23, -57, 's'], [-17.5, -43, 'o'], [-17, -37.8, 's'], [-17, -32.8, 's'], [-22, -27.6, 'o'], [-17.5, -22.6, 's'], [-17, -17.6, 'o'], [-17, -12.8, 'o'], [-17, -8, 's'], [-21, -3, 'o'], [-16, 1.6, 's'], [-11.5, 6.4, 'o'], [-11, 11.2, 's'], [-9.5, 16, 's'], [-14, 21, 's'], [-10, 25.6, 's'], [-17, 30.4, 's'], [-23, 40, 's'], [-23, 49.4, 'o'], [-17, 66.4, 's']]) STOHY.push(['v', -29.4, u, v - 2, v + 2, 2.2, f]);
STOHY.push(['v', -7, 12, -46, -42, 2.2, 'o'], ['v', 4, 14, -40.4, -36.4, 2.2, 'o'], ['v', -9, 3.6, -37, -33, 2.4, 'b'], ['v', -9, 10, -31.6, -27.6, 2.4, 'b'], ['v', -9, 2.6, -26, -22, 2.2, 'b'], ['u', 3.4, 16, -26.4, -8, 2.6, 'b'],
  ['v', -1, 14.6, -66, -53.4, 2.2, 'b'], ['v', 15, 26, -66, -53.4, 2.2, 's'], ['u', 6.6, 19.4, 29, 60, 3.2, 't'],
  ['u', -53, -48.6, -68, -55, 2.3, 'o'], ['u', -53, -48.6, -50, -29, 2.3, 'o'], ['u', -53, -48.6, -27, -5, 2.4, 'o'], ['v', -47.5, -39.5, -84, -72, 2.2, 's'], ['v', -36, -25, -94, -82, 2.2, 'b'],
  ['u', 18.4, 22.4, -33, -19, 2.1, 'o'], ['u', 23.4, 27.6, -31, -19, 2.1, 'o'], ['u', 22.2, 27.6, -13.4, -7, 1.6, 's'], ['u', 23, 27.8, 28, 37, 1.8, 's'], ['u', 23.4, 27.6, 41, 53, 2, 'o'], ['u', 23.4, 27.6, 57, 68, 2, 'o'], ['u', 23.4, 27.6, -71, -67, 1.6, 's'] /* pri koľaji je voľný pruh pre nakladač, na snímke stohy siahajú až k hrane */);

const obd = ([u0, u1, v0, v1], S = 0) => [[u0, v0 - S], [u1, v0 - S], [u1, v1 - S], [u0, v1 - S]], M0 = '#000000';
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const DVOR = [[-57, -98], [-6, -99], [6, -77], [35, -74], [35, 80], [-14, 80], [-30, 70], [-57, 68]];

const sklad = {
  nazov: 'Sklad dreva Piešťany', druh: 'nákladná stanica', p: piesGeo(0, 0), os: PIES_OS, podlazia: 1, nm: NM, zem: 0, stred: [0, 0], obrys: DVOR, skryte: [[-21.5, 87.5], ...[6, 9, 12, 15, 18, 21, 24, 27, 30].flatMap((u) => [83, 86, 89, 92, 95, 98].map((v) => [u, v]))], casti: [[0, 1, 0, 1]],
  uzemia: [DVOR, obd([34, 45, -84, 80])], povrch: [{ pts: DVOR, farba: '#8b6b57', maska: M0 }, { pts: obd([-46, -42, -40, 60]), farba: '#a89c8e', maska: M0 }, { pts: obd([-33, -30, -58, 64]), farba: '#8f8d82', maska: M0 }],
  plochy: [[5, 8, -72, 78, 0.1], [8, 11, -72, 78, 0.41], [11, 14, -72, 78, 0.73], [14, PIES_RAMPA.u, -72, 78, PIES_RAMPA.y - 0.06]], // zem o chlp nižšie ako doska, inak cez ňu presvitá
  postav() {
    const q = novy(), { b, lampy } = q, R = PIES_RAMPA, c = 0x8a6852;
    for (let z = R.v0, i = 0; z < R.v1; z += 10, i++) { const e = Math.min(R.v1, z + 10), f = [0x8a6a56, 0x886855, 0x8c6c58][i % 3]; b.quad([5, -0.02, e], [14, R.y, e], [14, R.y, z], [5, -0.02, z], c); b.quad([14, R.y, e], [R.u, R.y, e], [R.u, R.y, z], [14, R.y, z], f); }
    for (const [v0, v1] of [[-2, 4], [14, 24]]) b.quad([22, R.y + 0.03, v1], [34.6, R.y + 0.03, v1], [34.6, R.y + 0.03, v0], [22, R.y + 0.03, v0], 0xc3b5a2); // svetlý prach z kôry
    kv(b, R.u - 0.35, R.u, -1.2, R.y + 0.01, R.v0, R.v1, BET); for (const z of [R.v0, R.v1]) { b.tri(...(z < 0 ? [[5, 0, z], [14, R.y, z], [14, -1, z]] : [[5, 0, z], [14, -1, z], [14, R.y, z]]), BET); kv(b, 14, R.u, -1.2, R.y + (z < 0 ? 0.12 : 0), z - 0.15, z + 0.15, BET); } // betónová hrana
    STOHY.forEach((s, i) => stoh(b, ...s, i * 97 + 5));
    kopa(b, 1.5, -0.5, 7, 6, 1.7, [0xb9b0a0, 0xa89f8f, 0xc7bfb0, 0x8f887a], 3); kopa(b, 5, 8.5, 5.5, 2, 1, [0x6d6555, 0x5c5548, 0x7d7463], 8);
    // búdy pri vjazde, výšky z laserového merania
    kv(b, -24, -19, -0.5, 4.4, 84, 91, 0x7a5a44); kv(b, -24.3, -18.7, 4.4, 4.75, 83.7, 91.3, 0x5b4638); kv(b, -22.6, -20.6, 0, 2.3, 83.92, 84, 0x4a3a30); kv(b, -19, -18.93, 1.4, 2.5, 86.4, 88.6, OK);
    kv(b, 8, 26, -0.5, 2.8, 85, 92, 0xdedcd3); kv(b, 7.7, 26.3, 2.8, 3.05, 84.7, 92.3, 0x8b8f90); kv(b, 10, 11, 0, 2.1, 84.93, 85, 0x6f7f86); for (const u of [13, 16.5, 20, 23.5]) kv(b, u, u + 1.5, 0.95, 2.1, 84.94, 85, OK);
    for (const [u, v] of [[22, -40], [22, 25], [-12, -70], [-12, 72]]) { const g = zemU(u); b.rod([u, g - 0.5, v], [u, g + 9, v], 0.09, OC, 7); b.box(u + 0.5, g + 9, v, 1.2, 0.12, 0.28, TM); lampy.push([u + 0.9, g + 8.9, v]); }
    return q;
  },
};

const HS = -205, hala = {
  nazov: 'Krytá hala pri vlečke Piešťany', druh: 'nákladná stanica', p: piesGeo(0, HS), os: PIES_OS, podlazia: 1, nm: NM, zem: 0, dominanta: 1500, stred: [41, 0], obrys: obd([29, 52.2, -252, -167], HS), skryte: [[41, 0], [41, 25], [41, -25], [33, -41.5]], casti: [[34, PIES_HALA.stena, -38, 38], [29.6, 36, -47, -38]],
  uzemia: [obd([28, 56.5, -262, -150], HS)], povrch: [{ pts: obd([33, 47, -258, -152], HS), farba: '#9a978e', maska: M0 }],
  postav() {
    const q = novy(), { b, svetla } = q, H = PIES_HALA, z0 = H.v0 - HS, z1 = H.v1 - HS, y = (u) => 7.3 + (u - H.u0) / (H.u1 - H.u0) * 0.5, S = 0xcfccc2, st = H.stena;
    kv(b, H.u0, st, -1.5, 1.1, z0, z1 - 10, 0x9c978b); // podlaha skladu vo výške vozňa
    kv(b, H.u0, H.u0 + 0.25, 1.1, 7.2, z0, z1 - 10, S); kv(b, H.u0, st, 1.1, 7.2, z0, z0 + 0.25, S); kv(b, H.u0, st, 1.1, 7.2, z1 - 10.25, z1 - 10, S); kv(b, st - 0.25, st, 5.2, 7.5, z0, z1 - 10, S);
    for (let z = z0, i = 0; z < z1 - 10.1; z += 6.6, i++) { const e = Math.min(z1 - 10, z + 6.6); if (i % 2) { kv(b, st - 0.22, st - 0.03, 1.1, 5.2, z, e, S); continue; } kv(b, st - 0.16, st - 0.08, 1.1, 5.2, z, z + (e - z) / 2, 0x6f7f86); kv(b, st - 0.16, st - 0.08, 1.1, 5.2, z + (e - z) / 2 + 0.04, e, 0x66757c); svetla.push([st + 0.3, 5.8, (z + e) / 2, 0.3, 0.7]); }
    for (let z = z0 + 4; z < z1 - 12; z += 6) kv(b, H.u0 - 0.06, H.u0, 4.6, 6, z, z + 3.2, OK);
    // strecha: červený plech na sklade, na východnej strane, na oboch koncoch a v dvoch pruhoch svetlý
    const pas = (u0, u1, a, c, f) => { b.quad([u0, y(u0) + 0.12, c], [u1, y(u1) + 0.12, c], [u1, y(u1) + 0.12, a], [u0, y(u0) + 0.12, a], f); b.quad([u0, y(u0) - 0.1, a], [u1, y(u1) - 0.1, a], [u1, y(u1) - 0.1, c], [u0, y(u0) - 0.1, c], OC); }, SV = 0xc6d0d6, CR = 0x7a3b31;
    for (const [a, c, f] of [[-243, -240, SV], [-240, -205.5, CR], [-205.5, -203, 0x9b7c6e], [-203, -199, 0xb9bdba], [-199, -196, CR], [-196, -192, 0xb9bdba], [-192, -183.5, 0xa99186], [-183.5, -177.5, CR], [-177.5, -167, SV]]) { pas(H.u0 - 0.3, 47, a - HS, c - HS, f); if (a < -171) pas(47, H.u1, a - HS, Math.min(c, -171) - HS, SV); else pas(47, 48, a - HS, c - HS, SV); } pas(47, H.u1, -177.5 - HS, -171 - HS, SV);
    for (const [u0, u1, a, c] of [[H.u0 - 0.3, H.u1, z0 - 0.05, z0 + 0.05], [H.u0 - 0.3, 48, z1 - 0.05, z1 + 0.05]]) kv(b, u0, u1, 7.1, 7.75, a, c, OC); kv(b, H.u1 - 0.05, H.u1 + 0.05, 7.5, 8, z0, -171 - HS, OC);
    for (let z = z0 + 0.4; z < z1 - 4; z += 6) { b.box(51.75, 3.2, z, 0.24, 9, 0.24, TM); b.rod([51.7, 6, z], [50.2, 7.5, z], 0.07, TM, 5); b.rod([st, 7.3, z], [51.7, 7.55, z], 0.09, TM, 5); } for (const u of [H.u0 + 0.2, 41, 46]) b.box(u, 3, z1 - 0.5, 0.24, 8.6, 0.24, TM);
    kv(b, 29.8, 36, -1, 3.4, -46.6, -37.9, 0xd9d6cc); kv(b, 29.5, 36.2, 3.4, 3.6, -46.9, -37.8, 0xe4e4de); kv(b, 29.72, 29.8, 1.2, 2.5, -44, -41.5, OK); // biela prístavba
    kv(b, H.u0 - 4, H.u0, -1, 1.05, 8, 12, BET); b.quad([H.u0 - 12, 0, 12], [H.u0 - 4, 1.05, 12], [H.u0 - 4, 1.05, 8], [H.u0 - 12, 0, 8], BET); // rampa zo západnej strany
    return q;
  },
};
export const PIESTANY_SKLAD = [sklad, hala];
