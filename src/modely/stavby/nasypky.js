// Nakladacie miesta s násypkou nad vedľajšou koľajou: kameňolomy, bane, cementárne, obilné silá a cukrovary (assets/nasypky.json, vytvára tools/nasypky.py z OpenStreetMap).
// Miesto a koľaj sú skutočné, vzhľad zariadenia je všeobecný podľa druhu nákladu. Vozne plní src/nasypky-miesta.js. Osi: u = pozdĺž koľaje, v = doprava, y = 0 temeno koľajnice.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import MIESTA from '../../../assets/nasypky.json';

/** druh nákladu: vozne, ktoré sa plnia zhora, názov, častice a farby hromady */
export const NAKLAD = {
  strk: { co: ['FAN', 'FAC'], n: 'štrk', voz: 'samovýsypné vozne na štrk (Falns, Faccs)', c: 'strk', f: [0x8f897e, 0x7d776d, 0xa09a8e] },
  uhlie: { co: ['EAS', 'EAM', 'FAL'], n: 'uhlie', voz: 'vozne na uhlie (Eas, Eams, Falls)', c: 'uhlie', f: [0x232325, 0x1a1a1c, 0x2f2f32] },
  repa: { co: ['ES'], n: 'cukrová repa', voz: 'vozne na cukrovú repu (Es)', c: 'repa', f: [0xb79a70, 0xa78a62, 0xc6ab82] },
  obilie: { co: ['TDS', 'HAD'], n: 'obilie', voz: 'vozne na obilie (Tdgns, Hadgs)', c: 'repa', f: [0xd8b565, 0xcaa655, 0xe3c47a] },
  cement: { co: ['UAC'], n: 'cement', voz: 'cisterny na cement (Uacs)', c: 'prach', f: [0xb9b7b0, 0xa9a7a0, 0xc6c4bd] },
};
/** výška ústia rúry nad koľajnicou */
export const USTIE = 4.95;
const DN = -0.55, OC = 0x5f6f69, TM = 0x2b3033, PL = 0x9aa5a3, ZL = 0xe3a81c, BET = 0xa9a69d, KOV = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.3 });

function miesto(d, i) {
  const w = d.v, s = Math.sign(w) || 1, v0 = Math.min(-d.k[0], w - 4.2 * s, w + 4.2 * s, d.h - 9 * s * !!d.h), v1 = Math.max(d.k[1], w + 4.2 * s, w - 4.2 * s, d.h + 9 * s * !!d.h);
  const m = { nazov: d.n, stanica: d.s, nasypka: i, druh: 'nasypka', naklad: d.d, e: d.e, p: d.p, os: d.u, podlazia: 1, casti: [], stred: [0, 0], oblast: true, obrys: [[-9, v0], [9, v0], [9, v1], [-9, v1]], plochy: [], d };
  m.plochy = [[-7.5, 7.5, Math.min(w - 4 * s, w + 4 * s), Math.max(w - 4 * s, w + 4 * s), DN - 0.12]]; if (d.h) m.plochy.push([-9.5, 9.5, Math.min(d.h - 9.5, d.h + 9.5), Math.max(d.h - 9.5, d.h + 9.5), DN - 0.12]);
  /** false = koľaj ešte nie je načítaná; m.s = metre na hrane, kde je ústie */
  m.priprav = (net) => {
    const E = net.edges[d.e]; if (!E) return false; const x = net.X(d.p[0]), z = net.Z(d.p[1]); let n = 1e9; for (let k = 1; k < E.n; k++) { const dx = E.x[k] - E.x[k - 1], dz = E.z[k] - E.z[k - 1], l = dx * dx + dz * dz || 1e-9, t = Math.max(0, Math.min(1, ((x - E.x[k - 1]) * dx + (z - E.z[k - 1]) * dz) / l)), q = Math.hypot(E.x[k - 1] + dx * t - x, E.z[k - 1] + dz * t - z); if (q < n) { n = q; m.s = E.s[k - 1] + Math.sqrt(l) * t; } }
    if (n > 3) return false; m.nm = net.y(d.e, m.s) + net.raw.h0; m.gen = net.gen; return true;
  };
  m.postav = (_, textMat) => postav(m, textMat); return m;
}

