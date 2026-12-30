// Kade sa v stanici chodí cez koľaje: len po priecestí, po spevnenom prechode alebo podchodom. Prechody sú buď z údajov o stanici (okolie),
// alebo tam, kde mapa vedie chodník k nástupišťu cez koľaj; na takom mieste sa nakreslí betónový prechod.
import * as THREE from 'three';

const OS = 1.5, POL = 1.62; // bližšie k osi koľaje sa chodí len po prechode; polovica šírky prechodu napriec koľajou
const usek = (net, x, z) => { let n = null, m = 6; for (const s of net.around(x, z, 6)) { const d = net.constructor.segDist(s, x, z); if (d < m) { m = d; n = s; } } return n; };
/** prechod cez koľaj pri bode x, z: stred na osi, smer koľaje, polovica šírky pozdĺž koľaje */
export function prechod(net, x, z, w) {
  const s = usek(net, x, z), y = net.yNear(x, z, 6); if (!s || y === null) return null; const dx = s[4] - s[2], dz = s[5] - s[3], l = Math.hypot(dx, dz) || 1, k = ((x - s[2]) * dx + (z - s[3]) * dz) / (l * l);
  return { x: s[2] + dx * k, z: s[3] + dz * k, y, ux: dx / l, uz: dz / l, w };
}
export const naPrechode = (P, x, z, m = 0) => P.find((p) => { const a = x - p.x, b = z - p.z; return Math.abs(a * p.ux + b * p.uz) <= p.w + m && Math.abs(a * p.uz - b * p.ux) <= POL + m; }) || null;
const priecestie = (world, x, z) => world.crossings.some((c) => Math.abs(c.x - x) < 6 && Math.abs(c.z - z) < 6);
/** dá sa z a do b prejsť rovno tak, že sa koľaj prekročí len na prechode? Na nástupišti sa smie stáť aj pri hrane */
export function volnaCesta(ces, p, a, b, P) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(l / 0.5); for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n; if (ces.net.near(x, z, 2) < OS && !naPrechode(P, x, z, 0.2) && !priecestie(ces.world, x, z) && !ces.naPerone(p, x, z, 0)) return false; } return true;
}
/** miesta, kde chodník z mapy (lomená čiara C) križuje koľaj a prechod tam ešte nie je; null = vedie pozdĺž koľaje, nedá sa po ňom ísť */
export function chybaju(ces, C, P) {
  const N = [], B = [], net = ces.net; for (let i = 1; i < C.length; i++) { const [a, b] = [C[i - 1], C[i]], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.3)); for (let k = i > 1 ? 1 : 0; k <= n; k++) { const x = a[0] + (b[0] - a[0]) * k / n, z = a[1] + (b[1] - a[1]) * k / n, d = net.near(x, z, 2); B.push([x, z, d < OS ? d : 9]); } }
  let r = 0; for (let i = 1; i < B.length; i++) { if (B[i][2] === 9 || B[i - 1][2] === 9) { r = 0; continue; } const q = prechod(net, B[i][0], B[i][1], 1.3); if (!q) return null; if (Math.abs((r += (B[i][0] - B[i - 1][0]) * q.ux + (B[i][1] - B[i - 1][1]) * q.uz)) > 5) return null; }
  for (const m of [0.3, OS]) for (const [x, z, d] of B) { if (d > m || naPrechode(P, x, z, 0.3) || naPrechode(N, x, z, 0.1) || priecestie(ces.world, x, z)) continue; const q = prechod(net, x, z, 1.3); if (q) N.push(q); } // najprv nad osami koľají, potom kraje; aj viac koľají tesne vedľa seba
  return N;
}
/** nástupište bez chodníka v mape, pri ktorom je v stanici spevnený prechod: od prechodu k prechodu smerom k budove; [bod na nástupišti, prechody…] alebo null */
export function poPrechodoch(ces, p, X, Z, P) {
  let s = null, m = 4.5; for (const q of P) { const o = ces.naPerone(p, q.x, q.z, 4); if (!o) continue; const d = Math.abs(o[1]) - o[2] / 2, k = ces.miesto(p, o[0], 0, {}); if (d < m && Math.hypot(q.x - X, q.z - Z) < Math.hypot(k.x - X, k.z - Z)) { m = d; s = { q, u: o[0], b: Math.sign(o[1]) || 1, x: k.x, z: k.z }; } } if (!s) return null;
  let vx = -s.q.uz, vz = s.q.ux; if ((s.q.x - s.x) * vx + (s.q.z - s.z) * vz < 0) { vx = -vx; vz = -vz; } const napriec = (q) => (q.x - s.x) * vx + (q.z - s.z) * vz, L = P.filter((q) => napriec(q) > 0 && napriec(q) < 90 && Math.abs((q.x - s.x) * s.q.ux + (q.z - s.z) * s.q.uz) < 5).sort((a, b) => napriec(a) - napriec(b));
  return { u: s.u, b: s.b, C: [[s.x, s.z], ...L.map((q) => [q.x, q.z])] };
}
/** betónové panely na miestach, kde chodník z mapy križuje koľaj pri nástupišti; všetky jedným kreslením */
export class Prechody {
  constructor(scene, max = 60) {
    const p = [], n = [], c = [], kv = (x, w, d, col) => { const g = new THREE.BoxGeometry(w, 0.16, d).toNonIndexed(), k = new THREE.Color(col), A = g.attributes; for (let i = 0; i < A.position.count; i++) { p.push(A.position.getX(i) + x, A.position.getY(i) - 0.09, A.position.getZ(i)); n.push(A.normal.getX(i), A.normal.getY(i), A.normal.getZ(i)); c.push(k.r, k.g, k.b); } }; kv(0, 1.36, 2.6, 0x8f8c85); for (const e of [-1.2, 1.2]) kv(e, 0.8, 2.6, 0x8f8c85);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3));
    const o = (this.o = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }), max)); o.count = 0; o.visible = false; o.frustumCulled = false; o.receiveShadow = true; scene.add(o); this.k = ''; this.max = max;
  }
  kresli(L) { const k = L.map((q) => q.x.toFixed(1) + q.z.toFixed(1)).join(); if (k === this.k) return; this.k = k; const M = new THREE.Matrix4(), n = Math.min(this.max, L.length); for (let i = 0; i < n; i++) { const q = L[i]; M.makeRotationY(Math.atan2(q.ux, q.uz)).setPosition(q.x, q.y, q.z); this.o.setMatrixAt(i, M); } this.o.count = n; this.o.visible = n > 0; this.o.instanceMatrix.needsUpdate = true; }
}
