// Haldy drevných pilín a štiepky v areáli Mondi SCP: dve kruhové haldy v tvare podkovy, nad nimi šikmý dopravník z triediarne.
// Poloha a rozmery podľa satelitnej snímky a výškového modelu terénu. Osi: x = východ, z = juh, y = 0 rovná plocha pod haldami.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { MEADOW, hash2 } from '../../nature.js';
import { zasnez } from '../../rocne.js';

/** stred, polomer hrebeňa, výška hrebeňa, uhly [od, do] podkovy (0 = východ, 90 = juh) */
const HALDY = [{ x: 48, z: -76, r: 31, h: 24, od: -205, do: 65 }, { x: -62, z: -24, r: 22, h: 14.5, od: -130, do: 110 }], SKLON = 0.74;
const sum = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = x - i, v = z - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v), q = (a, b) => (hash2(a, b) % 1000) / 1000; return (q(i, j) * (1 - s) + q(i + 1, j) * s) * (1 - t) + (q(i, j + 1) * (1 - s) + q(i + 1, j + 1) * s) * t; };
/** výška haldy v bode: svah od najbližšieho bodu hrebeňa, zbrázdený stekajúcimi pilinami */
function vyska(H, dx, dz) {
  const R = Math.PI / 180, st = (H.od + H.do) / 2, pol = (H.do - H.od) / 2; let a = Math.atan2(dz, dx) / R - st; while (a > 180) a -= 360; while (a < -180) a += 360; const k = Math.max(-pol, Math.min(pol, a)), t = (k + st) * R, d = Math.hypot(dx - Math.cos(t) * H.r, dz - Math.sin(t) * H.r), kon = 1 - 0.22 * Math.max(0, Math.abs(k) / pol - 0.55) / 0.45;
  const br = Math.sin(a * R * 46 + sum(dx * 0.1 + 50, dz * 0.1) * 5) * 0.45 * Math.min(1, d / 8); return H.h * kon - Math.hypot(d, 1.6) * SKLON + 1.2 + br + (sum(dx * 0.22 + 90, dz * 0.22 + 90) - 0.5) * 1.5;
}
let MAT = null;
/** piliny: farba vo vrcholoch, sneh drží hlavne na vrchole haldy, na svahoch len fľaky */
function material() {
  if (MAT) return MAT; const m = MAT = zasnez(new THREE.MeshLambertMaterial({ vertexColors: true }), 'piliny', 1, MEADOW), f = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float vrch; varying float vVr;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvVr=vrch;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vVr;').replace('sneh(vSw,vSy)*1.00', 'sneh(vSw,vSy)*mix(0.12,0.95,smoothstep(0.5,0.92,vVr+(mtN(vSw.xz*0.35)-0.5)*0.3))'); };
  return m;
}
function halda(H) {
  const N = 96, R = H.r + H.h / SKLON + 4, S = 2 * R / N, p = [], c = [], v = [], I = [], F = [0xd6a263, 0xe0b67c, 0xc48a4c, 0xb9854f].map((q) => new THREE.Color(q)), K = new THREE.Color();
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) { const x = -R + i * S, z = -R + j * S, y = Math.max(-0.6, vyska(H, x, z)); p.push(x + H.x, y, z + H.z); const n = sum(x * 0.13 + 20, z * 0.13 + 7), q = sum(x * 0.7, z * 0.7); K.copy(F[0]).lerp(F[1], Math.max(0, n * 1.6 - 0.5)).lerp(F[2], Math.max(0, 0.75 - n) * 0.7).lerp(F[3], q * 0.35).multiplyScalar(0.92 + q * 0.16); c.push(K.r, K.g, K.b); v.push(Math.max(0, y) / H.h); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, d = a + N + 1, e = d + 1; if (Math.max(p[3 * a + 1], p[3 * b + 1], p[3 * d + 1], p[3 * e + 1]) <= -0.59) continue; I.push(a, d, b, b, d, e); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setAttribute('vrch', new THREE.Float32BufferAttribute(v, 1)); g.setIndex(I); g.computeVertexNormals(); const o = new THREE.Mesh(g, material()); o.castShadow = o.receiveShadow = true; return o;
}

