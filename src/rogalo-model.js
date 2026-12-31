// Motorové rogalo: trojkolka s pilotom, tlačná vrtuľa za chrbtom a plátenné krídlo nad hlavou. Nos k −z, kolesá v nule, jednotky metre.
import * as THREE from 'three';
import { Builder } from './build.js';

const RAM = 0x2b2f34, KRID = [0xf4f4ef, 0xd62f2f, 0x1f5fa8], KOZA = 0xe2b48c;
let G = null;
function tvary() {
  if (G) return G; const b = new Builder(), k = new Builder(), v = new Builder(), kol = (x, z) => { b.rod([x - 0.07, 0.2, z], [x + 0.07, 0.2, z], 0.2, 0x191b1d, 12); b.rod([x - 0.08, 0.2, z], [x + 0.08, 0.2, z], 0.09, 0xc9ced2, 8); };
  kol(0, -1.25); kol(-0.82, 0.55); kol(0.82, 0.55); b.rod([0, 0.42, -1.3], [0, 0.42, 0.75], 0.045, RAM); b.rod([-0.82, 0.2, 0.55], [0, 0.5, 0.35], 0.03, RAM); b.rod([0.82, 0.2, 0.55], [0, 0.5, 0.35], 0.03, RAM); b.rod([0, 0.2, -1.25], [0, 0.45, -1.1], 0.03, RAM); b.box(0, 0.36, -1.25, 0.24, 0.05, 0.5, 0xd62f2f);
  b.rod([0, 0.42, 0.7], [0, 2.35, 0.28], 0.04, RAM); b.rod([0, 0.42, -1.2], [0, 2.35, 0.28], 0.022, RAM); // stožiar a predná vzpera
  b.box(0, 0.56, 0.02, 0.5, 0.1, 0.55, 0x3a3f45); b.box(0, 0.85, 0.3, 0.48, 0.55, 0.1, 0x3a3f45); b.box(0, 0.62, -1.12, 0.62, 0.5, 0.5, 0xd62f2f, 0, 0.35); b.box(0, 0.9, -1.2, 0.5, 0.24, 0.03, 0x8fb4c8, 0, 0.7); // sedačka a predný kryt
  b.box(0, 0.98, 0.72, 0.5, 0.42, 0.5, 0x53595f); b.rod([-0.34, 0.8, 0.62], [-0.34, 0.8, 1], 0.07, 0x9aa1a6, 8); b.rod([0.34, 0.95, 0.6], [0.34, 1.1, 0.95], 0.05, 0x9aa1a6, 8); b.rod([0, 1.1, 0.95], [0, 1.1, 1.13], 0.07, 0xb9bec2, 8); // motor
  // pilot: kombinéza, prilba, ruky na hrazde, nohy vpredu
  b.box(0, 0.95, 0.08, 0.4, 0.62, 0.26, 0x2f4a6b); b.geo(new THREE.SphereGeometry(0.17, 12, 9), 0xf0f0ea, new THREE.Matrix4().setPosition(0, 1.44, 0.05)); b.box(0, 1.42, -0.1, 0.24, 0.1, 0.06, 0x20262c); b.box(0, 1.27, 0.06, 0.13, 0.1, 0.13, KOZA);
  for (const s of [-1, 1]) { b.rod([s * 0.13, 0.68, -0.05], [s * 0.17, 0.78, -0.5], 0.085, 0x26364a); b.rod([s * 0.17, 0.78, -0.5], [s * 0.18, 0.45, -0.95], 0.07, 0x26364a); b.box(s * 0.18, 0.42, -1.02, 0.11, 0.12, 0.27, 0x1c1c1c); b.rod([s * 0.2, 1.16, 0.06], [s * 0.36, 1.03, -0.2], 0.06, 0x2f4a6b); b.rod([s * 0.36, 1.03, -0.2], [s * 0.42, 1.18, -0.48], 0.05, 0x2f4a6b); b.box(s * 0.42, 1.2, -0.52, 0.09, 0.09, 0.09, 0x22262a); }
  // krídlo v súradniciach závesu (0 = vrch stožiara): šíp, dva farebné pásy, žebrá, trojuholník hrazdy
  const S = 5, nos = [0, 0.12, -1.5], kon = [S, -0.18, 1.25], zad = [0, 0.22, 1.35], pas = (a, c, f0, f1, s) => { const L = (p, q, t) => [s * (p[0] + (q[0] - p[0]) * t), p[1] + (q[1] - p[1]) * t + Math.sin(t * Math.PI) * 0.12, p[2] + (q[2] - p[2]) * t], A = L(nos, kon, f0), B = L(nos, kon, f1), Z = (t) => { const p = L(zad, [S, -0.12, 1.75], t); p[1] += 0.03; return p; }, C = Z(f1), D = Z(f0), H = (p, q) => [(p[0] * 2 + q[0]) / 3, (p[1] * 2 + q[1]) / 3 + 0.2 * (1 - (f0 + f1) / 2.6), (p[2] * 2 + q[2]) / 3], E = H(A, D), F = H(B, C); for (const q of s > 0 ? [[A, E, F, B], [E, D, C, F], [B, C, D, A]] : [[B, F, E, A], [F, C, D, E], [A, D, C, B]]) k.quad(...q, c); };
  for (const s of [-1, 1]) { [[KRID[1], 0, 0.22], [KRID[0], 0.22, 0.5], [KRID[0], 0.5, 0.74], [KRID[2], 0.74, 1]].forEach(([c, a, z]) => pas(0, c, a, z, s)); k.rod([0, 0.1, -1.5], [s * S, -0.2, 1.25], 0.035, RAM); k.rod([0, 0.06, -0.1], [s * 2.6, -0.02, -0.06], 0.025, RAM); k.rod([0, 0, -0.1], [s * 0.72, -1.32, -0.72], 0.018, 0x3b4046); k.rod([s * 0.72, -1.32, -0.72], [s * 2.6, -0.02, -0.06], 0.007, 0x777c80, 4); }
  k.rod([-0.72, -1.32, -0.72], [0.72, -1.32, -0.72], 0.02, 0x3b4046); k.rod([0, 0.05, -1.5], [0, 0.12, 1.4], 0.03, RAM);
  for (const a of [0, 2.094, 4.189]) v.rod([0, 0, 0], [Math.sin(a) * 0.84, Math.cos(a) * 0.84, 0], 0.045, 0x1c1c1c, 5); v.rod([0, 0, -0.05], [0, 0, 0.08], 0.08, 0xd62f2f, 8);
  return (G = { b: b.build(), k: k.build(), v: v.build(), m: new THREE.MeshLambertMaterial({ vertexColors: true }), kd: new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), d: new THREE.CircleGeometry(0.86, 20), dm: new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide }), t: new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), tm: new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.32, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }) });
}
/** jedno rogalo: { G, daj(T, dt, zem), dnu(b), uprac() }; T = { x, y, z, a, p, r, ot } */
export class RogaloModel {
  constructor(scene) {
    const g = tvary(); this.scene = scene; this.G = new THREE.Group(); this.G.rotation.order = 'YXZ'; this.telo = new THREE.Mesh(g.b, g.m); this.kr = new THREE.Mesh(g.k, g.kd); this.kr.position.set(0, 2.38, 0.28); this.vr = new THREE.Mesh(g.v, g.m); this.di = new THREE.Mesh(g.d, g.dm); this.vr.position.set(0, 1.1, 1.18); this.di.position.set(0, 1.1, 1.2); this.telo.castShadow = this.kr.castShadow = true; this.G.add(this.telo, this.kr, this.vr, this.di); this.tien = new THREE.Mesh(g.t, g.tm); this.tien.renderOrder = 2; scene.add(this.G, this.tien); this.f = 0;
  }
  daj(T, dt, zem) {
    const { G } = this; G.visible = true; G.position.set(T.x, T.y, T.z); G.rotation.set((T.p || 0) * 0.6, T.a, -(T.r || 0) * 0.7); this.kr.rotation.set((T.p || 0) * 0.5, 0, -(T.r || 0) * 0.45); const ot = T.ot || 0; this.f += dt * ot * 40; this.vr.rotation.z = this.f; this.vr.visible = ot < 0.6; this.di.visible = ot > 0.25;
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem; this.tien.visible = h > 0.4 && h < 160; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); const s = 2.6 + h * 0.01; this.tien.scale.set(s, 1, s); }
  }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); }
}
