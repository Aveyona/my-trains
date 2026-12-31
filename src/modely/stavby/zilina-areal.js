// Žilina: papiereň (bývalá Celulózka z roku 1906) a tepláreň s komínom 192 m, skládkou uhlia, pásovými mostmi a prístreškom, pod ktorým sa vysýpajú vozne.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0), vyrába ich tools/zilina-areal.py do udaje-zilina-areal.js.
// Odhad: farby a okná stien, brány, stojky mostov, počet rúr, výstražné pásy na komínoch. V hre nie je logo firmy.
import * as THREE from 'three';
import { dymKomina } from '../../dym.js';
import { novy, kv, valec, naStene, hala, silo, most, rury } from './teplaren-kosice.js';
import { O, HALDA } from './udaje-zilina-areal.js';

const PI = Math.PI, A = 21 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 72710, KZ = 111200, OK = 0x2b363d, SI = 0xb4babb, SI2 = 0x838b8e, TM = 0x474d50, BET = 0xb3aea2, CE = 0xb23a2e, BI = 0xe4e1d8, HR = 0x8a5140, BA = [0xd9d6c8, 0xcfd2d0, 0xc9c1ae];
const P = (u, v) => [Math.round((18.7655 + (u * CA - v * SA) / KX) * 1e7), Math.round((49.2195 - (u * SA + v * CA) / KZ) * 1e7)];

/** komín: betónový driek, hore výstražné pásy, ochodze so svetlami; r0, r1 = polomer dole a hore */
function komin(q, x, z, h, r0, r1) {
  const { b } = q, r = (y) => r0 + (r1 - r0) * y / h, od = h * 0.55, n = 7; valec(b, x, z, -3, od, r(0), r(od), BET, 26); for (let i = 0; i < n; i++) { const a = od + (h - od) * i / n, c = od + (h - od) * (i + 1) / n; valec(b, x, z, a, c, r(a), r(c), i % 2 ? BI : CE, 26); } valec(b, x, z, h - 0.1, h, r1 * 0.85, r1 * 0.85, TM, 26, true);
  for (const y of [h * 0.35, h * 0.62, h * 0.95]) { valec(b, x, z, y, y + 0.35, r(y) + 1.1, r(y) + 1.1, TM, 26, true); for (let i = 0; i < 3; i++) q.lampy.push([x + Math.cos(i * 2.1) * (r(y) + 1.1), y + 1.2, z + Math.sin(i * 2.1) * (r(y) + 1.1)]); } b.rod([x + r0 + 0.3, 2, z], [x + r1 + 0.3, h - 1, z], 0.18, TM, 4);
}
/** hala na mnohouholníku: steny s pásom okien, plochá strecha so svetlíkmi */
function mnohouholnik(q, B, h, f, cs) {
  const { b } = q, R = new THREE.Shape(B.map(([x, z]) => new THREE.Vector2(x, -z))), g = new THREE.ShapeGeometry(R); g.rotateX(-PI / 2); b.geo(g.toNonIndexed(), parseInt(f, 16), new THREE.Matrix4().setPosition(0, h, 0)); let S = 0; B.forEach((p, i) => { const s = B[(i + 1) % B.length]; S += p[0] * s[1] - s[0] * p[1]; }); if (S < 0) B = [...B].reverse();
  B.forEach((p, i) => { const s = B[(i + 1) % B.length], L = Math.hypot(s[0] - p[0], s[1] - p[1]), nx = (s[1] - p[1]) / L, nz = -(s[0] - p[0]) / L, st = (t0, t1, y0, y1, c, d) => { const X = (t) => [p[0] + (s[0] - p[0]) * t + nx * d, p[1] + (s[1] - p[1]) * t + nz * d], a = X(t0), e = X(t1); b.quad([a[0], y0, a[1]], [a[0], y1, a[1]], [e[0], y1, e[1]], [e[0], y0, e[1]], c); }; st(0, 1, -3, h + 0.5, cs, 0); if (L < 8) return; st(0.5 / L, 1 - 0.5 / L, h - 2.2, h - 1.1, OK, 0.07); const n = Math.floor(L / 24); for (let j = 0; j < n; j++) { const t = (j + 0.5) / n; st(t - 2.2 / L, t + 2.2 / L, 0, 4.4, SI2, 0.1); if (j % 2 === 0) { const x = p[0] + (s[0] - p[0]) * t + nx * 0.4, z = p[1] + (s[1] - p[1]) * t + nz * 0.4; q.svetla.push([x, 5.4, z, Math.abs(nx) > 0.7 ? 0.4 : 0.8, Math.abs(nx) > 0.7 ? 0.8 : 0.4]); } } });
}
/** hromady uhlia podľa nameranej mriežky */
/* zem hry už má tvar haldy v hrubšej mriežke, preto je uhlie o 1,7 m vyššie, inak by cezeň presvitala tráva */
function halda(b, X, Z) { const { u, v, k, h } = HALDA, N = h.length - 1, Y = (j, i) => j < 1 || i < 1 || j >= N || i >= h[j].length - 1 ? -0.5 : Math.max(1.5 + 0.2 * Math.sin(i * 2.3 + j * 1.7), h[j][i] / 10 + 1.7); for (let j = 0; j < N; j++) for (let i = 0; i + 1 < h[j].length; i++) { const y = [Y(j, i), Y(j, i + 1), Y(j + 1, i + 1), Y(j + 1, i)], x = u + i * k - X, z = v + j * k - Z, c = (i * 5 + j * 3) % 4 ? 0x25262a : 0x292a2e; b.tri([x, y[0], z], [x, y[3], z + k], [x + k, y[2], z + k], c); b.tri([x, y[0], z], [x + k, y[2], z + k], [x + k, y[1], z], c); } }
/** prístrešok nad koľajou pri skládke: hrdzavá strecha na stĺpoch, na východe stena proti prachu */
function pristresok(q, x0, x1, z0, z1, h) { const { b } = q; b.quad([x0, h - 0.7, z0], [x0, h - 0.7, z1], [x1, h, z1], [x1, h, z0], HR); b.quad([x1, h - 0.3, z0], [x1, h - 0.3, z1], [x0, h - 1, z1], [x0, h - 1, z0], TM); kv(b, x1 - 0.2, x1, 2.5, h - 0.3, z0, z1, 0x9b8f80); for (let z = z0 + 0.4; z <= z1; z += 7.6) { b.box(x1 - 0.3, h / 2 - 1.5, z, 0.45, h + 2, 0.45, TM); b.rod([x1 - 0.3, h - 3, z], [x0 + 0.5, h - 1.1, z], 0.16, TM, 5); } for (let z = z0 + 6; z < z1; z += 18) q.svetla.push([(x0 + x1) / 2, h - 1.4, z, 1.3, 0.4]); }
/** balíky papiera uložené na voľnej ploche */
function baliky(b, x, z, nx, nz, ny) { for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const m = Math.max(1, ny - (i * 7 + j * 5) % 3); kv(b, x + i * 2.1, x + i * 2.1 + 1.95, -0.3, m * 1.2, z + j * 1.5, z + j * 1.5 + 1.4, BA[(i * 3 + j) % 3]); } }

