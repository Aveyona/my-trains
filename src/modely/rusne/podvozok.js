// Dvojnápravový podvozok Škoda: rám, pružiny, tlmiče, kolesá. Rázvor sa dá zadať, preto ho používa viac rušňov.
import * as THREE from 'three';
import { Builder } from '../../build.js';

/** farba = rám podvozku, R = polovica rázvoru v metroch */
export function podvozok(farba = 0x4a4f52, R = 1.6) {
    const B = new THREE.Group(), f = new Builder(), F = farba;
    for (const s of [-1, 1]) {
      f.box(s * 1.05, 0.78, 0, 0.16, 0.24, 4.3, F).box(s * 1.05, 0.56, 0, 0.2, 0.3, 1.1, F);
      for (const z of [-R, R]) { f.box(s * 1.08, 0.625, z, 0.26, 0.34, 0.44, 0x33373a).rod([s * 1.18, 0.625, z], [s * 1.24, 0.625, z], 0.13, 0x9ea3a4, 14); for (const k of [-0.4, 0.4]) for (let i = 0; i < 4; i++) f.rod([s * 1.12, 0.66 + i * 0.075, z + k], [s * 1.12, 0.7 + i * 0.075, z + k], 0.085, i % 2 ? 0x7d8386 : 0x5b6063, 10); }
      for (const k of [-0.22, 0.22]) for (let i = 0; i < 6; i++) f.rod([s * 1.16, 0.32 + i * 0.09, k], [s * 1.16, 0.37 + i * 0.09, k], 0.13, i % 2 ? 0x8a9092 : 0x666c6e, 12);
      f.box(s * 1.12, 0.27, 0, 0.32, 0.06, 0.8, F);
      // tlmiče, brzdové valce, pieskovače, hadice
      for (const k of [-1, 1]) { f.rod([s * 1.24, 0.98, k * 0.62], [s * 1.24, 0.42, k * 0.5], 0.032, 0x2b2f31, 9).rod([s * 1.24, 0.72, k * 0.565], [s * 1.24, 0.4, k * 0.497], 0.045, 0x7a8184, 10); f.rod([s * 1.22, 0.93, k * 1.15], [s * 1.22, 0.93, k * 0.78], 0.09, 0x3a3f42, 12).rod([s * 1.22, 0.93, k * 1.15], [s * 1.18, 0.72, k * 1.28], 0.025, 0x9ea3a4, 6); f.box(s * 1.1, 0.78, k * 2.2, 0.2, 0.36, 0.22, 0x33383b).rod([s * 1.06, 0.62, k * 2.22], [s * 0.86, 0.12, k * 2.32], 0.022, 0x1f2224, 6); f.box(s * 0.86, 0.6, k * 2.27, 0.1, 0.26, 0.08, 0x5a4a3c); let p = null; for (let i = 0; i <= 7; i++) { const t = i / 7, q = [s * 1.27, 0.98 - Math.sin(t * 3.14) * 0.3, k * (0.95 + t * 0.95)]; if (p) f.rod(p, q, 0.016, 0x151718, 5); p = q; } }
      f.box(s * 1.2, 0.8, 0, 0.05, 0.1, 0.34, 0xd8dad6);
    }
    f.box(0, 0.72, 0, 2.0, 0.3, 0.8, 0x2b2f31).box(0, 0.62, -0.95, 1.1, 0.6, 0.7, 0x33383a).box(0, 0.62, 0.95, 1.1, 0.6, 0.7, 0x33383a);
    const fm = new THREE.Mesh(f.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.2 })); fm.castShadow = true; B.add(fm);
    // plné kolesá so svetlou obručou a brzdovými kotúčmi
    return kolesa(B, R);
}
/** dve dvojkolesia do podvozku B; r = polomer kolesa */
function kolesa(B, R, r = 0.625) {
    const W = new Builder(); for (const s of [-1, 1]) { W.rod([s * 0.69, 0, 0], [s * 0.82, 0, 0], 0.625, 0x8d8983, 36).rod([s * 0.675, 0, 0], [s * 0.69, 0, 0], 0.655, 0x9a9da0, 36).rod([s * 0.82, 0, 0], [s * 0.826, 0, 0], 0.61, 0xcfd1cd, 36).rod([s * 0.826, 0, 0], [s * 0.83, 0, 0], 0.545, 0x4b4744, 32).rod([s * 0.83, 0, 0], [s * 0.842, 0, 0], 0.4, 0x67625d, 28).rod([s * 0.842, 0, 0], [s * 0.846, 0, 0], 0.3, 0x55504c, 24).rod([s * 0.842, 0, 0], [s * 0.88, 0, 0], 0.16, 0x7a756f, 16); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; W.rod([s * 0.842, Math.cos(a) * 0.35, Math.sin(a) * 0.35], [s * 0.856, Math.cos(a) * 0.35, Math.sin(a) * 0.35], 0.024, 0x9a958e, 6); } } W.rod([-0.7, 0, 0], [0.7, 0, 0], 0.1, 0x4a4541, 10);
    const wg = W.build(), wm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.45 });
    B.userData.wheels = [-R, R].map((z) => { const m = new THREE.Mesh(wg, wm); m.position.set(0, r, z); m.scale.set(1, r / 0.625, r / 0.625); m.castShadow = true; B.add(m); return m; }); return B;
}
/** podvozok turčianskych rušňov 735 a 736: rázvor 2,4 m, kolesá 1 m, zvarený rám znížený v strede, pružiny a tlmiče pri nápravách */
export function podvozokM(farba = 0x7d8180, R = 1.2) {
  const B = new THREE.Group(), f = new Builder(), F = farba, TM = 0x2b2f31;
  for (const s of [-1, 1]) { const x = s * 1.05;
    f.box(x, 0.5, 0, 0.18, 0.34, 1.3, F).box(x, 0.9, 0, 0.16, 0.1, 3.3, F).box(x, 0.77, 0, 0.12, 0.22, 1.2, F); for (const k of [-0.36, 0.36]) f.rod([s * 1.14, 0.6, k], [s * 1.2, 0.6, k], 0.085, 0x5b6063, 18).rod([s * 1.2, 0.6, k], [s * 1.225, 0.6, k], 0.05, 0xa2a7a8, 14);
    for (const e of [-1, 1]) { const z = e * R; f.box(x, 0.46, e * 0.87, 0.17, 0.2, 0.62, F, 0, e * 0.24).box(x, 0.4, z, 0.2, 0.09, 0.95, F).rod([s * 1.02, 0.5, z], [s * 1.18, 0.5, z], 0.19, F, 26).rod([s * 1.18, 0.5, z], [s * 1.205, 0.5, z], 0.15, 0x8f9493, 24).rod([s * 1.205, 0.5, z], [s * 1.22, 0.5, z], 0.05, 0x5b6063, 14);
      for (const k of [-0.33, 0.33]) for (let i = 0; i < 6; i++) f.rod([s * 1.05, 0.46 + i * 0.066, z + k], [s * 1.05, 0.5 + i * 0.066, z + k], 0.082, i % 2 ? 0x9aa09f : 0x6c7272, 12); f.rod([s * 1.16, 0.95, e * 1.76], [s * 1.16, 0.64, e * 1.7], 0.045, F, 12).rod([s * 1.16, 0.64, e * 1.7], [s * 1.16, 0.4, e * 1.65], 0.028, 0xa2a7a8, 10);
      f.box(s * 0.76, 0.5, e * 1.79, 0.1, 0.34, 0.06, 0x4a3a30).rod([s * 0.98, 0.8, e * 1.82], [s * 0.78, 0.1, e * 1.8], 0.02, TM, 6).box(s * 1.0, 0.86, e * 1.8, 0.2, 0.22, 0.14, F); } }
  f.box(0, 0.62, 0, 1.94, 0.24, 0.6, TM).box(0, 0.5, -0.62, 1.1, 0.5, 0.56, 0x33383a).box(0, 0.5, 0.62, 1.1, 0.5, 0.56, 0x33383a); for (const e of [-1, 1]) f.box(0, 0.88, e * 1.66, 2.0, 0.1, 0.1, F);
  const m = new THREE.Mesh(f.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.2 })); m.castShadow = true; B.add(m); return kolesa(B, R, 0.5);
}
