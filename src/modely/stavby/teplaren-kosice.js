// Tepláreň Košice (TEKO): kotolňa, strojovňa, plynové motory, dva komíny s výstražnými pásmi, silá, skládka uhlia s pásovým mostom a podzemný zásobník, do ktorého sa uhlie sype z vozňov.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0) a leteckej snímky z roku 2019 (© GKÚ Bratislava, NLC, CC BY 4.0), vyrába ich tools/teplaren-kosice.py do udaje-teplaren-kosice.js.
// Odhad: farby a okná stien, brány, stojky mostov, počet rúr, počet pásov na komínoch. V hre nie je logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { NM, O, HALDA } from './udaje-teplaren-kosice.js';

const PI = Math.PI, A = -11.3 * PI / 180, CA = Math.cos(A), SA = Math.sin(A), KX = 73482, KZ = 111200, OK = 0x2b363d, SI = 0xb4babb, SI2 = 0x838b8e, TM = 0x474d50, BET = 0xb3aea2, CE = 0xb23a2e, BI = 0xe4e1d8, RUR = 0xc2c7c7, MOD = 0x5f93b3;
const P = (u, v) => [Math.round((21.2722 + (u * CA - v * SA) / KX) * 1e7), Math.round((48.6970 - (u * SA + v * CA) / KZ) * 1e7)];
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] });
const kv = (b, x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
const valec = (b, x, z, y0, y1, r0, r1, c, n = 20, dno = false) => b.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, n, 1, !dno), c, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
const STENY = [0xcfc8b8, 0xbdbab0, 0xc7bda9, 0xaeb3b3];
/** zvislý obdĺžnik na stene kvádra: i = 0 západ, 1 východ, 2 sever, 3 juh; a, c = rozsah pozdĺž steny */
const naStene = (b, k, i, a, c, y0, y1, col, d = 0.07) => { const x = i ? k[1] + d : k[0] - d, z = i === 2 ? k[2] - d : k[3] + d; if (i === 0) b.quad([x, y0, a], [x, y0, c], [x, y1, c], [x, y1, a], col); else if (i === 1) b.quad([x, y0, c], [x, y0, a], [x, y1, a], [x, y1, c], col); else if (i === 2) b.quad([c, y0, z], [a, y0, z], [a, y1, z], [c, y1, z], col); else b.quad([a, y0, z], [c, y0, z], [c, y1, z], [a, y1, z], col); };
/** od akej výšky je stena i voľná (vedľa nej môže stáť iný kváder) */
const kryje = (K, k, i) => { let y = 0; const L = i < 2 ? k[3] - k[2] : k[1] - k[0]; for (const q of K) { if (q === k) continue; const d = [Math.abs(q[1] - k[0]), Math.abs(q[0] - k[1]), Math.abs(q[3] - k[2]), Math.abs(q[2] - k[3])][i], s = i < 2 ? Math.min(q[3], k[3]) - Math.max(q[2], k[2]) : Math.min(q[1], k[1]) - Math.max(q[0], k[0]); if (d < 3 && s > L * 0.35) y = Math.max(y, q[4]); } return y; };

