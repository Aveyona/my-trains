// Tečúca rieka: smer prúdu z čiar riek v mape (OSM ich kreslí po prúde), rýchlosť a pereje zo spádu hladiny vo výškovej mape, balvany a pena za nimi.
import * as THREE from 'three';
import { MEADOW, hash2 } from './nature.js';
import { zasnez } from './rocne.js';

export const PN = 104, OKP = 4; // raster prúdu 2 m, okraj 4 m okolo štvorca
const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** prúd v štvorci: smer(x, z) → [dx, dz, rýchlosť m/s, pereje 0–1]; s = hladina rieky, d(x, z) = vzdialenosť od brehu */
export function prud(tiles, ox, oz, C, s, d) {
  const U = []; for (const t of tiles) for (const f of t.waterway || []) { if (f.t !== 2 || f.b === 'tunnel' || (f.c !== 'river' && f.c !== 'canal') || f.x1 < ox - 110 || f.x0 > ox + C + 110 || f.z1 < oz - 110 || f.z0 > oz + C + 110) continue;
    for (const g of f.r) for (let i = 2; i < g.length; i += 2) { const x = g[i - 2], z = g[i - 1], a = g[i] - x, b = g[i + 1] - z, l = Math.hypot(a, b); if (l < 0.5 || Math.max(x, g[i]) < ox - 110 || Math.min(x, g[i]) > ox + C + 110 || Math.max(z, g[i + 1]) < oz - 110 || Math.min(z, g[i + 1]) > oz + C + 110) continue; U.push([x, z, a / l, b / l, l]); } }
  const K = 8, M = Math.ceil((C + 112) / K) + 1, G = new Float32Array(M * M * 4), X0 = ox - 56, Z0 = oz - 56;
  for (let j = 0; j < M; j++) for (let i = 0; i < M; i++) {
    const x = X0 + i * K, z = Z0 + j * K, k = (j * M + i) * 4; if (d(x, z) < -14) continue; let a = 0, b = 0;
    for (const [ux, uz, dx, dz, l] of U) { const t = Math.max(0, Math.min(l, (x - ux) * dx + (z - uz) * dz)), e = (ux + dx * t - x) ** 2 + (uz + dz * t - z) ** 2; if (e > 14400) continue; const w = Math.min(l, 30) / (e + 60) ** 2; a += dx * w; b += dz * w; }
    let l = Math.hypot(a, b); if (l < 1e-12) { a = s.y(x - 25, z) - s.y(x + 25, z); b = s.y(x, z - 25) - s.y(x, z + 25); l = Math.hypot(a, b); if (l < 0.01) { a = 0; b = 0; l = 1; } } a /= l; b /= l; // bez čiary tečie dolu spádom
    const sp = Math.max(0, Math.min(0.04, (s.y(x - a * 28, z - b * 28) - s.y(x + a * 28, z + b * 28)) / 56)); G[k] = a; G[k + 1] = b; G[k + 2] = a || b ? Math.min(2.7, 0.45 + Math.sqrt(sp) * 15) : 0; G[k + 3] = sm(0.004, 0.017, sp);
  }
  return (x, z) => { const u = Math.max(0, Math.min(M - 1.001, (x - X0) / K)), v = Math.max(0, Math.min(M - 1.001, (z - Z0) / K)), i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = (j * M + i) * 4, o = [0, 0, 0, 0]; for (let q = 0; q < 4; q++) o[q] = (G[k + q] * (1 - a) + G[k + 4 + q] * a) * (1 - b) + (G[k + M * 4 + q] * (1 - a) + G[k + M * 4 + 4 + q] * a) * b; return o; };
}

