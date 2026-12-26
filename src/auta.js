// Modely áut pre premávku a parkoviská: osobné, kombi, dodávka, nákladné, autobus. Kreslia sa hromadne.
import * as THREE from 'three';
import { Builder } from './build.js';
import { autoSvetla } from './svetla.js';

export const DRUHY = [{ l: 4.2 }, { l: 4.7 }, { l: 5.6 }, { l: 8.5 }, { l: 11.8 }];
export const FARBY = [0xe9eaec, 0xb9bdc2, 0x2a2d31, 0x5d646b, 0x9c1f1f, 0x1f3f7a, 0x2f5f3f, 0xc9b27a, 0x7a2a1c, 0x3f6f9a];
const W = 0xffffff, G = 0x10161b, T = 0x0d0d0e, P = 0x1b1c1e;

export function wheels(b, w, zs, r = 0.32) { b.kol = b.kol || []; for (const s of [-1, 1]) for (const z of zs) { const od = b.p.length / 3; for (const q of [0, 1.047, 2.094]) b.box(s * (w + 0.0135), r, z, 0.004, r * 1.06, r * 0.13, 0x24272a, 0, q); b.kol.push([od, r, z]); b.rod([s * (w - 0.2), r, z], [s * (w + 0.005), r, z], r, T, 14); b.rod([s * (w + 0.005), r, z], [s * (w + 0.012), r, z], r * 0.6, 0x8e9294, 10); b.kol[b.kol.length - 1].push(b.p.length / 3); } }
/** sieť auta; kl = stred a polomer kolesa pri každom vrchole, aby sa kolesá dali točiť */
const hotove = (b) => { const g = b.build(), k = new Float32Array(b.p.length); for (const [od, r, z, po] of b.kol) for (let i = od; i < po; i++) k.set([r, z, r], i * 3); g.setAttribute('kl', new THREE.BufferAttribute(k, 3)); return g; };
/** karoséria z bočného obrysu [z, y], predok = −z */
export function shell(b, prof, w, col, inset = 0) { const n = prof.length; for (let i = 0; i < n; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[(i + 1) % n], x = (y) => w - inset * Math.max(0, y - 0.9); b.quad([-x(y0), y0, z0], [-x(y1), y1, z1], [x(y1), y1, z1], [x(y0), y0, z0], col); }
  const c = [prof.reduce((a, p) => a + p[0], 0) / n, prof.reduce((a, p) => a + p[1], 0) / n]; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const [z0, y0] = prof[i], [z1, y1] = prof[(i + 1) % n], X = (y) => s * (w - inset * Math.max(0, y - 0.9)), a = [X(y0), y0, z0], d = [X(y1), y1, z1], m = [X(c[1]), c[1], c[0]]; if (s > 0) b.tri(m, a, d, col); else b.tri(m, d, a, col); } }

