// Jar, leto a jeseň pri trati: deti mávajú vlaku, na lúkach sú deky s jedlom, pri domoch sa opeká, turisti s batohmi idú popri lese a pri ovciach stojí bača.
// Miesta aj časy vychádzajú z mapy a zo spoločného času (plan-aut.js), všetci hráči vidia to isté. Ľudí kreslí Cestujuci (cez pri-domoch.js), tu sú len veci.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { POC } from './rocne.js';
import { efekty } from './efekty.js';

const DOSAH = 260, SLOT = 1900, mod = (a, n) => ((a % n) + n) % n;
function ohnisko() {
  const b = new Builder(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283; b.geo(new THREE.IcosahedronGeometry(0.14 + (i % 3) * 0.02, 1), [0x8a857c, 0x77736b, 0x9a958a][i % 3], new THREE.Matrix4().makeRotationY(i).setPosition(Math.cos(a) * 0.55, 0.06, Math.sin(a) * 0.55)); } for (let i = 0; i < 4; i++) { const a = i * 1.57 + 0.4; b.rod([Math.cos(a) * 0.36, 0.05, Math.sin(a) * 0.36], [Math.cos(a) * -0.06, 0.34, Math.sin(a) * -0.06], 0.045, 0x3a2a1c, 6); }
  for (const a of [0, 2.1, 4.2]) { const x = Math.cos(a) * 1.75, z = Math.sin(a) * 1.75, dx = -Math.sin(a) * 0.95, dz = Math.cos(a) * 0.95; b.rod([x - dx, 0.23, z - dz], [x + dx, 0.23, z + dz], 0.21, 0x6b4e34, 9).rod([x - dx * 1.012, 0.23, z - dz * 1.012], [x + dx * 1.012, 0.23, z + dz * 1.012], 0.19, 0xcfa468, 9); } return b.build();
}
function deka() {
  const b = new Builder(); for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) b.box(-0.875 + i * 0.35, 0.02, -0.7 + j * 0.35, 0.35, 0.02, 0.35, (i + j) % 2 ? 0xc42b24 : 0xf0ece2); b.box(0.35, 0.15, 0.1, 0.42, 0.24, 0.28, 0xb8894a).box(0.35, 0.28, 0.1, 0.44, 0.03, 0.3, 0x8f6a38).rod([0.16, 0.28, 0.1], [0.35, 0.47, 0.1], 0.012, 0x8f6a38, 5).rod([0.35, 0.47, 0.1], [0.54, 0.28, 0.1], 0.012, 0x8f6a38, 5);
  b.rod([-0.2, 0.03, 0.25], [-0.2, 0.25, 0.25], 0.045, 0x3f7a4a, 9).rod([-0.2, 0.25, 0.25], [-0.2, 0.33, 0.25], 0.018, 0x3f7a4a, 7); b.rod([-0.3, 0.03, -0.2], [-0.3, 0.05, -0.2], 0.12, 0xf4f4ee, 12).rod([0.05, 0.03, -0.35], [0.05, 0.05, -0.35], 0.12, 0xf4f4ee, 12); for (const [x, z, c] of [[-0.3, -0.2, 0xd8392a], [-0.26, -0.24, 0xe8b020], [0.05, -0.35, 0xc98a4a]]) b.geo(new THREE.IcosahedronGeometry(0.04, 1), c, new THREE.Matrix4().setPosition(x, 0.09, z)); return b.build();
}
const palica = () => { const b = new Builder(); b.rod([0.28, 0, -0.34], [0.26, 1.35, -0.3], 0.018, 0x7a5636, 6).rod([0.26, 1.35, -0.3], [0.26, 1.42, -0.18], 0.018, 0x7a5636, 6); return b.build(); };