export const piliny = {
  nazov: 'Haldy pilín Mondi SCP', druh: 'sklad drevnej štiepky', p: [193255000, 490816000], os: [1, 0], podlazia: 1, nm: 480, dominanta: 3500, zem: 0,
  casti: [[-6, 102, -130, -22], [-100, -24, -62, 14]], obrys: [[-128, -140], [112, -140], [112, 20], [-128, 20]], stred: [0, -50],
  /** pod haldami je rovná plocha, inak by z výškového modelu trčali tie isté kopce ešte raz */ plochy: [[-12, 108, -136, -16, 0], [-106, -18, -68, 20, 0]],
  postav() {
    const G = new THREE.Group(), b = new Builder(), PL = 0x7f9a94, TM = 0x596065, SI = 0x9aa1a3, svetla = []; for (const H of HALDY) G.add(halda(H));
    // dopravník v krytej priehradovej galérii na vežiach
    const usek = (A, B) => { const dx = B[0] - A[0], dz = B[2] - A[2], L = Math.hypot(dx, dz), nx = -dz / L, nz = dx / L, n = Math.round(L / 4), P = (t, s, h) => [A[0] + dx * t + nx * s, A[1] + (B[1] - A[1]) * t + h, A[2] + dz * t + nz * s], w = 1.5; const q = (a, c, d, e, f) => { b.quad(a, c, d, e, f); b.quad(e, d, c, a, f); };
      q(P(0, -w, 0), P(1, -w, 0), P(1, w, 0), P(0, w, 0), TM); q(P(0, -w, 2.5), P(1, -w, 2.5), P(1, w, 2.5), P(0, w, 2.5), PL); for (const s of [-w, w]) { q(P(0, s, 1.1), P(1, s, 1.1), P(1, s, 2.5), P(0, s, 2.5), PL); for (const h of [-1.4, 0]) b.rod(P(0, s, h), P(1, s, h), 0.1, SI, 5); for (let i = 0; i < n; i++) b.rod(P(i / n, s, i % 2 ? 0 : -1.4), P((i + 1) / n, s, i % 2 ? -1.4 : 0), 0.07, SI, 4); } };
    const veza = (x, z, y, r = 2.6) => { for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.rod([x + a * r, -1, z + c * r], [x + a * 1.4, y, z + c * 1.4], 0.22, TM, 6); for (let k = 0; k < 5; k++) for (let i = 0; i < 4; i++) { const K = [[-1, -1], [1, -1], [1, 1], [-1, 1]], w = (t) => r + (1.4 - r) * t, Q = (i2, t) => [x + K[i2 % 4][0] * w(t), y * t, z + K[i2 % 4][1] * w(t)]; b.rod(Q(i, k / 5), Q(i + 1, (k + 1) / 5), 0.08, SI, 4).rod(Q(i, (k + 1) / 5), Q(i + 1, (k + 1) / 5), 0.08, SI, 4); } };
    const Z = [-134, 11, -10], S1 = [-62, 27, -24], S2 = [48, 36, -76]; usek(Z, S1); usek(S1, S2); veza(-62, -24, 27); veza(48, -76, 36, 3.2); veza(-8, -49.5, 30.5); veza(-104, -15.8, 16.5, 2);
    for (const [q, h] of [[S1, 27], [S2, 36]]) { b.box(q[0], h + 1.2, q[2], 5, 5.4, 5, PL).box(q[0], h + 4.1, q[2], 5.6, 0.3, 5.6, TM); svetla.push([q[0], h - 1.7, q[2], 1, 1]); } b.rod([-62, 25.6, -24], [-50, 17, -28], 0.8, SI, 10).rod([48, 34.4, -76], [66, 27, -88], 0.9, SI, 10);
    return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla };
  },
};
