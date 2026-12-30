// Cestujúci vo vozni v podobe ľudí z nástupišťa (dav-model.js): z ich tela vyberie časti podľa oblečenia, posadí ich alebo postaví a zapíše do spoločnej siete vozňa.
// Tvár, látky a záhyby kreslí karta tými istými pravidlami (dav-tvar.js) v materiáli HM (materialy.js), preto stačí jedna sieť a jedno kreslenie na vozeň.
import * as THREE from 'three';
import { Telo } from '../../zver-model.js';
import { postava } from '../../dav-model.js';
import { predmet, JEDLO } from '../../jedlo.js';

const { sin, cos, max, min, hypot, exp, abs, PI } = Math, C = new THREE.Color(), V3 = (x, y, z) => new THREE.Vector3(x, y, z), S1 = (a, b, x) => { const t = max(0, min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const HLAVA = new Set([5, 9, 10, 11, 12, 13, 26, 27, 30, 41]), ZAKL = [], SAKO = 40, CIAPKA = 41, TASKA = 42, ZASTERA = 43, FARBA = { [SAKO]: 14, [CIAPKA]: 12, [TASKA]: 28, [ZASTERA]: 28 };
/** časti, ktoré majú len železničiari a čašník: sako s košeľou a kravatou, služobná čiapka, kapsa cez plece a zástera; miery sú ako v dav-model.js */
function sluzobne(jem) {
  const b = new Telo(jem), Z = (r) => r.map(([y, w, h, z = 0, x = 0]) => [y, z, w, h, x]), n = (q) => (jem > 1 ? Math.round(q * 1.7) : q), PR = [[0.9, 0.132], [1.0, 0.13], [1.12, 0.1235], [1.25, 0.1235], [1.3, 0.1225], [1.39, 0.1045], [1.435, 0.0855], [1.47, 0.066]], P = (y) => { let i = 1; while (i < PR.length - 1 && PR[i][0] < y) i++; const [a, c] = [PR[i - 1], PR[i]]; return -(a[1] + (c[1] - a[1]) * max(0, min(1, (y - a[0]) / (c[0] - a[0])))); };
  b.rura(Z([[0.84, 0.176, 0.127], [0.87, 0.18, 0.13], [0.95, 0.182, 0.131], [1.02, 0.178, 0.127], [1.12, 0.171, 0.122], [1.3, 0.19, 0.126, 0.004], [1.39, 0.186, 0.114, 0.01], [1.435, 0.155, 0.097, 0.012], [1.465, 0.104, 0.082, 0.012]]), SAKO, 1, null, { n: n(14) });
  const pas = (R, c, col, m) => b.rura(R.map(([y, h, w, x = 0]) => [y, P(y) - h, w, 0.004, x]), SAKO, c, col, { n: m || 6, tien: 0 });
  pas([[1.24, 0.001, 0.005], [1.32, 0.001, 0.03], [1.4, 0.001, 0.045], [1.47, 0.001, 0.045]], 7, 0xf0eee8, 8); pas([[1.225, 0.004, 0.004], [1.26, 0.006, 0.017], [1.4, 0.006, 0.013], [1.445, 0.007, 0.011], [1.47, 0.012, 0.016], [1.482, 0.012, 0.013]], 7, 0xa81c1c); // košeľa a kravata
  for (const s of [-1, 1]) { pas([[1.215, 0.003, 0.005, s * 0.006], [1.32, 0.004, 0.022, s * 0.047], [1.38, 0.004, 0.025, s * 0.065], [1.45, 0.002, 0.016, s * 0.07]], 1, 0xd8d8d8); b.rura([[1.425, 0.012, 0.036, 0.026, s * 0.15], [1.441, 0.012, 0.034, 0.024, s * 0.148]], SAKO, 7, 0xa81c1c, { n: 8, e: 0.5, hr: 1, tien: 0 }).rura([[1.4405, 0.012, 0.03, 0.005, s * 0.148], [1.4435, 0.012, 0.03, 0.005, s * 0.148]], SAKO, 7, 0xd9b24a, { n: 6, hr: 1, tien: 0 }); pas([[0.985, 0.003, 0.043, s * 0.1], [1.012, 0.003, 0.043, s * 0.1]], 1, 0xb4b4b4); } // klopy, výložky, vrecká
  for (const y of [0.94, 1.03, 1.12, 1.2]) b.gula(0.014, y, P(y) - 0.002, 0.0085, 0.0085, 0.005, SAKO, 7, 0xd9b24a); pas([[1.3, -0.004, 0.026, 0.1], [1.316, -0.006, 0.026, 0.1]], 7, 0xe9e6de);
  b.rura(Z([[1.698, 0.0865, 0.1105, 0.006], [1.74, 0.0885, 0.1125, 0.006]]), CIAPKA, 7, 0xa81c1c, { n: n(14), tien: 0 }).rura(Z([[1.737, 0.09, 0.114, 0.006], [1.768, 0.114, 0.136, 0.001], [1.79, 0.117, 0.139, -0.001], [1.808, 0.1, 0.12, 0.002], [1.822, 0.05, 0.06, 0.006], [1.824, 0.01, 0.01, 0.006]]), CIAPKA, 9, null, { n: n(14) }).rura([[1.712, -0.085, 0.07, 0.005], [1.7, -0.13, 0.062, 0.004], [1.688, -0.16, 0.03, 0.003]], CIAPKA, 7, 0x121212, { n: 8, hr: 1, tien: 0 }); b.gula(0, 1.765, -0.133, 0.015, 0.017, 0.007, CIAPKA, 7, 0xd9b24a);
  b.rura(Z([[0.77, 0.036, 0.125, 0.02, -0.232], [0.79, 0.04, 0.13, 0.02, -0.232], [0.95, 0.036, 0.125, 0.02, -0.228], [0.965, 0.03, 0.12, 0.02, -0.226]]), TASKA, 7, 0x3a2418, { n: 10, e: 0.35, hr: 1 }); { const R = [], K = [[0.95, -0.2, -0.06], [1.0, -0.165, -0.098]]; for (let i = 0; i <= 6; i++) { const y = 1.05 + i * 0.06; K.push([y, -0.12 + i * 0.038, P(y) - (y > 1.15 ? 0.011 : 0.004)]); } K.push([1.452, 0.125, -0.03], [1.448, 0.13, 0.03]); for (const [y, x, z] of K) R.push([y, z, 0.012, 0.003, x]); b.rura(R, TASKA, 7, 0x3a2418, { n: 6, tien: 0 }); }
  b.rura([[0.6, -0.158, 0.15, 0.004], [0.86, -0.138, 0.152, 0.004], [0.96, -0.128, 0.148, 0.006], [1.1, -0.112, 0.11, 0.006], [1.31, -0.121, 0.085, 0.005]], ZASTERA, 7, 0xf2f0ea, { n: 10, e: 0.5, hr: 1, tien: 0 }); return b.geo();
}
/** telo rozdelené na časti: pre každú trojuholníky, body sa berú zo spoločných polí */
function zaklad(jem) {
  if (ZAKL[jem]) return ZAKL[jem]; const g = postava(jem), a = (n) => g.attributes[n].array, I = g.index.array, zp = a('zp'), K = new Map();
  for (let i = 0; i < I.length; i += 3) { const k = zp[I[i] * 4]; let L = K.get(k); if (!L) K.set(k, (L = [])); L.push(I[i], I[i + 1], I[i + 2]); }
  const s = sluzobne(jem), N0 = zp.length / 4, J = s.index.array, sz = s.attributes.zp.array, spoj = (n) => { const A = a(n), B = s.attributes[n].array, o = new Float32Array(A.length + B.length), q = g.attributes[n].normalized && !(A instanceof Float32Array) ? 1 / 127 : 1; for (let i = 0; i < A.length; i++) o[i] = A[i] * q; for (let i = 0; i < B.length; i++) o[A.length + i] = B[i] * q; return o; };
  for (let i = 0; i < J.length; i += 3) { const k = sz[J[i] * 4]; let L = K.get(k); if (!L) K.set(k, (L = [])); L.push(J[i] + N0, J[i + 1] + N0, J[i + 2] + N0); }
  return (ZAKL[jem] = { p: spoj('position'), n: spoj('normal'), c: spoj('zc'), z: spoj('zp'), K, N: N0 + sz.length / 4 });
}
const PRED = new Map(), pred = (druh, jem) => { const k = druh + jem; let q = PRED.get(k); if (!q) { const b = new Telo(jem); if (druh === 'sluch') { for (const s of [-1, 1]) b.rura([[1.62, 0.005, 0.012, 0.02, s * 0.086], [1.635, 0.005, 0.017, 0.033, s * 0.088], [1.66, 0.005, 0.018, 0.037, s * 0.088], [1.685, 0.005, 0.017, 0.03, s * 0.088], [1.7, 0.005, 0.01, 0.015, s * 0.086]], 30, 7, 0x1b1b1d, { n: 8 }); const O = []; for (let i = 0; i <= 8; i++) { const a = PI * i / 8; O.push([1.68 + sin(a) * 0.137, 0.005, -cos(a) * 0.09]); } b.list([...O.map(([y, , x]) => [x, y, -0.01]), ...O.map(([y, , x]) => [x * 1.05, y + 0.008 * 1, -0.01]).reverse()], 30, 7, 0x1b1b1d); }
  else if (druh === 'mobil') b.rura([[-0.074, 0, 0.034, 0.0045], [-0.072, 0, 0.036, 0.005], [0.072, 0, 0.036, 0.005], [0.074, 0, 0.034, 0.0045]], 31, 7, 0x101114, { n: 8, e: 0.25, hr: 1, tien: 0 }).rura([[-0.066, 0.0046, 0.033, 0.001], [0.066, 0.0046, 0.033, 0.001]], 31, 7, 0x6f8fae, { n: 4, e: 0.1, hr: 1, tien: 0 });
  else if (druh === 'kniha') { for (const s of [-1, 1]) { b.list([[0, -0.1, -0.012], [s * 0.128, -0.1, 0.008], [s * 0.128, 0.1, 0.008], [0, 0.1, -0.012]], 31, 7, 0x7a2f2f); b.list([[0, -0.095, 0.0], [s * 0.05, -0.095, 0.017], [s * 0.122, -0.095, 0.014], [s * 0.122, 0.095, 0.014], [s * 0.05, 0.095, 0.017], [0, 0.095, 0.0]], 31, 7, 0xeee9dc); } }
  else if (druh === 'notes') { const P = (m, c) => { const q = new THREE.BoxGeometry(1, 1, 1).applyMatrix4(m), p = q.attributes.position.array, I = q.index.array, b0 = b.p.length / 3; C.set(c); for (let i = 0; i < p.length; i += 3) { b.p.push(p[i], p[i + 1], p[i + 2]); b.c.push(C.r, C.g, C.b); b.z.push(31, 7); b.w.push(1, 0); } for (const i of I) b.i.push(b0 + i); }, M = (x, y, z, w, h, d, r = 0) => new THREE.Matrix4().makeRotationX(r).multiply(new THREE.Matrix4().makeScale(w, h, d)).setPosition(x, y, z); P(M(0, 0, 0, 0.31, 0.014, 0.21), 0x9a9da1); P(M(0, 0.0075, -0.02, 0.27, 0.002, 0.1), 0x232528); P(M(0, 0.1, -0.128, 0.31, 0.2, 0.008, -0.25), 0x8a8d91); P(M(0, 0.101, -0.1225, 0.29, 0.18, 0.002, -0.25), 0x7f9fc0); }
  else if (druh === 'pribor') b.rura([[-0.05, 0, 0.006, 0.003], [0.03, 0, 0.0045, 0.0025], [0.06, 0, 0.005, 0.0025], [0.075, 0, 0.011, 0.002], [0.115, 0, 0.01, 0.0015]], 31, 7, 0xc9ccd0, { n: 6, hr: 1 });
  else predmet(b, druh, 31); const g = b.geo(), a = (n) => g.attributes[n].array; q = { p: a('position'), n: a('normal'), c: a('zc'), z: a('zp'), I: g.index.array, N: g.attributes.position.count }; PRED.set(k, q); } return q; };

/** jedna činnosť rúk: ciele dlaní [ľavá, pravá], otočenie dlane okolo predlaktia, zovretie prstov a predmet; výšky sú od stehien, m = skutočný meter v mierke postavy */
function cinnost(co, o, S, h) {
  const st = (x, y, z) => V3(x, S.sy + y, S.hz + z), m = 1 / S.m, dolu = -1.45;
  if (co === 'mobil') return { hl: 0.42, R: [h(3) < 0.5 ? [st(-0.12, 0.08, -0.27), dolu, 0.25] : [st(-0.045, 0.235, -0.3), 0.6, 0.7], [st(0.05, 0.24, -0.3), 0.6, 0.7]], P: [['mobil', st(0.0, 0.29, -0.325), [-0.55, 0, 0]]] };
  if (co === 'kniha') return { hl: 0.4, R: [[st(-0.105, 0.2, -0.3), 0.55, 0.8], [st(0.105, 0.2, -0.3), 0.55, 0.8]], P: [['kniha', st(0, 0.235, -0.31), [-0.95, 0, 0]]] };
  if (co === 'notes') return { hl: 0.38, R: [[st(-0.09, 0.115, -0.26), -1.4, 0.4], [st(0.09, 0.115, -0.26), -1.4, 0.4]], P: [['notes', st(0, 0.082, -0.31), [0, 0, 0]]] };
  if (co === 'je') { const y = 0.815 * m, L = (x, z) => V3(x * m, y, z * m); return { hl: 0.24, R: [[L(-0.14, -0.33), -1.1, 0.9], [L(0.14, -0.33), -1.1, 0.9]], P: [['pribor', L(-0.12, -0.37), [-1.25, 0, 0.15], -1], ['pribor', L(0.12, -0.37), [-1.25, 0, -0.15], 1]], j: { bod: [0, 0.11, 0], a: 1.0 } }; }
  const d = { kava: 'pohar' }[co] || co; if (JEDLO[d]) { const s = h(5) < 0.16 ? -1 : 1, q = JEDLO[d], a = d === 'rohlik' || d === 'bageta', R = []; R[s < 0 ? 0 : 1] = [st(s * 0.085, 0.19, -0.27), -0.12, 1.35]; R[s < 0 ? 1 : 0] = [st(-s * 0.115, 0.08, -0.25), dolu, 0.25]; return { hl: 0.06, R, P: [[d, st(s * 0.085, 0.2, -0.27), [a ? 0.35 : 0, 0, 0], s]], j: { bod: q[2], a: q[1] } }; }
  return h(6) < 0.45 ? { hl: 0.0, R: [[st(-0.05, 0.12, -0.17), -1.2, 0.4], [st(0.05, 0.1, -0.19), -1.2, 0.3]], P: [] } : { hl: 0.0, R: [[st(-0.115, 0.08, -0.26 - h(7) * 0.05), dolu, 0.2], [st(0.115, 0.08, -0.26 - h(8) * 0.05), dolu, 0.2]], P: [] };
}
const X1 = V3(1, 0, 0);
/** rám: os a, kolmica najbližšie k h */
const ram = (a, h) => { const z = V3().crossVectors(h, a).normalize(), x = V3().crossVectors(a, z); return new THREE.Matrix3().set(x.x, a.x, z.x, x.y, a.y, z.y, x.z, a.z, z.z); };
/** rameno a predlaktie tak, aby dlaň bola v cieli; vráti funkciu, ktorá presunie bod (q, n) */
function ruka(s, T, ciel, tau, zov, von) {
  const S = V3(s * 0.2, 1.41, 0.008), E = V3(s * 0.226, 1.13, 0.008), D = V3(s * 0.228, 0.82, -0.008), S2 = T(S.clone()), l1 = E.distanceTo(S), l2 = D.distanceTo(E), smer = ciel.clone().sub(S2), d = max(0.16, min(l1 + l2 - 0.004, smer.length())), u = smer.normalize(), G = S2.clone().addScaledVector(u, d), a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), v = Math.sqrt(max(0, l1 * l1 - a * a)), pol = V3(s * von, -1, 0.45); pol.addScaledVector(u, -pol.dot(u)).normalize();
  const E2 = S2.clone().addScaledVector(u, a).addScaledVector(pol, v), a1 = E2.clone().sub(S2).normalize(), a2 = G.clone().sub(E2).normalize(), h = V3().crossVectors(a1, a2); if (h.length() < 0.05) h.copy(X1); h.normalize();
  const M1 = ram(a1, h).multiply(ram(E.clone().sub(S).normalize(), X1).transpose()), M2 = ram(a2, h).multiply(ram(D.clone().sub(E).normalize(), X1).transpose()), q1 = V3(), q2 = V3(), n1 = V3(), n2 = V3(), Q = new THREE.Quaternion(), kl = V3(s * 0.228, 0.815, 0), os = V3(0, 0, 1);
  return { G, E2, M2, f: (q, n, w, k0) => {
    const y = q.y; if (y < 0.825 && k0) { const t = zov * S1(0.825, 0.775, y); Q.setFromAxisAngle(os, -s * t); q.sub(kl).applyQuaternion(Q).add(kl); n.applyQuaternion(Q); }
    q1.copy(q).sub(S).applyMatrix3(M1).add(S2); n1.copy(n).applyMatrix3(M1); q2.copy(q).sub(E).applyMatrix3(M2); n2.copy(n).applyMatrix3(M2); if (y < 1.12) { Q.setFromAxisAngle(a2, s * tau * S1(1.1, 0.9, y)); q2.applyQuaternion(Q); n2.applyQuaternion(Q); } q2.add(E2); q.lerpVectors(q1, q2, w); n.lerpVectors(n1, n2, w).normalize();
  } };
}

/** rastúce pole čísel hneď v tvare pre kartu; m = násobok pri zápise */
class Pole {
  constructor(T, m = 1) { this.T = T; this.m = m; this.a = new T(4096); this.n = 0; }
  rast(k) { if (this.n + k > this.a.length) { const b = new this.T(Math.max(this.a.length * 2, this.n + k)); b.set(this.a.subarray(0, this.n)); this.a = b; } }
  push(a, b, c, d) { this.rast(4); const q = this.a, m = this.m; let n = this.n; const w = (x) => { q[n++] = m === 1 ? x : Math.round(x * m); }; w(a); if (b !== undefined) { w(b); if (c !== undefined) { w(c); if (d !== undefined) w(d); } } this.n = n; }
  /** k hodnôt z iného poľa rovnakého druhu, bez prepočtu */
  kop(P, od, k) { this.rast(k); for (let i = 0; i < k; i++) this.a[this.n++] = P.a[od + i]; }
  hotove() { const o = this.a.slice(0, this.n); this.a = null; return o; }
}
const POLIA = [['p', 'position', 3, 0], ['n', 'normal', 4, 1], ['c', 'color', 3, 0], ['pa', 'pa', 4, 0], ['l', 'vl', 4, 1], ['k', 'vk', 4, 0], ['v', 'vv', 4, 1], ['d', 'vd', 4, 1], ['j', 'jd', 4, 1]];
/** zásobník siete vozňa: body sú spoločné pre susedné trojuholníky, poradie ľudí ostáva */
export class Siet {
  constructor() { const F = () => new Pole(Float32Array); Object.assign(this, { p: F(), n: new Pole(Int8Array, 127), c: F(), pa: F(), l: new Pole(Int16Array, 16383), k: new Pole(Uint8Array), v: new Pole(Uint8Array, 255), d: new Pole(Uint8Array, 255), j: new Pole(Int16Array, 32767), i: new Pole(Uint32Array), ob: [], pc: [] /* pôvodný povrch bodu */ }); }
  get N() { return this.p.n / 3; }
  /** pripojí trojuholníky zo skladačky Builder (starší tvar: uniformy, prikrývky) */
  stare(b, pa) { const o = this.N; for (let i = 0; i < b.p.length / 3; i++) { const e = i * 3, f = i * 4; this.i.push(o + i); this.p.push(b.p[e], b.p[e + 1], b.p[e + 2]); this.n.push(b.n[e], b.n[e + 1], b.n[e + 2], 0); this.c.push(b.c[e], b.c[e + 1], b.c[e + 2]); this.pa.push(pa[f], pa[f + 1], pa[f + 2], pa[f + 3]); this.l.push(0, 0, 0, 0); this.k.push(0, 0, 0, 0); this.v.push(0, 0, 0, 0); this.d.push(0, 0, 0, 0); this.j.push(0, 0, 0, 0); } b.p = []; b.n = []; b.c = []; pa.length = 0; }
  /** celý bod z inej siete */
  bod(s, v) { for (const [k, , n] of POLIA) this[k].kop(s[k], v * n, n); }
  /** človek končí tu: počet indexov pre kreslenie, body si pamätá osobitne */
  koniec() { this.ob.push(this.N); return this.i.n; }
  hotova() { const g = new THREE.BufferGeometry(), N = this.N, I = this.i.hotove(); for (const [k, meno, n, norm] of POLIA) g.setAttribute(meno, new THREE.BufferAttribute(this[k].hotove(), n, !!norm)); g.setIndex(new THREE.BufferAttribute(N > 65535 ? I : Uint16Array.from(I), 1)); g.userData.ob = this.ob; return g; }
}
/** náhoda podľa čísla človeka, i = poradie otázky */
const hod = (h) => (i) => { let t = Math.imul((h * 4294967296 | 0) ^ (i * 0x9E3779B1 | 0), 0x85EBCA6B); t ^= t >>> 13; t = Math.imul(t, 0xC2B2AE35); return ((t ^ t >>> 16) >>> 0) / 4294967296; };
/** číslo pre kresbu látok; hladké oblečenie (uniforma) nesmie dostať pás cez hruď */
const cislo = (n, hladke) => { while (hladke && (n / 255 * 91.7) % 1 > 0.5) n = (n + 1) % 256; return n; };
const lin = (c) => { C.set(c); return [C.r, C.g, C.b]; };

/** pridá človeka do siete s: M = miesto (počiatok na podlahe, predok −z), o = podoba, sem = 0–1 číslo človeka, poz = { co } sedí a niečo robí | { stoji, drzi } | { lezi }, jem = 1 alebo 2 */
export function pridaj(s, M, o, sem, poz, jem = 1, hw = 1 + sem * 60) {
  const Zk = zaklad(jem), h = hod(sem), zena = !!o.zena, diet = o.m < 0.85, m = o.m * (diet ? 1 : zena ? 0.915 : 0.95), sir = (zena ? 0.86 : 0.95) + h(1) ** 2 * 0.2, lezi = !!poz.lezi, sed = !poz.stoji && !lezi, uni = !!o.uniforma, hladke = uni || !!o.hladke, vrch = diet || hladke ? 0 : o.rozopnuta && !o.golier ? 1 : !o.golier && h(2) < 0.22 ? 3 : 0, rukav = !vrch && !hladke && h(9) < 0.3, sat = !hladke && h(10) < 0.14 && !zena && vrch === 0;
  s.mierka = m; const vl = o.ciapka ? 3 : o.plesaty ? 5 : !zena ? 0 : diet || h(4) < 0.62 ? 1 : 2, brada = !zena && !diet && h(11) < 0.24, U = new Set(lezi ? [9, 0] : [0, 1, 2, 3, 4, 9]);
  if (vl === 0 || vl === 2 || vl === 3) U.add(10); if (vl === 1 || (o.ciapka && zena)) U.add(5); if (vl === 2) U.add(11); if (vl === 3) U.add(uni ? CIAPKA : 12); if (brada) U.add(26); if (o.okuliare) U.add(27); if (!lezi) { if (vrch) U.add(14); if (uni) U.add(SAKO); if (o.taska) U.add(TASKA); if (o.zastera) U.add(ZASTERA); if (vrch === 3) U.add(17); if (o.sukna) U.add(16); if (!vrch && (uni || o.golier || h(12) < 0.4)) U.add(19); if (sat) U.add(18); }
  const c0 = lin(o.plet), c1 = lin(o.hore), c2 = lin(o.dole), c3 = lin(o.vlasy), c4 = lin(o.topanky ?? 0x1c1a19), c9 = o.ciapka ? lin(o.ciapka) : [c1[2] * 0.7 + 0.04, c1[0] * 0.7 + 0.04, c1[1] * 0.7 + 0.04], c8 = [0.72, 0.72, 0.7], c11 = o.sukna ? (h(13) < 0.5 ? c0 : [0.035, 0.03, 0.035]) : c2, FAR = [c0, c1, c2, c3, c4, c2, c1, [1, 1, 1], c8, c9, rukav ? c0 : c1, c11], vR = (hladke ? 2 : vrch) + (c1[0] * 0.3 + c1[1] * 0.6 + c1[2] * 0.1 >= 0.3 ? 0.3 : 0);
  // sedadlo je 47 cm nad podlahou, chodidlá na zemi; dieťaťu nohy visia
  const sy = 0.47 / m + (diet ? 0.07 : 0.055), hz = 0.075 / m, zak = lezi ? 0 : 0.12 + h(14) * 0.11, L1 = 0.455, roz = o.sukna || zena ? 0.03 + h(15) * 0.05 : 0.08 + h(15) * 0.16, ps = [0, 1].map((i) => (diet ? 0.1 : -0.04 + h(16 + i) * 0.3)), fi = ps.map((q) => diet ? 1.5 : max(1.18, min(1.5, Math.acos(max(-1, min(1, (sy - 0.02 - 0.5 * cos(q)) / L1)))))), sfi = (fi[0] + fi[1]) / 2;
  const kyv = (q, n, y, a) => { const c = cos(a), t = sin(a), Y = q.y - y, ny = n.y; q.y = y + Y * c - q.z * t; q.z = Y * t + q.z * c; n.y = ny * c - n.z * t; n.z = ny * t + n.z * c; }, dy = sed ? sy - 0.93 : 0, dz = sed ? hz : 0, nic = V3(), T = (q, n = nic) => { if (sed) kyv(q, n, 0.93, zak); q.y += dy; q.z += dz; return q; };
  const cin = sed && !lezi ? cinnost(poz.co, o, { sy: sy + 0.0, hz, m }, h) : { hl: poz.stoji && !poz.rovno ? (poz.drzi ? 0 : 0.4) : 0, R: null, P: [] }, krk = T(V3(0, 1.5, 0.004)), kv = (diet ? 1.2 : 1), hl = cin.hl;
  const Hl = (q, n) => { q.x *= kv; q.y = 1.5 + (q.y - 1.5) * kv; q.z *= kv; kyv(q, n, 1.5, -hl); q.x += krk.x; q.y += krk.y - 1.5; q.z += krk.z - 0.004; }, usta = V3(0, 1.597, -0.118); Hl(usta, nic);
  let Ru = null, Ruj = null, jed = -1; if (!lezi && !poz.rovno) {
    const dr = poz.drzi, R = cin.R || (poz.stoji ? (dr ? [[V3(-0.25, 0.83, -0.04), 0, 0.3], [V3(0.15, 1.98, -0.16), 0.2, 1.3]] : [[V3(-0.06, 1.2, -0.31), 0.6, 0.7], [V3(0.06, 1.2, -0.31), 0.6, 0.7]]) : null); Ru = [-1, 1].map((e, i) => ruka(e, T, R[i][0], R[i][1], R[i][2], sed ? 0.45 : 0.25));
    if (cin.j) { jed = cin.P[cin.P.length - 1][3] > 0 ? 1 : 0; const P = cin.P[cin.P.length - 1], q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(...P[2])), a = cin.j.a, q1 = new THREE.Quaternion().setFromEuler(new THREE.Euler(a, 0, 0)); const c = usta.clone().sub(V3(...cin.j.bod).multiplyScalar(1 / m).applyQuaternion(q1)); cin.up = { c, q0, q1 }; Ruj = ruka(jed ? 1 : -1, T, R[jed][0].clone().sub(P[1]).add(c), R[jed][1], R[jed][2], 0.7); }
    else if (poz.stoji && !dr) cin.P = [['mobil', V3(0, 1.25, -0.335), [-0.75, 0, 0]]];
  }
  const q = V3(), n = V3(), q2 = V3(), n2 = V3(), Mn = new THREE.Matrix3().getNormalMatrix(M), po = V3(0, 0, 0).copy(krk).multiplyScalar(m).applyMatrix4(M), hs = (h(20) - 0.5) * 0.1, sm = cislo(Math.round(sem * 255), hladke), pohl = (zena ? 1 : 0) + (diet ? 2 : 0), odm = (c) => c.map((x) => Math.sqrt(max(0, min(1, x)))), v3 = odm(c3), v2 = odm(c2), jw = cin.j ? 1 : 0;
  const zapis = (k, c, B, zc, L, hlava, d, pc = c) => { s.pc.push(pc); s.p.push(B.x, B.y, B.z); s.n.push(n.x, n.y, n.z, 0); const f = FAR[c] || FAR[7]; s.c.push(f[0] * zc[0], f[1] * zc[1], f[2] * zc[2]); if (hlava) s.pa.push(po.x, po.y, po.z, hw); else s.pa.push(po.x, po.y, po.z, 0); s.l.push(L[0], L[1], L[2], vR / 4); s.k.push(FARBA[k] ?? k, c, sm, pohl); s.v.push(v3[0], v3[1], v3[2], 0); s.d.push(v2[0], v2[1], v2[2], 0); if (d) s.j.push(d.x, d.y, d.z, 1); else s.j.push(0, 0, 0, jw); };
  const mapa = new Int32Array(Zk.N).fill(-1), D = V3(), L = [0, 0, 0], zc = [1, 1, 1];
  const bod = (i) => {
    if (mapa[i] >= 0) return mapa[i]; const k = Zk.z[i * 4], w = Zk.z[i * 4 + 3], j = i * 3; let c = Zk.z[i * 4 + 1]; q.set(Zk.p[j], Zk.p[j + 1], Zk.p[j + 2]); n.set(Zk.n[j], Zk.n[j + 1], Zk.n[j + 2]); L[0] = q.x; L[1] = q.y; L[2] = q.z; zc[0] = Zk.c[j]; zc[1] = Zk.c[j + 1]; zc[2] = Zk.c[j + 2]; const jeH = HLAVA.has(k); let d = null;
    if (o.sukna && c === 2 && (k === 1 || k === 2) && q.y < 0.75) c = 11;
    // tvar podľa pohlavia, rovnako ako dav-model.js
    if (k === 0 && c === 2 && q.y > 0.957) { q.x *= 0.9; q.z *= 0.9; }
    if (jeH) { q.x *= 1 + hs; if (k === 9 || k === 26) { q.x *= 1 + (zena ? -0.07 : 0.03) * S1(1.63, 1.56, q.y); if (q.y < 1.6) q.y = 1.6 + (q.y - 1.6) * (1 + h(21) * 0.16 - (zena ? 0.13 : 0.03)); if (q.z < -0.095 && q.y > 1.615 && q.y < 1.69) q.z += (q.z + 0.095) * (h(22) - 0.55) * 0.6; } if ((k === 10 || k === 5) && vl === 3 && q.y > 1.7) { q.x *= 0.93; q.z *= 0.93; } if (k === 5 && sed && q.z > 0.05 && q.y < 1.56) q.z -= 0.022 * S1(1.56, 1.44, q.y); }
    else if (!diet && (k === 0 || k === 14 || k === 16 || k === SAKO || k === TASKA || k === ZASTERA)) { if (zena) { q.x *= (1 - 0.11 * exp(-(((q.y - 1.13) / 0.085) ** 2))) * (1 + 0.07 * exp(-(((q.y - 0.9) / 0.08) ** 2))); if (q.z < 0) q.z -= 0.026 * exp(-(((q.y - 1.29) / 0.055) ** 2) - ((abs(q.x) - 0.066) / 0.055) ** 2); } else { q.x *= 1 + 0.03 * S1(1.15, 1.35, q.y); if (q.z < 0) q.z -= max(0, sir - 1.02) * 0.45 * exp(-(((q.y - 1.07) / 0.12) ** 2)); } }
    if (!jeH) { if (k === 3 || k === 4) { const e = k === 3 ? -1 : 1; q.x += e * 0.2 * (sir - 1) * (diet ? 1 : 1); } else { q.x *= sir; q.z *= sir; } }
    if (c === 10 && rukav || c === 11 && o.sukna && c11 === c0) L[3] = 1;
    if (jeH) Hl(q, n);
    else if (poz.rovno && (k === 3 || k === 4)) kyv(q, n, 1.13, 0.3 * w);
    else if (k === 3 || k === 4) { const i2 = k - 3; if (Ruj && i2 === jed) { q2.copy(q); n2.copy(n); Ruj.f(q2, n2, w, 1); } Ru[i2].f(q, n, w, 1); if (q.y > 0 && L[1] > 1.36) { const t = S1(poz.drzi && k === 4 ? 1.405 : 1.36, 1.445, L[1]); D.set(L[0] + (k === 3 ? -1 : 1) * 0.2 * (sir - 1), L[1], L[2]); T(D, nic); q.lerp(D, t); if (Ruj && i2 === jed) q2.lerp(D, t); } if (Ruj && i2 === jed) { d = D.copy(q2).sub(q).applyMatrix3(new THREE.Matrix3().setFromMatrix4(M)).multiplyScalar(m); } }
    else if (sed && (k === 1 || k === 2)) { const i2 = k - 1, e = k === 1 ? -1 : 1, x0 = e * 0.086 * sir, st = q.y, ohn = S1(0.42, 0.58, st); if (st < 0.13) { const c4 = q.clone(), n4 = n.clone(); kyv(c4, n4, 0.075, -ps[i2]); const t = S1(0.13, 0.06, st); q.lerp(c4, t); n.lerp(n4, t); } const lyt = q.clone(), nl = n.clone(); // lýtko a stehno zvlášť, v kolene sa prelínajú
      q.y = 0.9 + (q.y - 0.9) * (L1 / 0.4); kyv(q, n, 0.9, fi[i2]); if (q.z > 0.02) q.z *= 0.8; const ky = 0.9 - L1 * cos(fi[i2]), kz = -L1 * sin(fi[i2]); kyv(lyt, nl, 0.5, ps[i2]); lyt.y += ky - 0.5; lyt.z += kz; q.lerpVectors(lyt, q, ohn); n.lerpVectors(nl, n, ohn).normalize(); const a = -e * roz, X = q.x - x0, zz = q.z, nx = n.x; q.x = x0 + X * cos(a) + zz * sin(a); q.z = -X * sin(a) + zz * cos(a); n.x = nx * cos(a) + n.z * sin(a); n.z = -nx * sin(a) + n.z * cos(a); q.y += dy; q.z += dz; }
    else if (sed && k === 16) { const t = S1(0.98, 0.86, q.y); if (q.z > 0) q.z *= 0.62; q.y = q.y < 0.9 ? 0.9 + (q.y - 0.9) * 1.2 : q.y; const a = q.clone(), na = n.clone(); kyv(a, na, 0.9, sfi); a.y += dy; a.z += dz; T(q, n); q.lerp(a, t); n.lerp(na, t).normalize(); }
    else { const p0 = q.y; T(q, n); if (sed && (k === 14 || k === SAKO || k === TASKA) && p0 < 0.95) q.y += (0.95 - p0) * 0.5; }
    const vys = q.multiplyScalar(m).applyMatrix4(M); n.applyMatrix3(Mn).normalize(); const mal = L[3] ? 0 : c; const id = s.N; zapis(k, c, vys, zc, L, jeH, d, Zk.z[i * 4 + 1]); if (L[3]) { s.k.a[s.k.n - 3] = mal; L[3] = 0; } return (mapa[i] = id);
  };
  for (const k of U) { const I = Zk.K.get(k); if (!I) continue; if (lezi && k === 0) { for (let i = 0; i < I.length; i += 3) if (Zk.p[I[i] * 3 + 1] > 1.44 && Zk.z[I[i] * 4 + 1] === 0) s.i.push(bod(I[i]), bod(I[i + 1]), bod(I[i + 2])); } else for (let i = 0; i < I.length; i++) s.i.push(bod(I[i])); }
  const Mo = new THREE.Matrix4(), Mu = new THREE.Matrix4(), J = V3(1, 1, 1), vec = (Pr, A, B, hlava) => { const b0 = s.N; for (let i = 0; i < Pr.N; i++) { const j = i * 3; q.set(Pr.p[j], Pr.p[j + 1], Pr.p[j + 2]); n.set(Pr.n[j], Pr.n[j + 1], Pr.n[j + 2]); if (hlava) Hl(q, n); let d = null; if (B) { q2.copy(q).applyMatrix4(B); } if (A) { q.applyMatrix4(A); n.applyMatrix3(new THREE.Matrix3().setFromMatrix4(A)); } if (B) d = D.copy(q2).sub(q).applyMatrix3(new THREE.Matrix3().setFromMatrix4(M)).multiplyScalar(m); q.multiplyScalar(m).applyMatrix4(M); n.applyMatrix3(Mn).normalize(); zapis(hlava ? 12 : 28, 7, q, [Pr.c[j], Pr.c[j + 1], Pr.c[j + 2]], [0, 0, 0], hlava, d); } for (const i of Pr.I) s.i.push(b0 + i); };
  if (o.sluch) vec(pred('sluch', jem), null, null, 1);
  cin.P.forEach((P, i) => { const mm = 1 / m; J.setScalar(mm); Mo.compose(P[1], new THREE.Quaternion().setFromEuler(new THREE.Euler(...P[2])), J); const up = cin.up && i === cin.P.length - 1; if (up) Mu.compose(cin.up.c, cin.up.q1, J); vec(pred(P[0], jem), Mo, up ? Mu : null); });
}

