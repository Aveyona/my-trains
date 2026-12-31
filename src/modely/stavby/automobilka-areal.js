// Automobilka pri Trnave: lisovňa so zvarovňou, lakovňa a montáž pozdĺž jednej osi, odstavné plochy s novými autami, siete proti krúpam a nakladacie rampy na konci vlečky.
// Polohy, pôdorysy, výšky, farby striech a svetlíky sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/automobilka-areal.py do udaje-automobilka-areal.js. Obrysy sietí a parkovísk sú odčítané z tej istej snímky.
// Odhad: farby a okná stien, vráta, výška sietí a ich stĺpov, tvar rámp, rozloženie a farby áut. V hre nie je značka ani logo.
import * as THREE from 'three';
import { kryje, kv, nadstavba, naStene, novy } from './svit-areal.js';
import { Stavbar as Builder } from '../../build.js';
import { A } from './udaje-automobilka-areal.js';

const KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb0ada3, SKLO = 0xe9ecec, STENY = [0xd3d7d7, 0xc9cecf, 0xdadcd9], LAK = [0xf2f2ef, 0xf2f2ef, 0xe4e6e6, 0xa9adb0, 0x8b9094, 0x3a3e43, 0x1b1d20, 0x9c2420, 0x27507f, 0x5a6f7c, 0xb9793a];
/** hala z ľahkých plechových dielov: sokel, pás okien, zvislé škáry, vráta pri zemi */
function hala(q, k, K) {
  const { b, svetla } = q, [x0, x1, z0, z1, h, g, f, pod] = k, w = x1 - x0, d = z1 - z0, v = h - g, S = Math.min(w, d), c = STENY[Math.abs(x0 * 7 + z0 * 3 | 0) % 3], s = parseInt(f, 16);
  if (pod) { kv(b, x0, x1, h - 0.5, h, z0, z1, s); kv(b, x0, x0 + 0.3, g - 2, h - 0.5, z0, z1, c); kv(b, x0, x1, g - 2, h - 0.5, z0, z0 + 0.3, c); for (let z = z0 + 4; z < z1; z += 12) b.box(x1 - 0.4, (g - 1 + h) / 2, z, 0.4, h - g + 1, 0.4, TM); return; } // koniec vlečky v lisovni: steny len na západe a severe
  kv(b, x0, x1, g - 4, h - 0.05, z0, z1, c); if (S > 6) { kv(b, x0 + 0.35, x1 - 0.35, h - 0.1, h + 0.02, z0 + 0.35, z1 - 0.35, s); for (const [a, e, r, t] of [[x0, x1, z0, z0 + 0.35], [x0, x1, z1 - 0.35, z1], [x0, x0 + 0.35, z0, z1], [x1 - 0.35, x1, z0, z1]]) kv(b, a, e, h - 0.05, h + 0.4, r, t, SI); } else kv(b, x0, x1, h - 0.05, h + 0.05, z0, z1, s);
  if (S < 5 || v < 3.4) return;
  for (let i = 0; i < 4; i++) {
    const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 6 || h - od < 2.4) continue; const zem = od < g + 0.5;
    naStene(b, k, i, a, e, h - 1.1, h - 0.1, SI2, 0.05); if (zem) naStene(b, k, i, a, e, g - 1, g + 1.1, SI2, 0.05); for (let s = a + 12; s < e - 4; s += 12) naStene(b, k, i, s - 0.08, s + 0.08, Math.max(od, g), h - 1.1, SI, 0.04);
    if (h - od > 5) naStene(b, k, i, a + 1, e - 1, h - 3.4, h - 2.1, OK); if (zem && v > 5 && L > 16) { for (let s = a + 12; s < e - 8; s += L > 90 ? 36 : 24) naStene(b, k, i, s, s + 4.4, g - 0.3, g + 4.4, 0x6d767a, 0.1); svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + 5.4, (z0 + z1) / 2, 0.4, 0.9] : [(x0 + x1) / 2, g + 5.4, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.9, 0.4]); }
  }
}
// rampy sú natočené o 13,2° od osi hál: T = smer koľají k ich koncu, N = kolmo na ne
const T = [0.228, -0.974], N = [0.974, 0.228], obd = (u, v, l, w) => [[-l, -w], [-l, w], [l, w], [l, -w]].map(([a, c]) => [u + T[0] * a + N[0] * c, v + T[1] * a + N[1] * c]);
/** siete proti krúpam: rohy v osiach areálu */
const SIETE = [[[129, 122], [188, 122], [188, 241], [129, 241]], [[129, 249], [312, 249], [312, 307], [129, 307]], [[129, 362], [386, 362], [386, 518], [265, 599], [156, 636], [129, 636]], obd(451, 259, 98, 18), obd(531, 277, 98, 39.5), obd(611, 297, 98, 19)], SIET_V = 4.6;
/** plochy s novými autami: [časť, rohy, osi radov] */
const PLOCHY = [[1, [[-195, 352], [22, 352], [22, 668], [-195, 668]]], [1, [[30, 362], [122, 362], [122, 600], [30, 600]]], ...SIETE.map((s, i) => [2, s, i > 2 ? 1 : 0])];
const KONCE = [[602, 189], [607, 190], [507, 165], [501, 164]];
const vnutri = (P, u, v, o = 0) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, c] = P[i], [e, f] = P[j]; if (c > v !== f > v && u < (e - a) * (v - c) / (f - c) + a) d = !d; if (o) { const l = Math.hypot(e - a, f - c), t = Math.max(0, Math.min(1, ((u - a) * (e - a) + (v - c) * (f - c)) / l / l)); if (Math.hypot(u - a - (e - a) * t, v - c - (f - c) * t) < o) return false; } } return d; };
/** autá v radoch: [u, v, uhol, farba] */
function auta(P, sikmo, krok) {
  const o = [], [c, s] = sikmo ? N : [1, 0], [u0, v0] = P[0], A = P.map(([u, v]) => [(u - u0) * c + (v - v0) * s, -(u - u0) * s + (v - v0) * c]), a0 = Math.min(...A.map((k) => k[0])), a1 = Math.max(...A.map((k) => k[0])), c0 = Math.min(...A.map((k) => k[1])), c1 = Math.max(...A.map((k) => k[1])); let n = 7;
  for (let y = c0 + 3.4, r = 0; y < c1; y += r++ % 2 ? 11 : 5.2) for (let x = a0 + 2; x < a1; x += 2.6) { n = n * 16807 % 2147483647; const u = u0 + x * c - y * s, v = v0 + x * s + y * c; if (n % 100 < 14 || n % krok || !vnutri(P, u, v, 2.8)) continue; o.push([u, v, Math.atan2(s, c), LAK[(n >> 7) % LAK.length]]); } return o;
}
function auto() { const b = new Builder(), W = 0xffffff, O = 0x20262b; b.box(0, 0.62, 0, 1.76, 0.6, 4.1, W); const Y = [0.92, 1.45], d = [[0.84, 1.05, -1.55], [0.66, 0.35, -1.2]], p = (i, x, z) => [x * d[i][0], Y[i], d[i][z]]; for (const x of [-1, 1]) { const Q = [p(0, x, 1), p(0, x, 2), p(1, x, 2), p(1, x, 1)]; if (x < 0) Q.reverse(); b.quad(...Q, O); } b.quad(p(0, -1, 1), p(0, 1, 1), p(1, 1, 1), p(1, -1, 1), O); b.quad(p(0, 1, 2), p(0, -1, 2), p(1, -1, 2), p(1, 1, 2), O); b.quad(p(1, -1, 1), p(1, 1, 1), p(1, 1, 2), p(1, -1, 2), W); for (const z of [-1.25, 1.25]) b.box(0, 0.32, z, 1.8, 0.62, 0.62, 0x17191b); return b.build(); }
const MAT = new THREE.MeshLambertMaterial({ vertexColors: true }), SIET = new THREE.MeshLambertMaterial({ color: 0xb9c2c0, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false });
/** zaparkované autá ako jedno teleso; z diaľky sa nekreslia, na mobile je ich tretina */
function parkovisko(L, X, y) {
  const o = new THREE.InstancedMesh(auto(), MAT, L.length), m = new THREE.Matrix4(), c = new THREE.Color(), lod = new THREE.LOD(), s = [0, 0]; L.forEach((k) => { s[0] += X(k[0]) / L.length; s[1] += k[1] / L.length; }); L.forEach(([u, v, a, f], i) => { o.setMatrixAt(i, m.makeRotationY(-a).setPosition(X(u) - s[0], y(u, v), v - s[1])); o.setColorAt(i, c.setHex(f)); });
  o.computeBoundingSphere(); o.receiveShadow = true; lod.position.set(s[0], 0, s[1]); lod.addLevel(o, 0); lod.addLevel(new THREE.Object3D(), slaby ? 500 : 1000); return lod;
}
function siete(q, X, y) {
  const g = new THREE.BufferGeometry(), V = [], R = []; for (const P of SIETE) { const r = new THREE.Shape(P.map(([u, v]) => new THREE.Vector2(u, v))), G = new THREE.ShapeGeometry(r), p = G.attributes.position, i0 = V.length / 3; for (let i = 0; i < p.count; i++) V.push(X(p.getX(i)), y(p.getX(i), p.getY(i)) + SIET_V, p.getY(i)); for (const i of G.index.array) R.push(i0 + i); G.dispose();
    P.forEach(([u, v], i) => { const [e, f] = P[(i + 1) % P.length], L = Math.hypot(e - u, f - v), n = Math.max(1, Math.round(L / 14)), h = (a, c) => [X(a), y(a, c) + SIET_V, c]; q.b.rod(h(u, v), h(e, f), 0.05, SI, 4); for (let k = 0; k < n; k++) { const a = u + (e - u) * k / n, c = v + (f - v) * k / n; q.b.rod([X(a), y(a, c) - 1, c], [X(a), y(a, c) + SIET_V + 0.2, c], 0.09, SI, 5); } }); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setIndex(R); g.computeVertexNormals(); const m = new THREE.Mesh(g, SIET); m.renderOrder = 2; q.G.add(m);
}
/** šikmá rampa na konci koľaje, po ktorej autá vychádzajú na vozne */
function rampa(b, u, v, X, y) { const P = (a, c, h) => { const e = u + T[0] * a + N[0] * c, f = v + T[1] * a + N[1] * c; return [X(e), y(e, f) + h, f]; }, W = 1.7, a0 = 2.4, a1 = 5, a2 = 15, H = 1.25; b.quad(P(a0, -W, H), P(a0, W, H), P(a1, W, H), P(a1, -W, H), BET); b.quad(P(a1, -W, H), P(a1, W, H), P(a2, W, 0), P(a2, -W, 0), BET); b.quad(P(a0, W, -1), P(a0, -W, -1), P(a0, -W, H), P(a0, W, H), 0x8c897f); for (const c of [-W, W]) { const Q = [[P(a0, c, -1), P(a1, c, -1), P(a1, c, H), P(a0, c, H)], [P(a1, c, -1), P(a2, c, -1), P(a2, c, 0), P(a1, c, H)]]; for (const k of Q) { if (c > 0) k.reverse(); b.quad(...k, 0x8c897f); } b.rod(P(a0, c, H + 1), P(a1, c, H + 1), 0.04, 0xd2a21c, 4); b.rod(P(a1, c, H + 1), P(a2, c, 1), 0.04, 0xd2a21c, 4); for (const [a, h] of [[a0, H], [a1, H], [a2, 0]]) b.rod(P(a, c, h), P(a, c, h + 1), 0.04, 0xd2a21c, 4); } }

const c0 = A.zavod, uhol = c0.uhol * Math.PI / 180, C = Math.cos(uhol), S = Math.sin(uhol), KX = 111320 * Math.cos(c0.la * Math.PI / 180), slaby = typeof matchMedia !== 'undefined' && matchMedia('(pointer: coarse)').matches;
export const AUTOMOBILKA_AREAL = c0.d.map((D, i) => {
  const m = (D.u[0] + D.u[1]) / 2, X = (u) => u - m, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6], k[7]]), r = (D.u[1] - D.u[0]) / 2, V = c0.v, y = (u, v) => { const a = (u - D.u[0]) / (2 * r), c = (v - V[0]) / (V[1] - V[0]); return (D.g[0] * (1 - a) + D.g[1] * a) * (1 - c) + (D.g[3] * (1 - a) + D.g[2] * a) * c; }, L = PLOCHY.filter((p) => p[0] === i), pts = L.map((p) => p[1].map(([u, v]) => [X(u), v]));
  return { nazov: 'Automobilka Trnava ' + (i + 1), druh: 'továrenský areál', p: [Math.round((c0.lo + m * C / KX) * 1e7), Math.round((c0.la - m * S / KZ) * 1e7)], os: [C, S], podlazia: 1, nm: D.nm, zem: 0, dominanta: 3000, stred: [0, 0], obrys: [[-r, V[0]], [r, V[0]], [r, V[1]], [-r, V[1]]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    uzemia: pts, povrch: pts.map((p) => ({ pts: p, farba: '#6f716f', maska: '#000000' })), casti: K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[4]]),
    postav() {
      const q = novy(); for (const k of K) hala(q, k, K); for (const k of D.n) nadstavba(q.b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10]); for (const [a, e, c, f, h] of D.w || []) kv(q.b, X(a), X(e), h / 10, h / 10 + 0.3, c, f, SKLO);
      if (L.length) { const Q = L.flatMap((p) => auta(p[1], p[2], slaby ? 3 : 1)).filter(([u, v]) => !K.some((k) => X(u) > k[0] - 4 && X(u) < k[1] + 4 && v > k[2] - 4 && v < k[3] + 4)); q.G.add(parkovisko(Q, X, y)); } if (i === 2) { siete(q, X, y); for (const [u, v] of KONCE) rampa(q.b, u, v, X, y); } return q;
    } };
});