export function car(kombi) {
  const b = new Builder(), L = kombi ? 2.35 : 2.1, w = 0.88; const bk = kombi ? L - 0.12 : L - 0.35;
  shell(b, [[-L, 0.32], [-L, 0.68], [-L + 0.12, 0.8], [-0.98, 0.98], [L - 0.06, 1.0], [L, 0.75], [L, 0.32]], w, W);
  shell(b, [[-1.0, 0.95], [-0.32, 1.42], [bk - 0.55, 1.46], [bk, 0.98]], w - 0.03, W, 0.24);
  const Q = (z, y, s) => [s * (w - 0.02 - 0.24 * Math.max(0, y - 0.9)), y, z]; for (const s of [-1, 1]) { const q = [Q(-0.86, 1.01, s), Q(bk - 0.14, 1.01, s), Q(bk - 0.6, 1.38, s), Q(-0.32, 1.38, s)]; if (s > 0) b.quad(q[1], q[0], q[3], q[2], G); else b.quad(...q, G); b.box(s * (w - 0.05), 1.18, 0.32, 0.06, 0.4, 0.06, W); b.box(s * (w + 0.06), 1.03, -0.72, 0.14, 0.1, 0.08, P); }
  b.quad([0.74, 1.01, -0.95], [-0.74, 1.01, -0.95], [-0.68, 1.385, -0.4], [0.68, 1.385, -0.4], G); b.quad([-0.72, 1.03, bk + 0.0], [0.72, 1.03, bk + 0.0], [0.66, 1.4, bk - 0.52], [-0.66, 1.4, bk - 0.52], G);
  b.box(0, 0.36, -L, 1.7, 0.16, 0.08, P).box(0, 0.36, L, 1.7, 0.16, 0.08, P).box(0, 0.56, -L - 0.005, 0.8, 0.12, 0.03, P).box(0, 0.5, L + 0.01, 0.5, 0.11, 0.02, W);
  for (const s of [-1, 1]) b.box(s * 0.66, 0.66, -L + 0.0, 0.32, 0.13, 0.06, 0xf4f4ee).box(s * 0.7, 0.78, L - 0.02, 0.24, 0.16, 0.06, 0xb01c14); wheels(b, w, [-1.32, 1.3]); return hotove(b);
}
function van() {
  const b = new Builder(), w = 0.98; shell(b, [[-2.8, 0.4], [-2.8, 0.95], [-2.2, 1.25], [-1.55, 2.2], [2.75, 2.25], [2.8, 0.4]], w, W);
  b.quad([0.86, 1.32, -2.17], [-0.86, 1.32, -2.17], [-0.84, 2.08, -1.65], [0.84, 2.08, -1.65], G); for (const s of [-1, 1]) { b.box(s * 0.985, 1.68, -1.05, 0.02, 0.56, 0.8, G).box(s * 1.08, 1.45, -1.75, 0.16, 0.3, 0.1, P).box(s * 0.75, 0.86, -2.79, 0.3, 0.2, 0.06, 0xf4f4ee).box(s * 0.88, 1.15, 2.8, 0.14, 0.5, 0.04, 0xb01c14); }
  b.box(0, 0.45, -2.8, 1.9, 0.25, 0.1, P).box(0, 0.45, 2.8, 1.9, 0.2, 0.1, P); wheels(b, w, [-1.85, 1.75], 0.35); return hotove(b);
}
function truck() {
  const b = new Builder(); b.box(0, 2.15, 0.95, 2.45, 2.5, 6.3, 0xe8e8e4).box(0, 0.85, 0.6, 0.9, 0.2, 7, P).box(0, 1.75, -3.35, 2.3, 2.1, 1.7, W).box(0, 2.15, -4.21, 2.05, 0.85, 0.04, G).box(0, 0.75, -4.2, 2.3, 0.35, 0.12, P); for (const s of [-1, 1]) b.box(s * 1.16, 2.1, -3.55, 0.02, 0.7, 0.8, G).box(s * 1.3, 2.1, -4.1, 0.2, 0.5, 0.12, P).box(s * 0.85, 0.98, -4.23, 0.35, 0.18, 0.05, 0xf4f4ee).box(s * 1.0, 0.9, 4.12, 0.3, 0.16, 0.05, 0xb01c14); wheels(b, 1.2, [-3.2, 1.9, 2.95], 0.48); return hotove(b);
}
function bus() {
  const b = new Builder(), w = 1.27; b.box(0, 1.75, 0, 2.54, 2.75, 11.8, W).box(0, 0.45, 0, 2.5, 0.2, 11.7, P).box(0, 1.95, -5.905, 2.3, 1.5, 0.03, G).box(0, 2.1, 5.905, 2.1, 1.1, 0.03, G).box(0, 2.92, -5.91, 1.5, 0.24, 0.03, 0xd88a1e); for (const s of [-1, 1]) { for (let i = 0; i < 7; i++) b.box(s * 1.275, 2.1, -4.6 + i * 1.55, 0.02, 1.05, 1.4, G); b.box(s * 1.0, 0.85, -5.91, 0.35, 0.2, 0.04, 0xf4f4ee).box(s * 1.1, 1.0, 5.91, 0.2, 0.4, 0.04, 0xb01c14); } for (const z of [-4.9, 0.6]) b.box(1.28, 1.6, z, 0.025, 2.1, 1.1, G); wheels(b, w, [-3.3, 2.7], 0.48); return hotove(b);
}