const RUCNE = [
  (q, X, Z) => { const { b } = q; komin(q, -230.3 - X, -10.6 - Z, 192, 6.2, 3.9); komin(q, -243.4 - X, 57 - Z, 120.5, 4.6, 2.5); q.G.add(dymKomina(-230.3 - X, 191, -10.6 - Z, 3.3, 5, 30, 90));
    const g = new THREE.SphereGeometry(9, 26, 10, 0, 2 * PI, 0, PI / 2); b.geo(g, 0xc3d3d6, new THREE.Matrix4().makeScale(1, 0.75, 1).setPosition(-374.9 - X, 14.6, -40.6 - Z)); valec(b, -374.9 - X, -40.6 - Z, -3, 14.7, 9, 9, 0xb9c4c6, 28); for (const x of [-367, -357.8]) { valec(b, x - X, -29.5 - Z, -3, 9, 4, 4, 0xd5d8d4, 20); valec(b, x - X, -29.5 - Z, 9, 10, 4.1, 0.6, SI, 20, true); }
    most(b, [-212 - X, 21.4, 17.6 - Z], [-289 - X, 31.5, 18 - Z], 2, HR, 26); most(b, [-222 - X, 10.1, 97 - Z], [-300 - X, 28, 97 - Z], 1.8, 0xdfe2e0, 26); for (const v of [-20, 40, 110, 150]) q.lampy.push([-219.5 - X, 9, v - Z]); },
  (q, X, Z) => { const { b } = q; halda(b, X, Z); pristresok(q, -202.4 - X, -190.5 - X, 27 - Z, 95 - Z, 7.6); pristresok(q, -202 - X, -190 - X, 104 - Z, 190 - Z, 8.4);
    for (const [v0, v1, h, u0, u1] of [[11, 23, 15.3, -127, -116], [91, 112, 18.4, -126, -117]]) { kv(b, u0 - X, u1 - X, -3, h, v0 - Z, v1 - Z, 0xbdbab0); kv(b, u0 - 0.2 - X, u1 + 0.2 - X, h, h + 0.4, v0 - 0.2 - Z, v1 + 0.2 - Z, SI2); naStene(b, [u0 - X, u1 - X, v0 - Z, v1 - Z], 0, v0 + 1.5 - Z, v1 - 1.5 - Z, h - 3, h - 1.6, OK); }
    kv(b, -173 - X, -158 - X, -3, 10.8, 103 - Z, 111.5 - Z, 0xc7bda9); kv(b, -173.2 - X, -157.8 - X, 10.8, 11.2, 102.8 - Z, 111.7 - Z, SI2);
    most(b, [-127 - X, 12.7, 17.2 - Z], [-212 - X, 21.4, 17.6 - Z], 2, HR, 26); most(b, [-120 - X, 11.9, 23 - Z], [-120 - X, 11.9, 91 - Z], 1.7, 0xa9aba6); most(b, [-128 - X, 11.4, 28 - Z], [-128 - X, 11.4, 91 - Z], 1.9, HR); most(b, [-172 - X, 4.4, 97.5 - Z], [-126 - X, 14.2, 97.5 - Z], 1.6, 0x8fa3ad); most(b, [-158 - X, 7, 106.5 - Z], [-126 - X, 14.5, 106.5 - Z], 1.6, 0xb9c4c9); most(b, [-120 - X, 12.2, 113 - Z], [-141 - X, 13, 190 - Z], 2, 0xa9aba6, 16); for (const v of [40, 100, 160]) q.lampy.push([-187 - X, 9, v - Z]); },
  (q, X, Z) => { const { b } = q; valec(b, 53.2 - X, -162.8 - Z, -3, 11.7, 6.7, 6.7, 0xd2d5d1, 26); valec(b, 53.2 - X, -162.8 - Z, 11.7, 12.1, 6.8, 6.8, SI2, 26, true); },
  (q, X, Z) => { const { b } = q; silo(b, -14.8 - X, 116.5 - Z, 4.9, 26, 0xd8dbd8); silo(b, -14.6 - X, 127.3 - Z, 4.9, 26.5, 0xd8dbd8); silo(b, 0 - X, 125.8 - Z, 6, 29, 0xd8dbd8); },
  (q, X, Z) => { const { b } = q; silo(b, 50.8 - X, -18.3 - Z, 4.5, 21.9, 0xb9b5a8); silo(b, 88.2 - X, 34.2 - Z, 5, 25.4, 0xd8dbd8); // čistiaca nádrž s mostíkom
    valec(b, 197 - X, -149 - Z, -1, 1.2, 23, 23, 0xb9bcb6, 40); valec(b, 197 - X, -149 - Z, 0.2, 0.3, 22.4, 22.4, 0x7f9a83, 40, true); kv(b, 173.5 - X, 198 - X, 1.6, 1.9, -150 - Z, -148 - Z, 0x4f7f9c); b.rod([197 - X, -1, -149 - Z], [197 - X, 3, -149 - Z], 0.8, SI2, 10);
    kv(b, 124 - X, 243 - X, -1, 0.12, -22 - Z, 72 - Z, 0xc8c8c0); for (const [u, v, a, c, h] of [[142, -16, 8, 12, 3], [164, -17, 6, 9, 2], [184, -16, 6, 12, 3], [203, -16, 7, 8, 3], [168, 28, 6, 10, 3], [186, 56, 10, 6, 2], [150, 54, 9, 8, 3], [212, 30, 7, 7, 4], [220, 54, 8, 6, 2]]) baliky(b, u - X, v - Z, a, c, h); },
  () => {},
];
export const ZILINA_AREAL = O.map((D, i) => {
  const [a, e, c, d] = D.o, X = (a + e) / 2, Z = (c + d) / 2, K = D.k.map((k) => [k[0] - X, k[1] - X, k[2] - Z, k[3] - Z, k[4] / 10, k[5]]), M = D.m.map(([B, h, f]) => [B.map(([u, v]) => [u - X, v - Z]), h / 10, f]), R = (u0, u1, v0, v1) => [u0 - X, u1 - X, v0 - Z, v1 - Z];
  const pol = M.map(([B]) => [Math.min(...B.map((p) => p[0])), Math.max(...B.map((p) => p[0])), Math.min(...B.map((p) => p[1])), Math.max(...B.map((p) => p[1]))]), viac = [[R(-236, -224, -17, -4), R(-248, -239, 52, 62), R(-384, -366, -50, -31)], [R(-190, -112, 27, 200), R(-127, -116, 11, 23)], [R(46.5, 60, -169, -156)], [R(-20, 6, 111, 132)], [R(46, 55, -23, -14), R(83, 93, 29, 39), R(174, 220, -172, -126), R(124, 243, -22, 72)], []][i];
  return { nazov: D.n, druh: i < 2 ? 'tepláreň' : 'priemyselný areál', p: P(X, Z), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: [13000, 3500, 5000, 5000, 5000, 3000][i], stred: [0, 0], obrys: [[a - X + (i ? 0 : 1), c - Z], [e - X - (i ? 0 : 14), c - Z], [e - X - (i ? 0 : 14), d - Z], [a - X + (i ? 0 : 1), d - Z]], skryte: D.s.map((q) => [q[0] - X, q[1] - Z]),
    casti: K.map((k) => k.slice(0, 4)).concat(pol, viac), stropy: i === 1 ? [[...R(-202.4, -190.5, 27, 95), 6.6], [...R(-202, -190, 104, 190), 7.4]] : [],
    postav() { const q = novy(); for (const k of K) hala(q, k, K); M.forEach(([B, h, f], j) => mnohouholnik(q, B, h, f, [0xc9c8bf, 0xb7bab8][j % 2])); for (const [u0, v0, u1, v1, h] of D.p) rury(q.b, [[u0 - X, v0 - Z], [u1 - X, v1 - Z]], h / 10, 3); RUCNE[i](q, X, Z); return q; } };
});