/** hromada materiálu: nerovný kužeľ */
function hromada(b, cu, cv, R, H, F, rnd) {
  const n = 26, k = 7, P = []; for (let j = 0; j <= k; j++) { const r = R * (1 - j / k), q = []; for (let i = 0; i < n; i++) { const a = i / n * 6.2832, e = 1 + (rnd() - 0.5) * 0.16; q.push([cu + Math.cos(a) * r * e, DN - 0.1 + H * Math.pow(j / k, 1.08) + (j && j < k ? (rnd() - 0.5) * 0.3 : 0), cv + Math.sin(a) * r * e]); } P.push(q); }
  for (let j = 0; j < k; j++) for (let i = 0; i < n; i++) { const l = (i + 1) % n; b.quad(P[j][i], P[j + 1][i], P[j + 1][l], P[j][l], F[(i * 7 + j * 3) % F.length]); }
}
/** krytý dopravníkový most medzi bodmi A a B v rovine u = const */
function most(q, A, B, S) {
  const l = Math.hypot(B[1] - A[1], B[2] - A[2]), rx = -Math.atan2(B[1] - A[1], B[2] - A[2]), c = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2], X = (t, y) => [c[1] + (B[1] - A[1]) / l * t + y * Math.cos(rx), c[2] + (B[2] - A[2]) / l * t + y * Math.sin(rx)];
  const D = (t, y, u, w, h, dd, col) => { const [Y, V] = X(t, y); q.box(c[0] + u, Y, V, w, h, dd, col, 0, rx); }; D(0, 0, 0, 1.7, 1.8, l, S); D(0, 0.98, 0, 1.95, 0.12, l + 0.1, 0x4d5659); D(0, -0.98, 0, 1.8, 0.16, l, OC);
  for (let t = -l / 2 + 1.2; t < l / 2 - 0.5; t += 2.4) { for (const e of [-1, 1]) { D(t, 0, e * 0.88, 0.06, 1.8, 0.1, OC); D(t + 1.2 < l / 2 - 0.5 ? t + 1.2 : t, 0.25, e * 0.87, 0.03, 0.5, 0.9, 0x3f5862); } }
}