/** balvany v rieke a pri brehu; miesto závisí len od polohy, preto na hraniciach štvorcov nadväzujú. Vráti [x, z, polomer, náhoda] */
export function balvany(ox, oz, C, okraj, pr, d, LV) {
  const o = [], K = 2, a0 = Math.floor((ox - okraj) / K), a1 = Math.ceil((ox + C + okraj) / K), b0 = Math.floor((oz - okraj) / K), b1 = Math.ceil((oz + C + okraj) / K);
  for (let a = a0; a < a1; a++) for (let b = b0; b < b1; b++) {
    const h = hash2(a, b), h2 = hash2(a * 7 + 13, b * 5 - 3), r = (h % 9973) / 9973, x = (a + (h2 % 97) / 97) * K, z = (b + ((h2 >>> 9) % 97) / 97) * K, e = d(x, z); if (e < -1.4 || r > 0.4) continue;
    const [, , v, t] = pr(x, z); if (!v) continue; const kraj = 1 - sm(0.8, 4.5, e), zhluk = sm(0.45, 0.8, Math.sin(x * 0.043 + 1.7) * Math.cos(z * 0.051 - 0.6) * 0.5 + 0.5); // kamene sú v zhlukoch
    let lv = 0; for (const l of LV) if (Math.abs(x - l[0]) < l[2] * 1.6 && Math.abs(z - l[1]) < l[2] * 1.6) { const q = vLavici(l, x, z); if (q < 1.6) lv = Math.max(lv, q < 0.6 ? 0.05 : 0.2); }
    if (r > kraj * (0.05 + 0.16 * zhluk + 0.2 * t) + t * (0.05 + 0.15 * zhluk) + 0.012 * zhluk + lv) continue; const q = ((h >>> 7) % 101) / 101; o.push([x, z, (0.2 + 0.5 * q * q * q + t * 0.8 * q * q * q) * (e < 0 ? 0.8 : 1), h2]);
  }
  return o;
}

/** štrkové lavice: vo vnútornom oblúku rieky pri brehu a ostrovčeky v perejach. Vráti [x, z, polovica dĺžky, polovica šírky, smer x, smer z, náhoda] */
export function lavice(ox, oz, C, okraj, pr, d) {
  const o = [], K = 13, a0 = Math.floor((ox - okraj) / K), a1 = Math.ceil((ox + C + okraj) / K), b0 = Math.floor((oz - okraj) / K), b1 = Math.ceil((oz + C + okraj) / K);
  for (let a = a0; a < a1; a++) for (let b = b0; b < b1; b++) {
    const h = hash2(a * 3 + 11, b * 9 + 5), r = (h % 1009) / 1009, x = (a + 0.15 + ((h >>> 10) % 70) / 100) * K, z = (b + 0.15 + ((h >>> 17) % 70) / 100) * K, e = d(x, z); if (e < 1.2) continue; const [dx, dz, v, t] = pr(x, z), l = Math.hypot(dx, dz); if (v < 0.1 || l < 0.7) continue;
    const ux = dx / l, uz = dz / l, A = pr(x - ux * 28, z - uz * 28), B = pr(x + ux * 28, z + uz * 28), oh = A[0] * B[1] - A[1] * B[0], gx = d(x + 2, z) - d(x - 2, z), gz = d(x, z + 2) - d(x, z - 2), vn = -oh * (gx * -uz + gz * ux) / (Math.hypot(gx, gz) || 1); // kladné = breh vo vnútri oblúka
    const breh = e < 7 && r < sm(0.1, 0.42, vn) * 0.85, ostrov = !breh && e > 3.5 && e < 30 && r < sm(0.12, 0.5, t) * 0.3; if (!breh && !ostrov) continue;
    const q = ((h >>> 5) % 89) / 89, w = breh ? 2.2 + 2.6 * q : Math.min(e * 0.45, 1.3 + 2.4 * q), L = w * (breh ? 3.4 + 2 * q : 1.7 + 1.2 * q); let X = x, Z = z; if (breh) { const m = Math.hypot(gx, gz) || 1, k = e - w * 0.45; X -= gx / m * k; Z -= gz / m * k; } o.push([X, Z, L, w, ux, uz, h]);
  }
  return o;
}
/** okraj lavice: 0 v strede, 1 na okraji (nepravidelný) */
const vLavici = ([X, Z, L, w, ux, uz, h], x, z) => { const a = ((x - X) * ux + (z - Z) * uz) / L, b = ((z - Z) * ux - (x - X) * uz) / w, u = Math.atan2(b, a); return Math.hypot(a, b) / (1 + 0.13 * Math.sin(u * 3 + h % 7) + 0.08 * Math.sin(u * 5 + h % 11)); };
/** pri lavici je plytko: vzdialenosť od brehu sa ráta aj od jej okraja */
export const plytcina = (LV, x, z, m) => { for (const l of LV) { if (Math.abs(x - l[0]) > l[2] + 15 || Math.abs(z - l[1]) > l[2] + 15) continue; const q = vLavici(l, x, z); m = Math.min(m, q < 1 ? 0.2 : 0.2 + (Math.hypot(x - l[0], z - l[1]) * (1 - 1 / q)) ** 1.5 * 0.38); } return m; };

