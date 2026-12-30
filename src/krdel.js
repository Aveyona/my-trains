// Sťahovavé husi: na jeseň letia v klinoch na juh, na jar späť na sever. Kedy a kadiaľ, vychádza z miesta na mape a zo spoločného času. Celý kŕdeľ sú tri siete.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo } from './plan-aut.js';

const NAJ = 44, SLOT = 210, V = 15.5, BUN = 1800, mod = (a, n) => ((a % n) + n) % n;
export class Krdel {
  /** h = { scene, net, land, plan, hod(), rok(), ces } */
  constructor(h) {
    this.h = h; this.tH = 0; this.K = []; this.M = new THREE.Matrix4(); this.R = new THREE.Matrix4(); this.S = new THREE.Vector3(1.25, 1.25, 1.25); const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), t = new Builder(), T = 0x5f5a50, siet = (g) => { const o = new THREE.InstancedMesh(g, m, NAJ); o.count = 0; o.visible = false; o.frustumCulled = false; h.scene.add(o); return o; };
    t.rod([0, 0, -0.18], [0, 0, 0.3], 0.1, T, 7).rod([0, 0, 0.3], [0, 0.01, 0.52], 0.055, 0xe6e2d8, 6).rod([0, 0.0, -0.16], [0, 0.05, -0.62], 0.035, 0x3a3630, 6).box(0, 0.05, -0.68, 0.05, 0.05, 0.14, 0x25221e); const kr = (s) => { const b = new Builder(); b.tri([0, 0.03, -0.16], [0, 0.03, 0.18], [s * 0.42, 0.04, -0.2], 0x6a645a); b.tri([0, 0.03, 0.18], [s * 0.42, 0.04, 0.1], [s * 0.42, 0.04, -0.2], 0x6a645a); b.tri([s * 0.42, 0.04, -0.2], [s * 0.42, 0.04, 0.1], [s * 0.86, 0.02, 0.12], 0x38342e); return siet(b.build()); }; this.V = [siet(t.build()), kr(-1), kr(1)];
  }
  reset() { this.K = []; this.tH = 0; for (const o of this.V) { o.count = 0; o.visible = false; } }
  hladaj(c) {
    const { net, plan, hod, rok, ces } = this.h, T = plan.cas(), r = rok(), H = hod(), raw = net.raw; this.K = []; if (!raw || (r !== 'jesen' && r !== 'jar') || H < 6.5 || H > 18.5 || ces.prsi) return; const X = raw.lon * raw.kx, Y = raw.lat * raw.ky, I0 = Math.floor((c.x + X) / BUN), J0 = Math.floor((c.z - Y) / BUN); // bunky podľa polohy na mape
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const I = I0 + i, J = J0 + j, z = cislo(I, J, 951), t = T + nah(z, 1) * SLOT, e = Math.floor(t / SLOT), h = cislo(z, e); if (nah(h, 1) > (this.cast ?? (r === 'jesen' ? 0.3 : 0.16))) continue; const a = (nah(h, 2) - 0.5) * 0.9, sm = r === 'jesen' ? 1 : -1; this.K.push({ h, od: e * SLOT - nah(z, 1) * SLOT, x: (I + nah(h, 3)) * BUN - X, z: (J + 0.5) * BUN + Y, dx: Math.sin(a), dz: Math.cos(a) * sm, y: 75 + nah(h, 4) * 60, n: 9 + (nah(h, 5) * 13 | 0), l: 0.45 + nah(h, 6) * 0.25 }); }
  }
  krok(dt, c) {
    if ((this.tH -= dt) <= 0) { this.tH = 2; this.hladaj(c); } let n = 0; const T = this.h.plan.cas(), { land } = this.h;
    for (const k of this.K) { const s = (T - k.od - SLOT / 2) * V, X = k.x + k.dx * s, Z = k.z + k.dz * s; if (Math.hypot(X - c.x, Z - c.z) > 1100) continue; if (k.zem === undefined) { k.zem = land.y(c.x, c.z, null) ?? c.y; } const a = Math.atan2(-k.dx, -k.dz);
      for (let i = 0; i < k.n && n < NAJ; i++) { const r = (i + 1) >> 1, b = i % 2 ? 1 : -1, w = (nah(k.h, i, 7) - 0.5) * 0.8 + Math.sin(T % 1000 * 0.5 + i) * 0.35, o = b * (r * 2.1 + w * 0.4), d = -r * 2.1 / k.l * 0.55 + w, x = X + k.dx * d - k.dz * o, z = Z + k.dz * d + k.dx * o, y = k.zem + k.y + Math.sin(T % 1000 * 0.35 + i * 0.7) * 0.6, f = mod(T, 1000) * 7.5 + i * 0.55 + nah(k.h, i, 8), u = Math.sin(f) * 0.62 + 0.1;
        for (const [j, q] of [[0, 0], [1, -u], [2, u]]) { this.M.makeRotationY(a); if (q) this.M.multiply(this.R.makeRotationZ(q)); this.V[j].setMatrixAt(n, this.M.scale(this.S).setPosition(x, y + (j ? 0 : -Math.sin(f) * 0.05), z)); } n++; } }
    for (const o of this.V) { o.count = n; o.visible = n > 0; if (n) o.instanceMatrix.needsUpdate = true; }
  }
}
