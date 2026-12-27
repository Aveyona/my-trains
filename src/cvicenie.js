// Cvičenie hasičov pri dedine: auto, dve hadice, terč v tvare priečelia domu a mladí hasiči, ktorí sa pozerajú. V sobotu doobeda a v stredu a piatok popoludní.
// Miesto sa hľadá ako pri stavbe (stavba.js): voľná rovná tráva neďaleko trate, na mape inak vyznačené nie je.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Stavba } from './stavba.js';
import { ZivotDepa } from './zivot-depa.js';
import { vozidlo } from './zasah.js';
import { nah, cislo } from './plan-aut.js';
import { efekty } from './efekty.js';

const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), REF = 0xe9ee5a, f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const vystroj = (c) => (b) => { b.geo(new THREE.SphereGeometry(0.13, 14, 9, 0, 6.3, 0, 1.75), c, new THREE.Matrix4().setPosition(0, 1.665, 0.005)).geo(new THREE.CylinderGeometry(0.15, 0.158, 0.02, 16), c, new THREE.Matrix4().setPosition(0, 1.64, 0.012)); for (const y of [0.98, 1.22]) b.box(0, y, 0, 0.36, 0.05, 0.27, REF); }, prudnica = (b) => b.rod([0.02, -0.5, 0.05], [0.02, -0.66, -0.34], 0.04, 0xc4231d, 8).rod([0.02, -0.66, -0.34], [0.02, -0.7, -0.46], 0.026, 0xb9bec2, 8);
const STRELCI = [[0.6, -1.5], [0.6, 1.5]];