/** textúra prúdu: smer, rýchlosť, spenenie (pereje a chvosty za balvanmi) */
export function platPrudu(ox, oz, pr, d, B) {
  const Q = new Uint8Array(PN * PN * 4), T = new Float32Array(PN * PN); for (let j = 0; j < PN; j++) for (let i = 0; i < PN; i++) { const x = ox - OKP + (i + 0.5) * 2, z = oz - OKP + (j + 0.5) * 2, k = j * PN + i; if (d(x, z) < -6) continue; const [a, b, v, t] = pr(x, z); Q[k * 4] = 127.5 + a * 127; Q[k * 4 + 1] = 127.5 + b * 127; Q[k * 4 + 2] = v / 3 * 255; T[k] = t * 0.62; }
  for (const [x, z, r] of B) { const [a, b, v] = pr(x, z), L = 2 + r * 5 * v; for (let s = -r; s < L; s += 1) { const i = Math.floor((x + a * s - ox + OKP) / 2), j = Math.floor((z + b * s - oz + OKP) / 2); if (i < 0 || j < 0 || i >= PN || j >= PN) continue; T[j * PN + i] = Math.min(1, T[j * PN + i] + 0.22 * Math.min(1.4, r) * Math.min(1.5, v) * (1 - Math.max(0, s) / L)); } }
  for (let k = 0; k < T.length; k++) Q[k * 4 + 3] = T[k] * 255; const t = new THREE.DataTexture(Q, PN, PN, THREE.RGBAFormat); t.magFilter = t.minFilter = THREE.LinearFilter; t.needsUpdate = true; return t;
}

let vlnkyT = null;
/** opakujúca sa vzorka vlniek: sklon v dvoch smeroch a výška */
export function vlnky() {
  if (vlnkyT) return vlnkyT; const N = 256, H = new Float32Array(N * N);
  for (const [m, w] of [[10, 1], [21, 0.55], [43, 0.26]]) { const v = (i, j) => (hash2((i % m) * 3 + m, (j % m) * 7 + 1) % 4093) / 4093; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N * m, y = j / N * m, a = Math.floor(x), b = Math.floor(y); let p = x - a, q = y - b; p = p * p * p * (p * (p * 6 - 15) + 10); q = q * q * q * (q * (q * 6 - 15) + 10); const n = (v(a, b) * (1 - p) + v(a + 1, b) * p) * (1 - q) + (v(a, b + 1) * (1 - p) + v(a + 1, b + 1) * p) * q; H[j * N + i] += w * (1 - Math.abs(2 * n - 1)) ** 1.6; } } // ostrejšie hrebene
  let mx = 0; for (const h of H) mx = Math.max(mx, h); const Q = new Uint8Array(N * N * 4), h = (i, j) => H[((j + N) % N) * N + (i + N) % N] / mx; for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = (j * N + i) * 4; Q[k] = Math.max(0, Math.min(255, 127.5 + (h(i + 1, j) - h(i - 1, j)) * 640)); Q[k + 1] = Math.max(0, Math.min(255, 127.5 + (h(i, j + 1) - h(i, j - 1)) * 640)); Q[k + 2] = h(i, j) * 255; Q[k + 3] = 255; }
  const t = new THREE.DataTexture(Q, N, N, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return (vlnkyT = t);
}
/** časť programu hladiny: vlnky unášané prúdom; dva posunuté obrazy sa prelínajú, preto pohyb nikdy neskočí */
export const PRUD_GLSL = `#ifndef POLE
uniform sampler2D uP;
#endif
uniform sampler2D uV;
vec3 prud(vec2 p,vec2 v,float t,float m,float T,float o){ float f0=fract(t/T+o), f1=fract(f0+0.5); return mix(texture2D(uV,(p-v*T*(f0-0.5))/m).rgb,texture2D(uV,(p-v*T*(f1-0.5))/m+vec2(0.37,0.61)).rgb,abs(1.0-2.0*f0)); }
`;

