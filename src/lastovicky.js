// Lastovičky: kŕdlik, ktorý od jari do jesene cez deň loví hmyz nízko nad lúkou. Jedno hromadné kreslenie, najviac 9 vtákov, lietajú po osmičkách okolo miesta pri hráčovi.
// Miesto sa vyberie na otvorenej ploche (nie les, nie voda) 40 až 120 m od hráča a drží sa, kým hráč neodíde ďalej než 320 m.
import * as THREE from 'three';

const N = 9, nah = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
/** tvar lastovičky: úzke kosákovité krídla, krátke telo a vidlicový chvost; predok smeruje k -z, rozpätie 0,32 m */
function tvar() {
  const P = [], C = [], tm = [0.07, 0.09, 0.16], br = [0.93, 0.9, 0.84], hr = [0.55, 0.2, 0.12], t = (a, b, c, f) => { for (const q of [a, b, c]) { P.push(...q); C.push(...f); } };
  for (const s of [-1, 1]) { t([0, 0.005, -0.03], [s * 0.09, 0.012, -0.015], [0, 0.005, 0.03], tm); t([s * 0.09, 0.012, -0.015], [s * 0.16, 0.008, 0.045], [0, 0.005, 0.03], tm); t([0, 0, 0.05], [s * 0.012, 0, 0.06], [s * 0.03, 0, 0.13], tm); } // krídla a vidlica chvosta
  t([0, 0.012, -0.075], [0.014, 0.004, 0], [-0.014, 0.004, 0], tm); t([0.014, 0.004, 0], [0, 0.006, 0.06], [-0.014, 0.004, 0], tm); t([0, -0.004, -0.07], [-0.013, -0.006, 0], [0.013, -0.006, 0], hr); t([-0.013, -0.006, 0], [0, -0.004, 0.055], [0.013, -0.006, 0], br); // chrbát, hrdzavé hrdlo, biele brucho
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); return g;
}
export class Lastovicky {
  /** h = { scene, net, land, rok(), hod() } */
  constructor(h) { this.h = h; this.m = null; this.s = null; this.t = 0; this.tH = 0; this.o = new THREE.Object3D(); }
  smu() { const r = this.h.rok(), d = this.h.hod(); return r !== 'zima' && d > 6 && d < 19.5; }
  /** otvorená plocha pri hráčovi, alebo null */
  miesto(c) { const { land, net } = this.h; for (let i = 0; i < 6; i++) { const u = Math.random() * 6.2832, d = 40 + Math.random() * 80, x = c.x + Math.cos(u) * d, z = c.z + Math.sin(u) * d, a = land.at(x, z); if (!a || a[3] > 90 /* les */ || a[2] > 140 /* voda */ || net.near(x, z, 12) < 10) continue; return { x, z, y: a[0] }; } return null; }
  skry() { if (this.m) this.m.visible = false; this.s = null; }
  update(c, dt) {
    if ((this.tH -= dt) <= 0) { this.tH = 2; if (!this.smu()) return this.skry(); if (this.s && Math.hypot(this.s.x - c.x, this.s.z - c.z) > 320) this.s = null; if (!this.s) { this.s = this.miesto(c); if (!this.s) return this.skry(); } }
    const s = this.s; if (!s) return; if (!this.m) { this.m = new THREE.InstancedMesh(tvar(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), N); this.m.frustumCulled = false; this.m.castShadow = false; this.h.scene.add(this.m); } this.m.visible = true; this.t += dt;
    const o = this.o; for (let i = 0; i < N; i++) { // osmička: každý vták má vlastnú veľkosť, rýchlosť a natočenie dráhy
      const R = 14 + nah(i, 1) * 26, w = (9 + nah(i, 2) * 4) / R, f = this.t * w + nah(i, 3) * 6.2832, u = nah(i, 4) * 6.2832, cu = Math.cos(u), su = Math.sin(u), lx = Math.sin(f) * R, lz = Math.sin(2 * f) * R * 0.5, vx = Math.cos(f) * R * w, vz = Math.cos(2 * f) * R * w;
      const x = s.x + lx * cu - lz * su, z = s.z + lx * su + lz * cu, dx = vx * cu - vz * su, dz = vx * su + vz * cu, y = s.y + 1.2 + nah(i, 5) * 2.5 + Math.sin(f * 1.7 + i) * 1.1 + Math.max(0, Math.sin(f * 0.31 + i * 2)) * 4;
      o.position.set(x, y, z); o.rotation.set(0, Math.atan2(-dx, -dz), Math.cos(f) * 0.7 + Math.sin(this.t * 19 + i) * 0.25, 'YXZ'); o.updateMatrix(); this.m.setMatrixAt(i, o.matrix); }
    this.m.instanceMatrix.needsUpdate = true;
  }
}
