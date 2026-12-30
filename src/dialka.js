// Vlaky v diaľke: každé vozidlo sa nakreslí naraz ako jeden zlúčený model. Podrobný rušeň alebo vozeň má 10 až 30 samostatných častí
// a každá z nich stojí procesor rovnako, nech je akokoľvek malá. Zlúčené modely ostávajú v pamäti, pre každý typ sa skladajú raz.
import * as THREE from 'three';
import { snimac } from './kresby.js';

const OD = 330, REZ = 40, HOTOVE = new Map(), LIMIT = 160; // od koľkých metrov; rezerva proti prepínaniu; najviac modelov v pamäti
const MAT = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), SKLO = new THREE.Color(0x4a585c);
const I = new THREE.Matrix4(), N3 = new THREE.Matrix3(), V = new THREE.Vector3(), C = new THREE.Color();
let rob = null, tR = 0; // práve skladaný model
const DAVKA = 0.9; // ms na jeden krok skladania

/** zlúči nepriehľadné časti telies; prvé teleso je vzťažné, ostatné (podvozky) sa pridajú podľa polohy voči nemu */
function* zluc(T, bez) {
  let t0 = performance.now(); const dost = () => performance.now() - t0 > DAVKA;
  const L = []; T[0].updateMatrix(); I.copy(T[0].matrix).invert();
  const chod = (o, m) => {
    if (!o.visible || bez.includes(o) || o.userData.nalepka) return; const g = o.geometry, a = o.material;
    if (o.isMesh && !o.isInstancedMesh && g && g.attributes.position && a && !Array.isArray(a) && !(a.map && a.transparent) && !o.userData.okna && !o.userData.kresba && a.blending !== THREE.AdditiveBlending) {
      if (!g.boundingSphere) g.computeBoundingSphere(); if (g.boundingSphere.radius * m.getMaxScaleOnAxis() > 0.22) L.push([g, a, m.clone()]);
    }
    for (const c of o.children) { c.updateMatrix(); chod(c, new THREE.Matrix4().multiplyMatrices(m, c.matrix)); }
  };
  T.forEach((o, i) => { o.updateMatrix(); chod(o, i ? new THREE.Matrix4().multiplyMatrices(I, o.matrix) : new THREE.Matrix4()); });
  yield; t0 = performance.now(); let n = 0; for (const q of L) { const g = q[0], d = g.drawRange, max = g.index ? g.index.count : g.attributes.position.count; q[3] = d.start; q[4] = Math.max(0, Math.min(max, d.start + d.count) - d.start); n += q[4]; } if (!n) return null;
  const P = new Float32Array(n * 3), Q = new Int8Array(n * 3), F = new Uint8Array(n * 3), kr = L.find((q) => q[1].kresba && q[1].kresba.id && q[0].attributes.kr), W = kr && new Int16Array(n * 4); let k = 0;
  for (const [g, a, m, od, poc] of L) {
    const p = g.attributes.position, nn = g.attributes.normal, c = a.vertexColors && g.attributes.color, x = g.index, w = W && a.kresba && g.attributes.kr; N3.getNormalMatrix(m);
    for (let i = od; i < od + poc; i++, k += 3) {
      if (!(i & 255) && dost()) { yield; t0 = performance.now(); N3.getNormalMatrix(m); }
      const j = x ? x.getX(i) : i; V.fromBufferAttribute(p, j).applyMatrix4(m).toArray(P, k);
      if (nn) { V.fromBufferAttribute(nn, j).applyMatrix3(N3).normalize(); Q[k] = V.x * 127; Q[k + 1] = V.y * 127; Q[k + 2] = V.z * 127; } else Q[k + 1] = 127;
      if (w) { const e = k / 3 * 4; for (let u = 0; u < 4; u++) W[e + u] = w.array[j * 4 + u]; }
      if (a.transparent) C.copy(SKLO); else { C.copy(a.color || SKLO); if (c) { C.r *= c.getX(j); C.g *= c.getY(j); C.b *= c.getZ(j); } if (a.map) C.multiplyScalar(0.7); }
      F[k] = Math.min(255, C.r * 255 + 0.5); F[k + 1] = Math.min(255, C.g * 255 + 0.5); F[k + 2] = Math.min(255, C.b * 255 + 0.5);
    }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.BufferAttribute(Q, 3, true)); o.setAttribute('color', new THREE.BufferAttribute(F, 3, true)); if (W) { o.setAttribute('kr', new THREE.BufferAttribute(W, 4)); o.userData.mat = snimac(MAT.clone(), kr[1].kresba); } yield; o.computeBoundingSphere(); return o;
}
/** model z pamäte alebo nový; skladá sa vždy len jeden a po malých kúskoch, dovtedy sa kreslí podrobný */
function tvar(kl, T, bez) {
  if (HOTOVE.has(kl)) { const g = HOTOVE.get(kl); HOTOVE.delete(kl); HOTOVE.set(kl, g); return g; } const t = performance.now(); if (rob && t - rob.t > 2000) rob = null; /* vlak medzitým zmizol */ if (!rob) rob = { kl, it: zluc(T, bez), t }; if (rob.kl !== kl) return undefined; rob.t = t; if (t - tR < 4) return undefined; tR = t;
  const q = rob.it.next(); if (!q.done) return undefined; const g = q.value; rob = null; HOTOVE.set(kl, g); if (HOTOVE.size > LIMIT) { const [k, s] = HOTOVE.entries().next().value; HOTOVE.delete(k); if (s) { s.dispose(); if (s.userData.mat) s.userData.mat.dispose(); } } return g;
}
function prepni(scene, w, kl, T, bez, daleko) {
  if (!daleko) { if (w.dl) { scene.remove(w.dl); w.dl = null; scene.add(...T); } return; }
  if (w.dl && w.dlK !== kl) prepni(scene, w, kl, T, bez, false);
  if (!w.dl) { const g = tvar(kl, T, bez); if (!g) return; const o = w.dl = new THREE.Mesh(g, g.userData.mat || MAT); w.dlK = kl; for (const c of T[0].children) if (c.userData.okna) { const q = new THREE.Mesh(c.geometry, c.material); q.position.copy(c.position); q.scale.copy(c.scale); q.renderOrder = c.renderOrder; o.add(q); } T[0].updateMatrixWorld(true); I.copy(T[0].matrixWorld).invert(); T[0].traverse((c) => { if (!c.userData.kresba && !c.userData.nalepka) return; const q = new THREE.Mesh(c.geometry, c.material); q.matrixAutoUpdate = false; q.matrix.multiplyMatrices(I, c.matrixWorld); q.renderOrder = c.renderOrder; o.add(q); }); scene.remove(...T); scene.add(o); } // okná v noci svietia aj z diaľky, kresba na skrini (hory193.js) aj nápisy a grafity hráča ostávajú s obrázkom
  w.dl.position.copy(T[0].position); w.dl.quaternion.copy(T[0].quaternion);
}
const stav = (G) => { let s = ''; for (const c of G.children) s += c.visible ? 1 : 0; return s; };
/** g = { L: rušeň, V: vlak }; cam = null vráti podrobné modely */
export function dialka(g, scene, cam) {
  const daleko = (p, w) => !!cam && Math.hypot(p.x - cam.position.x, p.y - cam.position.y, p.z - cam.position.z) > OD + (w.dl ? 0 : REZ);
  for (const w of g.V.voz) { const d = w.t && w.vnut !== undefined && !(w.str || w.otv > 0.02) && daleko(w.G.position, w); if (!d && !w.dl) continue; prepni(scene, w, d ? (w.t.skin || w.t.m.id || w.t.m.nazov) + '|' + (w.nal === undefined ? '' : Math.round(w.nal * 9)) + '|' + (w.dl ? w.dlS : (w.dlS = stav(w.G))) + (w.t.kresba ? '|' + w.t.kresba.id : '') : '', [w.G, ...w.B], w.vnut, d); }
  const L = g.L; if (!L.model || L.par || !L.body) return; const d = daleko(L.body.position, L); if (d || L.dl) prepni(scene, L, d ? 'R' + (L.kod || '') + (L.model.skin || L.model.id) + (L.kresba ? '|' + L.kresba.id : '') : '', [L.body, ...L.bogies], [], d);
}
