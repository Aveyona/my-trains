// Žlté šípky na trati pri vlastnom vlaku: 50 m pred výhybkou a kúsok za ňou ukazujú, na ktorú koľaj výhybka vedie.
import * as THREE from 'three';

const DOSAH = 1200, PRED = 50, ZA = 32, ROZ = 7;

export class Cesta {
  /** h = { scene, net, I } */
  constructor(h) { this.h = h; this.M = null; this.sig = ''; this.mat = new THREE.MeshBasicMaterial({ color: 0xffc21f, transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false }); }
  skry() { if (this.M) { this.h.scene.remove(this.M); this.M.geometry.dispose(); this.M = null; } this.sig = ''; }
  /** zap = má sa ukazovať */
  update(zap) {
    const { net, I, scene } = this.h, P = I.path; if (!zap || !P || !P.length) { if (this.M || this.sig) this.skry(); return; }
    const f = P[0], V = P.filter((p) => p.opts && p.opts.length > 1 && p.d0 + p.len < DOSAH), sig = [net.gen, f.e, f.sign, ...P.filter((p) => p.d0 < DOSAH + ZA).map((p) => p.e), ...V.map((p) => p.key)].join(); if (sig === this.sig) return; this.skry(); this.sig = sig; if (!V.length) return;
    const z0 = net.at(f.e, f.from), ox = z0.x, oz = z0.z, S = [], X = []; let po = -1e9;
    for (const v of V) for (let k = -Math.floor(PRED / ROZ); k * ROZ <= ZA; k++) {
      const d = v.d0 + v.len + k * ROZ; if (d < po + ROZ * 0.7) continue; const p = P.find((q) => d >= q.d0 && d < q.d0 + q.len); if (!p) continue; po = d;
      const s = p.from + p.sign * (d - p.d0), a = net.at(p.e, s), y = net.y(p.e, s) + 0.05, tx = a.tx * p.sign, tz = a.tz * p.sign, n = S.length / 3; for (const [u, o] of [[1.5, 0], [0.1, 0.62], [-0.9, 0.62], [0.5, 0], [-0.9, -0.62], [0.1, -0.62]]) S.push(a.x - ox + tx * u - tz * o, y, a.z - oz + tz * u + tx * o); X.push(n, n + 1, n + 2, n, n + 2, n + 3, n, n + 3, n + 4, n, n + 4, n + 5);
    }
    if (!X.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(S, 3)); g.setIndex(X); this.M = new THREE.Mesh(g, this.mat); this.M.position.set(ox, 0, oz); this.M.renderOrder = 3; scene.add(this.M);
  }
}