function hala(q, k, K) {
  const { b, svetla } = q, [x0, x1, z0, z1, h, f] = k, S = Math.min(x1 - x0, z1 - z0), r = parseInt(f, 16), c = STENY[Math.abs(x0 * 7 + z0 * 3 | 0) % 4]; kv(b, x0, x1, -3, h - 0.05, z0, z1, h > 36 ? 0xc4b8a6 : c);
  if (S > 6) { kv(b, x0 + 0.3, x1 - 0.3, h - 0.1, h + 0.05, z0 + 0.3, z1 - 0.3, r); for (const [a, e, t, u] of [[x0, x1, z0, z0 + 0.3], [x0, x1, z1 - 0.3, z1], [x0, x0 + 0.3, z0, z1], [x1 - 0.3, x1, z0, z1]]) kv(b, a, e, h - 0.05, h + 0.4, t, u, SI2); } else kv(b, x0, x1, h - 0.05, h + 0.05, z0, z1, r);
  if (S < 5 || h < 5) return;
  for (let i = 0; i < 4; i++) {
    const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 7 || h - od < 3) continue;
    if (h > 18 && L > 14) { const n = Math.round(L / 6), kr = L / n; for (let s = 0; s < n; s++) if (s % 2 === 0 || h < 36) naStene(b, k, i, a + s * kr + 1.4, a + (s + 1) * kr - 1.4, Math.max(od + 0.8, h > 36 ? h * 0.3 : 3), h - 3, OK); for (let y = Math.max(od, 6) + 5; y < h - 3; y += 6) naStene(b, k, i, a, e, y, y + 0.9, c, 0.12); } // zvislé okná kotolne a strojovne prerušené parapetmi
    else { naStene(b, k, i, a + 0.8, e - 0.8, h - 2, h - 0.9, OK); if (h > 9 && od < 1) naStene(b, k, i, a + 0.8, e - 0.8, 2.2, 3.6, OK); }
    if (od < 0.5 && L > 14) { naStene(b, k, i, a + L / 3, a + L / 3 + 4, 0, 4.4, SI2, 0.15); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, 5.4, (z0 + z1) / 2, 0.4, 0.8] : [(x0 + x1) / 2, 5.4, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]); }
  }
}
/** komín: betónový driek, hore červeno-biele pásy, dve ochodze */
function komin(q, x, z, h) { const { b } = q, r = (y) => 4.6 - 2 * y / h; valec(b, x, z, -3, h * 0.58, r(0), r(h * 0.58), BET, 24); for (let i = 0; i < 6; i++) { const y0 = h * (0.58 + i * 0.07), y1 = h * (0.58 + (i + 1) * 0.07); valec(b, x, z, y0, y1, r(y0), r(y1), i % 2 ? CE : BI, 24); } valec(b, x, z, h - 0.1, h, 2.6, 2.6, TM, 24, true); for (const y of [h * 0.56, h * 0.94]) { valec(b, x, z, y, y + 0.35, r(y) + 1, r(y) + 1, TM, 24, true); for (let i = 0; i < 3; i++) q.lampy.push([x + Math.cos(i * 2.1) * (r(y) + 1), y + 1.2, z + Math.sin(i * 2.1) * (r(y) + 1)]); } b.rod([x + 4.9, 2, z], [x + 3, h - 1, z], 0.18, TM, 4); }
/** okrúhle silo s kužeľom, plošinou a rebríkom */
function silo(b, x, z, r, h, c) { valec(b, x, z, -3, h * 0.86, r, r, c, 28); valec(b, x, z, h * 0.86, h, r + 0.2, r * 0.28, SI, 28, true); for (let i = 1; i < 5; i++) valec(b, x, z, h * 0.17 * i, h * 0.17 * i + 0.25, r + 0.08, r + 0.08, SI2, 28); b.rod([x + r + 0.4, 0, z], [x + r + 0.4, h * 0.88, z], 0.16, TM, 4); }
/** krytý pásový most z A do B na dvojiciach stojok, w = polovica šírky */
function most(b, a, c, w, col, krok = 18) { const dx = c[0] - a[0], dz = c[2] - a[2], L = Math.hypot(dx, dz), nx = -dz / L * w, nz = dx / L * w, V = (p, s, h) => [p[0] + nx * s, p[1] + h, p[2] + nz * s]; b.quad(V(a, -1, 0), V(a, 1, 0), V(c, 1, 0), V(c, -1, 0), SI); b.quad(V(a, 1, -3), V(a, -1, -3), V(c, -1, -3), V(c, 1, -3), TM); b.quad(V(a, 1, -3), V(c, 1, -3), V(c, 1, 0), V(a, 1, 0), col); b.quad(V(c, -1, -3), V(a, -1, -3), V(a, -1, 0), V(c, -1, 0), col); for (const [p, s] of [[a, 1], [c, -1]]) { const Q = [V(p, 1, -3), V(p, 1, 0), V(p, -1, 0), V(p, -1, -3)]; if (s < 0) Q.reverse(); b.quad(...Q, col); }
  for (const s of [1.03, -1.03]) { const Q = [V(a, s, -1.7), V(c, s, -1.7), V(c, s, -0.8), V(a, s, -0.8)]; if (s < 0) Q.reverse(); b.quad(...Q, OK); } const n = Math.max(1, Math.round(L / krok)); for (let i = 0; i <= n; i++) { const t = Math.min(0.985, Math.max(0.015, i / n)), x = a[0] + dx * t, y = a[1] + (c[1] - a[1]) * t - 3, z = a[2] + dz * t; for (const s of [-0.9, 0.9]) b.rod([x + nx * s * 1.25, -2, z + nz * s * 1.25], [x + nx * s, y, z + nz * s], 0.28, SI2, 5); b.rod([x + nx, y * 0.5, z + nz], [x - nx, y * 0.5, z - nz], 0.16, SI2, 4); } }
