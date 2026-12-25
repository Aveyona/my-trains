// Skladačka geometrie: kvádre, valce a pásy s farbou vrcholov do jednej siete.
import * as THREE from 'three';

const _c = new THREE.Color();
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; }
  tri(a, b, c, col, n) {
    if (!n) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = [n[0] / l, n[1] / l, n[2] / l]; }
    _c.set(col);
    for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.n.push(n[0], n[1], n[2]); this.c.push(_c.r, _c.g, _c.b); }
  }
  quad(a, b, c, d, col) { this.tri(a, b, c, col); this.tri(a, c, d, col); }
  geo(g, col, m) {
    let q = g.index ? g.toNonIndexed() : g; if (m) q = (q === g ? g.clone() : q).applyMatrix4(m);
    const P = q.attributes.position, N = q.attributes.normal; _c.set(col);
    for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(_c.r, _c.g, _c.b); }
    return this;
  }
  /** kváder: stred, rozmery, farba, otočenie okolo y (a x) */
  box(x, y, z, w, h, d, col, ry = 0, rx = 0) { return this.geo(new THREE.BoxGeometry(w, h, d), col, new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, 0, 'YXZ')).setPosition(x, y, z)); }
  /** valec medzi dvoma bodmi */
  rod(a, b, r, col, seg = 6) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), l = d.length();
    return this.geo(new THREE.CylinderGeometry(r, r, l, seg), col, new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1)));
  }
  get empty() { return !this.p.length; }
  build() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return g;
  }
}
