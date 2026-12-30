// Skutočná streľba vo vojenských misiách pre dvoch: rozostaví ciele okolo stojaceho vlaku a dá strelcovi cvičné náboje.
// Ciele stavia hra strelca aj hra vodiča rovnakým postupom z polohy prvého kanóna, takže stoja na (skoro) tých istých miestach.
// Vodičovi ciele zmiznú, až keď server potvrdí prácu strelca (src/karci.js). Kanón: src/kanon.js, čo sa kedy strieľa: CIELE v src/strelec-ulohy.js.
import * as THREE from 'three';
import { vozidla } from './nicenie.js';

const UHLY = [0.4, 0.55, 0.75, 1, 1.3, 1.6, 2, 2.4, 2.75], ZIV = 1e6, DALEKO = 450;
/** ako ďaleko od kanóna má cieľ stáť v metroch, od najlepšej vzdialenosti */
const DIAL = { terc: [100, 80, 130, 60, 45, 32], skala: [70, 55, 90, 45, 32], lad: [60, 48, 80, 40, 30], vozen: [90, 70, 120, 55], rusen: [110, 85, 140, 60] };
const VYS = { terc: 1.9, skala: 1.3, lad: 1.8, vozen: 2, rusen: 2.2 };

export class Strelba {
  /** h = { kanon() → Kanon alebo undefined, net, land } */
  constructor(h) { this.h = h; this.C = null; this.t = 0; }
  /** kanón vo vlaku, v ktorom hráč je, alebo null */
  zbran() { const k = this.h.kanon(), K = k && k.kde(), Z = K ? k.zbrane(K.V) : []; return Z.length && Z[0].v.G.parent ? Z[0] : null; }
  /** miesta pre n cieľov: vidno na ne od kanóna, nestoja v dome, v kopci ani v koľaji; vozeň a rušeň stoja podľa možnosti na vedľajšej koľaji, ostatné najprv na rovine, až potom vo svahu */
  miesta(druh, n) {
    const { net, land } = this.h, w = this.zbran(); if (!w) return []; w.v.G.updateWorldMatrix(true, true); const O = w.z.G.getWorldPosition(new THREE.Vector3()), yaw = w.v.G.rotation.y, M = [], dl = druh === 'vozen' || druh === 'rusen', oy = O.y + 0.4, vys = VYS[druh], ry0 = w.v.G.position.y;
    // staničné budovy, stromy a stĺpy pozná len obraz: lúče na stred a okraje cieľa cez všetko, čo je vidno; hľadá sa najviac chvíľu
    const R = new THREE.Raycaster(), A = new THREE.Vector3(O.x, oy, O.z), D = new THREE.Vector3(), N = [], g = new THREE.Sphere(), do_ = performance.now() + 700; this.h.kanon().h.scene.traverseVisible((o) => { if (o.isMesh && o.geometry.attributes.position) N.push(o); });
    const luc = (x, y, z) => { D.set(x, y, z).sub(A); const d = D.length(); R.set(A, D.divideScalar(d)); R.near = 5; R.far = d - 3; return !N.some((o) => { if (!o.isInstancedMesh && !o.isSkinnedMesh) { if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere(); g.copy(o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); if (!R.ray.intersectsSphere(g) || g.center.distanceTo(A) - g.radius > d) return false; } return R.intersectObject(o, false).length > 0; }); };
    const volno = (x, y, z, w) => { if (performance.now() > do_) return true; const d = Math.hypot(x - O.x, z - O.z), a = (z - O.z) / d * w, b = -(x - O.x) / d * w; return luc(x, y, z) && luc(x + a, y, z + b) && luc(x - a, y, z - b); };
    const vidno = (x, y, z) => {
      const d = Math.hypot(x - O.x, z - O.z), Y = y + vys, sk = (Y - oy) / d; if (sk < -0.085 || sk > 0.35 || M.some((q) => Math.hypot(q.x - x, q.z - z) < (dl ? 24 : 9))) return false;
      for (let i = 1; i < 12; i++) { const t = i / 12; if (land.y(O.x + (x - O.x) * t, O.z + (z - O.z) * t, -1e4) > oy + (Y - oy) * t - 0.5) return false; } return !land.hit(O.x, oy, O.z, x, Y, z, dl ? 3 : 1.6) && (bez || volno(x, Y, z, dl ? 2.4 : 1.2));
    }; let bez = false; // bez = v tesnom údolí stačí miesto za stromami, strela nimi preletí
    if (dl) {
      const V = []; for (const [, L, v] of this.h.kanon().vlaky()) if (Math.hypot(L.body.position.x - O.x, L.body.position.z - O.z) < 900) for (const u of vozidla(L, v)) V.push(u.G.position); const c = Math.cos(yaw), s = Math.sin(yaw), P = [];
      for (const q of net.around(O.x, O.z, 150)) { const x = (q[2] + q[4]) / 2, z = (q[3] + q[5]) / 2, dx = x - O.x, dz = z - O.z, d = Math.hypot(dx, dz); if (d < 45 || d > 150 || Math.abs(dx * c - dz * s) < Math.max(3.6, 0.17 * d) /* bližšie k osi vlaku bráni vo výhľade vlastný rušeň */) continue; P.push([Math.abs(d - DIAL[druh][0]), x, z, q]); }
      P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); for (const [, x, z, q] of P) { if (M.length >= n) break; const E = net.edges[q[0]], y = net.y(q[0], E.s[q[1] - 1]); if (Math.abs(y - ry0) > 6 || V.some((p) => Math.hypot(p.x - x, p.z - z) < 30) || !vidno(x, y, z)) continue; M.push({ x, y, z, ry: Math.atan2(q[4] - q[2], q[5] - q[3]) }); }
    }
    for (const [dy, b] of [[7, 0], [1e4, 0], [7, 1], [1e4, 1]]) for (const d of DIAL[druh]) for (const u of UHLY) for (const s of [1, -1]) { if (M.length >= n) return M; bez = !!b; const a = yaw + u * s, x = O.x + Math.sin(a) * d, z = O.z + Math.cos(a) * d, y = land.y(x, z, NaN); if (!Number.isFinite(y) || Math.abs(y - ry0) > dy || net.near(x, z, 12) < (dl ? 5 : 4.5) || !vidno(x, y, z)) continue; M.push({ x, y, z, ry: dl ? yaw : a }); }
    return M;
  }
  /** postaví ciele úlohy [druh, koľko, zásahov]; hotovo() = všetky sú zničené, bez neho sú len na pozeranie (vodič). Vráti, či sa to podarilo. */
  postav(c, { hotovo = null, vietor = false } = {}) {
    this.zrus(); const [druh, n, zivot] = c, M = this.miesta(druh, n), k = this.h.kanon(); if (!M.length) return false; this.vietor = vietor; this.n = M.length; this.C = [];
    for (const m of M) { const q = k.ciel({ ...m, druh, zivot: hotovo ? zivot : ZIV, onZasah: (r) => { if (!hotovo || !r.znicene || !this.C) return; this.C = this.C.filter((x) => x !== q); if (!this.C.length) { this.zrus(); hotovo(); } } }); this.C.push(q); }
    if (hotovo) { this.naboje = Math.max(4, M.length * zivot * 3); k.cvicne(this.naboje); } this.moj = !!hotovo; return true;
  }
  ostava() { return this.C ? this.C.length : 0; }
  /** posadí strelca ku kanónu */
  sadni() { const k = this.h.kanon(); if (k && k.cvic && !k.on) { this.sedel = 1; k.sadni(); } }
  /** vlak od cieľov odišiel */
  daleko() { const w = this.C && this.zbran(); return !!this.C && !!this.C.length && (!w || w.v.G.position.distanceTo(this.C[0].O.position) > DALEKO); }
  /** vodičovi: strelec trafil, ciele sa rozbijú aj tu */
  rozbi() { for (const c of (this.C || []).slice()) { const P = c.O.position; c.zasiahni([P.x, P.y + VYS[c.druh], P.z], [0, 0, 1], ZIV); } this.zrus(); }
  zrus() { for (const c of this.C || []) c.zrus(); this.C = null; const k = this.h.kanon(); if (this.moj && k) { k.cvicne(0); if (this.sedel && k.on) k.vstan(); } this.moj = false; this.sedel = 0; }
  krok(dt) {
    if (!this.C) return; this.t += dt; if (this.vietor) for (const c of this.C) c.O.rotation.z = 0.22 * Math.sin(this.t * 1.5);
    const k = this.h.kanon(); if (this.moj && k.cvic && k.cvic.n < 1 && !k.S.some((s) => s.moja)) { k.cvicne(this.naboje); k.h.toast('Dostal si ďalšie cvičné náboje, skús to znova.'); }
  }
}