/** rad rúr na nízkych stojkách: body [x, z], výška */
function rury(b, B, h, n = 3) { for (let i = 1; i < B.length; i++) { const [x0, z0] = B[i - 1], [x1, z1] = B[i], L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L; for (let j = 0; j < n; j++) { const s = (j - (n - 1) / 2) * 1.1; b.rod([x0 - c * s, h, z0 + a * s], [x1 - c * s, h, z1 + a * s], 0.42, j ? RUR : 0xa9b0b1, 8); } for (let t = 4; t < L; t += 14) for (const s of [-1, 1]) b.rod([x0 + a * t - c * s * n * 0.6, -1.5, z0 + c * t + a * s * n * 0.6], [x0 + a * t - c * s * n * 0.6, h - 0.4, z0 + c * t + a * s * n * 0.6], 0.16, SI2, 5); } }
/** hromada uhlia podľa nameranej mriežky, medzi hromadami je plocha pokrytá uhoľným prachom */
function halda(b, Z) { const { u, v, k, h } = HALDA, N = h.length - 1, Y = (j, i) => j < 1 || i < 1 || j >= N || i >= h[j].length - 1 ? -0.5 : Math.max(1.9 + 0.25 * Math.sin(i * 2.3 + j * 1.7), h[j][i] / 10); for (let j = 0; j < N; j++) for (let i = 0; i + 1 < h[j].length; i++) { const y = [Y(j, i), Y(j, i + 1), Y(j + 1, i + 1), Y(j + 1, i)], x = u + i * k, z = v + j * k - Z, c = (i * 5 + j * 3) % 4 ? 0x25262a : 0x2d2e32; b.tri([x, y[0], z], [x, y[3], z + k], [x + k, y[2], z + k], c); b.tri([x, y[0], z], [x + k, y[2], z + k], [x + k, y[1], z], c); } }

