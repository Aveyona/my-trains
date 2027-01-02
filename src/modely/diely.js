// Spoločné diely podrobných modelov (kabíny, vnútro vozňov): sklad trojuholníkov s farbou a povrchom v bodoch a zaoblený hranol.
// Všetko, čo sa do jedného skladu vloží, je nakoniec jedna sieť = jedno kreslenie. Povrchy sú v src/povrchy.js (POV, povrch).
import * as THREE from 'three';

const E = new THREE.Euler(), C0 = new THREE.Color();
export const M = (x, y, z, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().makeRotationFromEuler(E.set(rx, ry, rz)).setPosition(x, y, z);

/** sklad trojuholníkov: farba a povrch v bodoch, všetko sa spojí do jednej siete */
export class Sklad {
  constructor() { this.p = []; this.n = []; this.c = []; this.a = []; this.u = []; }
  geo(g, col, pov, m) { if (g.index) g = g.toNonIndexed(); if (m) g.applyMatrix4(m); const P = g.attributes.position.array, N = g.attributes.normal.array, U = g.attributes.uv; C0.set(col); for (let i = 0; i < P.length; i += 3) { this.p.push(P[i], P[i + 1], P[i + 2]); this.n.push(N[i], N[i + 1], N[i + 2]); this.c.push(C0.r, C0.g, C0.b); this.a.push(pov[0], pov[1], pov[2]); this.u.push(U ? U.array[i / 3 * 2] : 0, U ? U.array[i / 3 * 2 + 1] : 0); } g.dispose(); return this; }
  /** hranol so zaoblenými hranami, r = polomer */
  rb(x, y, z, w, h, d, r, col, pov, rx = 0, ry = 0, rz = 0) { return this.geo(oblyHranol(w, h, d, r), col, pov, M(x, y, z, rx, ry, rz)); }
  box(x, y, z, w, h, d, col, pov, rx = 0, ry = 0, rz = 0) { return this.geo(new THREE.BoxGeometry(w, h, d), col, pov, M(x, y, z, rx, ry, rz)); }
  /** valec alebo kužeľ so zvislou osou, y0 až y1 */
  val(x, z, y0, y1, r0, r1, col, pov, seg = 24) { return this.geo(new THREE.CylinderGeometry(r1, r0, y1 - y0, seg), col, pov, M(x, (y0 + y1) / 2, z)); }
  /** tyč medzi dvoma bodmi */
  tyc(a, b, r, col, pov, seg = 10) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), l = A.distanceTo(B), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); return this.geo(new THREE.CylinderGeometry(r, r, l, seg), col, pov, new THREE.Matrix4().makeRotationFromQuaternion(q).setPosition(A.add(B).multiplyScalar(0.5))); }
  /** rúrka po krivke cez body */
  rura(B, r, col, pov, seg = 8) { const k = new THREE.CatmullRomCurve3(B.map((b) => new THREE.Vector3(...b))); return this.geo(new THREE.TubeGeometry(k, B.length * 6, r, seg), col, pov); }
  /** sústružený tvar: body [polomer, výška] */
  sus(x, y, z, T, col, pov, seg = 28, m = null) { const g = new THREE.LatheGeometry(T.map((t) => new THREE.Vector2(t[0], t[1])), seg); return this.geo(g, col, pov, m || M(x, y, z)); }
  build(uv) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setAttribute('aPov', new THREE.Float32BufferAttribute(this.a, 3)); if (uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); return g; }
}
export function oblyHranol(w, h, d, r) {
  r = Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4); const s = new THREE.Shape(), a = w / 2 - r, b = h / 2 - r; s.moveTo(-a, -h / 2 + r); s.absarc(-a + 0, -b, r, Math.PI, Math.PI * 1.5); s.absarc(a, -b, r, Math.PI * 1.5, Math.PI * 2); s.absarc(a, b, r, 0, Math.PI / 2); s.absarc(-a, b, r, Math.PI / 2, Math.PI);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelOffset: -r, bevelSegments: 3, curveSegments: 5 }); g.translate(0, 0, -(d - 2 * r) / 2); return g;
}

