// Vozidlo s majákmi v premávke: modrá žiara okolo neho a siréna. Naraz je na cestách v okolí najviac jedno.
import * as THREE from 'three';
export class Majak {
  constructor(scene, snd) { this.scene = scene; this.snd = snd && snd.sirena ? snd : { sirena() {} }; /* editor a skúšky zvuk nemajú */ this.d = 0; }
  stavba() {
    const n = 32, D = new Uint8Array(n * n * 4); for (let i = 0; i < n * n; i++) { const r = Math.hypot((i % n) - 15.5, (i / n | 0) - 15.5) / 15.5, v = Math.max(0, 1 - r) ** 2 * 255; D.set([v, v, v, 255], i * 4); }
    const t = new THREE.DataTexture(D, n, n); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; this.G = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: 0x2a62ff, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); this.scene.add(this.G);
  }
  update(c, kde, oko, noc) {
    if (!c) { if (this.G) this.G.visible = false; if (this.d) { this.d = 0; this.snd.sirena(0); } return; } if (!this.G) this.stavba();
    const D = Math.hypot(c.x - kde.x, c.z - kde.z), t = performance.now() / 1000, f = (t * 1.25) % 0.5, s = f < 0.09 || (f > 0.17 && f < 0.26) ? 1 : 0.25; this.G.visible = D < 1200; this.G.position.set(c.x, c.y + (c.k === 14 ? 3.1 : c.k === 13 ? 2.45 : 1.6), c.z); this.G.scale.setScalar((noc > 0.4 ? 5.5 : 2.6) + D * 0.006); this.G.material.opacity = s * (noc > 0.4 ? 0.75 : 0.4);
    let smer = 0, vpred = 0.5, w = 0; if (oko) { const M = oko.matrixWorld.elements, x = c.x - oko.position.x, z = c.z - oko.position.z, L = Math.max(5, Math.hypot(x, z)); smer = Math.max(-1, Math.min(1, (x * M[0] + z * M[2]) / L)); vpred = -(x * M[8] + z * M[10]) / L; }
    if (this.d && t > this.t) w = Math.max(-45, Math.min(45, (D - this.d) / Math.max(0.005, t - this.t))); this.w = (this.w || 0) + (w - (this.w || 0)) * 0.08; this.d = D; this.t = t; this.snd.sirena(D < 650 ? 0.16 * (1 - D / 650) ** 2.2 : 0, t, smer, 340 / (340 + this.w), vpred);
  }
}
