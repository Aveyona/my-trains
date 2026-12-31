// Areál Prefa Sučany, závod na betónové panely, skelety, dlažbu a rúry: haly, miešacie veže, žeriavové dráhy nad vlečkou, kotolňa, remíza a štrkovňa za traťou, z ktorej idú dva kryté pásy ponad hlavnú trať.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky z roku 2018 (© GKÚ Bratislava, NLC, CC BY 4.0), vyrába ich tools/sucany-areal.py do udaje-sucany-areal.js. Komín kreslí src/priemysel.js.
// Odhad: farby a okná stien, brány, stojky pásov, počet žeriavov a čo práve leží na sklade. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { O } from './udaje-sucany-areal.js';

const PI = Math.PI, A = 3.9 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 111320 * Math.cos(49.1006 * PI / 180), KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5, BET2 = 0x9d998e, ZL = 0xd9a516, PAS = 0xc9d0d0, MOD = 0x3f6f96, STRK = 0xa9a69c, HRDZA = 0x8a6a4c;
const P = (u, v) => [Math.round((19.0085 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.1006 - (u * SA + v * CA) / KZ) * 1e7)];
/** miesto v osiach areálu (u na východ, v na juh) ako zemepisná poloha × 1e7, pre misie */
export const sucanyBod = P, SUCANY_UHOL = A;
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const valec = (b, x, z, y0, y1, r0, r1, c, n = 20, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
const STENY = [0xcfcabd, 0xc2c0b6, 0xd2cdbf, 0xb7b9b5];
/** zvislý obdĺžnik na stene kvádra: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const naStene = (b, k, i, a, c, y0, y1, col, d = 0.07) => { const x = i ? k[1] + d : k[0] - d, z = i === 2 ? k[2] - d : k[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** po akú výšku stenu i zakrýva susedná hala */
const kryje = (K, k, i) => { let y = k[6]; const L = i < 2 ? k[3] - k[2] : k[1] - k[0]; for (const q of K) { if (q === k) continue; const d = [Math.abs(q[1] - k[0]), Math.abs(q[0] - k[1]), Math.abs(q[3] - k[2]), Math.abs(q[2] - k[3])][i], s = i < 2 ? Math.min(q[3], k[3]) - Math.max(q[2], k[2]) : Math.min(q[1], k[1]) - Math.max(q[0], k[0]); if (d < 3 && s > L * 0.35) y = Math.max(y, q[5]); } return y; };

function hala(q, k, K) {
  const { b, svetla } = q, [x0, x1, z0, z1, druh, h, g, f, hr, otvor] = k, v = h - g, w = x1 - x0, d = z1 - z0, S = Math.min(w, d), r = parseInt(f, 16), c = druh === 3 ? SI : STENY[Math.abs(x0 * 7 + z0 * 3 | 0) % 4];
  if (otvor) { // koľaj ide naprieč halou: steny po stranách, nad koľajou preklad, vnútri voľno
    const [a, e] = otvor, y = g + 6.4; if (a - z0 > 0.3) kv(b, x0, x1, g - 3, h - 0.05, z0, a, c); kv(b, x0, x1, g - 3, h - 0.05, e, z1, c); kv(b, x0, x1, y, h - 0.05, a, e, c); for (const x of [x0 - 0.05, x1 + 0.05]) { kv(b, x - 0.1, x + 0.1, y, y + 0.5, a, e, ZL); for (const z of [a, e]) kv(b, x - 0.1, x + 0.1, g, y, z - 0.2, z + 0.2, ZL); }
    q.lampy.push([(x0 + x1) / 2, y - 0.4, (a + e) / 2]);
  } else kv(b, x0, x1, g - 3, h - 0.05, z0, z1, c);
  if (druh === 1) { // sedlo s hrebeňom na sever
    const m = (x0 + x1) / 2; for (const [p, s] of [[x0, -1], [x1, 1]]) { const a = [p + s * 0.3, h, z0 - 0.3], e = [p + s * 0.3, h, z1 + 0.3], t = [m, hr, z1 + 0.3], n = [m, hr, z0 - 0.3]; if (s < 0) b.quad(e, t, n, a, r); else b.quad(a, n, t, e, r); }
    b.tri([x0, h, z1], [x1, h, z1], [m, hr, z1], c); b.tri([x1, h, z0], [x0, h, z0], [m, hr, z0], c);
  } else if (S > 5) { kv(b, x0 + 0.3, x1 - 0.3, h - 0.1, h + 0.05, z0 + 0.3, z1 - 0.3, r); for (const [a, e, t, u] of [[x0, x1, z0, z0 + 0.3], [x0, x1, z1 - 0.3, z1], [x0, x0 + 0.3, z0, z1], [x1 - 0.3, x1, z0, z1]]) kv(b, a, e, h - 0.05, h + 0.35, t, u, SI2); } else kv(b, x0, x1, h - 0.05, h + 0.05, z0, z1, r);
  if (druh === 2) { const X = w > d * 1.1 || w > 60, n = Math.max(3, Math.round((X ? w : d) / 12)), kr = (X ? w : d) / n; for (let i = 0; i < n; i++) { const m = (X ? x0 : z0) + (i + 0.5) * kr; for (const [s, e] of X ? [[z0 + 3, (z0 + z1) / 2 - 2], [(z0 + z1) / 2 + 2, z1 - 3]] : [[x0 + 3, x1 - 3]]) X ? kv(b, m - 1.5, m + 1.5, h, h + 1.2, s, e, 0x8fa3a8) : kv(b, s, e, h, h + 1.2, m - 1.5, m + 1.5, 0x8fa3a8); } } // pásy svetlíkov
  if (S < 4.5 || v < 3.4) return;
  for (let i = 0; i < 4; i++) {
    if (otvor && i < 2) continue; const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 5 || h - od < 2.4) continue;
    if (druh === 4) { const n = Math.max(1, Math.round(L / 3.4)), kr = L / n, p = Math.max(1, Math.floor(v / 3.3)); for (let j = 0; j < p; j++) { const y = g + 1 + j * 3.2; if (y < od) continue; for (let s = 0; s < n; s++) if (j || s !== n >> 1) naStene(b, k, i, a + s * kr + 0.7, a + (s + 1) * kr - 0.7, y, y + 1.5, OK); else naStene(b, k, i, a + s * kr + 1, a + s * kr + 2.1, g, g + 2.2, MOD); } continue; }
    if (druh === 3) { for (let y = Math.max(od, g) + 3; y < h - 1; y += 3.2) naStene(b, k, i, a + 0.05, e - 0.05, y, y + 0.12, SI2); naStene(b, k, i, a + L * 0.35, a + L * 0.65, h - 2.4, h - 1.2, OK); continue; }
    naStene(b, k, i, a + 0.8, e - 0.8, h - 2.2, h - 0.9, OK); if (v > 9 && od < g + 1) naStene(b, k, i, a + 0.8, e - 0.8, g + 3.4, g + 5.4, OK); for (let s = 6; s < L - 2; s += 6) naStene(b, k, i, a + s - 0.2, a + s + 0.2, Math.max(od, g), h, BET2, 0.12); // stĺpy skeletu
    if (od < g + 0.5 && L > 16) { for (let s = L / 4; s < L - 5; s += L > 60 ? 30 : L / 2) naStene(b, k, i, a + s, a + s + 4.4, g - 0.2, g + 4.6, SI2, 0.18); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + 5.4, (z0 + z1) / 2, 0.4, 0.8] : [(x0 + x1) / 2, g + 5.4, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
}
/** pruhy, kde nesmie stáť stojka: hlavná trať a koľaje vlečky */
const naTrati = (u, v) => v > -180 && v < -165 || (v > -152 && v < -115 && u > -380 && u < 300 && (v < -140 ? u < -290 : v > -134 || u > 95 || u < -300));
/** krytý pás na oceľových podperách; T = [[u, v, vrch, zem]…] */
function pas(b, T, X) {
  for (let i = 1; i < T.length; i++) {
    const p = T[i - 1], q = T[i], L = Math.hypot(q[0] - p[0], q[1] - p[1]), c = (q[0] - p[0]) / L, s = (q[1] - p[1]) / L, W = 1.35, B = (e, f, y) => [X(e[0]) - s * W * f, e[2] - y, e[1] + c * W * f];
    b.quad(B(p, 1, 0.1), B(q, 1, 0.1), B(q, -1, 0.1), B(p, -1, 0.1), PAS); b.quad(B(p, 1, 2.6), B(q, 1, 2.6), B(q, 1, 0.1), B(p, 1, 0.1), SI); b.quad(B(q, -1, 2.6), B(p, -1, 2.6), B(p, -1, 0.1), B(q, -1, 0.1), SI); b.quad(B(p, -1, 2.6), B(q, -1, 2.6), B(q, 1, 2.6), B(p, 1, 2.6), SI2);
    b.quad(B(p, 1.02, 1.5), B(q, 1.02, 1.5), B(q, 1.02, 0.9), B(p, 1.02, 0.9), OK); b.quad(B(q, -1.02, 1.5), B(p, -1.02, 1.5), B(p, -1.02, 0.9), B(q, -1.02, 0.9), OK);
    if (i % 2 && !naTrati(q[0], q[1]) && q[2] - q[3] > 4) { for (const f of [-1, 1]) b.rod([X(q[0]) - s * f * 2, q[3] - 1.5, q[1] + c * f * 2], [X(q[0]) - s * f * 1.1, q[2] - 2.6, q[1] + c * f * 1.1], 0.16, SI2, 5); const y = (q[2] + q[3]) / 2 - 1; b.rod([X(q[0]) - s * 1.6, y, q[1] + c * 1.6], [X(q[0]) + s * 1.6, y, q[1] - c * 1.6], 0.1, SI2, 4); }
  }
}
/** haldy štrku zo siete výšok */
function haldy(b, [u0, v0, s, n, H], X) { const m = H.length / n, y = (i, j) => { const h = H[j * n + i] / 10; return h > 1 ? h + 0.7 : h - 0.25; }, t = (i, j) => [X(u0 + i * s), y(i, j), v0 + j * s]; for (let j = 0; j < m - 1; j++) for (let i = 0; i < n - 1; i++) { const Q = [t(i, j + 1), t(i + 1, j + 1), t(i + 1, j), t(i, j)]; if (Math.max(...Q.map((p) => p[1])) < 0.4) continue; b.quad(...Q, (i + j) % 3 ? STRK : 0xb4b1a7); } }
/** mostový žeriav na dráhach a = u0, c = u1 */
function zeriav(b, X, a, c, v, h) { for (const e of [-1.1, 1.1]) { b.rod([X(a), h + 0.7, v + e], [X(c), h + 0.7, v + e], 0.28, ZL, 4); } for (const u of [a, c]) kv(b, X(u) - 0.4, X(u) + 0.4, h + 0.1, h + 0.9, v - 2, v + 2, ZL); const m = a + (c - a) * 0.6; kv(b, X(m) - 1, X(m) + 1, h + 0.9, h + 2, v - 1, v + 1, SI2); b.rod([X(m), h + 0.8, v], [X(m), h - 4, v], 0.05, TM, 3); kv(b, X(a) + 1.2, X(a) + 2.9, h - 1.9, h + 0.2, v + 1.2, v + 2.8, 0xe2e4e0); }
/** betónová rúra položená pozdĺž osi x */
const rura = (b, x, y, z, r, l) => { const M = new THREE.Matrix4().makeRotationZ(PI / 2).setPosition(x, y, z); b.geo(new THREE.CylinderGeometry(r, r, l, 12, 1, true), BET, M).geo(new THREE.CylinderGeometry(r * 0.8, r * 0.8, l * 0.98, 12, 1, true).scale(-1, 1, 1), BET2, M); };
const RUCNE = [
  (q, X, D) => { haldy(q.b, D.k, X); kv(q.b, X(-294), X(-290), D.d[1][0][2] - 3, D.d[1][0][2] + 0.4, -222, -217, SI); kv(q.b, X(-191), X(-187), D.d[1][0][2] - 3.2, D.d[1][0][2], -221, -216.6, SI); kv(q.b, X(-159), X(-153), -1, 6, -222, -216, SI); q.lampy.push([X(-292), 12, -300], [X(-156), 6.5, -215]); },
  (q, X, D) => { // silá pri miešačkách, palety s dlažbou a stohy rúr na dvore
    const { b } = q; valec(b, X(-191), -95.5, 0, 24.5, 4.4, 4.4, SI, 22); valec(b, X(-191), -95.5, 24.5, 26.5, 4.4, 1, SI2, 22, true); kv(b, X(-193.5), X(-189.5), 15.5, 19.2, -138, -133.5, SI);
    for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) if ((i * 5 + j * 3) % 7) kv(b, X(-292 + i * 9), X(-286 + i * 9), 0, 1.1 + (i + j) % 3 * 0.55, -78 + j * 11, -73.5 + j * 11, [0xb9b4a8, 0xa9a49a, 0xb08670, 0xc4c0b5][(i + j * 2) % 4]);
    for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) kv(b, X(-383 + i * 7), X(-378.5 + i * 7), 0, 1.6, -30 + j * 9, -26 + j * 9, (i + j) % 4 ? 0xb5b1a6 : 0xa6705c); for (let i = 0; i < 5; i++) for (const [z, y] of [[0, 0.8], [1.65, 0.8], [3.3, 0.8], [0.82, 2.2], [2.47, 2.2]]) rura(b, X(-215 + i * 3), y, -62 + z, 0.8, 2.6); q.lampy.push([X(-240), 9, -84], [X(-172), 7, -34]);
  },
  (q, X, D) => { // sklad panelov: päť žeriavových dráh, pod nimi vlečka
    const { b } = q, [U, H] = D.z; U.forEach((u, i) => { kv(b, X(u) - 0.35, X(u) + 0.35, H[i] - 1, H[i], -133, -2, HRDZA); for (let v = -132; v < 0; v += 8.6) if (![-128.5, -118].some((k) => Math.abs(v - k) < 2.6)) { kv(b, X(u) - 0.28, X(u) + 0.28, -1.5, H[i] - 1, v - 0.28, v + 0.28, HRDZA); } });
    [[-122, -60, -84], [-124, -40, -70], [-119, -52, -20], [-112, -75, -30]].forEach((V, i) => V.slice(0, i % 2 ? 2 : 3).forEach((v) => zeriav(b, X, U[i], U[i + 1], v, Math.max(H[i], H[i + 1]))));
    for (let i = 0; i < 4; i++) for (let v = -108; v < -6; v += 6.5) { const u = U[i] + 3, n = 1 + Math.abs(v * 3 + i * 7 | 0) % 4, L = 21 - Math.abs(v + i | 0) % 3 * 4; if (Math.abs(v * 2 + i | 0) % 9 === 0) continue; if (i === 0) for (let k = 0; k < 7; k++) { rura(b, X(u + 1.5 + k * 3), 0.9, v, 0.9, 2.6); if (n > 1) rura(b, X(u + 1.5 + k * 3), 2.6, v + 0.9, 0.9, 2.6); } else for (let k = 0; k < n; k++) kv(b, X(u), X(u + L), 0.25 + k * 0.6, 0.65 + k * 0.6, v - 1.2, v + 1.2, k % 2 ? 0xc6c2b7 : 0xb7b3a8); }
    { const h = 18.5, u = -30; for (const z of [2, 38]) { for (const s of [-3, 3]) b.rod([X(u + s), -0.5, z], [X(u + s * 0.4), h, z], 0.25, ZL, 5); b.rod([X(u - 2.6), 3, z], [X(u + 2.6), 3, z], 0.14, ZL, 4); } for (const s of [-1.1, 1.1]) for (const y of [h, h + 1.7]) b.rod([X(u + s), y, -1], [X(u + s), y, 41], 0.16, ZL, 4); for (let z = -1; z < 41; z += 3) for (const s of [-1.1, 1.1]) b.rod([X(u + s), h + (z % 2 ? 1.7 : 0), z], [X(u + s), h + (z % 2 ? 0 : 1.7), Math.min(41, z + 3)], 0.08, ZL, 3); kv(b, X(u) - 1.2, X(u) + 1.2, h - 2.4, h - 0.4, 14, 16.4, 0xe2e4e0); } // portálový žeriav pri južnej hale
    for (const [u, v] of [[-112, -4], [-53, -4], [-23, -4], [-83, -4]]) q.lampy.push([X(u), 8.6, v]);
  },
  (q, X, D) => { kv(q.b, X(107), X(116), D.h[1] ? 20 : 20, 24, -142, -136, SI); q.lampy.push([X(60), 8, 19]); },
  (q, X) => { const { b } = q; for (const v of [-34, -31]) b.rod([X(171), 6, v], [X(168), 6, v], 0.3, SI, 7); for (const x of [189.6, 191]) valec(b, X(x + 4), -58, 0, 9, 1.4, 1.4, SI, 14, true); q.lampy.push([X(188), 6, -133.5]); },
  () => {},
];
export const SUCANY_AREAL = O.map((D, i) => {
  const [a, c, e, f] = D.o, m = (a + c) / 2, X = (u) => u - m, K = D.h.map((k) => [X(k[0]), X(k[1]), ...k.slice(2)]), plne = [], strop = [];
  for (const k of K) { const o = k[9]; if (!o) plne.push(k.slice(0, 4)); else { if (o[0] - k[2] > 0.3) plne.push([k[0], k[1], k[2], o[0]]); plne.push([k[0], k[1], o[1], k[3]]); strop.push([k[0], k[1], o[0], o[1], k[5]]); } }
  return { nazov: 'Prefa Sučany ' + D.n, druh: 'továrenský areál', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: 4000, stred: [0, (e + f) / 2], obrys: [[X(a), e], [X(c), e], [X(c), f], [X(a), f]], skryte: K.map((k) => [(k[0] + k[1]) / 2, (k[2] + k[3]) / 2]).concat(i ? [] : [[X(-188), -276], [X(-178), -268], [X(-172), -278]]),
    casti: plne, stropy: strop, postav() { const q = novy(); for (const k of K) hala(q, k, K); for (const T of D.d) pas(q.b, T, X); RUCNE[i](q, X, D); return q; } };
});
