// Zlúči body tvaru do mriežky a drobné plochy zahodí: z desiatok tisíc trojuholníkov ostanú stovky, obrys a farby ostanú. Pre vozidlá v diaľke.
import * as THREE from 'three';
/** D = [[tvar, matica, farba materiálu alebo null, pevná farba alebo 0], …]; k = veľkosť mriežky v metroch (šírka, výška, dĺžka) */
export function zjednodus(D, k = [0.34, 0.3, 0.6]) {
  const M = new Map(), T = new Map(), v = new THREE.Vector3(), c = new THREE.Color(), P = [], F = [], bod = (g, i, m) => {
    v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(m); const kl = Math.round(v.x / k[0]) * 1048576 + Math.round(v.y / k[1]) * 2048 + Math.round(v.z / k[2]); let b = M.get(kl); if (b === undefined) { M.set(kl, b = P.length); P.push([0, 0, 0, 0]); } const p = P[b]; p[0] += v.x; p[1] += v.y; p[2] += v.z; p[3]++; return b; };
  for (const [g, m, f, pevna] of D) {
    const I = g.index, C = g.attributes.color, od = g.drawRange.start, n = Math.min(I ? I.count : g.attributes.position.count, od + g.drawRange.count);
    for (let i = od; i + 2 < n; i += 3) { const q = [0, 1, 2].map((j) => (I ? I.getX(i + j) : i + j)), [a, b, d] = q.map((j) => bod(g, j, m)); if (a === b || b === d || a === d) continue; const z = [a, b, d].sort((x, y) => x - y).join(), s = T.get(z); if (s && s > 1) continue; T.set(z, (s || 0) + 1); /* predná a zadná strana tej istej plochy */ if (pevna) c.setHex(pevna); else { if (C) c.fromBufferAttribute(C, q[0]); else c.setRGB(1, 1, 1); if (f) c.multiply(f); } F.push([a, b, d, c.r, c.g, c.b]); }
  }
  const X = new Float32Array(F.length * 9), Y = new Float32Array(F.length * 9); F.forEach((q, i) => { for (let j = 0; j < 3; j++) { const p = P[q[j]]; for (let l = 0; l < 3; l++) { X[i * 9 + j * 3 + l] = p[l] / p[3]; Y[i * 9 + j * 3 + l] = q[3 + l]; } } });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(X, 3)); g.setAttribute('color', new THREE.BufferAttribute(Y, 3)); g.computeVertexNormals(); return g;
}
