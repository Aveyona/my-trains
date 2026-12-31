// Spaľovací motor rušňa (naftový, pri spec.benzin benzínový): otáčky, tlak a teplota oleja, voda, palivo a dym z výfuku. Elektrických rušňov sa netýka.
import * as THREE from 'three';
import { ParaDym } from './kotol.js';

export class Diesel {
  /** scene = svet, S = stav jazdy */
  constructor(scene, S) {
    this.S = S; this.ot = 0; this.olejt = 38; this.voda = 45; this.olej = 0; this.palivo = 0.92; this.cas = 0; this.v = new THREE.Vector3();
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,.9)'); q.addColorStop(0.5, 'rgba(255,255,255,.35)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); this.pd = new ParaDym(scene, S);
    this.D = Array.from({ length: 30 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, color: 0x3a3836, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; scene.add(s); return { s, t: 9, T: 1, v: new THREE.Vector3(), k: 0 }; });
  }
  get stav() { return { ot: this.ot, olej: this.olej, olejt: this.olejt, voda: this.voda, palivo: this.palivo }; }
  krok(dt, spec, loco, noc) {
    const S = this.S; for (const d of this.D) if (d.s.visible) { d.t += dt; if (d.t > d.T) { d.s.visible = false; continue; } d.v.y *= 1 - dt * 0.5; d.v.x *= 1 - dt * 0.8; d.v.z *= 1 - dt * 0.8; d.s.position.addScaledVector(d.v, dt); const k = d.t / d.T; d.s.scale.setScalar((0.35 + k * 2.6) * (spec.oblak || 1)); d.s.material.opacity = d.k * (1 - k) * Math.min(1, d.t * 8); }
    if (spec.para || this.pd.D) this.pd.krok(dt, spec, loco, noc, this.huka && this.huka()); if (spec.electric || !S.run) return; const [lo, hi] = spec.ot, cp = this.ot, bezi = S.hv !== false, ciel = bezi ? lo + (hi - lo) * Math.max(S.tract || 0, (S.power || 0) / 10 * 0.9 * (S.brake > 0.5 ? 0 : 1)) : 0;
    this.ot += (ciel - this.ot) * (1 - Math.exp(-dt / (bezi ? (this.ot < lo * 0.9 ? 1.3 : spec.benzin ? 0.9 : 1.9) : 1.1))); const z = this.ot / hi; this.olej += ((this.ot > 200 ? 2.4 + z * 3 : S.maz ? 1.2 : 0) - this.olej) * (1 - Math.exp(-dt / 1.6)); const teplo = bezi ? 70 + (S.tract || 0) * 20 : 30; this.olejt += (teplo + 4 - this.olejt) * dt / 160; this.voda += (teplo - this.voda) * dt / 110; if (bezi) this.palivo = Math.max(0.05, this.palivo - dt * (0.000002 + z * z * 0.00002));
    // dym: sivý na voľnobeh, tmavý pri pridaní a pri štarte; benzínový motor skoro nedymí, len pri štarte a pridaní pustí svetlý obláčik
    if (!bezi || !loco.dym) return; const rast = Math.max(0, (this.ot - cp) / Math.max(dt, 0.001) / 180), B = spec.benzin, sila = Math.min(1, 0.12 + (S.tract || 0) * 0.35 + rast * (B ? 0.3 : 0.9)); this.cas -= dt; if (this.cas > 0) return; this.cas = 0.3 - sila * 0.21;
    const d = this.D.reduce((a, q) => (q.t - (q.s.visible ? 0 : -9) > a.t - (a.s.visible ? 0 : -9) ? q : a)); (loco.mod ? loco.mod.body : loco.body).localToWorld(this.v.set(...loco.dym)); d.s.position.copy(this.v); const y = loco.body.rotation.y, vz = S.v * 0.35 * (S.flip || 1); d.v.set(-Math.sin(y) * vz + (Math.random() - 0.5) * 0.5, 2.2 + sila * 2.2 + Math.random() * 0.6, -Math.cos(y) * vz + (Math.random() - 0.5) * 0.5); d.t = 0; d.T = 1.6 + Math.random() * 1.2 + sila; d.k = B ? 0.05 + sila * 0.16 : 0.1 + sila * 0.5; d.s.material.color.setScalar((B ? 0.66 : 0.34 - sila * 0.22) * (1 - noc * 0.85)); d.s.scale.setScalar(0.35 * (spec.oblak || 1)); d.s.visible = true;
  }
}
