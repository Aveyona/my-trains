// Výška podlahy pod nohami podľa nakreslených modelov: schody, rampy a dlažba pri staničných budovách.
import * as THREE from 'three';

const C = 200;
/**
 * cesta = [[x, z], …] od nástupišťa k budove, zem(x, z, y) = výška nástupišťa, koľaje alebo terénu, y0 = výška na začiatku.
 * Vráti [[x, z, y], …] po pol metri, alebo null, kým okolie nie je postavené.
 */
export function profilCesty(world, cesta, zem, y0) {
  const B = []; for (let i = 1; i < cesta.length; i++) { const [a, b] = [cesta[i - 1], cesta[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.5)); for (let k = i > 1 ? 1 : 0; k <= n; k++) B.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  if (!B.length) return null; const xs = B.map((p) => p[0]), zs = B.map((p) => p[1]), X0 = Math.min(...xs), X1 = Math.max(...xs), Z0 = Math.min(...zs), Z1 = Math.max(...zs), H = B.map(() => []), v = [0, 1, 2].map(() => new THREE.Vector3()), bb = new THREE.Box3();
  for (const p of [B[0], B[B.length - 1]]) { const k = Math.floor(p[0] / C) + ',' + Math.floor(p[1] / C); if (world.pieces.has(k) && !world.loaded.has(k)) return null; if (!world.land.ch.has(k)) return null; }
  for (let i = Math.floor(X0 / C) - 1; i <= Math.floor(X1 / C) + 1; i++) for (let j = Math.floor(Z0 / C) - 1; j <= Math.floor(Z1 / C) + 1; j++) { // model stanice môže presahovať zo susedného štvorca
    const G = world.loaded.get(i + ',' + j); if (!G) continue; G.updateMatrixWorld(true);
    G.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh || !o.geometry.attributes.position || o.geometry.attributes.position.count < 3) return; const g = o.geometry, P = g.attributes.position, I = g.index; if (!g.boundingBox) g.computeBoundingBox(); bb.copy(g.boundingBox).applyMatrix4(o.matrixWorld); if (bb.max.x < X0 || bb.min.x > X1 || bb.max.z < Z0 || bb.min.z > Z1) return;
      const n = I ? I.count : P.count; for (let t = 0; t + 2 < n; t += 3) {
        for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(P, I ? I.getX(t + k) : t + k).applyMatrix4(o.matrixWorld); const [a, b, c] = v, x0 = Math.min(a.x, b.x, c.x), x1 = Math.max(a.x, b.x, c.x), z0 = Math.min(a.z, b.z, c.z), z1 = Math.max(a.z, b.z, c.z); if (x1 < X0 || x0 > X1 || z1 < Z0 || z0 > Z1) continue;
        const D = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z); if (Math.abs(D) < 1e-6) continue; const nx = (b.y - a.y) * (c.z - a.z) - (b.z - a.z) * (c.y - a.y), nz = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x); if (Math.abs(D) < 0.7 * Math.hypot(nx, D, nz)) continue; // steny a strmé plochy nie sú podlaha
        for (let q = 0; q < B.length; q++) { const [x, z] = B[q]; if (x < x0 || x > x1 || z < z0 || z > z1) continue; const u = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / D, w = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / D; if (u < -1e-4 || w < -1e-4 || u + w > 1.0001) continue; H[q].push(u * a.y + w * b.y + (1 - u - w) * c.y); }
      }
    });
  }
  let y = y0; return B.map(([x, z], q) => { let n = zem(x, z, y); for (const h of H[q]) if (h > n && h < y + 0.36) n = h; return [x, z, (y = n)]; }); // na lavičku ani múrik sa nevystúpi, na schod áno
}
