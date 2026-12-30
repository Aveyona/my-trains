// Rybári na brehu riek a jazier: sedia na stoličke, prút majú nad vodou a plavák sa hojdá na hladine. Volavky a bobry má na starosti zver.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { Stvorce } from './stvorce.js';

const NAJ = 6, DAL = 5.6, SPICKA = [0.3, 1.95, -3.1];
function vybava() {
  const b = new Builder(), Z = 0x4a5a38, K = 0x6d7173; b.box(0, 0.44, 0.02, 0.5, 0.03, 0.44, Z).box(0, 0.74, 0.27, 0.5, 0.36, 0.03, Z, 0, -0.12); for (const s of [-1, 1]) b.rod([s * 0.25, 0, -0.2], [s * 0.25, 0.46, 0.24], 0.013, K, 6).rod([s * 0.25, 0, 0.26], [s * 0.25, 0.46, -0.2], 0.013, K, 6).rod([s * 0.25, 0.44, 0.24], [s * 0.25, 0.94, 0.31], 0.013, K, 6);
  b.rod([0.3, 0.62, -0.3], SPICKA.map((v, i) => (v + [0.3, 0.62, -0.3][i]) / 2), 0.014, 0x23262a, 6).rod(SPICKA.map((v, i) => (v + [0.3, 0.62, -0.3][i]) / 2), SPICKA, 0.007, 0x3a2f28, 5).rod([0.3, 0, -0.75], [0.3, 0.78, -0.75], 0.011, K, 5).rod([0.25, 0.7, -0.45], [0.35, 0.7, -0.45], 0.04, 0xb9bec2, 8);
  b.rod([-0.62, 0, -0.1], [-0.62, 0.3, -0.1], 0.15, 0x2f6fb0, 12).rod([-0.62, 0.3, -0.1], [-0.62, 0.305, -0.1], 0.135, 0x23404f, 12).box(0.72, 0.13, 0.25, 0.44, 0.24, 0.26, 0x3f5a3a).box(0.72, 0.27, 0.25, 0.46, 0.04, 0.28, 0x2c4028); return b.build();
}
export class PriVode extends Stvorce {
  /** h navyše vlak(x, z) → najbližší idúci vlak { x, z, d, v } alebo null */
  constructor(h) {
    super(h, 230, 2600); const siet = (g, m) => { const o = new THREE.InstancedMesh(g, m, NAJ); o.count = 0; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; h.scene.add(o); return o; }, m = new THREE.MeshLambertMaterial({ vertexColors: true }), p = new Builder(); p.rod([0, -0.03, 0], [0, 0.03, 0], 0.035, 0xf4f4ee, 8).rod([0, 0.03, 0], [0, 0.07, 0], 0.035, 0xd8301c, 8).rod([0, 0.07, 0], [0, 0.17, 0], 0.007, 0xd8301c, 4);
    this.V = { vyb: siet(vybava(), m), plav: siet(p.build(), m) }; this.M = new THREE.Matrix4(); this.vl = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xc9d2d6, transparent: true, opacity: 0.55 })); this.vl.geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NAJ * 6), 3)); this.vl.frustumCulled = false; this.vl.visible = false; h.scene.add(this.vl);
  }
  reset() { super.reset(); if (!this.V) return; for (const o of Object.values(this.V)) o.count = 0; this.vl.visible = false; }
  /** miesto na brehu, z ktorého prút dočiahne nad vodu */
  miesta(ch) {
    const { net, land } = this.h, id = cislo(miesto(net, (ch.cx + 0.5) * 200, (ch.cz + 0.5) * 200), 821); if (nah(id, 1) > 0.55) return [];
    for (let i = 0; i < 22; i++) { const x = (ch.cx + nah(id, 2, i)) * 200, z = (ch.cz + nah(id, 3, i)) * 200, w = land.at(x, z); if (!w || w[2] < 130) continue; const a0 = nah(id, 4, i) * 6.283;
      for (let k = 0; k < 12; k++) { const a = a0 + k * 0.5236, ux = Math.cos(a), uz = Math.sin(a); let r = 1; for (; r < 22; r++) { const q = land.at(x + ux * r, z + uz * r); if (!q) return null; if (q[2] < 40) break; } if (r > 21) continue; const X = x + ux * (r + 0.9), Z = z + uz * (r + 0.9), q = land.at(X, Z), f = land.at(X - ux * DAL, Z - uz * DAL); if (!q || !f) return null; if (q[2] > 30 || q[1] < 60 || q[3] > 110 || f[2] < 130 || q[0] - f[0] > 0.9 || q[0] < f[0] || land.vDome(X, Z, 2) || net.near(X, Z, 14) < 11 || net.near(X - ux * DAL, Z - uz * DAL, 9) < 8) continue; const b = land.at(X + ux, Z + uz); if (!b || Math.abs(b[0] - q[0]) > 0.5) continue; return [{ typ: 'rybar', id: cislo(id, 5), x: X, z: Z, a: Math.atan2(ux, uz) }]; } }
    return [];
  }
  sanca(s, H) { const D = this.h.domoch; return this.h.ces.prsi || D.sneh(s.y) || H < 5 || H > 20.3 ? 0 : H < 10 || H > 16 ? 0.85 : 0.5; }
  obsad(s, h) { return [this.clovek(s, h, 0, { x: s.x, z: s.z, a: s.a, typ: 5 })]; }
  krok(dt, c) {
    if ((this.tH -= dt) <= 0) this.hladaj(c); const { land, plan, domoch } = this.h, T = plan.cas(), A = this.A.slice(0, NAJ), p = this.vl.geometry.attributes.position; if (!A.length) { for (const o of Object.values(this.V)) o.visible = false; this.vl.visible = false; return; }
    A.forEach((s, i) => { const ca = Math.cos(s.a), sa = Math.sin(s.a), W = (x, z) => [s.x + x * ca + z * sa, s.z - x * sa + z * ca], [fx, fz] = W(0.3 + Math.sin(T * 0.21 + i) * 0.12, -DAL), f = land.at(fx, fz), zab = Math.sin(T * 0.13 + s.id % 50) > 0.96 ? Math.abs(Math.sin(T * 7)) * 0.07 : 0, yv = (f ? f[0] : s.y) + Math.sin(T * 1.4 + i * 2) * 0.012 - zab, [tx, tz] = W(SPICKA[0], SPICKA[2]); s.yv = yv; this.V.vyb.setMatrixAt(i, this.M.makeRotationY(s.a).setPosition(s.x, s.y, s.z)); this.V.plav.setMatrixAt(i, this.M.makeTranslation(fx, yv, fz)); p.setXYZ(i * 2, tx - c.x, s.y + SPICKA[1] - c.y, tz - c.z); p.setXYZ(i * 2 + 1, fx - c.x, yv + 0.1 - c.y, fz - c.z); });
    for (const o of Object.values(this.V)) { o.count = A.length; o.visible = true; o.instanceMatrix.needsUpdate = true; } this.vl.position.set(c.x, c.y, c.z); this.vl.geometry.setDrawRange(0, A.length * 2); p.needsUpdate = true; this.vl.visible = true; domoch.navyse = (domoch.navyse || []).concat(A.map((s) => s.L[0]));
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { vybava };
