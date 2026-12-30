// Tvar spätného zrkadla: oblý plastový kryt so svetlejším rámom okolo skla, dve rúrkové ramená a držiak priskrutkovaný na skrini. Tvar je všeobecný, nie podľa konkrétneho radu.
import * as THREE from 'three';
import { Builder } from './build.js';

const PLAST = 0x353b3f, RAM = 0x7f8689, KOV = 0xa9aeb1, SKR = 0x5c6366, R = 0.13; // R = polovica rozstupu ramien
const obrys = (w, h, r, n = 5) => [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([a, c], q) => Array.from({ length: n + 1 }, (_, i) => { const u = (q + i / n) * Math.PI / 2; return [a * (w / 2 - r) + Math.cos(u) * r, c * (h / 2 - r) + Math.sin(u) * r]; }));
/** plášť z prstencov [z, o koľko širší než sklo, zaoblenie, farba]; hladké normály */
function plast(W, H, P) { const V = [], C = [], I = [], c = new THREE.Color(), n = obrys(W, H, 0.03).length; for (const [z, o, r, col] of P) { c.set(col); for (const [x, y] of obrys(W + o, H + o, r)) { V.push(x, y, z); C.push(c.r, c.g, c.b); } } for (let k = 1; k < P.length; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = (k - 1) * n + i, b = (k - 1) * n + j, d = k * n + i, e = k * n + j; I.push(a, d, b, b, d, e); } const m = V.length / 3; V.push(0, 0, P[P.length - 1][0] - 0.004); C.push(c.r, c.g, c.b); for (let i = 0; i < n; i++) I.push((P.length - 1) * n + i, m, (P.length - 1) * n + (i + 1) % n); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g; }
export const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.48, metalness: 0.15 });
let G = null;
/** sieť krytu, ramien (dlhé 1 m pozdĺž x, naťahujú sa) a držiaka; spoločné pre obidve zrkadlá */
export function tvary(W, H) {
  if (G) return G; const ra = new Builder(), dr = new Builder(), kr = new Builder(); for (const s of [-1, 1]) { ra.rod([0, s * R, 0], [1, s * R, 0], 0.011, KOV, 12); dr.box(0.006, s * R, 0, 0.012, 0.075, 0.07, SKR).rod([0.01, s * R, 0], [0.04, s * R, 0], 0.018, KOV, 14); for (const q of [-1, 1]) dr.rod([0.01, s * R, q * 0.024], [0.017, s * R, q * 0.024], 0.007, KOV, 6); kr.box(0, s * R, 0.004, 0.05, 0.04, 0.036, SKR); }
  kr.rod([0, -R, 0.004], [0, R, 0.004], 0.013, KOV, 12);
  return (G = { kryt: plast(W, H, [[-0.004, -0.012, 0.024, RAM], [0.006, 0.002, 0.03, RAM], [0.006, 0.026, 0.04, RAM], [-0.004, 0.036, 0.045, RAM], [-0.006, 0.037, 0.045, PLAST], [-0.035, 0.034, 0.05, PLAST], [-0.062, 0.004, 0.055, PLAST], [-0.078, -0.055, 0.055, PLAST], [-0.084, -0.13, 0.05, PLAST]]), ramena: ra.build(), drziak: dr.build(), klb: kr.build() });
}
const ray = new THREE.Raycaster(), A = new THREE.Vector3(), D = new THREE.Vector3();
/** kde na skrini rušňa T sedí držiak zrkadla p na strane s; f = 1 predné stanovište, x0 = polovica šírky skrine. Hľadá pevnú stenu (nie sklo) pri zrkadle alebo tesne pred ním. */
export function kotva(T, p, s, f, x0) {
  if (!T || !T.traverse) return [s * x0, p[1], p[2] - f * 0.1]; T.updateWorldMatrix(true, true); const L = []; T.traverse((o) => { if (o.isMesh && ![o.material].flat().some((m) => m.transparent || m.isShaderMaterial)) L.push(o); });
  const stena = (y, z) => { ray.set(A.set(s * (x0 + 0.5), y, z).applyMatrix4(T.matrixWorld), D.set(-s, 0, 0).transformDirection(T.matrixWorld)); ray.near = 0; ray.far = 0.95; const h = ray.intersectObjects(L, false)[0]; return h ? x0 + 0.5 - h.distance : 0; }; let b = null;
  for (const dz of [0.1, 0.2, 0.3, 0.4, 0, -0.1, -0.2, /* úzky stĺpik medzi oknami motorových vozňov */ 0.15, 0.25, 0.35, 0.45, 0.05, -0.05, -0.15, 0.5, 0.55, 0.6, -0.25, -0.3, -0.35, -0.4, -0.45, -0.5, -0.55, -0.6]) { const z = p[2] - f * dz, a = stena(p[1] + R, z), c = stena(p[1] - R, z), x = Math.max(a, c), v = Math.abs(a - c); if (a && c && x > x0 - 0.45 && x < Math.abs(p[0]) - 0.03 && (!b || v < b.v - 0.02)) { b = { v, p: [s * x, p[1], z] }; if (v < 0.04) break; } } return b ? Object.assign(b.p, { nasiel: 1 }) : [s * x0, p[1], p[2] - f * 0.1];
}
