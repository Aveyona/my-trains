// Noc pri trati: ľudia sa s baterkou vracajú domov po lúke a popri koľaji. Svetlo je len kruh na zemi a slabý kužeľ, žiadne ďalšie svetlo scény.
import * as THREE from 'three';
import { nah, cislo, miesto } from './plan-aut.js';
import { Stvorce, priStrome } from './stvorce.js';

const L = 76, KROK = 1.15, NAJ = 8, mod = (a, n) => ((a % n) + n) % n;
/** kruh svetla: stred jasný, okraj čierny (sčítava sa s obrazom) */
function kruh() { const g = new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), n = g.attributes.position.count, c = new Float32Array(n * 3); c.set([0.4, 0.37, 0.28]); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }
function kuzel() { const g = new THREE.ConeGeometry(0.75, 1, 14, 1, true).translate(0, -0.5, 0), p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) if (p.getY(i) > -0.5) c.set([0.1, 0.092, 0.07], i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }

export class Noc extends Stvorce {
  /** h navyše noc() → 0 deň, 1 noc */
  constructor(h) {
    super(h, 260, 900); const m = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), siet = (g, w = m) => { const o = new THREE.InstancedMesh(g, w, NAJ); o.count = 0; o.frustumCulled = false; h.scene.add(o); return o; };
    this.V = { kruh: siet(kruh()), kuzel: siet(kuzel()), bod: siet(new THREE.SphereGeometry(0.035, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfff3cf, fog: false })) }; this.M = new THREE.Matrix4(); this.a = new THREE.Vector3(); this.b = new THREE.Vector3(); this.q = new THREE.Quaternion(); this.sv = new THREE.Vector3(); this.dole = new THREE.Vector3(0, -1, 0); this.hore = new THREE.Vector3(0, 1, 0);
  }
  reset() { super.reset(); for (const o of Object.values(this.V || {})) o.count = 0; }
  miesta(ch) {
    const { net, domoch: D } = this.h, hs = ch.hs || [], id = cislo(miesto(net, (ch.cx + 0.5) * 200, (ch.cz + 0.5) * 200), 811); if (!hs.length || hs.length > 80 || nah(id, 1) > 0.6) return [];
    for (let i = 0; i < 14; i++) { const x = (ch.cx + nah(id, 2, i)) * 200, z = (ch.cz + nah(id, 3, i)) * 200, n = net.near(x, z, 60); if (n < 13 || n > 55) continue; const a = nah(id, 4, i) * 6.283; let ok = true; for (let k = 0; k <= 11 && ok; k++) { const v = D.volne(x + Math.cos(a) * L * k / 11, z + Math.sin(a) * L * k / 11, 1.5, true); if (v === null) return null; if (!v) ok = false; } if (ok) { const v = priStrome(this.h.land, x, z, x + Math.cos(a) * L, z + Math.sin(a) * L, 1.3); if (v === null) return null; if (v) ok = false; } if (ok) return [{ typ: 'baterka', id: cislo(id, 5), x: x + Math.cos(a) * L / 2, z: z + Math.sin(a) * L / 2, a }]; } return [];
  }
  sanca(s, H) { return this.h.noc() < 0.5 || this.h.ces.prsi ? 0 : H > 15.5 ? 0.7 : H > 4.4 && H < 9 ? 0.55 : 0.12; }
  obsad(s, h) { const n = nah(h, 2) < 0.6 ? 1 : 2; return Array.from({ length: n }, (_, i) => Object.assign(this.clovek(s, h, i, { x: s.x, z: s.z, a: 0 }), { i })); }
  krok(dt, c) {
    if (this.h.noc() < 0.3) { if (this.S.size) this.reset(); return; } if ((this.tH -= dt) <= 0) this.hladaj(c); const { land, plan, domoch } = this.h, T = plan.cas(), P = []; let n = 0;
    for (const s of this.A) { if (P.length > 10) break; const pol = L / KROK + 18, e = mod(T + s.id % 997, 2 * pol), tam = e < pol, f = tam ? e : e - pol, u = Math.min(L, f * KROK), ide = f * KROK < L, sm = tam ? 1 : -1, dx = Math.cos(s.a) * sm, dz = Math.sin(s.a) * sm;
      for (const q of s.L) { const k = (u - L / 2) * sm, x = s.x + Math.cos(s.a) * k - dz * q.i * 0.65, z = s.z + Math.sin(s.a) * k + dx * q.i * 0.65; q.x = x; q.z = z; q.y = land.y(x, z, q.y) + 0.02; q.a = Math.atan2(-dx, -dz); q.w = ide ? 0.9 : 0; q.f = ide ? T % 10000 * KROK * 4.9 + q.i * 1.7 : 0; P.push(q); if (q.i || n >= NAJ) continue;
        const kyv = Math.sin(T * 1.7 + s.id % 9) * 0.35, X = x + dx * 2.6 - dz * kyv, Z = z + dz * 2.6 + dx * kyv, Y = land.y(X, Z, q.y) + 0.05, hx = x + dx * 0.22 + dz * 0.2, hz = z + dz * 0.22 - dx * 0.2; const y1 = land.y(X + 0.8, Z, Y), y2 = land.y(X, Z + 0.8, Y); this.a.set(-(y1 - Y + 0.05), 0.8, -(y2 - Y + 0.05)).normalize(); this.q.setFromUnitVectors(this.hore, this.a); this.V.kruh.setMatrixAt(n, this.M.compose(this.b.set(X, Y, Z), this.q, this.sv.set(1.25, 1, 1.25)));
        this.a.set(X - hx, Y - q.y - 0.86, Z - hz); const l = this.a.length(); this.q.setFromUnitVectors(this.dole, this.a.normalize()); this.V.kuzel.setMatrixAt(n, this.M.compose(this.b.set(hx, q.y + 0.86, hz), this.q, this.sv.set(1, l, 1))); this.V.bod.setMatrixAt(n, this.M.makeTranslation(hx, q.y + 0.86, hz)); n++; } }
    for (const o of Object.values(this.V)) { o.count = n; o.visible = n > 0; if (n) o.instanceMatrix.needsUpdate = true; } if (P.length) domoch.navyse = (domoch.navyse || []).concat(P);
  }
}