export class Leto {
  /** h = { scene, net, land, ces, plan, zver, hod(), domoch (PriDomoch), vlak(x, z) → najbližší idúci vlak { d, v } alebo null } */
  constructor(h) {
    this.h = h; this.S = new Map(); this.tH = 0; this.A = []; this.M = new THREE.Matrix4(); const m = new THREE.MeshLambertMaterial({ vertexColors: true }), siet = (g, n) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; h.scene.add(o); return o; }; this.V = { ohen: siet(ohnisko(), 6), deka: siet(deka(), 8), bac: siet(palica(), 6) };
  }
  reset() { this.S.clear(); this.A = []; this.tH = 0; for (const o of Object.values(this.V)) o.count = 0; }
  /** miesta v jednom štvorci krajiny; null = krajina ešte nie je hotová */
  miesta(ch) {
    const { net, land, domoch: D } = this.h, o = [], hs = ch.hs || [], id = cislo(miesto(net, (ch.cx + 0.5) * 200, (ch.cz + 0.5) * 200), 241), bod = (k, i) => [(ch.cx + nah(id, k, i)) * 200, (ch.cz + nah(id, k + 1, i)) * 200];
    if (hs.length && hs.length < 90 && nah(id, 1) < 0.75) for (let i = 0; i < 16; i++) { const [x, z] = bod(10, i), n = net.near(x, z, 40); if (n < 13 || n > 30) continue; const v = D.volne(x, z, 2); if (v === null) return null; if (!v) continue; let na = 0, m = 1e9; for (let k = 0; k < 16; k++) { const a = k * 0.3927, e = net.near(x + Math.cos(a) * 9, z + Math.sin(a) * 9, 40); if (e < m) { m = e; na = a; } } o.push({ typ: 'mava', id: cislo(id, 3), x, z, a: Math.atan2(-Math.cos(na), -Math.sin(na)) }); break; }
    if (hs.length && hs.length < 60 && nah(id, 2) < 0.2) for (let i = 0; i < 10; i++) { const d = hs[nah(id, 20, i) * hs.length | 0], a = nah(id, 21, i) * 6.283, r = 11 + nah(id, 22, i) * 9, x = d.ax + Math.cos(a) * r, z = d.az + Math.sin(a) * r, v = D.volne(x, z, 4.5); if (v === null) return null; if (v && this.rovne(x, z, 2)) { o.push({ typ: 'ohen', id: cislo(id, 5), x, z, a }); break; } }
    if (nah(id, 4) < 0.13) for (let i = 0; i < 8; i++) { const [x, z] = bod(30, i), v = D.volne(x, z, 9); if (v === null) return null; if (v && this.rovne(x, z, 1.5)) { o.push({ typ: 'deka', id: cislo(id, 7), x, z, a: nah(id, 32) * 6.283 }); break; } }
    if (hs.length < 25 && nah(id, 6) < 0.14) for (let i = 0; i < 10; i++) { const [x, z] = bod(40, i), a = nah(id, 42, i) * 6.283, L = 84; let ok = true; for (let k = 0; k <= 12 && ok; k++) { const X = x + Math.cos(a) * L * k / 12, Z = z + Math.sin(a) * L * k / 12, v = D.volne(X, Z, 2, true); if (v === null) return null; if (!v) ok = false; } if (ok) { o.push({ typ: 'turisti', id: cislo(id, 9), x: x + Math.cos(a) * L / 2, z: z + Math.sin(a) * L / 2, a, L }); break; } }
    void land; return o;
  }
  rovne(x, z, r) { const { land } = this.h, y = land.y(x, z, null); if (y === null) return false; for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) if (Math.abs(land.y(x + a, z + b, y) - y) > r * 0.16) return false; return true; }
  sanca(s, H, R) { if (this.h.ces.prsi) return 0; if (s.typ === 'mava') return H > 9 && H < 19.5 ? (R ? 0.45 : 0.75) : 0; if (s.typ === 'ohen') return R === 0 && H > 15.5 && H < 22.5 ? 0.7 : R === 1 && H > 14 && H < 19 ? 0.2 : 0; if (s.typ === 'deka') return R === 0 && H > 9.5 && H < 19 ? 0.65 : 0; return H > 8 && H < 18.5 ? (R ? 0.55 : 0.8) : 0; }
  obsad(s, h) {
    const D = this.h.domoch, L = [], y = (x, z) => this.h.land.y(x, z, s.y) + 0.02, daj = (i, o) => { const q = D.clovek(cislo(h, i, 4), { y: 0, ...o }); q.y = y(q.x, q.z); L.push(q); return q; };
    if (s.typ === 'mava') { const n = 2 + (nah(h, 2) * 2.6 | 0); for (let i = 0; i < n; i++) { const b = (i - (n - 1) / 2) * 0.95, c = Math.cos(s.a), e = Math.sin(s.a); daj(i, { x: s.x + b * c, z: s.z - b * e + nah(h, 3, i) * 0.5, a: s.a + (nah(h, 5, i) - 0.5) * 1.4, dieta: i > 0, typ: 0, a0: s.a, i }); } }
    else if (s.typ === 'ohen') [0, 2.1, 4.2].forEach((a, k) => { for (const e of nah(h, 6, k) < 0.7 ? [-0.42, 0.42] : [0]) { const A = a + s.a, x = Math.cos(A) * 1.75 - Math.sin(A) * e, z = Math.sin(A) * 1.75 + Math.cos(A) * e; daj(k * 2 + (e > 0 ? 1 : 0), { x: s.x + x, z: s.z + z, a: Math.atan2(x, z), dieta: nah(h, 7, k) < 0.3 && e > 0, typ: 5 }); } });
    else if (s.typ === 'deka') { const c = Math.cos(s.a), e = Math.sin(s.a), n = 2 + (nah(h, 2) * 3 | 0); for (let i = 0; i < n; i++) { const a = i * 6.283 / n + 0.5, u = Math.cos(a) * 1.05, w = Math.sin(a) * 0.95; daj(i, { x: s.x + u * c - w * e, z: s.z + u * e + w * c, a: 0, dieta: i > 1, typ: 7, r: 0.5 + nah(h, 8, i) }); const q = L[L.length - 1]; q.a = Math.atan2(-(s.x - q.x), -(s.z - q.z)); } }
    else { const n = 2 + (nah(h, 2) * 3 | 0); for (let i = 0; i < n; i++) { const q = daj(i, { x: s.x, z: s.z, a: 0, typ: nah(h, 9, i) < 0.25 ? 1 : 0, dieta: false, i }); q.fl |= 4; } } return L;
  }
  hladaj(c) {
    const { land, zver } = this.h, H = this.h.hod(), R = POC.uRok.value.y > 0.5 || POC.uRok.value.z > 0.5 ? 1 : 0, T = this.h.plan.cas(), X = Math.floor(c.x / 200), Z = Math.floor(c.z / 200), zive = new Set(); let nove = 1; for (let i = X - 2; i <= X + 2; i++) for (let j = Z - 2; j <= Z + 2; j++) { const k = i + ',' + j, ch = land.ch.get(k); if (!ch) continue; zive.add(k); const s = this.S.get(k); if ((s && s.ch === ch && s.n === (ch.hs || []).length) || nove <= 0) continue; nove--; const o = this.miesta(ch); if (o) this.S.set(k, { ch, n: (ch.hs || []).length, o }); }
    for (const k of this.S.keys()) if (!zive.has(k)) this.S.delete(k); this.tH = nove < 1 ? 0.2 : 1; const A = []; for (const { o } of this.S.values()) for (const s of o) { s.D = Math.hypot(s.x - c.x, s.z - c.z); const y = land.y(s.x, s.z, null); if (y === null || s.D > DOSAH || this.h.domoch.sneh(y)) { s.L = null; s.kl = undefined; continue; } s.y = y; const kl = Math.floor((T + mod(s.id, SLOT)) / SLOT), h = cislo(s.id, kl), je = nah(h, 1) < this.sanca(s, H, R); if (s.kl === undefined || ((s.kl !== kl || !!s.L !== je) && s.D > 120)) { s.kl = kl; s.L = je ? this.obsad(s, h) : null; } if (s.L) A.push(s); }
    // bača stojí za ohradou oviec
    for (const g of (zver && zver.G) || []) { if (g.typ !== 'ovca' || !g.ohrada || g.d > 240 || nah(g.h, 95) > 0.7 || H < 6 || H > 19.5) continue; const a = nah(g.h, 96) * 6.283, x = g.x + Math.cos(a) * (g.ohrada + 1.6), z = g.z + Math.sin(a) * (g.ohrada + 1.6), y = land.y(x, z, null); if (y === null || this.h.net.near(x, z, 8) < 7) continue; if (!g.bac) g.bac = Object.assign(this.h.domoch.clovek(cislo(g.h, 97), { x, z, a: Math.atan2(-(g.x - x), -(g.z - z)), typ: 0, m: 1 }), { fl: 0, c1: [0.16, 0.11, 0.07], c2: [0.12, 0.12, 0.1] }); g.bac.y = y + 0.02; A.push({ typ: 'bac', x, z, y, a: g.bac.a, D: g.d, L: [g.bac] }); }
    this.A = A.sort((a, b) => a.D - b.D); const n = {}; for (const s of this.A) { const o = this.V[s.typ], i = n[s.typ] || 0; if (!o || i >= o.instanceMatrix.count) continue; n[s.typ] = i + 1; o.setMatrixAt(i, this.M.makeRotationY(s.typ === 'ohen' ? -s.a : s.typ === 'bac' ? s.a : -s.a).setPosition(s.x, s.y, s.z)); } for (const [k, o] of Object.entries(this.V)) { o.count = n[k] || 0; o.visible = o.count > 0; o.instanceMatrix.needsUpdate = true; }
  }
  krok(dt, c) {
    const D = this.h.domoch; if (POC.uRok.value.x > 0.5) { if (this.S.size) this.reset(); return; } if ((this.tH -= dt) <= 0) this.hladaj(c); const T = this.h.plan.cas(), V = []; for (const s of this.A) { if (V.length > 22) break;
      if (s.typ === 'mava') { const v = this.h.vlak(s.x, s.z), ide = v && v.d < 170 && v.v > 2; for (const q of s.L) { const m = ide && (q.dieta || nah(q.h, 31) < 0.5) ? 10 : 0; if (q.typ !== m) { q.typ = m; q.iv = null; } const a = ide ? Math.atan2(-(v.x - q.x), -(v.z - q.z)) : q.a0 + Math.sin(T * 0.13 + q.i * 2.1) * 0.9; let e = a - q.a; e = Math.atan2(Math.sin(e), Math.cos(e)); q.a += e * Math.min(1, dt * 4); q.f = m ? T % 1000 * (8 + nah(q.h, 32) * 3) : 0; V.push(q); } continue; }
      if (s.typ === 'turisti') { const w = 1.15, t = s.L_ || (s.L_ = s.L.length), P = 2 * (84 / w + 25), e = mod(T + s.id % 997, P), h = P / 2, tam = e < h, u = Math.min(1, (tam ? e : e - h) * w / 84); void t; for (const q of s.L) { const z = u * 84 - q.i * 1.5, o = Math.max(0, Math.min(84, z)), k = tam ? o : 84 - o, X = s.x + Math.cos(s.a) * (k - 42) - Math.sin(s.a) * (q.i % 2) * 0.5, Z = s.z + Math.sin(s.a) * (k - 42) + Math.cos(s.a) * (q.i % 2) * 0.5, ide = z > 0 && u < 1; q.x = X; q.z = Z; q.y = this.h.land.y(X, Z, q.y) + 0.02; const sm = tam ? 1 : -1; q.a = Math.atan2(-Math.cos(s.a) * sm, -Math.sin(s.a) * sm) + (ide ? 0 : 0.8 * Math.sin(q.i * 2 + 1)); q.w = ide ? 1 : 0; q.f = ide ? T % 10000 * w * 4.9 + q.i : 0; V.push(q); } continue; }
      for (const q of s.L) { if (s.typ === 'deka') q.f = T % 10000 * q.r; V.push(q); } if (s.typ === 'ohen' && s.D < 150) { const E = efekty(this.h.scene); E.daj('ohen', [s.x, s.y + 0.15, s.z], [0, 0.7, 0], 14 * dt, 0.25, 0.14); E.daj('biely', [s.x, s.y + 0.6, s.z], [0.15, 0.8, 0], 1.6 * dt, 0.2, 0.1); }
    }
    D.navyse = (D.navyse || []).concat(V);
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { ohnisko, deka, palica };