export class Cvicenie extends Stavba {
  constructor(h) { super(h, [881, 0.14, 24, 95, -10, 9, 5.6, 0.5, 120]); }
  kedy() { if (this.vzdy) return true; const { plan, hod, ces, domoch } = this.h, k = new Date(plan.cas() * 1000).getDay(), H = hod(), s = this.A[0]; return !ces.prsi && !(s && domoch.sneh(s.y)) && (k === 6 ? H > 9 && H < 12.5 : (k === 3 || k === 5) && H > 15.5 && H < 18.3); }
  zrus() { super.zrus(); this.deti = null; }
  postav(s) {
    const { land, scene } = this.h, G = new THREE.Group(), b = new Builder(), m = (this.m = { x: s.x, z: s.z, a: s.a, id: s.id, G }); m.y = land.y(s.x, s.z, 0); const Y = (u, v) => land.y(...this.W(m, u, v), m.y) - m.y, yt = Y(7.4, 0), D = [0xb58a55, 0xa87c48, 0x9a7040];
    // terč: drevené priečelie s oknami, v ktorých horí červená tabuľa
    for (let i = 0; i < 9; i++) { const y = yt + 0.15 + i * 0.3; for (const [z0, z1] of i > 3 && i < 7 ? [[-2, -1.4], [-0.5, 0.5], [1.4, 2]] : [[-2, 2]]) b.box(7.4, y, (z0 + z1) / 2, 0.05, 0.285, z1 - z0, D[i % 3]); } for (const z of [-1.95, 0, 1.95]) b.rod([7.48, yt, z], [7.48, yt + 2.8, z], 0.045, 0x7a5636, 6).rod([7.48, yt + 2.2, z], [8.7, yt, z], 0.035, 0x7a5636, 6); for (const z of [-0.95, 0.95]) b.box(7.62, yt + 1.65, z, 0.03, 0.8, 0.8, 0xd8301c).box(7.6, yt + 1.6, z, 0.03, 0.4, 0.42, 0xf0a01c); b.tri([7.4, yt + 2.72, -2.2], [7.4, yt + 3.6, 0], [7.4, yt + 2.72, 2.2], 0x8a5f38); b.tri([7.4, yt + 2.72, 2.2], [7.4, yt + 3.6, 0], [7.4, yt + 2.72, -2.2], 0x8a5f38);
    STRELCI.forEach(([u, v], i) => { const P = []; for (let k = 0; k <= 16; k++) { const t = k / 16, x = -4.6 + (u + 4.9) * t, z = -0.2 + i * 0.9 + (v - 0.2 - i * 0.9) * t + Math.sin(t * 6.283) * (i ? 0.7 : -0.7), h = Y(x, z) + 0.05 + (t > 0.86 ? (t - 0.86) / 0.14 * 0.85 : t < 0.1 ? (0.1 - t) * 8 : 0); P.push([x, h, z]); } for (let k = 1; k < P.length; k++) b.rod(P[k - 1], P[k], 0.042, i ? 0xe6e2d4 : 0xc8452a, 7); });
    for (const [u, v] of [[-2, 3.9], [0.5, 3.9], [3, 3.9], [5.5, 3.9]]) { const y = Y(u, v); b.geo(new THREE.ConeGeometry(0.15, 0.5, 10), 0xff6a12, new THREE.Matrix4().setPosition(u, y + 0.27, v)).box(u, y + 0.02, v, 0.36, 0.04, 0.36, 0x23262a); } for (const [u, v] of [[-2.4, -3.6], [-1.7, -3.8]]) b.rod([u, Y(u, v), v], [u, Y(u, v) + 0.88, v], 0.29, 0x2b62a8, 14);
    const o = new THREE.Mesh(b.build(), mat); o.castShadow = o.receiveShadow = true; const A = new THREE.Mesh(vozidlo(14), mat); A.castShadow = A.receiveShadow = true; A.position.set(-6.4, Y(-6.4, 0), 0); G.add(o, A); G.position.set(s.x, m.y, s.z); G.rotation.y = s.a; scene.add(G);
    const L = (m.lud = new ZivotDepa(scene, { zem: (x, z, y) => land.y(x, z, y) })), S = (u, v, a) => [...this.W(m, u, v), m.a + a], has = (vyb, B, o2) => L.clen(m.y, { hore: 0x20242c, dole: 0x20242c, vlasy: 0x2a1c14, ...o2 }, { doplnky: vystroj(0xe0c41c), ...vyb }, B[0], B[1], B[2]), T = -Math.PI / 2; L.kl = m; m.str = STRELCI.map(([u, v]) => { const q = has({ nastroj: prudnica }, S(u, v, T)); q.c.cakaj(1e7, 'hadica', m.a + T); const p = has({}, S(u - 1.05, v + 0.1, T)); p.c.cakaj(1e7, 'nesie', m.a + T); return q; });
    L.slucka(has({ doplnky: vystroj(0xf1f1ec) }, S(3, -3.8, 1.2)), [S(3, -3.8, 1.2), S(-0.8, -3.6, -2.4), S(1.6, -3.4, 2.6)], 0.95, [9, 'mava']); L.slucka(has({}, S(-4.7, 1.6, Math.PI / 2)), [S(-4.7, 1.6, Math.PI / 2), S(-4.7, -1.5, Math.PI / 2)], 0.9, [12, 'praca']);
    // mladí hasiči v červených tričkách s vedúcou
    m.deti = []; for (let i = 0; i < 8; i++) { const [x, z] = this.W(m, -1.9 + i * 0.92 + (nah(s.id, i, 1) - 0.5) * 0.3, 4.75 + (i % 2) * 0.55), q = this.h.domoch.clovek(cislo(s.id, i, 2), { x, z, y: 0, a: m.a, typ: 0, dieta: i > 0, r: 0 }); q.y = land.y(x, z, m.y) + 0.02; q.c1 = f3(i ? 0xc42b24 : 0x23314a); q.a0 = m.a - 0.7 + i * 0.12; q.a = q.a0; m.deti.push(q); }
  }
  krok(dt, c) {
    const m = this.najdi(dt, c); if (!m) return; const D = Math.hypot(m.x - c.x, m.z - c.z), T = this.h.plan.cas(), { domoch, scene } = this.h; if (D < 190) m.lud.krok(dt); const ca = Math.cos(m.a), sa = Math.sin(m.a);
    m.str.forEach((q, i) => { const on = (T + i * 9) % 22 < 14; if (!on || D > 150) return; const R = q.c.ruka(new THREE.Vector3(0.02, -0.72, -0.5)), k = Math.sin(T * 0.7 + i * 2) * 0.09, v = 12.5, vx = ca + sa * k, vz = -sa + ca * k; efekty(scene).daj('voda', [R.x, R.y, R.z], [vx * v, 2.5 + Math.sin(T * 0.43 + i) * 0.5, vz * v], 85 * dt, 0.35, 0.03); if (Math.random() < dt * 14) { const [x, z] = this.W(m, 7.2, STRELCI[i][1] * 0.65 + k * 6); efekty(scene).daj('para', [x, m.y + 1.6, z], [-ca * 0.8, 0.5, sa * 0.8], 1, 0.5, 0.4); } });
    for (const q of m.deti) { const t = q.dieta && nah(q.h, Math.floor(T / 5), 3) < 0.3 ? 10 : 0; if (q.typ !== t) { q.typ = t; q.iv = null; } if (t) q.f = T % 1000 * 10; q.a = q.a0 + Math.sin(T * 0.3 + (q.h % 7)) * 0.25; } if (D < 230) domoch.navyse = (domoch.navyse || []).concat(m.deti);
  }
}
