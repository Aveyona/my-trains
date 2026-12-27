// Zlúčenie rovnakých častí z viacerých štvorcov do jedného kreslenia. Každý príkaz na kreslenie stojí procesor rovnako, či ide o 100 alebo 100 000 trojuholníkov.
import * as THREE from 'three';

/** objekty sa smú spojiť, keď majú ten istý materiál a rovnako uložené údaje */
export function kluc(o) {
  const g = o.geometry, m = o.material; if (!g || !m || Array.isArray(m) || !g.attributes.position || g.morphAttributes.position) return null; o.updateWorldMatrix(true, false); /* štvorec, ktorý sa ešte nekreslil, nemá prepočítanú polohu */ const e = o.matrixWorld.elements; if (Math.abs(e[0] - 1) + Math.abs(e[5] - 1) + Math.abs(e[10] - 1) + Math.abs(e[8]) + Math.abs(e[4]) > 1e-4) return null;
  if (o.isInstancedMesh) return 'I' + g.id + '|' + m.id + '|' + (o.instanceColor ? 1 : 0); let k = (o.isPoints ? 'P' : 'M') + m.id + '|' + (o.receiveShadow ? 1 : 0) + o.renderOrder; for (const a of Object.keys(g.attributes).sort()) { const q = g.attributes[a]; if (!q.array || q.isInstancedBufferAttribute) return null; k += '|' + a + q.itemSize + q.array.constructor.name + (q.normalized ? 'n' : ''); } return g.drawRange.count === Infinity ? k : null;
}
/** L = objekty s rovnakým kľúčom, X, Z = počiatok celku; vráti jeden objekt */
export function* zlej(L, X, Z) {
  let t0 = performance.now(); const dost = () => performance.now() - t0 > 1; // po malých kúskoch, aby obraz netrhalo
  const A = L[0]; let o; if (A.isInstancedMesh) {
    const n = L.reduce((s, q) => s + q.count, 0); o = new THREE.InstancedMesh(A.geometry, A.material, n); const P = o.instanceMatrix.array; if (A.instanceColor) o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); let k = 0;
    for (const q of L) { const e = q.matrixWorld.elements, dx = e[12] - X, dy = e[13], dz = e[14] - Z; P.set(q.instanceMatrix.array.subarray(0, q.count * 16), k * 16); for (let i = k; i < k + q.count; i++) { P[i * 16 + 12] += dx; P[i * 16 + 13] += dy; P[i * 16 + 14] += dz; } if (A.instanceColor) o.instanceColor.array.set(q.instanceColor.array.subarray(0, q.count * 3), k * 3); k += q.count; } o.position.set(X, 0, Z); o.computeBoundingSphere();
  } else {
    const g = new THREE.BufferGeometry(), n = L.reduce((s, q) => s + q.geometry.attributes.position.count, 0); for (const a in A.geometry.attributes) { const v = A.geometry.attributes[a], T = new v.array.constructor(n * v.itemSize); let k = 0; for (const q of L) { if (dost()) { yield; t0 = performance.now(); } const w = q.geometry.attributes[a], c = w.count * w.itemSize; T.set(c === w.array.length ? w.array : w.array.subarray(0, c), k); if (a === 'position') { const e = q.matrixWorld.elements, dx = e[12] - X, dy = e[13], dz = e[14] - Z; for (let i = k; i < k + c; i += 3) { T[i] += dx; T[i + 1] += dy; T[i + 2] += dz; } } k += c; } g.setAttribute(a, new THREE.BufferAttribute(T, v.itemSize, v.normalized)); }
    if (L.some((q) => q.geometry.index)) { const I = new Uint32Array(L.reduce((s, q) => s + (q.geometry.index ? q.geometry.index.count : q.geometry.attributes.position.count), 0)); let k = 0, z = 0; for (const q of L) { if (dost()) { yield; t0 = performance.now(); } const x = q.geometry.index, c = q.geometry.attributes.position.count; if (x) for (let i = 0; i < x.count; i++) I[k++] = x.array[i] + z; else for (let i = 0; i < c; i++) I[k++] = i + z; z += c; } g.setIndex(new THREE.BufferAttribute(I, 1)); }
    yield; g.computeBoundingSphere(); yield; o = A.isPoints ? new THREE.Points(g, A.material) : new THREE.Mesh(g, A.material); o.position.set(X, 0, Z);
  }
  o.receiveShadow = A.receiveShadow; o.renderOrder = A.renderOrder; o.updateMatrix(); o.matrixAutoUpdate = false; o.updateMatrixWorld(true); o.geometry.userData.hned = 1; return o;
}
/** zbaví sa zlúčeného objektu; spoločný tvar hromadného kreslenia ostáva */
export function zahod(o) { if (o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); }

