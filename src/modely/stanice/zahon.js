// Kvetinový záhon: trsy úzkych listov, kvety s lupienkami v skupinách po farbách a nízke kríky. V zime ostanú stálozelené kríky, vres a suché steblá.
import * as THREE from 'three';
import { POC } from '../../rocne.js';

const LIST = [0x4c6e2c, 0x5a7d34, 0x41632a, 0x688a41], KVET = [[0xc4322f, 0xe8c25a], [0xe0a32e, 0x7a4a1e], [0xe9e4d6, 0xe3b63a], [0xa85ba6, 0xe8d28a], [0xd9698c, 0xf0dca0]], SUCHE = [0x8a7450, 0x77643f, 0x9a8560], VRES = [0x8b5a86, 0x7a4d78, 0xb58fae], STALE = [0x2f4a2a, 0x3a5a31, 0x46603a];
let GULA = null;

/** y = povrch zeme v záhone, sem = začiatok náhody (rovnaký záhon je vždy rovnaký), hust = trsov na m² */
export function zahon(b, x0, x1, z0, z1, y, { sem = 7, hust = 4.5, vys = 1, zima = POC.uRok.value.x > 0.5 } = {}) {
  let s = sem; const r = () => (s = s * 16807 % 2147483647) / 2147483647, z = (L) => L[r() * L.length | 0], w = x1 - x0, d = z1 - z0;
  // trojboký zahnutý list alebo steblo; svetlo naň padá ako na zeleň, nie ako na hranol
  const list = (x, h0, q, a, dl, vyk, hr, c, krat = 0) => { const u = Math.cos(a), v = Math.sin(a), S = [x + u * dl * vyk * 0.35, h0 + dl * 0.6, q + v * dl * vyk * 0.35], T = [x + u * dl * vyk, h0 + dl * (1 - vyk * 0.35), q + v * dl * vyk], K = (o, k) => [0, 1, 2].map((i) => [o[0] + Math.cos(a + i * 2.094) * hr * k, o[1], o[2] + Math.sin(a + i * 2.094) * hr * k]), A = K([x, h0, q], 0.7), B = K(S, 1); for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, m = a + (i + 0.5) * 2.094, n = [Math.cos(m) * 0.5, 0.8, Math.sin(m) * 0.5]; if (krat) { b.tri(A[i], T, A[j], c, n); continue; } b.tri(A[i], B[i], B[j], c, n); b.tri(A[i], B[j], A[j], c, n); b.tri(B[i], T, B[j], c, n); } return T; };
  const kvet = (T, R, [c, stred]) => { const N = 6, o = r() * 6, P = (i, k, h) => [T[0] + Math.cos(o + i * Math.PI / N) * R * k, T[1] + h, T[2] + Math.sin(o + i * Math.PI / N) * R * k]; for (let i = 0; i < N; i++) { const a = P(2 * i - 0.95, 0.72, R * 0.22), e = P(2 * i, 1, R * 0.16), f = P(2 * i + 0.95, 0.72, R * 0.22), n = [Math.cos(o + i * 2 * Math.PI / N) * 0.35, 0.93, Math.sin(o + i * 2 * Math.PI / N) * 0.35]; b.tri(T, e, a, c, n); b.tri(T, f, e, c, n); b.tri(T, a, e, c, n); b.tri(T, e, f, c, n); } for (let i = 0; i < 4; i++) b.tri(P(i * 3, 0.3, R * 0.2), [T[0], T[1] + R * 0.34, T[2]], P(i * 3 + 3, 0.3, R * 0.2), stred, [0, 1, 0]); };
  const ker = (x, q, R, c) => { GULA ||= (() => { const g = new THREE.IcosahedronGeometry(1, 1), p = g.attributes.position.array, T = []; for (let i = 0; i < p.length; i += 9) T.push([0, 3, 6].map((k) => [...p.slice(i + k, i + k + 3)])); return T; })(); const o = r() * 9, bod = ([a, h, k]) => { const f = R * (0.9 + 0.14 * Math.sin(a * 5 + o) * Math.cos(k * 4 + o * 2)); return [x + a * f, y + Math.max(-0.04, h * 0.75 + 0.4) * f * vys, q + k * f]; }, tm = new THREE.Color(c).multiplyScalar(0.55);
    for (const [A, B, C] of GULA) { if (A[1] + B[1] + C[1] < -1.6) continue; const m = [0, 1, 2].map((i) => (A[i] + B[i] + C[i]) / 3); b.tri(bod(A), bod(B), bod(C), tm, [m[0] * 0.7, 0.7 + m[1] * 0.3, m[2] * 0.7]); } // tmavé jadro, listy sú nad ním
    for (let i = 0; i < 70; i++) { const h = 1 - (i + 0.5) / 70 * 1.25, a = i * 2.4 + r() * 0.4, k = Math.sqrt(Math.max(0, 1 - h * h)), [X, Y, Z] = bod([Math.cos(a) * k * 0.95, h * 0.95, Math.sin(a) * k * 0.95]); list(X, Y, Z, a, 0.07 + r() * 0.05, 0.35 + k * 0.6, 0.02, i % 3 ? c : LIST[i % 4], 1); } };
  const n = Math.max(3, Math.round(w * d * hust * (zima ? 1.7 : 1))), nx = Math.max(1, Math.round(Math.sqrt(n * w / d))), nz = Math.max(1, Math.round(n / nx)), posun = r() * 5;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const x = x0 + (i + 0.2 + r() * 0.6) / nx * w, q = z0 + (j + 0.2 + r() * 0.6) / nz * d, kr = Math.min(x - x0, x1 - x, q - z0, z1 - q), sk = Math.floor(posun + (Math.max(w, d) === w ? x : q) / 1.15 + Math.sin(x * 1.7 + q) * 0.35), f = KVET[((sk % 5) + 5) % 5];
    if (kr > 0.42 && r() < (zima ? 0.2 : 0.08)) { ker(x, q, 0.24 + r() * 0.12, z(STALE)); continue; }
    const v = (kr < 0.35 ? 0.17 : 0.27) * vys * (0.8 + r() * 0.45);
    if (zima) { // vres v kopčekoch alebo suchý trs
      const vr = sk % 3 !== 0, N = vr ? 20 : 9; for (let k = 0; k < N; k++) { const a = k * 2.4, m = Math.sqrt(k / N) * (vr ? 0.13 : 0.06), dl = (vr ? 0.17 - m * 0.4 : v * 0.9) * (0.8 + r() * 0.4), X = x + Math.cos(a) * m, Z = q + Math.sin(a) * m; list(X, y, Z, a, dl, 0.25 + m * 2 + r() * 0.2, vr ? 0.013 : 0.005, vr ? (k % 4 ? VRES[(sk + k) % 3 && k % 3] : STALE[k % 3]) : z(SUCHE), vr); if (vr && k % 4) list(X, y - 0.01, Z, a, dl * 0.7, 0.3 + m * 2, 0.014, STALE[k % 3], 1); }
      continue;
    }
    for (let k = 0; k < 7; k++) list(x + (r() - 0.5) * 0.08, y, q + (r() - 0.5) * 0.08, k * 0.9 + r() * 0.5, v * (0.8 + r() * 0.4), 0.45 + r() * 0.45, 0.017, z(LIST));
    for (let k = 0; k < 4; k++) kvet(list(x + (r() - 0.5) * 0.1, y, q + (r() - 0.5) * 0.1, r() * 6.28, v * (1 + r() * 0.35), 0.3 + r() * 0.4, 0.006, LIST[2]), 0.04 + r() * 0.022, f);
  }
  return b;
}
