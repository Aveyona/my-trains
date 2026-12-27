// Trh pri stanici: cez víkend od rána stoja na tráve pri väčšej stanici stánky, predavači a ľudia s taškami. Ráno sa z dodávok vykladá tovar.
// Kde a kedy je, vychádza zo stanice a z dátumu, takže všetci hráči vidia to isté. Ľudí kreslí Cestujuci (cez pri-domoch.js), tu sú stánky, debny a dodávky.
import * as THREE from 'three';
import { Builder } from './build.js';
import { nah, cislo } from './plan-aut.js';
import { model } from './vozidla.js';
import { cezPlot } from './zasah.js';

const VIDNO = 330, OD = 5.6, OTV = 7.3, DO = 13.6, U = [-3.3, 0, 3.3], V0 = 2.7, N = U.length * 2, DR = 0x9a7246, mod = (a, n) => ((a % n) + n) % n;
const PLACHTY = [[0xc42b24, 0xf2eee4], [0x2f6f4a, 0xf2eee4], [0x2f5fa0, 0xf2eee4], [0xd89a2a, 0xf2eee4]];
/** stánok, predok = −z; d = čo sa predáva: 0 zelenina, 1 pečivo a syry, 2 oblečenie, 3 kvety */
function stanok(d) {
  const b = new Builder(), [A, B] = PLACHTY[d], r = (i) => nah(91 + d, i), g = (x, y, z, q, c) => b.geo(new THREE.IcosahedronGeometry(q, 1), c, new THREE.Matrix4().setPosition(x, y, z)); for (const x of [-1.3, 1.3]) { b.rod([x, 0, -0.75], [x, 2.15, -0.75], 0.025, 0xb9bec2, 6).rod([x, 0, 0.95], [x, 2.45, 0.95], 0.025, 0xb9bec2, 6); }
  for (let i = 0; i < 9; i++) { const x = -1.4 + i * 0.35; b.box(x, 2.33, 0.05, 0.35, 0.025, 2.15, i % 2 ? B : A, 0, -0.14).box(x, 2.06, -1.02, 0.35, 0.2, 0.02, i % 2 ? B : A); } b.box(0, 0.42, -0.55, 2.6, 0.82, 0.03, d === 3 ? 0x5a7a4a : 0xd9d2c2).box(0, 0.85, -0.25, 2.7, 0.05, 0.75, DR);
  if (d === 0) for (let i = 0; i < 6; i++) { const x = -1.1 + i * 0.44; b.box(x, 0.93, -0.28, 0.4, 0.11, 0.6, 0xb58a55); const c = [0xd8392a, 0x5f9a3c, 0xe07a1c, 0xe8c83a, 0x7a3a6a, 0x9a6a3a][i]; for (let k = 0; k < 9; k++) g(x - 0.12 + (k % 3) * 0.12, 1.0 + (k === 4 ? 0.05 : 0), -0.47 + (k / 3 | 0) * 0.18, 0.062, c); }
  else if (d === 1) { for (let i = 0; i < 10; i++) b.rod([-1.15 + i * 0.13, 0.93, -0.5], [-1.15 + i * 0.13, 0.93, -0.12], 0.05, i % 3 ? 0xc98a3c : 0xa8642a, 7); for (let i = 0; i < 4; i++) b.rod([0.42 + (i % 2) * 0.36, 0.88 + (i >> 1) * 0.1, -0.28], [0.42 + (i % 2) * 0.36, 0.975 + (i >> 1) * 0.1, -0.28], 0.15, 0xe9c35a, 14); }
  else if (d === 2) { b.rod([-1.25, 1.95, 0.3], [1.25, 1.95, 0.3], 0.014, 0x8d9296, 5); for (let i = 0; i < 11; i++) b.box(-1.1 + i * 0.22, 1.5, 0.3, 0.05, 0.8 - r(i) * 0.25, 0.42, [0x2f4a6b, 0x8c2f2f, 0x3f5f45, 0xc9c3b4, 0xb77a34, 0x6a4a72][r(i + 20) * 6 | 0]); for (let i = 0; i < 6; i++) b.box(-1.05 + i * 0.42, 0.93, -0.28, 0.34, 0.1 + r(i + 40) * 0.08, 0.46, [0xd9d6cf, 0x2a7a86, 0x7a2f4a, 0xc4a23a][r(i + 50) * 4 | 0]); }
  else for (let i = 0; i < 14; i++) { const x = -1.15 + (i % 7) * 0.38, z = i < 7 ? -0.42 : -0.05; b.rod([x, 0.88, z], [x, 1.03, z], 0.075, 0x8a4a2c, 8); g(x, 1.12, z, 0.11, 0x3f7a3a); for (let k = 0; k < 4; k++) g(x + Math.cos(k * 1.57 + i) * 0.07, 1.2, z + Math.sin(k * 1.57 + i) * 0.07, 0.04, [0xe04a6a, 0xf0d040, 0xf4f0f4, 0xa85ac0][i % 4]); }
  b.box(0.95, 0.14, 0.6, 0.5, 0.26, 0.36, 0xb58a55).box(0.9, 0.4, 0.62, 0.48, 0.25, 0.34, 0xa87c48); return b.build();
}
function debna() { const b = new Builder(); for (const y of [0.05, 0.16, 0.25]) { for (const s of [-1, 1]) b.box(0, y, s * 0.17, 0.5, 0.07, 0.015, 0xb58a55).box(s * 0.25, y, 0, 0.015, 0.07, 0.34, 0xa87c48); } b.box(0, 0.02, 0, 0.5, 0.02, 0.34, 0xa87c48); for (let i = 0; i < 8; i++) b.geo(new THREE.IcosahedronGeometry(0.07, 1), [0xd8392a, 0x5f9a3c, 0xe07a1c][i % 3], new THREE.Matrix4().setPosition(-0.17 + (i % 4) * 0.115, 0.23, i < 4 ? -0.08 : 0.08)); return b.build(); }
/** dodávka z premávky s lakom natrvalo */
function dodavka(farba) { const z = model(2, true), g = new THREE.BufferGeometry(), c = z.attributes.color.clone(), m = z.attributes.mt, f = new THREE.Color(farba); for (let i = 0; i < m.count; i++) if (m.getX(i) < 0.5) c.setXYZ(i, c.getX(i) * f.r, c.getY(i) * f.g, c.getZ(i) * f.b); g.setAttribute('position', z.attributes.position); g.setAttribute('normal', z.attributes.normal); g.setAttribute('color', c); return g; }

