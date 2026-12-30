// Poškodený predok rušňa: náraz pokriví pluh, čelník a nárazníky, odrie čelo a rozbije jeden reflektor. Funguje na každom modeli, mení len kópiu jeho siete.
import * as THREE from 'three';
import { Builder } from './build.js';
import { zlozRohy } from './narazniky.js';
import { oprav as opravNaraz } from './nicenie.js';

const v = new THREE.Vector3(), n3 = new THREE.Matrix3(), h = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); }, hl = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
/** hladký šum −1 až 1 */
const sum = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), f = hl(x - i), g = hl(y - j), q = (a, b) => h(i + a, j + b, s); return ((q(0, 0) * (1 - f) + q(1, 0) * f) * (1 - g) + (q(0, 1) * (1 - f) + q(1, 1) * f) * g) * 2 - 1; };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), STUPNE = 5;

/** L = postavený rušeň, len = jeho dĺžka, k = poškodenie 0 až 1. Druhé volanie s tou istou hodnotou nič nerobí. */
export function predok(L, len, k) {
  const st = Math.round(Math.max(0, Math.min(1, k)) * STUPNE); if ((L.predok || 0) === st) return; if (L.body.userData.nic) opravNaraz(L.body); zlozRohy(L.body); oprav(L); L.predok = st; if (!st) return; const B = L.body, q = st / STUPNE, I = new THREE.Matrix4(), M = new THREE.Matrix4(), P = (L.predokM = []), zp = -len / 2; B.updateWorldMatrix(true, true); I.copy(B.matrixWorld).invert();
  const T = []; B.traverse((m) => { if (m.isMesh && !m.isInstancedMesh && !m.userData.nalepka && !m.userData.roh && m.geometry.attributes.position) T.push(m); });
  for (const m of T) {
    const g0 = m.geometry, p0 = g0.attributes.position; if (p0.isInterleavedBufferAttribute) continue; if (!g0.boundingBox) g0.computeBoundingBox(); M.multiplyMatrices(I, m.matrixWorld); if (g0.boundingBox.clone().applyMatrix4(M).min.z > zp + 1.5) continue; const J = M.clone().invert(), a = p0.array.slice(), nr = g0.attributes.normal ? g0.attributes.normal.array.slice() : null; let zm = 0; n3.getNormalMatrix(M);
    for (let i = 0; i < p0.count; i++) { v.fromBufferAttribute(p0, i).applyMatrix4(M); const w = hl((zp + 1.5 - v.z) / 1.35) * hl((2.15 - v.y) / 1.0); if (w < 0.01) continue; zm = 1; const s1 = sum(v.x * 1.5 + 3.1, v.y * 1.3, 1), s2 = sum(v.x * 2.1, v.y * 1.7 + 9, 2), bok = 0.55 + 0.45 * hl((v.x + 1.6) / 2.6); v.z += w * q * bok * (0.2 + 0.24 * s1); v.y += w * q * bok * (0.14 * s2 - (v.y < 0.95 ? 0.05 : 0)); v.x += w * q * 0.09 * s1; v.applyMatrix4(J); a[3 * i] = v.x; a[3 * i + 1] = v.y; a[3 * i + 2] = v.z; if (nr) { nr[3 * i] += w * q * s2 * 0.45; nr[3 * i + 1] += w * q * s1 * 0.45; } }
    if (!zm) continue; const g = new THREE.BufferGeometry(); for (const x in g0.attributes) g.setAttribute(x, g0.attributes[x]); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); if (nr) g.setAttribute('normal', new THREE.BufferAttribute(nr, 3, g0.attributes.normal.normalized)); if (g0.index) g.setIndex(g0.index); for (const r of g0.groups) g.addGroup(r.start, r.count, r.materialIndex); g.userData = { ...g0.userData, hned: 1 }; P.push([m, g0, g]); m.geometry = g;
  }
  // odreniny: lúče spredu nájdu plech a naň sa priložia tenké škrabance
  const R = new THREE.Raycaster(), b = new Builder(), sm = new THREE.Vector3(0, 0, 1).transformDirection(B.matrixWorld), C = T.filter((m) => !m.material.transparent), N = Math.round(10 + q * 26); for (let i = 0; i < N; i++) {
    const x = (h(i, 1, 5) - 0.36) * 2.5, y = 0.75 + h(i, 2, 5) * 1.75, dl = (0.1 + h(i, 3, 5) * 0.42) * (0.6 + q * 0.6), u = (h(i, 4, 5) - 0.5) * 0.9, bod = (o) => { const X = x + Math.cos(u) * o, Y = y + Math.sin(u) * o; R.set(B.localToWorld(new THREE.Vector3(X, Y, zp - 2)), sm); R.far = 4; const H = R.intersectObjects(C, false).find((r) => r.face); if (!H) return null; return B.worldToLocal(H.point.clone()); };
    const A = bod(-dl / 2), D = bod(dl / 2); if (!A || !D || Math.abs(A.z - D.z) > 0.2) continue; const s = 0.006 + h(i, 6, 5) * (i % 4 ? 0.012 : 0.05), px = -Math.sin(u) * s, py = Math.cos(u) * s, z = 0.008, f = i % 4 === 0 ? 0x4a4038 : i % 3 ? 0x8f9396 : 0x2a2826; b.quad([A.x - px * 0.3, A.y - py * 0.3, A.z - z], [A.x + px * 0.3, A.y + py * 0.3, A.z - z], [D.x + px, D.y + py, D.z - z], [D.x - px, D.y - py, D.z - z], f);
  }
  if (!b.empty) { const g = b.build(); g.userData.hned = 1; const m = (L.predokS = new THREE.Mesh(g, mat)); m.userData.nalepka = 1; B.add(m); }
  if (q >= 0.4 && L.lamps && L.lamps[0]) svetlo(L, P); // rozbitý reflektor na pravej strane
}
function svetlo(L, P) {
  const m = L.lamps[0].white; if (!m || !m.isMesh || !m.geometry.attributes.position) return; const g0 = m.geometry, p = g0.attributes.position, ix = g0.index, n = ix ? ix.count : p.count, O = []; for (let i = 0; i + 2 < n; i += 3) { const T = [0, 1, 2].map((k) => (ix ? ix.getX(i + k) : i + k)), x = (p.getX(T[0]) + p.getX(T[1]) + p.getX(T[2])) / 3, y = (p.getY(T[0]) + p.getY(T[1]) + p.getY(T[2])) / 3; if (!(x > 0.25 && y < 2.4)) O.push(...T); }
  if (!O.length || O.length === n) return; const g = new THREE.BufferGeometry(); for (const x in g0.attributes) g.setAttribute(x, g0.attributes[x]); g.setIndex(O); g.userData = { ...g0.userData, hned: 1 }; P.push([m, g0, g]); m.geometry = g; L.predokSv = 1; L.predokH = m.children.filter((o) => o.isSprite && o.position.x > 0.25 && o.position.y < 2.4 && o.userData.v > 0); for (const o of L.predokH) { o.userData.v0 = o.userData.v; o.userData.v = 1e-4; } // zhasne aj žiara
}
export function oprav(L) { if (L.predokM) zlozRohy(L.body); for (const o of L.predokH || []) o.userData.v = o.userData.v0; L.predokH = null; for (const [m, g0, g] of (L.predokM || []).reverse()) { if (m.geometry === g) m.geometry = g0; for (const k of ['position', 'normal']) if (g.attributes[k] !== g0.attributes[k]) g.deleteAttribute(k); } L.predokM = null; if (L.predokS) { L.body.remove(L.predokS); L.predokS.geometry.dispose(); L.predokS = null; } L.predok = 0; L.predokSv = 0; }
