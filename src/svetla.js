// Nočné svetlá: žiara reflektorov a koncoviek vlakov, svetlo z okien vozňov na zemi, pouličné lampy v obciach.
import * as THREE from 'three';
const plat = (fn, w = 64, h = 64) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const ZIARA = plat((g) => { const q = g.createRadialGradient(32, 32, 1, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.18, 'rgba(255,255,255,.55)'); q.addColorStop(0.5, 'rgba(255,255,255,.14)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); });
const LUC = plat((g, w, h) => { for (let y = 0; y < h; y++) { const k = 1 - y / h, s = (0.16 + 0.34 * k) * w, q = g.createLinearGradient(w / 2 - s, 0, w / 2 + s, 0), a = Math.pow(1 - k, 1.4) * 0.8; q.addColorStop(0, 'rgba(255,240,210,0)'); q.addColorStop(0.5, `rgba(255,240,210,${a})`); q.addColorStop(1, 'rgba(255,240,210,0)'); g.fillStyle = q; g.fillRect(0, y, w, 1); } }, 64, 128);
const OKNA = plat((g, w, h) => { for (let i = 0; i < 9; i++) { const x = (i + 0.5) * w / 9; for (let y = 0; y < h; y++) { const k = y / h; g.fillStyle = `rgba(255,214,150,${0.75 * (1 - k) ** 1.6})`; g.fillRect(x - w / 26 * (1 + k * 0.7), y, w / 13 * (1 + k * 0.7), 1); } } }, 256, 64);
const add = (o) => ({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, ...o });
const HW = new THREE.SpriteMaterial(add({ map: ZIARA, color: 0xfff0cf })), HR = new THREE.SpriteMaterial(add({ map: ZIARA, color: 0xff2a18 })), BM = new THREE.MeshBasicMaterial(add({ map: LUC, side: THREE.DoubleSide })), OM = new THREE.MeshBasicMaterial(add({ map: OKNA, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
const okG = (() => { const p = [], u = [], ix = []; for (const s of [-1, 1]) { const b = p.length / 3; p.push(s * 1.5, -0.12, -11, s * 1.5, -0.12, 11, s * 5.6, -0.5, 11, s * 5.6, -0.5, -11); u.push(0, 1, 1, 1, 1, 0, 0, 0); ix.push(b, b + 1, b + 2, b, b + 2, b + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); return g; })();
/** svetlo z okien vozňa na zemi po oboch stranách */
export const oknaVozna = (len = 24.5) => { const m = new THREE.Mesh(okG, OM); m.scale.z = len / 24.5; m.renderOrder = 2; m.userData.okna = 1; return m; };

const zoz = new Set();
/** stredy svetiel podľa tvaru modelu, aby žiara nikdy nebola tam, kde svetlo nie je (dvojica vedľa seba má jednu) */
function miestaSvetiel(o) {
  const C = []; o.traverse((q) => { const p = q.geometry && q.geometry.attributes.position; if (!p) return; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), c = C.find((k) => Math.hypot(k.x - x, k.y - y, k.z - z) < 0.48); if (c) { for (const [n, w] of [['X', x], ['Y', y], ['Z', z]]) { c['a' + n] = Math.min(c['a' + n], w); c['b' + n] = Math.max(c['b' + n], w); } } else C.push({ x, y, z, aX: x, bX: x, aY: y, bY: y, aZ: z, bZ: z }); } }); return C.map((c) => [(c.aX + c.bX) / 2, (c.aY + c.bY) / 2, (c.aZ + c.bZ) / 2]);
}
/** žiara lámp rušňa; luc = aj svetelný kužeľ na trati (vlaky bez reflektora) */
export function halo(L, luc) {
  const S = []; L.lamps.forEach((l, i) => { const e = i ? 1 : -1; for (const [o, m, v] of [[l.white, HW, 1.5], [l.red, HR, 0.7]]) for (const [x, y, z] of miestaSvetiel(o)) { const s = new THREE.Sprite(m); s.position.set(x, y, z + e * 0.1); s.userData.v = v; o.add(s); S.push(s); } if (luc) { const g = new THREE.PlaneGeometry(11, 62).rotateX(-Math.PI / 2), b = new THREE.Mesh(g, BM); b.position.set(0, 0.06, e * 39.5); if (e > 0) b.rotation.y = Math.PI; b.renderOrder = 2; l.white.add(b); } }); const h = { S, body: L.body }; zoz.add(h); return h;
}
export const bezHala = (h) => zoz.delete(h);
const P = new THREE.Vector3();
/** každý snímok: noc 0–1, moj = žiara vlastného rušňa, ktorú z kabíny nevidno */
export function svetla(cam, noc, moj, kabina) {
  HW.opacity = 0.2 + noc * 0.75; HR.opacity = 0.2 + noc * 0.7; BM.opacity = noc * 0.5; OM.opacity = noc * 0.42; BM.visible = OM.visible = noc > 0.15;
  for (const h of zoz) { const d = P.copy(h.body.position).distanceTo(cam.position), k = 1 + d * 0.011; for (const s of h.S) { s.visible = !(h === moj && kabina); s.scale.setScalar(s.userData.v * k); } }
}

/** svetlá áut: kužeľ na ceste pred autom a žiara lámp, ktorú vidno len z tej strany */
export function autoSvetla(scene, max) {
  const g = new THREE.PlaneGeometry(4.6, 17).rotateX(-Math.PI / 2).translate(0, 0.09, -8.8), L = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial(add({ map: LUC, opacity: 0.5, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })), max); L.count = 0; L.frustumCulled = false; L.renderOrder = 2;
  const b = new THREE.BufferGeometry(), p = new Float32Array(max * 12), c = new Float32Array(max * 12); b.setAttribute('position', new THREE.BufferAttribute(p, 3)); b.setAttribute('color', new THREE.BufferAttribute(c, 3)); b.setDrawRange(0, 0); const m = new THREE.PointsMaterial({ map: ZIARA, size: 1.7, vertexColors: true, ...add({}) }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=max(gl_PointSize,4.0);\n#include <logdepthbuf_vertex>'); };
  const P2 = new THREE.Points(b, m); P2.frustumCulled = false; scene.add(L, P2); let n = 0, k = 0;
  return { zac(ox, oz) { n = k = 0; for (const o of [L, P2]) o.position.set(ox, 0, oz); }, /** brz = brzdí, cast: 1 = len predok (ťahač), 2 = len zadok (náves), roz = polovica rozchodu svetiel */ auto(M4, x, y, z, fx, fz, h, dx, dz, brz, cast = 0, roz = 0.66) { if (n >= max || (k + 2) * 3 > p.length) return; if (cast !== 2) L.setMatrixAt(n++, M4); const cd = (dx * fx + dz * fz) / (Math.hypot(dx, dz) || 1), pred = cd > 0; if ((cast === 1 && !pred) || (cast === 2 && pred)) return; const s = pred ? 1 : -1, w = Math.min(1, Math.abs(cd) * 1.6); for (const q of [-roz, roz]) { p.set([x + fx * h * s - fz * q, y + (pred ? 0.66 : 0.8), z + fz * h * s + fx * q], k * 3); c.set(pred ? [w, w * 0.92, w * 0.74] : brz ? [w * 1.6, w * 0.16, w * 0.08] : [w * 0.6, w * 0.06, w * 0.03], k * 3); k++; } }, hotovo() { L.count = n; L.instanceMatrix.needsUpdate = true; b.setDrawRange(0, k); b.attributes.position.needsUpdate = b.attributes.color.needsUpdate = true; } };
}

/** žiara všetkých návestidiel v okolí: farba podľa stavu, svieti len dopredu proti vlaku */
export class Semafory {
  constructor(scene) { this.max = 220; const b = this.b = new THREE.BufferGeometry(); this.p = new Float32Array(this.max * 3); this.c = new Float32Array(this.max * 3); b.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); b.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); const m = this.m = new THREE.PointsMaterial({ map: ZIARA, size: 1.5, vertexColors: true, ...add({}) }); m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=clamp(gl_PointSize,7.0,120.0);\n#include <logdepthbuf_vertex>'); }; this.P = new THREE.Points(b, m); this.P.frustumCulled = false; this.P.renderOrder = 3; scene.add(this.P); }
  /** L = [[x, y, z, fx, fz, farba 0xRRGGBB]] */
  kresli(L, cam, noc) { let n = 0; const k = new THREE.Color(); this.m.size = 1.0 + noc * 1.1; for (const [x, y, z, fx, fz, f] of L) { if (n >= this.max) break; const dx = cam.x - x, dz = cam.z - z, d = Math.hypot(dx, dz) || 1, c = -(dx * fx + dz * fz) / d; if (c <= 0.05 || d > 2400) continue; k.setHex(f).multiplyScalar(Math.min(1, c * 1.8) * (0.55 + noc * 0.45)); this.p.set([x, y, z], n * 3); this.c.set([k.r, k.g, k.b], n * 3); n++; } this.b.setDrawRange(0, n); this.b.attributes.position.needsUpdate = this.b.attributes.color.needsUpdate = true; }
}

// ---- pouličné lampy
const LM = new THREE.PointsMaterial({ map: ZIARA, color: 0xffc983, size: 6, ...add({}) }); LM.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <logdepthbuf_vertex>', 'gl_PointSize=max(gl_PointSize,7.0);\n#include <logdepthbuf_vertex>'); };
const KM = new THREE.MeshBasicMaterial(add({ map: ZIARA, color: 0xffb765, opacity: 0.42, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
/** lampy štvorca krajiny: Q = [[x, y hlavy, z, [výšky zeme v štyroch rohoch]]] v miestnych súradniciach */
export function lampy(Q) {
  const G = new THREE.Group(), a = new Float32Array(Q.length * 3), p = [], u = [], ix = [], R = 9; Q.forEach(([x, y, z, h], i) => { a.set([x, y, z], i * 3); const b = p.length / 3; if (Array.isArray(h[0])) p.push(...h[0], ...h[1], ...h[2], ...h[3]); else p.push(x - R, h[0] + 0.14, z - R, x + R, h[1] + 0.14, z - R, x + R, h[2] + 0.14, z + R, x - R, h[3] + 0.14, z + R); u.push(0, 0, 1, 0, 1, 1, 0, 1); ix.push(b, b + 2, b + 1, b, b + 3, b + 2); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const k = new THREE.BufferGeometry(); k.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); k.setAttribute('uv', new THREE.Float32BufferAttribute(u, 2)); k.setIndex(ix); const m = new THREE.Mesh(k, KM); m.renderOrder = 1; G.add(new THREE.Points(g, LM), m); return G;
}
export function lampyNoc(n) { const on = n > 0.35; LM.visible = KM.visible = on; LM.opacity = Math.min(1, n * 1.1); KM.opacity = n * 0.95; }
/** podiel rozsvietených okien podľa hodiny */
export const svieti = (h) => (h < 4.5 ? 0.05 : h < 7.5 ? 0.05 + (h - 4.5) / 3 * 0.35 : h < 15 ? 0.16 : h < 18 ? 0.16 + (h - 15) / 3 * 0.44 : h < 21.5 ? 0.6 : 0.6 - (h - 21.5) / 2.5 * 0.52);
