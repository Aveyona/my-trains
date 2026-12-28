// Bežný deň v depe: mechanik pri pracovnom stole, človek s vozíkom, majster s papiermi a upratovač. V Depe v menu aj v halách pri staniciach.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { efekty } from './efekty.js';
import { nah, cislo } from './plan-aut.js';

POZY.zameta = (G, t) => { const s = Math.sin(t * 3.4); G.children[4].rotation.set(0.62 + s * 0.1, 0, 0.42); G.children[5].rotation.set(0.36 + s * 0.12, 0, -0.1 + s * 0.16); G.rotation.x = -0.12; G.children[1].rotation.x = -0.3; };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), REF = 0xe6ee4a;
const prilba = (c) => (b) => { b.geo(new THREE.SphereGeometry(0.128, 12, 8, 0, 6.3, 0, 1.7), c, new THREE.Matrix4().setPosition(0, 1.67, 0.005)).box(0, 1.665, -0.13, 0.18, 0.02, 0.08, c).box(0, 1.24, 0, 0.355, 0.045, 0.262, REF); };
const metla = (b) => { b.rod([0, -0.2, -0.02], [0, -1.4, -0.02], 0.015, 0xb58a55, 6).box(0, -1.41, -0.02, 0.44, 0.07, 0.07, 0x7a3a1c).box(0, -1.47, -0.02, 0.42, 0.08, 0.06, 0x2a2a2c); }, papier = (b) => b.box(0, -0.58, -0.08, 0.2, 0.014, 0.28, 0xf1f1ec), zvaracka = (b) => b.rod([0, -0.52, 0], [0, -0.72, -0.16], 0.02, 0x2b2e31, 6).rod([0, -0.72, -0.16], [0, -0.78, -0.3], 0.008, 0xc8a050, 5);
function vozik() { const b = new Builder(); b.box(0, 0.32, 0, 0.62, 0.05, 1.0, 0x55595c).box(0, 0.62, 0, 0.6, 0.05, 0.98, 0x55595c); for (const x of [-0.27, 0.27]) { for (const z of [-0.44, 0.44]) b.rod([x, 0.1, z], [x, 0.66, z], 0.018, 0x2b62a0, 6).rod([x - 0.02, 0.08, z], [x + 0.02, 0.08, z], 0.08, 0x17181a, 10); b.rod([x, 0.62, 0.48], [x, 0.98, 0.62], 0.018, 0x2b62a0, 6); } b.rod([-0.27, 0.98, 0.62], [0.27, 0.98, 0.62], 0.02, 0x17181a, 7); b.box(-0.12, 0.72, -0.18, 0.28, 0.16, 0.42, 0xc42b24).box(0.17, 0.7, 0.1, 0.16, 0.12, 0.3, 0x3a7a4a).rod([-0.1, 0.45, 0.2], [0.18, 0.45, 0.2], 0.1, 0x8d9296, 12).box(0.05, 0.41, -0.25, 0.4, 0.12, 0.3, 0xb58a55); const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; return m; }

