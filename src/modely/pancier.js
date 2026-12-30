// Spoločné časti pancierového vlaku Hurban (Zvolen 1944): plechy, nity, zvary, čečina, strieľne a nárazníky.
// Rozmery sú podľa návrhu, ktorý majiteľ schválil 30. 12. 2026. Výkresy sa nezachovali, preto sú rozmery vozňov a tvar panciera odhad.
import * as THREE from 'three';

export const ZK = 0x636b49, ZT = 0x545b3e, ZS = 0x727a56, RAM = 0x3f4430, OB = 0x31352a, CI = 0x23241f, CIE = 0x141411, ZEL = 0x55595b;
export const PMAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.08, side: THREE.DoubleSide });
const nah = (n) => { const x = Math.sin(n * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };

/** hranol pozdĺž osi z: P = body prierezu [x, y] proti smeru hodín pri pohľade zozadu (+z); P1 = iný prierez na druhom konci */
export function profil(b, z0, z1, P, col, P1 = P, cela = 3) {
  const n = P.length; for (let i = 0; i < n; i++) { const j = (i + 1) % n; b.quad([...P[i], z1], [...P1[i], z0], [...P1[j], z0], [...P[j], z1], Array.isArray(col) ? col[i] : col); }
  const c = Array.isArray(col) ? col[n] : col; for (let i = 1; i < n - 1; i++) { if (cela & 1) b.tri([...P[0], z1], [...P[i], z1], [...P[i + 1], z1], c); if (cela & 2) b.tri([...P1[0], z0], [...P1[i + 1], z0], [...P1[i], z0], c); } return b;
}
/** rad nitov na boku x = s · X (s = ±1) vo výške y */
export function nity(b, X, y, z0, z1, k = 0.18, col = 0x3a3f2c) { const n = Math.max(1, Math.round(Math.abs(z1 - z0) / k)); for (const s of [-1, 1]) for (let i = 0; i <= n; i++) b.box(s * (X + 0.004), y, z0 + (z1 - z0) * i / n, 0.014, 0.026, 0.026, col); }
/** rad nitov na čele z; e = smer von */
export function nityC(b, z, e, y, x0, x1, k = 0.18, col = 0x3a3f2c) { const n = Math.max(1, Math.round(Math.abs(x1 - x0) / k)); for (let i = 0; i <= n; i++) b.box(x0 + (x1 - x0) * i / n, y, z + e * 0.004, 0.026, 0.026, 0.014, col); }
/** zvislý styk plechov na oboch bokoch */
export function styk(b, X, z, y0, y1) { for (const s of [-1, 1]) b.box(s * (X + 0.003), (y0 + y1) / 2, z, 0.012, y1 - y0, 0.07, 0x545b41).box(s * (X + 0.008), (y0 + y1) / 2, z, 0.012, y1 - y0, 0.012, 0x353a29); }
const IHL = [0x3b5e2b, 0x4a7034, 0x335226, 0x587f3a];
/** kopa čečiny okolo bodu; n vetvičiek, r rozptyl, s = od, aby bola každá kopa iná */
export function cecina(b, x, y, z, n = 6, r = 0.4, s = 1) {
  for (let i = 0; i < n; i++) {
    const k = s * 31 + i * 7, a = nah(k) * 6.283, l = 0.3 + nah(k + 1) * 0.3, up = 0.12 + nah(k + 2) * 0.5, B = [x + (nah(k + 3) - 0.5) * 2 * r * 0.6, y - 0.02, z + (nah(k + 4) - 0.5) * 2 * r], d = [Math.cos(a) * Math.cos(up), Math.sin(up), Math.sin(a) * Math.cos(up)], E = B.map((q, j) => q + d[j] * l), w = [-Math.sin(a), 0, Math.cos(a)], c = IHL[Math.floor(nah(k + 5) * 4)]; b.rod(B, E, 0.007, 0x3b3322, 4);
    for (let t = 1; t < 8; t++) { const q = t / 7, m = 0.19 * (1.2 - q), P = B.map((v, j) => v + (E[j] - v) * q), h = B.map((v, j) => v + (E[j] - v) * Math.min(1, q + 0.13)); for (const e of [-1, 1]) b.tri(P, h, P.map((v, j) => v + w[j] * e * m + d[j] * m * 0.55 - (j === 1 ? 0.02 : 0)), t % 3 ? c : IHL[(i + t) % 4]); }
  }
  return b;
}
/** nárazník, hák a hadica na čele; z = čelník, e = smer von */
export function narazniky(b, z, e, y = 1.05, l = 0.45) {
  for (const s of [-1, 1]) b.rod([s * 0.87, y, z], [s * 0.87, y, z + e * 0.27], 0.1, CI, 14).rod([s * 0.87, y, z + e * 0.2], [s * 0.87, y, z + e * (l - 0.03)], 0.065, 0x6d6f6c, 12).rod([s * 0.87, y, z + e * (l - 0.045)], [s * 0.87, y, z + e * l], s > 0 ? 0.21 : 0.212, 0x2b2c28, 22).box(s * 0.87, y, z + e * 0.02, 0.34, 0.34, 0.03, CI);
  b.box(0, y, z + e * 0.12, 0.05, 0.09, 0.24, 0x33342f).box(0, y + 0.06, z + e * 0.25, 0.05, 0.13, 0.05, 0x33342f).box(0, y, z + e * 0.02, 0.3, 0.26, 0.03, CI); for (const s of [-1, 1]) b.rod([s * 0.035, y - 0.03, z + e * 0.14], [s * 0.05, y - 0.42, z + e * 0.12], 0.016, 0x33342f, 6); b.rod([-0.05, y - 0.42, z + e * 0.12], [0.05, y - 0.42, z + e * 0.12], 0.02, 0x33342f, 6);
  const H = [[0.42, y - 0.1, 0.02], [0.42, y - 0.16, 0.14], [0.42, y - 0.4, 0.17], [0.4, y - 0.52, 0.1]]; for (let i = 1; i < 4; i++) b.rod([H[i - 1][0], H[i - 1][1], z + e * H[i - 1][2]], [H[i][0], H[i][1], z + e * H[i][2]], 0.026, CIE, 8);
}
/** strieľňa v boku x = s · X: zapustený plech, otvor, plechová strieška a hlaveň guľometu */
export function strielna(b, s, X, y, z, hl = 0.3) {
  const x = s * (X + 0.012), v = s * (X + 0.05), A = [[-0.33, -0.3], [0.33, -0.3], [0.33, 0.3], [-0.33, 0.3]], C = [[-0.12, -0.12], [0.12, -0.12], [0.12, 0.12], [-0.12, 0.12]], F = [ZS, ZT, 0x494d31, ZT];
  b.box(x, y, z, 0.03, 0.66, 0.72, ZT); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad([v, y + A[i][1], z + A[i][0]], [v, y + A[j][1], z + A[j][0]], [s * (X + 0.028), y + C[j][1], z + C[j][0]], [s * (X + 0.028), y + C[i][1], z + C[i][0]], F[i]); }
  b.box(s * (X + 0.026), y, z, 0.006, 0.24, 0.24, 0x0f0f0d).box(s * (X + 0.07), y + 0.37, z, 0.14, 0.02, 0.86, 0x33361f); if (hl) b.rod([s * X, y, z], [s * (X + hl), y - 0.02, z], 0.024, CIE, 10).rod([s * (X + hl), y - 0.02, z], [s * (X + hl + 0.03), y - 0.02, z], 0.031, CIE, 10); return b;
}
/** koleso so špicami okolo osi x v bode (x, y, z); r polomer, s strana */
export function koleso(b, x, y, z, r, s, spic = 10, prot = 0) {
  const T = 28; b.geo(new THREE.CylinderGeometry(r, r, 0.12, T, 1, true).rotateZ(Math.PI / 2), 0x8f8c88, new THREE.Matrix4().makeTranslation(x, y, z)).geo(new THREE.CylinderGeometry(r + 0.028, r + 0.028, 0.03, T).rotateZ(Math.PI / 2), 0x6d6a66, new THREE.Matrix4().makeTranslation(x - s * 0.072, y, z));
  b.geo(new THREE.RingGeometry(r * 0.82, r, T).rotateY(s * Math.PI / 2), 0x33312d, new THREE.Matrix4().makeTranslation(x + s * 0.061, y, z)).geo(new THREE.CylinderGeometry(r * 0.83, r * 0.83, 0.1, T, 1, true).rotateZ(Math.PI / 2), 0x2b2a27, new THREE.Matrix4().makeTranslation(x, y, z)).rod([x - 0.06, y, z], [x + s * 0.075, y, z], r * 0.2, 0x3f3c36, 16);
  for (let i = 0; i < spic; i++) { const a = i * Math.PI * 2 / spic, c = Math.cos(a), q = Math.sin(a); b.rod([x + s * 0.01, y + c * r * 0.16, z + q * r * 0.16], [x + s * 0.01, y + c * r * 0.84, z + q * r * 0.84], 0.028, 0x3f3c36, 6); }
  if (prot) for (let i = -3; i <= 3; i++) { const a = Math.PI + i * 0.16; b.box(x + s * 0.02, y + Math.cos(a) * r * 0.68, z + Math.sin(a) * r * 0.68, 0.07, r * 0.26, r * 0.2, 0x35332e, 0, a); } return b;
}
