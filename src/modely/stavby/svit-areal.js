// Továrenský areál vo Svite (Chemosvit, založený v roku 1934 ako Baťova viskózová továreň): haly na fólie a vlákna, päťposchodové výrobné domy, silá na granulát pri vlečke, rušňová remíza, trojuholníková výšková budova, kogenerácia a potrubné mosty.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/svit-areal.py do udaje-svit-areal.js. Chladiacu vežu kreslí src/priemysel.js.
// Odhad: farby a okná stien, brány, spodok síl, počet rúr na mostoch, sklon výškovej budovy. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { O } from './udaje-svit-areal.js';

const PI = Math.PI, A = -7.7 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 72969, KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5, MOD = 0x2f5fa8, SKLO = 0x35505c, RUR = 0xc3c8c8;
const P = (u, v) => [Math.round((20.187 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.0567 - (u * SA + v * CA) / KZ) * 1e7)];
export const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
export const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
export const valec = (b, x, z, y0, y1, r0, r1, c, n = 18, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
const STENY = [0xd8d6cb, 0xc9cbc6, 0xd3cdbd, 0xbfc5c6], DOMY = [0xd2c4ad, 0xc7ae98, 0xcfc8b8];
/** zvislý obdĺžnik na stene kvádra: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
export const naStene = (b, k, i, a, c, y0, y1, col, d = 0.06) => { const x = i ? k[1] + d : k[0] - d, z = i === 2 ? k[2] - d : k[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** je stena i kvádra k voľná aspoň od výšky, ktorú vráti? (vedľa nej stojí iný kváder) */
export const kryje = (K, k, i) => { let y = k[5]; const L = i < 2 ? k[3] - k[2] : k[1] - k[0]; for (const q of K) { if (q === k) continue; const d = [Math.abs(q[1] - k[0]), Math.abs(q[0] - k[1]), Math.abs(q[3] - k[2]), Math.abs(q[2] - k[3])][i], s = i < 2 ? Math.min(q[3], k[3]) - Math.max(q[2], k[2]) : Math.min(q[1], k[1]) - Math.max(q[0], k[0]); if (d < 3 && s > L * 0.35) y = Math.max(y, q[4]); } return y; };

export function hala(q, k, K) {
  const { b, svetla } = q, [x0, x1, z0, z1, h, g, f, pod] = k, w = x1 - x0, d = z1 - z0, v = h - g, S = Math.min(w, d), strecha = parseInt(f, 16), n = Math.abs(x0 * 7 + z0 * 3 | 0), dom = v > 15 && S < 28 && S > 12 && Math.max(w, d) > 34, modra = (strecha & 255) > ((strecha >> 16) & 255) + 50, c = modra ? 0xd9dcda : dom ? DOMY[n % 3] : STENY[n % 4];
  if (pod) { kv(b, x0, x1, h - 0.4, h, z0, z1, strecha); for (const x of [x0 + 0.6, x1 - 0.6]) for (const z of [z0 + 0.5, z1 - 0.5]) b.box(x, (g - 1 + h) / 2, z, 0.35, h - g + 1, 0.35, TM); return; } // prístrešok nad vlečkou
  kv(b, x0, x1, g - 4, h - 0.05, z0, z1, c); if (S > 6) { kv(b, x0 + 0.35, x1 - 0.35, h - 0.1, h + 0.02, z0 + 0.35, z1 - 0.35, strecha); for (const [a, e, r, t] of [[x0, x1, z0, z0 + 0.35], [x0, x1, z1 - 0.35, z1], [x0, x0 + 0.35, z0, z1], [x1 - 0.35, x1, z0, z1]]) kv(b, a, e, h - 0.05, h + 0.35, r, t, SI2); } else kv(b, x0, x1, h - 0.05, h + 0.05, z0, z1, strecha);
  if (S < 5 || v < 3.4) return;
  for (let i = 0; i < 4; i++) {
    const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 6 || h - od < 2.4) continue;
    if (dom || v > 9 && S < 20) { // poschodia s oknami medzi stĺpmi železobetónového skeletu
      const p = Math.max(2, Math.round(v / 4.3)), vp = v / p, m = Math.max(1, Math.round(L / 6)), kr = L / m; for (let j = 0; j < p; j++) { const y = g + j * vp + 1.1; if (y < od + 0.4) continue; for (let s = 0; s < m; s++) naStene(b, k, i, a + s * kr + 0.45, a + (s + 1) * kr - 0.45, y, y + vp - 1.7, OK); }
      for (let s = 1; s < m; s++) naStene(b, k, i, a + s * kr - 0.22, a + s * kr + 0.22, od, h - 0.4, BET, 0.1);
    } else { naStene(b, k, i, a + 0.8, e - 0.8, h - 2, h - 0.9, OK); if (v > 8 && od < g + 1) naStene(b, k, i, a + 0.8, e - 0.8, g + 2.2, g + 3.6, OK); if (n % 3 === 0 && v > 8) naStene(b, k, i, a, e, h - 3.2, h - 2.3, MOD, 0.05); }
    if (od < g + 0.5 && L > 16 && v > 5) { for (let s = L / 4; s < L - 5; s += L > 60 ? 28 : L / 2) naStene(b, k, i, a + s, a + s + 4, g - 0.3, g + 4.2, SI2, 0.12); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + 5, (z0 + z1) / 2, 0.4, 0.8] : [(x0 + x1) / 2, g + 5, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
}
/** svetlík, šed alebo strojovňa na streche */
export function nadstavba(b, [x0, x1, z0, z1, h, d]) { const w = x1 - x0, l = z1 - z0; if (Math.max(w, l) > 3 * Math.min(w, l) && Math.min(w, l) < 9) { const X = w > l, m = X ? (z0 + z1) / 2 : (x0 + x1) / 2, V = X ? (t, s, y) => [t, y, s] : (t, s, y) => [s, y, t], [a, c] = X ? [x0, x1] : [z0, z1], [e, f] = X ? [z0, z1] : [x0, x1], Q = (p, q, r, s, col) => X ? b.quad(s, r, q, p, col) : b.quad(p, q, r, s, col); // hrebeň: z oboch strán sklo, na čelách trojuholníky
    Q(V(a, e, d), V(a, m, h + 0.4), V(c, m, h + 0.4), V(c, e, d), 0x8fa3a8); Q(V(a, m, h + 0.4), V(a, f, d), V(c, f, d), V(c, m, h + 0.4), 0x9aa09e); for (const [t, s] of [[a, 0], [c, 1]]) { const T = [V(t, e, d), V(t, f, d), V(t, m, h + 0.4)]; if (s !== (X ? 1 : 0)) T.reverse(); b.tri(...T, SI); }
  } else { kv(b, x0, x1, d, h, z0, z1, SI); kv(b, x0 - 0.15, x1 + 0.15, h, h + 0.15, z0 - 0.15, z1 + 0.15, SI2); } }
/** hala s oblúkovou strechou a hrebeňom pozdĺž osi z */
function obluk(b, [x0, x1, z0, z1, y0, y1, g, f]) {
  const c = parseInt(f, 16), n = 8, m = (x0 + x1) / 2, r = (x1 - x0) / 2, X = (i) => m - Math.cos(i / n * PI) * r, Y = (i) => y0 + (y1 - y0) * Math.sin(i / n * PI); for (const x of [[x0, x0 + 0.3], [x1 - 0.3, x1]]) kv(b, ...x, g - 4, y0, z0, z1, STENY[1]);
  for (let i = 0; i < n; i++) { b.quad([X(i), Y(i), z1], [X(i + 1), Y(i + 1), z1], [X(i + 1), Y(i + 1), z0], [X(i), Y(i), z0], c); b.quad([X(i), g - 4, z1], [X(i + 1), g - 4, z1], [X(i + 1), Y(i + 1), z1], [X(i), Y(i), z1], STENY[1]); b.quad([X(i + 1), g - 4, z0], [X(i), g - 4, z0], [X(i), Y(i), z0], [X(i + 1), Y(i + 1), z0], STENY[1]); }
  for (const z of [z0 - 0.08, z1 + 0.08]) { const q = [[m - 2.4, g - 0.3, z], [m + 2.4, g - 0.3, z], [m + 2.4, g + 4.4, z], [m - 2.4, g + 4.4, z]]; if (z < z1) q.reverse(); b.quad(...q, SI2); }
}
/** potrubný most: štyri rúry na oceľových stojkách */
function most(b, [x0, z0, x1, z1, h, g]) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L; h = Math.min(h, g + 13); if (L < 1) return; for (const [s, r, col] of [[-1.3, 0.34, RUR], [-0.45, 0.24, 0xa9b0b1], [0.35, 0.34, RUR], [1.2, 0.18, 0xc9b34a]]) b.rod([x0 - c * s, h - 0.35, z0 + a * s], [x1 - c * s, h - 0.35, z1 + a * s], r, col, 7);
  const n = Math.max(1, Math.round(L / 13)); for (let i = 0; i <= n; i++) { const t = Math.min(L - 0.4, Math.max(0.4, L * i / n)), x = x0 + a * t, z = z0 + c * t; for (const s of [-1.6, 1.6]) if (!naKolaji(x - c * s, z + a * s)) b.rod([x - c * s, g - 1.5, z + a * s], [x - c * s, h - 0.7, z + a * s], 0.13, SI2, 5); b.rod([x + c * 1.8, h - 0.75, z - a * 1.8], [x - c * 1.8, h - 0.75, z + a * 1.8], 0.14, SI2, 5); }
}
let U0 = 0; /** stojka mosta nesmie stáť na vlečke (v = -181 až -160 a -45 až -36) ani na ceste */ const naKolaji = (x, z) => { const u = x + U0; return z < -159 && z > -187 && u > -260 || z < -170 && u < -330 && z > -217 || z < -34 && z > -48 && u < -250; };
/** rad síl na granulát na spoločnej oceľovej plošine */
function sila(q, B, r, g, vrch) {
  const { b } = q, X = B.map((k) => k[0]), Z = B.map((k) => k[1]), x0 = Math.min(...X) - r - 0.4, x1 = Math.max(...X) + r + 0.4, z0 = Math.min(...Z) - r - 0.4, z1 = Math.max(...Z) + r + 0.4, y = g + 5.4; kv(b, x0, x1, y, y + 0.5, z0, z1, BET);
  for (const [x, z] of B) { for (const s of [-1, 1]) for (const t of [-1, 1]) b.box(x + s * r * 0.72, (g - 1 + y) / 2, z + t * r * 0.72, 0.5, y - g + 1, 0.5, BET); valec(b, x, z, y - 3, y, 0.5, r * 0.8, SI2); valec(b, x, z, y + 0.5, vrch - 0.9, r, r, 0xd5d9d8, 22); valec(b, x, z, vrch - 0.9, vrch, r, 0.8, SI, 22, true); for (let k = 1; k < 5; k++) valec(b, x, z, y + (vrch - y) * k / 5, y + (vrch - y) * k / 5 + 0.15, r + 0.05, r + 0.05, SI2, 22); b.rod([x, vrch - 0.2, z], [x, vrch + 1, z], 0.25, SI2, 6); }
  for (let i = 1; i < B.length; i++) b.rod([B[i - 1][0], vrch + 0.9, B[i - 1][1]], [B[i][0], vrch + 0.9, B[i][1]], 0.14, SI2, 6); for (const [a, c] of [[x0, z0], [x1, z1]]) q.lampy.push([a, y + 1.5, c]); const [a, c] = B[0]; b.rod([a + r + 0.35, g, c], [a + r + 0.35, vrch, c], 0.12, TM, 4); // výstupný rebrík
}
/** rušňová remíza vlečky: koľaj vchádza od východu a vnútri sa končí; na severe nízka prístavba */
function remiza(q, X, y) {
  const { b, svetla } = q, g = y(739.9), e = y(746), r = y(746.8), x0 = X(-407.5), x1 = X(-378.5), z0 = -184, z1 = -174.8, m = (z0 + z1) / 2, c = STENY[0], R = 0xaeb8b9; kv(b, x0, x0 + 0.3, g - 2, e, z0, z1, c); kv(b, x0, x1, g - 2, e, z0, z0 + 0.3, c); kv(b, x0, x1, g - 2, e, z1 - 0.3, z1, c); kv(b, x1 - 0.3, x1, g - 2, e, z0, m - 2.6, c); kv(b, x1 - 0.3, x1, g - 2, e, m + 2.6, z1, c); kv(b, x1 - 0.3, x1, g + 5.6, e, m - 2.6, m + 2.6, c);
  for (const d of [0, -0.12]) { const A = [x0 - 0.2, e + d, z0 - 0.3], B = [x0 - 0.2, r + d, m], C = [x1 + 0.2, r + d, m], D = [x1 + 0.2, e + d, z0 - 0.3], E = [x0 - 0.2, e + d, z1 + 0.3], F = [x1 + 0.2, e + d, z1 + 0.3]; if (d) { b.quad(D, C, B, A, SI2); b.quad(B, C, F, E, SI2); } else { b.quad(A, B, C, D, R); b.quad(E, F, C, B, R); } }
  b.tri([x1, e, z1], [x1, e, z0], [x1, r, m], c); b.tri([x0, e, z0], [x0, e, z1], [x0, r, m], c); for (const s of [-1, 1]) kv(b, x1, x1 + 2.5, g + 0.1, g + 5.5, m + s * 2.75 - 0.06, m + s * 2.75 + 0.06, MOD); naStene(b, [x0, x1, z0, z1], 3, x0 + 2, x1 - 2, g + 3, g + 4.6, OK); svetla.push([x1 + 0.4, g + 5.8, m, 0.4, 0.8]);
  kv(b, X(-398.5), X(-386.3), g - 2, y(743.4), -190.2, z0, STENY[1]); kv(b, X(-398.7), X(-386.1), y(743.4), y(743.55), -190.4, z0, R); naStene(b, [X(-398.5), X(-386.3), -190.2, z0], 2, X(-396.5), X(-388), g + 1.1, g + 2.5, OK);
}
const RUCNE = {
  // pri hale na fólie: rad štyroch a štvorica síl vedľa dvoch koľají vlečky
  0(q, X, y) { remiza(q, X, y); sila(q, [-197.2, -189.4, -181.4, -174.2].map((v) => [X(-597.3), v]), 3.4, y(741.4), y(767)); sila(q, [[X(-580.4), -196.2], [X(-573.2), -196.2], [X(-580.4), -188.8], [X(-573.2), -188.8]], 3.4, y(741.2), y(765)); },
  // štyri silá tesne pri dvoch koľajach vlečky
  1(q, X, y) { sila(q, [-375.6, -368, -361, -353.7].map((u) => [X(u), -29.4]), 3.3, y(739.8), y(762.5)); },
  4(q, X, y) { const { b } = q; sila(q, [-45.6, -38, -31, -24, -17].map((v) => [X(130.4), v]), 3.3, y(733), y(759.5)); q.G.add(dymKomina(X(27.5), y(770), -44, 5.5, 2.6, 16, 60)); for (const u of [54, 61.5, 69]) { valec(b, X(u), -49.6, y(744.6), y(747), 3.2, 2.9, SI2, 20); valec(b, X(u), -49.6, y(746.4), y(746.5), 2.8, 2.8, TM, 20, true); } },
  // šesť výfukov kogeneračných jednotiek v oceľovej konštrukcii
  5(q, X, y) { const { b } = q; for (let i = 0; i < 6; i++) { const x = X(236.4 + i * 2.1); valec(b, x, -201.6, y(743), y(764), 0.42, 0.42, SI, 10); valec(b, x, -201.6, y(763.9), y(764), 0.36, 0.36, TM, 10, true); } for (const v of [-203, -200.2]) { for (const h of [748, 754, 760]) b.rod([X(235.4), y(h), v], [X(248), y(h), v], 0.09, SI2, 4); for (const u of [235.4, 241.7, 248]) b.rod([X(u), y(743), v], [X(u), y(761), v], 0.12, SI2, 4); } for (let i = 0; i < 6; i++) kv(b, X(231 + i * 4.6), X(233.6 + i * 4.6), y(744), y(747.8), -197, -192.6, MOD); },
  // výšková budova: trojuholníkový pôdorys so zrezanými rohmi, 52 m nad zemou, na nízkej podnoži
  9(q, X, y) {
    const { b, svetla } = q, g = y(728), vrch = y(779.8), D = [[649, 48.4], [653.6, 48.4], [678.6, 60], [679.4, 66.5], [660, 80.6], [650.6, 80.6]].map(([u, v]) => [X(u), v]), n = D.length; kv(b, X(642), X(680.5), g - 4, y(736.6), 46.5, 82, 0xb9b6aa); kv(b, X(642.4), X(680.1), y(736.55), y(736.7), 46.9, 81.6, 0x71836f);
    for (let i = 0; i < 4; i++) naStene(b, [X(642), X(680.5), 46.5, 82], i, i < 2 ? 48 : X(644), i < 2 ? 80.5 : X(678.5), g + 0.6, g + 4, SKLO);
    for (let i = 0; i < n; i++) { const p = D[i], r = D[(i + 1) % n], S = (y0, y1, c, d) => { const L = Math.hypot(r[0] - p[0], r[1] - p[1]), nx = (r[1] - p[1]) / L * d, nz = -(r[0] - p[0]) / L * d; b.quad([r[0] + nx, y0, r[1] + nz], [p[0] + nx, y0, p[1] + nz], [p[0] + nx, y1, p[1] + nz], [r[0] + nx, y1, r[1] + nz], c); }; S(g, vrch, 0xd0d2ce, 0); for (let e = 0; e < 13; e++) S(g + 9.6 + e * 3.25, g + 11.5 + e * 3.25, SKLO, 0.08); if (i) b.tri([D[0][0], vrch, D[0][1]], [r[0], vrch, r[1]], [p[0], vrch, p[1]], 0x8f9694); b.rod([p[0], vrch + 1, p[1]], [r[0], vrch + 1, r[1]], 0.08, SI2, 4); }
    kv(b, X(653), X(661), vrch, vrch + 3.4, 58, 68, SI2); for (const [u, v] of [[656, 62], [659, 65]]) b.rod([X(u), vrch + 3, v], [X(u), vrch + 9, v], 0.08, TM, 4); svetla.push([X(641.2), g + 4.6, 64, 0.5, 6]);
  },
};
export const SVIT_AREAL = O.map((D, i) => {
  const [a, c] = D.u, m = (a + c) / 2, X = (u) => u - m, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]), E = D.e.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6] / 10, k[7]]);
  return { nazov: 'Továreň Svit ' + (i + 1), druh: 'továrenský areál', p: P(m, 0), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: i === 9 ? 6000 : 4000, stred: [0, 0], obrys: [[X(a), -205], [X(c), -205], [X(c), 190], [X(a), 190]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: [...K.filter((k) => !k[7]), ...E].map((k) => k.slice(0, 4)).concat(i === 9 ? [[X(642), X(680.5), 46.5, 82]] : []), stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() { const q = novy(); U0 = m; for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]); for (const k of E) obluk(q.b, k); for (const k of D.p || []) most(q.b, [X(k[0]), k[1], X(k[2]), k[3], k[4] / 10, k[5] / 10]); if (RUCNE[i]) RUCNE[i](q, X, (h) => h - D.nm); return q; } };
});