export class Trh {
  /** h = { scene, net, land, world, ces, plan, hod(), domoch, okolie } */
  constructor(h) { this.h = h; this.K = new Map(); this.m = null; this.tH = 0; this.mat = new THREE.MeshLambertMaterial({ vertexColors: true }); this.M = new THREE.Matrix4(); }
  reset() { this.zrus(); this.K.clear(); this.tH = 0; }
  zrus() { if (!this.m) return; this.h.scene.remove(this.m.G); this.m = null; }
  /** postaví sa až pri prvom trhu, potom sa len presúva */
  veci() { if (this.V) return this.V; const siet = (g, n) => { const o = new THREE.InstancedMesh(g, this.mat, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.userData.hned = 1; return o; }; const V = (this.V = { st: [0, 1, 2, 3].map((d) => siet(stanok(d), 3)), deb: siet(debna(), 8), dod: [0xf2f2ee, 0x3a5f8a].map((f) => siet(dodavka(f), 1)) }); this.G = new THREE.Group(); this.G.add(...V.st, V.deb, ...V.dod); return V; }
  den() { const d = new Date(this.h.plan.cas() * 1000), k = d.getDay(); return this.vzdy || k === 0 || k === 6 ? d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate() : 0; }
  /** rovná voľná tráva pri stanici: { x, z, a } | false | null = krajina ešte nie je */
  miesto(i) {
    const { net, land, world, ces, domoch: D, okolie } = this.h, s = net.stations[i], b = world.buildings.filter((q) => q.st === i && q.pts).sort((p, q) => q.r - p.r)[0], X = b ? b.c[0] : s.x, Z = b ? b.c[1] : s.z, r0 = b ? b.r : 8, P = okolie ? okolie.ploty() : [], C = ces.chodci.lines.filter((l) => l.ul), h = cislo(ces.klStanice(i), 841); let nic = false;
    const cesta = (x, z) => C.some((l) => { for (let k = 2; k < l.g.length; k += 2) { const ax = l.g[k - 2], az = l.g[k - 1], dx = l.g[k] - ax, dz = l.g[k + 1] - az, u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(ax + dx * u - x, az + dz * u - z) < l.ul + 1) return true; } return false; });
    for (let k = 0; k < 90; k++) { const r = r0 + 8 + (k / 90) * 75, u = nah(h, 1) * 6.283 + k * 2.39996, x = X + Math.cos(u) * r, z = Z + Math.sin(u) * r, a = Math.atan2(X - x, Z - z) + 1.5708, ca = Math.cos(a), sa = Math.sin(a), y = land.y(x, z, null); if (y === null) { nic = true; continue; } if (net.near(x, z, 20) < 15) continue; let ok = true; const bl = world.blocked(x, z, 12);
      for (const p of [-10.5, -8, -5.5, -3, 0, 3, 6]) for (const o of [-4.2, -1.5, 1.5, 4.2]) { if (!ok) break; const px = x + p * ca + o * sa, pz = z - p * sa + o * ca, v = D.volne(px, pz, 1.6); if (v === null) nic = true; if (!v || Math.abs(land.y(px, pz, 99) - y) > 0.42 || (bl && bl(px, pz, 1.5)) || cesta(px, pz)) ok = false; }
      if (ok) for (let cx = Math.floor((x - 13) / 200); cx <= Math.floor((x + 13) / 200) && ok; cx++) for (let cz = Math.floor((z - 13) / 200); cz <= Math.floor((z + 13) / 200) && ok; cz++) { const c = land.ch.get(cx + ',' + cz); if (!c || !c.trees) { nic = true; ok = false; } else if (c.trees.some((t) => { const dx = t[0] - x, dz = t[2] - z, p = dx * ca - dz * sa, o = dx * sa + dz * ca; return p > -12.5 && p < 7 && Math.abs(o) < 5.6; })) ok = false; } /* stromy nie sú medzi stánkami */
      if (ok && !cezPlot(P, x - 11 * ca, z + 11 * sa, x + 6 * ca, z - 6 * sa) && !cezPlot(P, x - 4.5 * sa, z - 4.5 * ca, x + 4.5 * sa, z + 4.5 * ca)) return { x, z, y, a }; } return nic ? null : false;
  }
  W(m, u, v) { const c = Math.cos(m.a), s = Math.sin(m.a); return [m.x + u * c + v * s, m.z - u * s + v * c]; }
  postav(i, q, den) {
    const { scene, land, domoch: D, ces } = this.h, V = this.veci(), h = cislo(ces.klStanice(i), den, 843), m = (this.m = { i, den, h, ...q, G: this.G, L: [], P: [] }), n = [0, 0, 0, 0]; scene.add(this.G); const poz = (u, v, a, dy = 0) => { const [x, z] = this.W(m, u, v), y = land.y(x, z, m.y); return this.M.makeRotationY(a).setPosition(x, y + dy, z); };
    for (let k = 0; k < N; k++) { const u = U[k % 3], s = k < 3 ? 1 : -1, d = (k + (nah(h, 1) * 4 | 0)) % 4; V.st[d].setMatrixAt(n[d]++, poz(u, s * V0, m.a + (s > 0 ? 0 : Math.PI))); const [x, z] = this.W(m, u + 0.3, s * (V0 + 0.75)); m.P.push(this.clovek(cislo(h, k, 7), x, z, m.a + (s > 0 ? 0 : Math.PI), nah(h, k, 8) < 0.6 ? 9 : 0)); m.P[k].r0 = 1.1 + nah(h, k, 9) * 0.5; } n.forEach((c, d) => { V.st[d].count = c; V.st[d].instanceMatrix.needsUpdate = true; });
    V.dod.forEach((o, k) => { o.setMatrixAt(0, poz(-8.3, k ? -2.5 : 2.3, m.a + Math.PI / 2 + (nah(h, k, 11) - 0.5) * 0.12, 0.01)); o.instanceMatrix.needsUpdate = true; }); for (let k = 0; k < 6; k++) V.deb.setMatrixAt(k, poz(-4.6 + (k % 2) * 0.55, (k < 3 ? 1 : -1) * (V0 + 1.5 + (k % 3) * 0.1), m.a + nah(h, k, 12), k % 3 === 2 ? 0.28 : 0));
    // nakupujúci: každý chodí medzi stánkami podľa spoločného času
    for (let k = 0; k < 11; k++) { const p = this.clovek(cislo(h, k, 21), m.x, m.z, 0, nah(h, k, 22) < 0.45 ? 3 : nah(h, k, 22) < 0.55 ? 1 : 0); p.k = k; p.dieta = nah(h, k, 23) < 0.14 && !p.typ; m.L.push(p); } for (let k = 0; k < 2; k++) m.L.push(Object.assign(this.clovek(cislo(h, k, 25), m.x, m.z, 0, 0), { nosi: k + 1 })); void D;
  }
  clovek(h, x, z, a, typ) { const q = this.h.domoch.clovek(h, { x, z, y: 0, a, typ, dieta: false }); q.y = this.h.land.y(x, z, 0) + 0.02; return q; }
  hladaj(c) {
    const { net, ces, land } = this.h, H = this.h.hod(), den = this.den(), ok = den && H > OD && H < DO; if (this.m) { const m = this.m, D = Math.hypot(m.x - c.x, m.z - c.z), s = net.stations[m.i]; if (!s || D > VIDNO + 70 || (D > 130 && (!ok || den !== m.den))) this.zrus(); else m.D = D; return; } if (!ok || !land.t) return;
    let n = -1, md = 420; net.stations.forEach((s, i) => { if (s.halt) return; const d = Math.hypot(s.x - c.x, s.z - c.z); if (d < md) { md = d; n = i; } }); if (n < 0) return; const kl = ces.klStanice(n) + ':' + den; let k = this.K.get(kl); if (k === undefined) { if (nah(cislo(ces.klStanice(n), 842), 1) > (this.cast ?? 0.4)) k = false; else { k = this.miesto(n); if (k === null) return; /* skúsi neskôr */ } this.K.set(kl, k); } if (!k) return; const D = Math.hypot(k.x - c.x, k.z - c.z); if (D < VIDNO && (D > 60 || !this.bol)) this.postav(n, k, den); this.bol = 1;
  }
  krok(dt, c) {
    if ((this.tH -= dt) <= 0) { this.tH = 1.3; this.hladaj(c); } const m = this.m; if (!m) return; const { land, plan, domoch, ces } = this.h, H = this.h.hod(), T = plan.cas(), V = this.V, P = [], otv = H > OTV; if (ces.prsi !== this.pr) this.pr = ces.prsi;
    m.P.forEach((q, k) => { if (!otv && k > 2 && H < 6.4) return; q.f = q.typ === 9 ? T % 10000 * q.r0 : 0; P.push(q); }); const max = !otv ? 0 : ces.prsi ? 3 : H < 9 ? 7 : H < 12 ? 11 : 6; let nd = 6;
    for (const q of m.L) {
      if (q.nosi) { if (otv) continue; /* vykladajú: od dodávky k stánku a späť */ const z = q.nosi === 1 ? 1 : -1, R = 9.5, t = mod(T + q.nosi * 11, 2 * R + 5), tam = t < R, u = tam ? t / R : t < R + 2.5 ? 1 : t < 2 * R + 2.5 ? 1 - (t - R - 2.5) / R : 0, ide = t < R || (t > R + 2.5 && t < 2 * R + 2.5), [x, zz] = this.W(m, -4.2 + u * 7.2, z * (0.7 + 0.35 * u)), sm = tam ? 1 : -1; Object.assign(q, { x, z: zz, a: Math.atan2(-Math.cos(m.a) * sm, Math.sin(m.a) * sm), w: ide ? 0.8 : 0, f: ide ? T % 10000 * 3.9 : 0 }); q.y = land.y(x, zz, q.y) + 0.02; P.push(q); if (tam && nd < 8) V.deb.setMatrixAt(nd++, this.M.makeRotationY(q.a).setPosition(x - Math.sin(q.a) * 0.34, q.y + 0.78, zz - Math.cos(q.a) * 0.34)); continue; }
      if (q.k >= max) continue; const J = 26 + q.k * 1.7, e = Math.floor((T + q.k * 5.3) / J), t = T + q.k * 5.3 - e * J, B = (j) => { const s = nah(q.h, j, 1) * N | 0, r = s < 3 ? 1 : -1; return [U[s % 3] + (nah(q.h, j, 2) - 0.5) * 1.7, r * (V0 - 1.65 - nah(q.h, j, 3) * 0.55), r]; }, A = B(e - 1), C = B(e), d = Math.hypot(C[0] - A[0], C[1] - A[1]), v = q.typ === 1 ? 0.6 : 0.85, u = Math.min(1, t * v / (d || 1)), ide = u < 1, [x, z] = this.W(m, A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u), [gx, gz] = this.W(m, C[0], C[2] * V0), a = ide ? Math.atan2(-(gx - 0 - x), -(gz - z)) : 0;
      let ciel; if (ide) { const [ax, az] = this.W(m, A[0], A[1]), [cx, cz] = this.W(m, C[0], C[1]); ciel = Math.atan2(-(cx - ax), -(cz - az)); } else ciel = Math.atan2(-(gx - x), -(gz - z)); void a; let r = ciel - q.a; r = Math.atan2(Math.sin(r), Math.cos(r)); q.a += r * Math.min(1, dt * 5); q.x = x; q.z = z; q.y = land.y(x, z, q.y) + 0.02; q.w = ide ? 0.75 : 0; q.f = ide ? T % 10000 * v * 4.9 : 0; P.push(q);
    }
    V.deb.count = nd; V.deb.instanceMatrix.needsUpdate = true; if (m.D === undefined || m.D < 260) domoch.navyse = (domoch.navyse || []).concat(P);
  }
}
