// Svadba na nástupišti: rodina a kamaráti s kvetmi odprevádzajú mladomanželov na vlak. Pár nastúpi, hostia mávajú a lietajú lupene.
// Kedy a kde je, vychádza zo stanice a vlaku ako pri školskom výlete (skupinka v cestujuci.js), takže ju všetci hráči vidia rovnako.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah } from './plan-aut.js';
import { efekty } from './efekty.js';

const f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, BIELA = f3(0xf7f5f0), CIER = f3(0x15171b), SATY = [0x7a2f4a, 0x2f5f6f, 0x8a6a3a, 0x3a3f6a, 0x5a7a5a, 0x9a3f3f].map(f3), OBLEK = [0x23262e, 0x2c3a52, 0x4a4a4c].map(f3), NAJ = 14;
/** horná hranica čísla vlaku, pri ktorom je svadba: v sobotu častejšie */
export const SANCA = (cas) => (new Date(cas * 1000).getDay() === 6 ? 0.68 : 0.615);
/** k = 0 nevesta, 1 ženích, ďalej hostia; podoba (iv) sa nastaví raz, aby sa neprepísala bundou */
export function oblec(q, k) {
  q.dieta = k > 1 && nah(q.h, 81) < 0.18; q.dz = false; if (k < 2) { q.fl = k ? 0 : 1; q.c1 = k ? CIER : BIELA; q.c2 = k ? CIER : BIELA; q.sv = k ? 'zenich' : 'nevesta'; } else { const z = q.fl & 1; q.fl = z; q.c1 = (z ? SATY : OBLEK)[nah(q.h, 82) * (z ? 6 : 3) | 0]; q.c2 = z ? q.c1 : OBLEK[nah(q.h, 83) * 3 | 0]; q.host = 1; q.sv = nah(q.h, 84) < 0.65 ? 'kytica' : ''; }
}
/** nastupuje len pár, najbližšími dverami; hostia ostanú */
export function kDveram(L, D) { for (const q of L) { if (q.sk !== 'svadba' || (q.stav !== 'stoji' && q.stav !== 'prichod')) continue; if (q.host) { q.ine = 1; q.odpr = 1; continue; } const V = D.filter((d) => d.p === q.p).sort((a, b) => Math.abs(a.u - q.u) - Math.abs(b.u - q.u)); if (!V.length || Math.abs(V[0].u - q.u) > 160) continue; q.ine = 0; q.stav = 'kdveram'; q.d = V[0]; q.c = q.sv === 'zenich' ? 3.2 : 2; V[0].rad.push(q); } }

function kytica() { const b = new Builder(), g = (x, y, z, r, c) => b.geo(new THREE.IcosahedronGeometry(r, 1), c, new THREE.Matrix4().setPosition(x, y, z)); b.rod([0, -0.16, 0], [0, 0, 0], 0.028, 0x4a7a3a, 6); for (let i = 0; i < 9; i++) { const a = i * 2.4, e = Math.sqrt(i / 9) * 0.1; g(Math.cos(a) * e, 0.03 + (0.1 - e) * 0.5, Math.sin(a) * e, 0.04, [0xf4e8ec, 0xe04a6a, 0xf0d060][i % 3]); } return b.build(); }
/** závoj od temena po lopatky, predok = −z */
function zavoj() { const g = new THREE.CylinderGeometry(0.1, 0.26, 0.72, 12, 3, true, -1.75, 3.5), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 1.4, k = (1.76 - y) / 0.72; p.setY(i, y); p.setZ(i, p.getZ(i) * (0.95 + k * 0.1) + 0.035 + k * 0.03); } g.computeVertexNormals(); return g; }

/** dlhá sukňa svadobných šiat */
function saty() { const P = [[0.155, 1.02], [0.165, 0.94], [0.21, 0.75], [0.29, 0.45], [0.38, 0.16], [0.42, 0.03]].map(([r, y]) => new THREE.Vector2(r, y)).reverse(); return new THREE.LatheGeometry(P, 18); }

export class Oslava {
  /** h = { scene, ces } */
  constructor(h) { this.h = h; const siet = (g, m, n) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.visible = false; o.frustumCulled = false; g.userData.hned = 1; h.scene.add(o); return o; }; this.k = siet(kytica(), new THREE.MeshLambertMaterial({ vertexColors: true }), NAJ); this.z = siet(zavoj(), new THREE.MeshLambertMaterial({ color: 0xfbfaf6, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }), 2); this.s = siet(saty(), new THREE.MeshLambertMaterial({ color: 0xf7f5f0, side: THREE.DoubleSide }), 2); this.s.castShadow = true; this.M = new THREE.Matrix4(); this.S = new THREE.Vector3(); this.T = 0; }
  krok(dt, c) {
    const { ces, scene } = this.h, L = ces.on === false ? [] : ces.L; this.T += dt; let n = 0, z = 0; for (const q of L) { if (q.sk !== 'svadba' || q.skry) continue; const m = q.m * (q.iv ? q.iv[4] : 1);
      if (q.sv === 'nevesta' && q.iv && !q.ob) { q.iv[0] = 1; q.iv[1] = 0; q.iv[2] = 1; q.ob = 1; } else if (q.sv === 'zenich' && q.iv && !q.ob) { q.iv[1] = 0; q.iv[2] = 0; q.ob = 1; } if (q.sv === 'nevesta' && z < 2) { this.M.makeRotationY(q.a).scale(this.S.setScalar(m)).setPosition(q.x, q.y, q.z); this.s.setMatrixAt(z, this.M); this.z.setMatrixAt(z++, this.M); }
      if (q.host && q.odpr) { const mava = q.stav === 'stoji' && !L.some((e) => e.p === q.p && e.sk === 'svadba' && !e.host && e.stav !== 'dnu'); /* pár už nastupuje alebo je vo vozni */ if (mava && !q.mv) q.mv = this.T; const typ = q.mv && this.T - q.mv < 26 && q.stav === 'stoji' ? 10 : 0; if (q.typ !== typ) { q.typ = typ; q.iv = null; } if (typ) { q.f = this.T * (8 + nah(q.h, 85) * 3); if (Math.random() < dt * 0.9 && Math.hypot(q.x - c.x, q.z - c.z) < 90) efekty(scene).daj('lupene', [q.x, q.y + 1.9 * m, q.z], [0, 1.5, 0], 5, 0.8, 0.1); } }
      if ((q.sv === 'nevesta' || q.sv === 'kytica') && n < NAJ) { const s = Math.sin(q.a), k = Math.cos(q.a), o = q.sv === 'nevesta' ? 0 : -0.23, d = q.sv === 'nevesta' ? 0.27 : 0.08, y = q.sv === 'nevesta' ? 1.03 : 0.86; this.k.setMatrixAt(n++, this.M.makeRotationY(q.a).scale(this.S.setScalar(m)).setPosition(q.x + o * k * m - s * d * m, q.y + y * m, q.z - o * s * m - k * d * m)); } }
    this.k.count = n; this.k.visible = n > 0; this.z.count = this.s.count = z; this.z.visible = this.s.visible = z > 0; if (n) this.k.instanceMatrix.needsUpdate = true; if (z) this.z.instanceMatrix.needsUpdate = this.s.instanceMatrix.needsUpdate = true;
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { kytica, zavoj, saty };