let LM = null;
/** štrkové lavice ako nízke kopčeky, breh im urobí hladina */
export function lavice3d(LV, ox, oz, y, vzor) {
  if (!LV.length) return null; if (!LM) { const q = document.createElement('canvas'), e = q.getContext('2d'); q.width = q.height = vzor.width; e.fillStyle = '#8f8a7e'; e.fillRect(0, 0, q.width, q.height); e.globalAlpha = 0.6; e.drawImage(vzor, 0, 0); const t = new THREE.CanvasTexture(q); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; LM = zasnez(new THREE.MeshLambertMaterial({ map: t, vertexColors: true }), 'lavica', 0.8, MEADOW); }
  const P = [], U = [], F = [], I = [], R = [0, 0.35, 0.7, 0.95, 1.12, 1.4], V = [0.34, 0.3, 0.17, 0.03, -0.16, -0.6], S = [1.25, 1.25, 1.2, 1, 0.6, 0.45], N = 18;
  for (const [X, Z, L, w, ux, uz, h] of LV) { const y0 = y(X, Z), z0 = P.length / 3; for (let r = 0; r < R.length; r++) for (let i = 0; i < N; i++) { const u = i / N * 2 * Math.PI, k = R[r] * (1 + 0.13 * Math.sin(u * 3 + h % 7) + 0.08 * Math.sin(u * 5 + h % 11)), a = Math.cos(u) * k * L, b = Math.sin(u) * k * w, x = X + a * ux - b * uz, z = Z + a * uz + b * ux, c = S[r]; P.push(x - ox, (r > 3 ? y(x, z) : y0) + V[r] * (0.75 + w * 0.12) + (r && r < 4 ? ((h >>> i) & 3) * 0.02 : 0), z - oz); U.push(x / 6, z / 6); F.push(c, c * 0.975, c * 0.91); if (r) { const p = z0 + (r - 1) * N + i, q = z0 + (r - 1) * N + (i + 1) % N; I.push(p, q, p + N, q, q + N, p + N); } } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(F, 3)); g.setIndex(I); g.computeVertexNormals(); { const n = g.attributes.normal; if (n.getY(0) < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t; } g.setIndex(I); g.computeVertexNormals(); } }
  const o = new THREE.Mesh(g, LM); o.receiveShadow = true; return o;
}

let SG = null, SM = null;
/** balvany ako jedna sieť na štvorec; y(x, z) = hladina, zem(x, z) = terén */
export function kamene3d(B, ox, oz, y, zem, d) {
  if (!B.length) return null; if (!SG) {
    const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position, c = new Float32Array(P.count * 3); for (let i = 0; i < P.count; i++) { const x = P.getX(i), v = P.getY(i), z = P.getZ(i), r = 0.8 + (hash2(Math.round(x * 50), Math.round(v * 50 + z * 90)) % 100) / 100 * 0.36; P.setXYZ(i, x * r * 1.12, v * r * 0.74, z * r * 0.9); const m = v * r * 0.74 < 0.12 ? 0.5 : 1; c.set([m, m, m * 0.97], i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); SG = g; SM = zasnez(new THREE.MeshLambertMaterial({ vertexColors: true }), 'balvan', 0.8, MEADOW); } // spodok je mokrý, preto tmavší
  const o = new THREE.InstancedMesh(SG, SM, B.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  B.forEach(([x, z, r, h], i) => { const v = d(x, z) < 0 ? Math.max(zem(x, z), y(x, z) - 0.1) : y(x, z) - r * ((h >>> 4) % 10) / 22; q.setFromEuler(e.set(((h >>> 3) % 40 - 20) / 90, h % 628 / 100, ((h >>> 11) % 40 - 20) / 90)); m.compose(p.set(x - ox, v, z - oz), q, s.set(r * (0.85 + (h >>> 14) % 40 / 100), r, r)); o.setMatrixAt(i, m); const t = 0.13 + (h >>> 17) % 17 / 100; o.setColorAt(i, c.setRGB(t * 1.03, t, t * 0.94)); });
  o.castShadow = o.receiveShadow = true; o.computeBoundingSphere(); return o;
}