const N = 4, OD = 620, REZ = 90, POKOJ = 1.6;
/** trať v diaľke: štrk, koľajnice, stožiare a nástupištia zo 16 štvorcov naraz */
export class SpajanieTrate {
  constructor(world, scene, C) { this.w = world; this.scene = scene; this.C = C; this.B = new Map(); this.t = this.od = 0; this.n = 0; const m = world.m; this.M = new Set([m.ballast, m.top, m.side, m.stat, m.mast]); }
  update(cam, dt) {
    this.t += dt; if (this.rob) { const { b, it, p } = this.rob; if (b.p !== p || !this.B.size || it.next().done) this.rob = null; } if (this.t - this.od < 0.2) return; this.od = this.t; const S = this.C * N, Q = new Map();
    for (const [k, g] of this.w.loaded) { const i = k.indexOf(','), a = Math.floor(+k.slice(0, i) / N), b = Math.floor(+k.slice(i + 1) / N), q = a + ',' + b; let z = Q.get(q); if (!z) Q.set(q, z = { a, b, L: [], p: 0 }); if (!g.userData.zid) g.userData.zid = ++this.n; z.L.push(g); z.p = (z.p + g.userData.zid * 7919) % 4294967291; }
    let praca = !!this.rob; for (const [k, z] of Q) {
      let b = this.B.get(k); if (!b) this.B.set(k, b = { p: -1, od: 0, O: null, H: [] }); if (b.p !== z.p) { this.rozpoj(b); b.p = z.p; b.od = this.t; b.nic = false; }
      const dx = Math.max(0, z.a * S - cam.x, cam.x - z.a * S - S), dz = Math.max(0, z.b * S - cam.z, cam.z - z.b * S - S), d = Math.hypot(dx, dz); if (d < OD + (b.O ? 0 : REZ)) { if (b.O) this.rozpoj(b); continue; }
      if (b.O || b.nic || praca || z.L.length < 2 || this.t - b.od < POKOJ) continue; praca = true; this.rob = { b, p: b.p, it: this.stavaj(b, z, S) };
    }
    for (const [k, b] of this.B) if (!Q.has(k)) { this.rozpoj(b); b.p = -2; this.B.delete(k); }
  }
  * stavaj(b, z, S) {
    { const G = new Map(); for (const g of z.L) for (const o of g.children) { if (!o.visible || !(o.isMesh || o.isPoints) || !this.M.has(o.material) || o.children.length) continue; const e = kluc(o); if (e) (G.get(e) || G.set(e, []).get(e)).push(o); }
      const O = [], H = []; for (const L of G.values()) { if (L.length < 2) continue; yield; O.push(yield* zlej(L, z.a * S, z.b * S)); H.push(...L); } if (!O.length) { b.nic = true; return; }
      for (const o of O) this.scene.add(o); for (const q of H) q.visible = false; b.O = O; b.H = H; }
  }
  rozpoj(b) { if (!b.O) return; for (const o of b.O) { this.scene.remove(o); zahod(o); } for (const q of b.H) q.visible = true; b.O = null; b.H = []; }
  reset() { for (const b of this.B.values()) this.rozpoj(b); this.B.clear(); }
}
