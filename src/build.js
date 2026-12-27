// Skladačka geometrie: kvádre, valce a pásy s farbou vrcholov do jednej siete.
import * as THREE from 'three';

const _c = new THREE.Color(), _m = new THREE.Matrix4(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), HORE = new THREE.Vector3(0, 1, 0), JEDNA = new THREE.Vector3(1, 1, 1);
let KVADER = null; const VALCE = new Map(); // jednotkové tvary, z ktorých sa skladajú všetky kvádre a tyče
const sablona = (g) => { const q = g.toNonIndexed(); return { p: Float64Array.from(q.attributes.position.array), n: Float64Array.from(q.attributes.normal.array) }; };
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
  box(x, y, z, w, h, d, col, ry = 0, rx = 0) { _m.makeRotationFromEuler(_e.set(rx, ry, 0)).setPosition(x, y, z); return this.tvar(KVADER || (KVADER = sablona(new THREE.BoxGeometry(1, 1, 1))), w, h, d, col); }
  /** valec medzi dvoma bodmi */
  rod(a, b, r, col, seg = 6) {
    _a.set(a[0], a[1], a[2]); _b.set(b[0], b[1], b[2]); _d.copy(_b).sub(_a); const l = _d.length(); let T = VALCE.get(seg); if (!T) VALCE.set(seg, T = sablona(new THREE.CylinderGeometry(1, 1, 1, seg)));
    _m.compose(_a.add(_b).multiplyScalar(0.5), _q.setFromUnitVectors(HORE, _d.normalize()), JEDNA); return this.tvar(T, r, l, r, col);
  }
  /** pridá hotovú šablónu s rozmermi sx, sy, sz, posunutú maticou _m; kvádrov a tyčí sú v stanici desaťtisíce, preto bez medzikrokov */
  tvar(T, sx, sy, sz, col) {
    const { p, n } = T, e = _m.elements, ku = sx > 0 ? 1 : -1, kv = sy > 0 ? 1 : -1, kw = sz > 0 ? 1 : -1, P = this.p, N = this.n, K = this.c; _c.set(col); const { r, g, b } = _c;
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i] * sx, y = p[i + 1] * sy, z = p[i + 2] * sz, u = n[i] * ku, v = n[i + 1] * kv, w = n[i + 2] * kw; P.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
      N.push(e[0] * u + e[4] * v + e[8] * w, e[1] * u + e[5] * v + e[9] * w, e[2] * u + e[6] * v + e[10] * w); K.push(r, g, b);
    }
    if (this.dopln) this.dopln(); /* autá si ku každému bodu pridávajú povrch (src/vozidla.js) */ return this;
  }
  get empty() { return !this.p.length; }
  build() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return g;
  }
}
