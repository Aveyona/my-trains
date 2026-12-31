// Pôdorys vozidiel: prekrývajú sa dve autá, stojí auto na vozovke? Spoločné pre premávku, parkoviská aj auto hráča.
import { DRUHY } from './vozidla.js';

/** polovica šírky vozidla druhu k v metroch */
const SIR = { 2: 1, 3: 1.25, 4: 1.27, 9: 1.25, 10: 1.27, 11: 0.4, 12: 1.05, 13: 1, 14: 1.25, 16: 0.35, 17: 1.25, 18: 1.25, 19: 1.25, 21: 1, 22: 1.3 };
export const polSirky = (k) => SIR[k] || 0.92;
/** ako hlboko sú dva pôdorysy v sebe (m); záporné = medzera medzi nimi. P, Q = { x, z, a, k } */
export function hlbka(P, Q) {
  const dx = Q.x - P.x, dz = Q.z - P.z, l = DRUHY[P.k].l / 2, m = DRUHY[Q.k].l / 2, w = polSirky(P.k), q = polSirky(Q.k); let o = 1e9; if (dx * dx + dz * dz > (l + m + 3) ** 2) return -1e9;
  const c = Math.abs(Math.cos(P.a - Q.a)), s = Math.abs(Math.sin(P.a - Q.a)); for (const [a, r, t, r2, t2] of [[P.a, l, w, m, q], [Q.a, m, q, l, w]]) { const S = Math.sin(a), C = Math.cos(a); o = Math.min(o, r + r2 * c + t2 * s - Math.abs(dx * S + dz * C), t + r2 * s + t2 * c - Math.abs(dx * C - dz * S)); } return o;
}
/** vzdialenosť úsečky od obdĺžnika so stredom v počiatku a polovicami strán w, l */
function odObdlznika(x0, z0, x1, z1, w, l) {
  let a = 0, b = 1; const dx = x1 - x0, dz = z1 - z0; for (const [p, d, m] of [[x0, dx, w], [z0, dz, l]]) { if (Math.abs(d) < 1e-9) { if (Math.abs(p) > m) b = -1; continue; } const u = (-m - p) / d, v = (m - p) / d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } if (a <= b) return 0;
  const k = (x, z) => Math.hypot(Math.max(0, Math.abs(x) - w), Math.max(0, Math.abs(z) - l)); let D = Math.min(k(x0, z0), k(x1, z1)); const L = dx * dx + dz * dz || 1e-9; for (const i of [-w, w]) for (const j of [-l, l]) { const t = Math.max(0, Math.min(1, ((i - x0) * dx + (j - z0) * dz) / L)); D = Math.min(D, Math.hypot(x0 + dx * t - i, z0 + dz * t - j)); } return D;
}
/** zasahuje pôdorys zaparkovaného auta do vozovky z mapy (aj príjazdovej a poľnej)? null = mapa tu ešte nie je. l, w = polovica dĺžky a šírky, r = voľný okraj */
export function naVozovke(world, x, z, a, l = 2.35, w = 0.95, r = 0.15) {
  const T = world && world.land && world.land.t; if (!T || world.cestaMapa(x, z) === null) return null; const s = Math.sin(a), c = Math.cos(a), G = T.v.get('14/' + Math.floor(T.tx(x, 14)) + '/' + Math.floor(T.ty(z, 14))).data.sietC, bol = new Set();
  for (const e of [-l, 0, l]) for (const q of G.get(Math.floor((x + s * e) / 25) + ',' + Math.floor((z + c * e) / 25)) || []) { if (bol.has(q)) continue; bol.add(q); const X = q[0] - x, Z = q[1] - z, U = q[2] - x, V = q[3] - z; if (odObdlznika(X * c - Z * s, X * s + Z * c, U * c - V * s, U * s + V * c, w, l) < q[4] + r) return true; } return false;
}
/** kde sa mosty spájajú alebo na most siaha terén susedného nájazdu, leží nad sebou viac nakreslených plôch: koleso má stáť na najvyššej z nich, ak je do 1,3 m nad výškou y (vyššie je už iná cesta) */
export function naVrchu(land, x, z, y) {
  const P = land.mosty.pri(x, z); if (!P.length) return y; let n = y; const t = land.y(x, z, null); if (t !== null && t > n && t < y + 1.3) n = t;
  for (const M of P) { if (M.w < 4 || !M.V || !(M.Yk || M.Y) || x < M.x0 || x > M.x1 || z < M.z0 || z > M.z1) continue; const e = land.mosty.bod(M, x, z), h = e[1] + 0.03; if (h > n && h < y + 1.3 && e[0] < M.w / 2 + 0.4 && e[2] > -0.8 && e[2] < M.L + 0.8) n = h; } return n;
}