export class ZivotDepa {
  /** scene = kde sa kreslí; h = { efekt = iskry len v jazde } */
  constructor(scene, h = {}) { this.scene = scene; this.h = h; this.C = []; this.T = 0; this.kl = null; }
  get ide() { return this.C.length > 0; }
  reset() { for (const q of this.C) { q.c.zahod(); if (q.v) { this.scene.remove(q.v); q.v.geometry.dispose(); } } this.C = []; this.kl = null; if (this.blk) { this.scene.remove(this.blk); this.blk = null; } }
  clen(y, o, vyb, x, z, a = 0) { const c = new Clen({ scene: this.scene, ces: { zem: this.h.zem || (() => y) } }, mat, { hore: 0x2a4f86, dole: 0x26364e, ciapka: 0, uniforma: 0, vlasy: 0x3a2618, ...o }, vyb); c.na(x, z, y); c.y = y; c.a = a; const q = { c }; this.C.push(q); return q; }
  /** L = [{ kto, B: [[x, z, natočenie], …] }], y = podlaha */
  zacni(kl, L, y) {
    if (this.kl === kl) return; this.reset(); this.kl = kl; for (const { kto, B } of L) { const [x, z, a = 0] = B[0];
      if (kto === 'zvarac') { const q = this.clen(y, { hore: 0x5a4a3a, dole: 0x2f2c28 }, { doplnky: (b) => { prilba(0x2b2e31)(b); b.box(0, 1.6, -0.13, 0.2, 0.24, 0.03, 0x1a1c1e); }, nastroj: zvaracka }, x, z, a); q.zv = 1; q.a = a; q.c.cakaj(1e6, 'praca', a); }
      else if (kto === 'vozik') { const q = this.clen(y, {}, { doplnky: prilba(0xd8641a) }, x, z, a); q.c.vzdy = 'tlaci'; q.v = vozik(); this.scene.add(q.v); this.slucka(q, B, 1.05, [4, 'volny']); }
      else if (kto === 'majster') { const q = this.clen(y, { hore: 0x5d646b, dole: 0x23272b, vlasy: 0x9a958c }, { doplnky: prilba(0xf1f1ec), nastroj: papier }, x, z, a); this.slucka(q, B, 0.95, [9, 'zapisuje']); }
      else { const q = this.clen(y, { hore: 0x3a6a4a, dole: 0x2c3a30 }, { doplnky: (b) => b.box(0, 1.24, 0, 0.355, 0.045, 0.262, REF), nastroj: metla }, x, z, a); q.c.vzdy = 'zameta'; this.slucka(q, B, 0.32, [1.2, 'zameta']); } }
  }
  /** chodí medzi bodmi stále dookola, na konci sa zastaví */
  slucka(q, B, r, [t, poza]) { let i = 0; const dalej = () => { i = (i + 1) % B.length; const [x, z, a] = B[i]; q.c.chod(x, z, r).cakaj(t * (0.7 + nah(i, 5) * 0.8), poza, a).robi(dalej); }; q.c.cakaj(0.5 + nah(B.length, 3) * 3, poza, B[0][2]).robi(dalej); }
  krok(dt) {
    if (!this.C.length) return; this.T += dt; for (const q of this.C) { const c = q.c; c.krok(dt, this.T); if (q.v) { q.v.position.set(c.x - Math.sin(c.a) * 1.0, c.y, c.z - Math.cos(c.a) * 1.0); q.v.rotation.y = c.a; }
      if (q.zv) { const on = (this.T * 0.23) % 1 < 0.62; if (!this.blk) { this.blk = new THREE.Mesh(new THREE.IcosahedronGeometry(0.05, 0), new THREE.MeshBasicMaterial({ color: 0xcfe6ff, fog: false })); this.scene.add(this.blk); } const R = c.ruka(new THREE.Vector3(0, -0.8, -0.32)); this.blk.position.copy(R); this.blk.visible = on && Math.sin(this.T * 61) > -0.4; this.blk.scale.setScalar(0.7 + Math.abs(Math.sin(this.T * 47)) * 0.8); if (on && this.h.efekt) efekty(this.scene).daj('iskry', [R.x, R.y, R.z], [0, 0.8, 0], 22 * dt, 1.8, 0.02); } }
  }
  /** Depo v menu */
  menu() { this.zacni('menu', [{ kto: 'zvarac', B: [[15.1, -13, -Math.PI / 2]] }, { kto: 'vozik', B: [[6.7, 2], [6.7, 34], [13.4, 34], [13.4, 2]] }, { kto: 'majster', B: [[-6.4, -10, -Math.PI / 2], [-6.4, 4, -Math.PI / 2], [6.2, -17, 0.6]] }, { kto: 'upratovac', B: [[-6.6, 9], [-6.6, 24], [-5.7, 24], [-5.7, 9]] }], 0); }
  /** hala pri stanici: miesta sa hľadajú podľa pôdorysu, ďaleko od koľají; false = nedá sa */
  stanica(m, net) {
    if (this.kl === m) return true; if (!m.geo) return false; const { B, V } = m.geo, [ux, uz] = m.os, X0 = net.X(m.p[0]), Z0 = net.Z(m.p[1]), kol = (u, v) => { let d = 99; for (const [p, q] of V) { const dx = q[0] - p[0], dz = q[1] - p[1], t = Math.max(0, Math.min(1, ((u - p[0]) * dx + (v - p[1]) * dz) / (dx * dx + dz * dz || 1e-9))); d = Math.min(d, Math.hypot(p[0] + dx * t - u, p[1] + dz * t - v)); } return d; }, ok = (u, v) => m.vnutri(u + 0.8, v + 0.8) && m.vnutri(u - 0.8, v - 0.8) && kol(u, v) > 3.3, S = (u, v) => [X0 + u * ux - v * uz, Z0 + u * uz + v * ux], y0 = net.yNear(X0, Z0, 60), h = cislo(m.depo, 31), P = [];
    if (y0 === null) return false; for (let i = 0; i < 90 && P.length < 3; i++) { const u = B[0] + 2 + nah(h, i, 1) * (B[1] - B[0] - 4), v = B[2] + 2 + nah(h, i, 2) * (B[3] - B[2] - 4); if (!ok(u, v) || P.some((q) => Math.hypot(q[0] - u, q[1] - v) < 6)) continue; let e = u; for (let k = 1; k <= 12 && ok(u + k, v); k++) e = u + k; P.push([u, v, e]); } if (!P.length) { this.reset(); this.kl = m; return false; }
    const L = P.map(([u, v, e], i) => { const [x, z] = S(u, v), [x2, z2] = S(e, v), a = Math.atan2(-ux, -uz); return { kto: ['majster', 'upratovac', 'vozik'][i], B: e - u > 2 ? [[x, z, a], [x2, z2, a + Math.PI]] : [[x, z, a], [x + 0.01, z, a + 1.5]] }; }); if (L[2] && P[2][2] - P[2][0] < 4) L.pop(); this.zacni(m, L, y0 - 0.05); return true;
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { prilba, metla, papier, zvaracka, vozik };