/** človek, ktorý vstal: tie isté časti rozdelené na kĺby pre pohyblivú postavu (vovlaku.js). Vráti mierku a siete posunuté do kĺbov: trup, hlava, stehná, lýtka, ruky, sukňa */
export const KLBY = [[0, 0, 0], [0, 1.57, 0], [-0.088, 0.88, 0], [0.088, 0.88, 0], [-0.088, 0.48, 0], [0.088, 0.48, 0], [-0.215, 1.41, 0], [0.215, 1.41, 0], [0, 0, 0]];
export function naKlby(o, sem, jem) {
  const s = new Siet(); pridaj(s, new THREE.Matrix4(), o, sem, { stoji: 1, rovno: 1 }, jem, 0); const m = s.mierka, S = KLBY.map(() => new Siet()), kam = new Int32Array(s.N).fill(-1);
  const kde = (v) => { const k = s.k.a[v * 4], st = s.pc[v] === 2; return HLAVA.has(k) ? 1 : k === 1 || k === 2 ? (st ? 1 : 3) + k : k === 3 || k === 4 ? k + 3 : k === 16 ? 8 : 0; };
  for (let i = 0; i < s.i.n; i += 3) { const d = kde(s.i.a[i + 2]), D = S[d], K = KLBY[d]; for (let e = 0; e < 3; e++) { const v = s.i.a[i + e]; if (kam[v] < 0) { kam[v] = D.N; D.bod(s, v); const n = D.p.n; D.p.a[n - 3] -= K[0] * m; D.p.a[n - 2] -= K[1] * m; if (d > 1 && d < 6) { const y = s.l.a[v * 4 + 1] / 8192; if (d < 4 && y < 0.53) D.p.a[n - 2] -= 0.045 * m; else if (d > 3 && y > 0.5) D.p.a[n - 2] += 0.015 * m; } /* v kolene sa diely prekrývajú */ D.pa.a.fill(0, D.pa.n - 4, D.pa.n); } D.i.push(kam[v]); } }
  return { m, G: S.map((q) => (q.i.n ? q.hotova() : null)) };
}
/** pripraví podrobné telo vopred, pri voľbe Ultra */
export const priprav = () => { zaklad(2); };
/** podrobnejšia sieť tých istých ľudí (jem 2) len pre vozeň, v ktorom je hráč, v Ultra; po jednom človeku, aby hra nestála. Údaje zapisuje Ludia do userData.rec */
export function* jemna(g) {
  const s = new Siet(), od = [], R = g.userData.rec, O = g.userData.od, ix = g.index.array, A = g.attributes; let z = 0;
  for (let k = 0; k < R.length; k++) { const q = R[k]; if (q) pridaj(s, q.M, q.o, q.sem, q.poz, 2, q.hw); else for (let i = z; i < O[k]; i++) { s.i.push(s.N); for (const [e, meno, n] of POLIA) s[e].kop({ a: A[meno].array }, ix[i] * n, n); } z = O[k]; od.push(s.koniec()); yield; }
  const o = s.hotova(); o.userData.od = od; return o;
}