const RUCNE = [
  (q, Z) => { const { b } = q; komin(q, -10.3, -120.7 - Z, 101); komin(q, -16, -23.3 - Z, 99.6); silo(b, -32.8, -126.8 - Z, 7, 31.8, 0xb9b5a8); silo(b, -34.8, -77 - Z, 8, 21.8, 0xc9c6ba);
    rury(b, [[-12, -168 - Z], [-12, -127 - Z]], 15, 2); rury(b, [[-13, -95 - Z], [-13, -32 - Z]], 14, 2); rury(b, [[-13, -95 - Z], [28, -95 - Z]], 14, 2); rury(b, [[-12, -168 - Z], [4, -168 - Z]], 15, 2); // dymovody ku komínom
    q.G.add(dymKomina(-16, 100, -23.3 - Z, 2.4, 4, 26, 70)); for (const v of [-150, -100, -45, 0]) q.lampy.push([101, 9, v - Z]); },
  (q, Z) => { const { b, svetla } = q, x0 = -62.3, x1 = -47.5, z0 = 78 - Z, z1 = 156 - Z, h = 12.8; // zásobník: na čelách ostáva otvor pre koľaj
    kv(b, x0, x1, h - 0.4, h, z0, z1, 0x77756e); kv(b, x0, x0 + 0.3, 7, h - 0.4, z0, z1, STENY[3]); kv(b, x1 - 0.3, x1, -3, h - 0.4, z0, z1, STENY[3]); for (let z = z0; z <= z1 + 0.1; z += 13) for (const x of [x0 + 0.3, x1 - 0.5]) b.box(x, h / 2 - 1.5, z, 0.5, h + 2, 0.5, TM); for (const z of [z0, z1]) kv(b, x0, x1, 8.6, h - 0.4, z - 0.15, z + 0.15, STENY[3]); naStene(b, [x0, x1, z0, z1], 1, z0 + 2, z1 - 2, h - 3.4, h - 1.6, OK); for (let z = z0 + 8; z < z1; z += 20) svetla.push([(x0 + x1) / 2, h - 0.9, z, 1.4, 0.4]);
    kv(b, -52.5, -46.2, 6.1, 6.5, 158 - Z, 240 - Z, MOD); kv(b, -46.5, -46.2, -2, 6.1, 158 - Z, 240 - Z, SI2); for (let z = 158 - Z; z <= 240.1 - Z; z += 8.2) b.box(-52.1, 2, z, 0.3, 8.2, 0.3, TM); // prístrešok s modrou strechou
    most(b, [36.6, 11.9, 78 - Z], [41.4, 11.9, 271 - Z], 2.9, 0xa9aba6); most(b, [-46, 8.5, 77 - Z], [36, 14, 77 - Z], 1.8, 0xa9aba6); most(b, [36, 14.5, 77 - Z], [67.5, 17.5, 77 - Z], 2, 0xa9aba6); kv(b, 33, 41, -3, 18, 72 - Z, 81 - Z, STENY[1]); kv(b, 32.8, 41.2, 18, 18.4, 71.8 - Z, 81.2 - Z, SI2); kv(b, 64, 72, -3, 18.6, 73 - Z, 81 - Z, STENY[1]); kv(b, 63.8, 72.2, 18.6, 19, 72.8 - Z, 81.2 - Z, SI2); most(b, [67.8, 17.5, 73 - Z], [67.2, 20.5, 38 - Z], 2, 0xa9aba6); halda(b, Z); for (const v of [100, 160, 220]) q.lampy.push([44.6, 9, v - Z]); },
];
export const TEPLAREN_KOSICE = O.map((D, i) => {
  const [a, c] = D.v, Z = (a + c) / 2, K = D.k.map((k) => [k[0], k[1], k[2] - Z, k[3] - Z, k[4] / 10, k[5]]);
  return { nazov: i ? 'Tepláreň Košice, uhlie' : 'Tepláreň Košice', druh: 'tepláreň', p: P(0, Z), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: i ? 3500 : 7000, stred: [0, 0], obrys: i ? [[-46, a - Z], [116, a - Z], [116, c - Z], [-46, c - Z]] : [[-47, a - Z], [116, a - Z], [116, c - Z], [-47, c - Z]], skryte: D.s.map((q) => [q[0], q[1] - Z]),
    casti: K.map((k) => k.slice(0, 4)).concat(i ? [[-46, 30, 88 - Z, 298 - Z]] : [[-39, -26, -134 - Z, -120 - Z], [-42, -27, -85 - Z, -69 - Z], [-14, -6, -125 - Z, -117 - Z], [-20, -12, -28 - Z, -19 - Z]]), stropy: i ? [[-62.3, -47.5, 78 - Z, 156 - Z, 12.4]] : [],
    postav() { const q = novy(); for (const k of K) hala(q, k, K); RUCNE[i](q, Z); return q; } };
});
/** pomocné kresby pre ďalšie závody (zilina-areal.js) */
export { novy, kv, valec, naStene, hala, silo, most, rury };