/** hromadné kreslenie áut */
export class Flota {
  constructor(scene, max, shadow = true) {
    this.scene = scene; this.max = max; this.mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.35, metalness: 0.25 }); this.mat.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 kl; attribute float ro;').replace('#include <begin_vertex>', '#include <begin_vertex>\nif(kl.z>0.0){ float q=-ro/kl.z,c=cos(q),s=sin(q); vec2 d=transformed.yz-kl.xy; transformed.yz=kl.xy+vec2(d.x*c-d.y*s,d.x*s+d.y*c); }'); }; this.m = [car(false), car(true), van(), truck(), bus()].map((g) => { const o = new THREE.InstancedMesh(g, this.mat, max); o.count = 0; o.frustumCulled = false; o.castShadow = shadow; o.receiveShadow = true; g.setAttribute('ro', (o.ro = new THREE.InstancedBufferAttribute(new Float32Array(max), 1))); o.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(o); return o; });
    const L = new Builder(); for (const s of [-1, 1]) L.box(s * 0.66, 0.66, 0, 0.3, 0.14, 0.02, 0xfff3cf); const R = new Builder(); for (const s of [-1, 1]) R.box(s * 0.7, 0.8, 0, 0.24, 0.14, 0.02, 0xff2210); this.lm = [L, R].map((q) => { const o = new THREE.InstancedMesh(q.build(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), max * 2); o.count = 0; o.frustumCulled = false; scene.add(o); return o; });
    const Z = new Builder(), O = new Builder(); for (const s of [-1, 1]) Z.box(s * 0.7, 0.8, 0, 0.32, 0.2, 0.03, 0xff1408); O.box(0, 0.74, 0, 0.17, 0.15, 0.05, 0xff9a10); this.zn = [[Z, max], [O, max * 2]].map(([q, n]) => { const o = new THREE.InstancedMesh(q.build(), new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }), n); o.count = 0; o.frustumCulled = false; scene.add(o); return o; }); // brzdové svetlá a smerovky
    this.sv = autoSvetla(scene, max); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._e = new THREE.Euler(0, 0, 0, 'YXZ'); this._p = new THREE.Vector3(); this._1 = new THREE.Vector3(1, 1, 1); this._c = new THREE.Color();
  }
  /** cars: [{ k, x, y, z, a (smer), p (sklon), c }], ox/oz = miestny počiatok */
  draw(cars, ox, oz, lights, cam) {
    this.sv.zac(ox, oz);
    const n = this.m.map(() => 0), F = new THREE.Vector3(), blik = performance.now() % 760 < 400; let l = 0, zb = 0, zs = 0;
    for (const c of cars) { if (n[c.k] >= this.max) continue; const i = n[c.k]++, o = this.m[c.k]; this._q.setFromEuler(this._e.set(c.p || 0, c.a, c.r || 0)); this._m.compose(this._p.set(c.x - ox, c.y, c.z - oz), this._q, this._1); o.setMatrixAt(i, this._m); o.setColorAt(i, this._c.setHex(c.c)); o.ro.array[i] = c.ro || 0;
      if (c.brz || (c.sm && blik)) { const h = DRUHY[c.k].l / 2 + 0.035, fx = -Math.sin(c.a), fz = -Math.cos(c.a), dy = c.k > 1 ? 0.2 : 0, sk = Math.sin(c.p || 0) * h; if (c.brz && zb < this.max) { this._m.compose(F.set(c.x - ox - fx * h, c.y + dy - sk, c.z - oz - fz * h), this._q, this._1); this.zn[0].setMatrixAt(zb++, this._m); } if (c.sm && blik) for (const e of [1, -1]) if (zs < this.max * 2) { const w = c.sm * (c.k > 2 ? 1.05 : 0.76); this._m.compose(F.set(c.x - ox + fx * h * e - fz * w, c.y + dy + sk * e, c.z - oz + fz * h * e + fx * w), this._q, this._1); this.zn[1].setMatrixAt(zs++, this._m); } }
      if (lights && !c.off && l < this.max * 2) { const h = DRUHY[c.k].l / 2 + 0.03, fx = -Math.sin(c.a), fz = -Math.cos(c.a), dx = cam ? cam.x - c.x : 1, dz = cam ? cam.z - c.z : 1; if (dx * dx + dz * dz < 1.4e6) { this._m.compose(F.set(c.x - ox + fx * h, c.y, c.z - oz + fz * h), this._q, this._1); this.sv.auto(this._m, c.x - ox, c.y + (c.k > 1 ? 0.2 : 0), c.z - oz, fx, fz, h + 0.05, dx, dz); } for (const [q, s] of [[0, 1], [1, -1]]) { this._m.compose(F.set(c.x - ox + fx * h * s, c.y + (c.k > 1 ? 0.2 : 0), c.z - oz + fz * h * s), this._q, this._1); this.lm[q].setMatrixAt(l, this._m); } l++; } }
    this.sv.hotovo(); this.m.forEach((o, i) => { o.count = n[i]; o.position.set(ox, 0, oz); o.instanceMatrix.needsUpdate = true; o.instanceColor.needsUpdate = o.ro.needsUpdate = true; }); this.zn.forEach((o, i) => { o.count = i ? zs : zb; o.position.set(ox, 0, oz); o.instanceMatrix.needsUpdate = true; }); this.lm.forEach((o) => { o.count = l; o.position.set(ox, 0, oz); o.instanceMatrix.needsUpdate = true; });
  }
  clear() { this.sv.zac(0, 0); this.sv.hotovo(); for (const o of [...this.m, ...this.lm, ...this.zn]) o.count = 0; }
}