function postav(m, textMat) {
  const { d } = m, N = NAKLAD[d.d], G = new THREE.Group(), b = new Builder(), q = new Builder(), svetla = [], s = Math.sign(d.v), w = d.v, L = -d.k[0], R = d.k[1], mid = 0; let z = (d.p[0] ^ d.p[1]) >>> 0; const rnd = () => ((z = (z * 1664525 + 1013904223) >>> 0) / 4294967296);
  const sypke = d.d === 'strk' || d.d === 'uhlie' || d.d === 'repa', V = d.bez ? 5.6 : 6.1;
  // portál nad koľajou s lávkou a zábradlím
  for (const v of [L, R]) { for (const u of [-2.4, 2.4]) { q.box(u, (V + DN) / 2 - 0.2, v, 0.28, V - DN + 0.4, 0.24, OC); b.box(u, DN + 0.1, v, 0.8, 0.5, 0.5, BET); for (let i = 0; i < 5; i++) q.box(u, 0.25 + i * 0.3, v, 0.31, 0.15, 0.27, i % 2 ? TM : ZL); } q.rod([-2.3, 1.9, v], [2.3, 5.4, v], 0.05, OC, 6).rod([-2.3, 5.4, v], [2.3, 1.9, v], 0.05, OC, 6).box(0, V, v, 5.1, 0.34, 0.26, OC); }
  for (const u of [-2.4, 2.4]) q.box(u, V, (L + R) / 2, 0.24, 0.34, R - L + 0.3, OC); for (const u of [-2.75, 2.75]) q.box(u, V + 0.2, (L + R) / 2, 0.95, 0.05, R - L + 0.8, PL); for (const v of [L - 0.2, R + 0.2]) q.box(0, V + 0.2, v, 6.4, 0.05, 0.5, PL);
  for (const h of [0.75, 1.25]) { for (const u of [-3.2, 3.2]) q.rod([u, V + h, L - 0.4], [u, V + h, R + 0.4], 0.022, ZL, 5); for (const v of [L - 0.4, R + 0.4]) q.rod([-3.2, V + h, v], [3.2, V + h, v], 0.022, ZL, 5); } for (const u of [-3.2, 0, 3.2]) for (const v of [L - 0.4, R + 0.4]) q.rod([u, V + 0.2, v], [u, V + 1.25, v], 0.022, ZL, 5);
  for (const e of [-0.2, 0.2]) q.rod([2.66, DN, R + e], [2.66, V + 1.2, R + e], 0.02, PL, 5); for (let i = 0; i < 21; i++) q.box(2.68, 0.1 + i * 0.3, R, 0.03, 0.03, 0.38, PL);
  q.rod([0, USTIE, mid], [0, V + 0.8, mid], 0.42, PL, 20).rod([0, USTIE, mid], [0, USTIE + 0.14, mid], 0.5, TM, 20); // ústie
  for (const u of [-2.6, 2.6]) { q.box(u, V - 0.35, L + 0.6, 0.3, 0.16, 0.36, TM); svetla.push([u, V - 0.45, L + 0.6, 0.3, 0.3]); }
  let vrch; // odkiaľ ide materiál k ústiu
  if (d.bez) vrch = V + 0.8; // silá a prestrešok kreslí model areálu
  else if (sypke) { // zásobník nad koľajou, dopravník z veže a hromada
    const H = 2.0, D = Math.min(1.95, (R - L) / 2 - 0.1), y1 = 8.6, y2 = 12.2, lev = (h, e, y) => [[-h, y, -e], [h, y, -e], [h, y, e], [-h, y, e]], A = lev(0.5, 0.5, V + 0.35), B = lev(H, D, y1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; q.quad(A[i], B[i], B[j], A[j], i % 2 ? 0x74827d : 0x6b7874); }
    q.box(0, (y1 + y2) / 2, 0, 2 * H, y2 - y1, 2 * D, 0x8a9793); for (let i = 0; i <= 6; i++) { const t = -1 + i / 3; for (const e of [-1, 1]) q.box(t * H, (y1 + y2) / 2, e * (D + 0.05), 0.1, y2 - y1, 0.1, OC).box(e * (H + 0.05), (y1 + y2) / 2, t * D, 0.1, y2 - y1, 0.1, OC); } for (const y of [y1, (y1 + y2) / 2, y2]) q.box(0, y, 0, 2 * H + 0.24, 0.14, 2 * D + 0.24, OC); for (const u of [-H, H]) for (const e of [-1, 1]) q.rod([u * 1.15, V, e * D], [u, y1, e * D], 0.09, OC, 8);
    q.box(0, y2 + 0.9, 0, 2.6, 1.8, 2 * D, 0x97a29e).box(0, y2 + 1.86, 0, 2.9, 0.12, 2 * D + 0.4, 0x4d5659); const yv = y2 + 2.4; most(q, [0, yv, w - s * 0.4], [0, y2 + 1.0, s * (D - 0.1)], 0x8a9793);
    const T = yv + 1.7; q.box(0, (DN + T) / 2 + 1.6, w, 4.2, T - DN - 3.2, 4.2, 0x97a29e).box(0, T + 0.08, w, 4.6, 0.16, 4.6, 0x4d5659); b.box(0, DN + 1.6, w, 4.4, 3.3, 4.4, 0xb4b0a6); for (let i = 0; i <= 4; i++) for (const e of [-1, 1]) q.box(-2.1 + i * 1.05, (T + 3.2) / 2, w + e * 2.13, 0.09, T - 3.2, 0.08, OC).box(e * 2.13, (T + 3.2) / 2, w - 2.1 + i * 1.05, 0.08, T - 3.2, 0.09, OC);
    for (const y of [5.4, 9, 12.4]) for (const e of [-1, 1]) q.box(e * 2.12, y, w, 0.05, 0.8, 1.5, 0x3f5862); q.box(-0.9, DN + 1.15, w - s * 2.22, 1.1, 2.2, 0.06, 0x4a5a54).box(1.0, DN + 1.7, w - s * 2.22, 1.2, 0.9, 0.05, 0x3f5862);
    if (d.h) { hromada(b, 0, d.h, 8.2, 5.2, N.f, rnd); const a = [0, 6.3, w + s * 2.0], c = [0, 7.6, d.h]; most(q, a, c, 0x7d8b86); q.rod([0, 7.2, d.h], [0, 5.6, d.h], 0.3, PL, 12); for (const e of [-1, 1]) q.rod([e * 0.9, 6.0, w + s * 6.4], [e * 1.6, DN, w + s * 6.4], 0.09, OC, 8); } else for (const u of [-4.9, 4.9]) hromada(b, u, w, 2.2, 1.6, N.f, rnd);
    vrch = y1;
  } else if (d.d === 'obilie') { // plechové silá, výťah a potrubie
    const H = 12.5, r = 2.35; [-4.9, 0, 4.9].forEach((u) => { b.rod([u, DN - 0.4, w], [u, DN + 0.35, w], r + 0.25, BET, 30); q.rod([u, DN + 0.3, w], [u, H, w], r, 0xc3c9cb, 36); for (let y = 0.6; y < H - 0.2; y += 0.85) q.rod([u, y, w], [u, y + 0.07, w], r + 0.035, 0xa7aeb1, 36); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; q.box(u + Math.cos(a) * (r + 0.04), (H + DN) / 2, w + Math.sin(a) * (r + 0.04), 0.09, H - DN - 0.3, 0.09, 0xb3babd, -a); } q.geo(new THREE.ConeGeometry(r + 0.18, 1.5, 36), 0xaeb5b8, new THREE.Matrix4().setPosition(u, H + 0.75, w)); q.rod([u, H + 1.3, w], [u, H + 1.75, w], 0.3, 0x8d9598, 14); q.box(u, DN + 1.3, w - s * (r + 0.03), 0.8, 1.7, 0.1, 0x7b8386); });
    const T = H + 5; for (const u of [1.75, 3.15]) for (const e of [-0.7, 0.7]) q.box(u, (T + DN) / 2, w - s * 2.4 + e, 0.12, T - DN, 0.12, OC); for (let y = 0.8; y < T; y += 1.6) { for (const e of [-0.7, 0.7]) q.rod([1.75, y, w - s * 2.4 + e], [3.15, y + 1.5, w - s * 2.4 + e], 0.035, OC, 5); for (const u of [1.75, 3.15]) q.rod([u, y, w - s * 2.4 - 0.7], [u, y + 1.5, w - s * 2.4 + 0.7], 0.035, OC, 5).box(u, y, w - s * 2.4, 0.07, 0.07, 1.4, OC); }
    q.box(2.45, (T + DN) / 2, w - s * 2.4, 0.42, T - DN - 0.6, 0.6, 0xb8bfc2).box(2.45, T + 0.4, w - s * 2.4, 2.0, 1.3, 2.0, 0x8a9793).box(2.45, T + 1.1, w - s * 2.4, 2.3, 0.12, 2.3, 0x4d5659); q.box(0, H + 2.05, w, 11.4, 0.55, 0.9, 0x9aa5a3); for (const e of [-0.6, 0.6]) q.rod([-5.7, H + 3.0, w + e], [5.7, H + 3.0, w + e], 0.022, ZL, 5); q.rod([2.45, T - 0.1, w - s * 2.4], [0.6, H + 2.3, w], 0.16, PL, 12);
    q.box(0, V + 1.3, 0, 1.5, 1.4, 1.5, 0x9aa5a3).rod([2.2, T - 0.3, w - s * 2.6], [0, V + 2.0, 0], 0.19, 0xb8bfc2, 14); for (const e of [-1, 1]) q.rod([-2.4, V + 0.3, e < 0 ? L : R], [-2.4, V + 3.3, e < 0 ? L : R], 0.07, OC, 8).rod([2.4, V + 0.3, e < 0 ? L : R], [2.4, V + 3.3, e < 0 ? L : R], 0.07, OC, 8); q.box(0, V + 3.4, (L + R) / 2, 6.6, 0.1, R - L + 1.4, 0x7d3b2e, 0, 0.05);
    vrch = V + 1;
  } else { // cement: betónové silá s filtrom a potrubným mostom
    const H = 17, r = 3.05; for (const u of [-3.3, 3.3]) { b.rod([u, DN - 0.4, w], [u, H, w], r, 0xb8b5ac, 40); for (const y of [4.2, 8.4, 12.6]) b.rod([u, y, w], [u, y + 0.1, w], r + 0.02, 0xa5a299, 40); b.rod([u, H, w], [u, H + 0.25, w], r + 0.2, 0xa5a299, 40); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.2832, c = (i + 1) / 14 * 6.2832, P = (x, y) => [u + Math.cos(x) * (r + 0.05), y, w + Math.sin(x) * (r + 0.05)]; q.rod(P(a, H + 0.2), P(a, H + 1.25), 0.025, ZL, 5).rod(P(a, H + 1.25), P(c, H + 1.25), 0.025, ZL, 5).rod(P(a, H + 0.75), P(c, H + 0.75), 0.02, ZL, 5); } }
    q.box(0, H + 1.6, w, 4.4, 2.7, 3.2, 0x9aa5a3).box(0, H + 3.0, w, 4.8, 0.14, 3.6, 0x4d5659).rod([1.4, H + 3, w], [1.4, H + 4.6, w], 0.3, PL, 14).box(-3.3, H + 1.0, w, 1.2, 1.4, 1.2, 0x7d8b86); for (const e of [-0.2, 0.2]) q.rod([-3.3 - r - 0.2, DN, w + e], [-3.3 - r - 0.2, H + 1.2, w + e], 0.02, PL, 5); for (let y = 0; y < H; y += 0.4) q.box(-3.3 - r - 0.2, y, w, 0.03, 0.03, 0.4, PL);
    q.box(0, V + 1.8, 0, 3.4, 2.9, 2.6, 0x97a29e).box(0, V + 3.32, 0, 3.8, 0.14, 3.0, 0x4d5659); for (const e of [-1, 1]) q.box(e * 1.72, V + 2.1, 0, 0.05, 0.9, 1.6, 0x3f5862); most(q, [0, V + 4.6, w - s * 1.6], [0, V + 2.4, s * 1.2], 0xa3aca9); b.box(0, 4.6, w - s * 0.6, 2.4, 9.2 + 0.4, 2.6, 0xb0ada4); q.box(0.6, DN + 1.15, w - s * 1.93, 1.1, 2.2, 0.06, 0x4a5a54);
    vrch = V + 1;
  }
  const t = (T, u, y, v, ry, a, h) => { const e = new THREE.Mesh(new THREE.PlaneGeometry(a, h), T); e.position.set(u, y, v); e.rotation.y = ry; G.add(e); }; // tabule na oboch čelách portálu
  { const T = textMat(d.n.toUpperCase(), { bg: '#f2f2ec', fg: '#1d2326', w: 1024, h: 128 }), K = textMat('najviac 6 km/h', { bg: '#e3a81c', fg: '#1d2326', w: 512, h: 96 }), a = Math.min(R - L + 0.4, 5.4); for (const e of [-1, 1]) { t(T, e * 3.27, V + 0.8, (L + R) / 2, e * Math.PI / 2, a, a / 8); t(K, e * 2.56, V + 0.0, (L + R) / 2, e * Math.PI / 2, 1.8, 0.3375); } }
  m.vrch = vrch; const e = new THREE.Mesh(q.build(), KOV); e.castShadow = e.receiveShadow = true; G.add(e); return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla };
}

export const NASYPKY = MIESTA.map(miesto);
