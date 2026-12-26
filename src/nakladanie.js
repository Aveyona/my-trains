// Stroje pri nakládke a vykládke: na susednej koľaji ide dvojcestný bager s teleskopickým ramenom a pred ním vozeň, z ktorého náklad prekladá (pri vykládke do neho).
// Vedľa staničnej koľaje býva hneď ďalšia koľaj (4,7 m), cestný stroj by sa tam nezmestil. Rameno ostáva pod trolejou. Kde susedná koľaj nie je alebo je obsadená, náklad pribúda bez stroja.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Vlak } from './vlak.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { POZY } from './clen.js';
import { efekty } from './efekty.js';

/** druh vozňa → nástroj, miesta uchopenia od zadného konca vozňa (z), dosah do prekladacieho vozňa za jeho koniec, výšky hlavy ramena: naber, prenos, poloz (od – do podľa naplnenia) */
const PRACE = {
  EAS: { n: 'drapak', z: [4.6, 0, -4.6], do: 2.4, naber: 4.05, prenos: 4.7, poloz: [3.5, 4.35], zvuk: 45 },
  RES: { n: 'klieste', z: [4.6, 4.6, -4.6, -4.6], do: 5.35, naber: 3.95, prenos: 4.8, poloz: [2.8, 4.0], zvuk: 70 },
  SGS: { n: 'spreader', z: [6.15, 0, -6.15], do: 3.72, naber: 4.3, prenos: 4.82, poloz: [4.3, 4.3], zvuk: 110 },
};
const ZL = 0xe3a81c, DK = 0x23272a, KO = 0x7d8387, POL = 2.7, RAMENO = 2.9, HL = Math.PI / 2;
const med = (a, b, c) => Math.max(b, Math.min(c, a)), hl = (x, a, b) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
/** koľko strojov pracuje na vlaku s n vozňami; každý má svoj úsek */
export const useky = (n) => med(Math.floor(n / 4), 1, 3);

let MAT = null; const mesh = (b) => { const m = new THREE.Mesh(b.build(), MAT); m.castShadow = m.receiveShadow = true; return m; };
/** bager: spodok na koľajových kolesách, otočná časť T s kabínou, rameno R z troch dielov, nástroj H */
function bager(nastroj) {
  MAT = MAT || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.15 }); const G = new THREE.Group(), T = new THREE.Group(), R = new THREE.Group(), H = new THREE.Group(), s = new Builder(), t = new Builder();
  s.box(0, 0.98, 0, 1.5, 0.36, 5.0, DK).box(0, 1.2, 0, 2.3, 0.14, 4.6, ZL); for (const z of [-2.1, 2.1]) { for (const k of [-1, 1]) { s.rod([k * 0.68, 0.4, z], [k * 0.82, 0.4, z], 0.4, 0x9a9da0, 24).rod([k * 0.82, 0.4, z], [k * 0.86, 0.4, z], 0.16, DK, 12).box(k * 0.92, 0.7, z, 0.12, 0.6, 0.24, ZL); } s.rod([-0.7, 0.4, z], [0.7, 0.4, z], 0.07, DK, 8).box(0, 0.98, z * 1.21, 2.2, 0.3, 0.12, ZL); for (let i = 0; i < 6; i++) s.box(-0.92 + i * 0.37, 0.98, z * 1.24, 0.17, 0.26, 0.06, i % 2 ? 0xe9e9e4 : 0xc4231d); }
  for (const z of [-1.05, 1.05]) for (const k of [-1, 1]) s.rod([k * 0.86, 0.98, z], [k * 1.22, 0.98, z], 0.46, 0x17191a, 26).rod([k * 1.22, 0.98, z], [k * 1.25, 0.98, z], 0.24, ZL, 18);
  s.rod([0, 1.26, 0], [0, 1.42, 0], 0.7, DK, 28); G.add(mesh(s));
  t.box(0, 1.52, 0.25, 2.3, 0.2, 3.1, ZL).box(0.62, 2.12, 0.95, 1.0, 1.0, 1.7, ZL).box(-0.62, 2.0, 1.2, 1.0, 0.78, 1.2, ZL).box(0, 2.0, 1.86, 2.3, 0.9, 0.34, 0x3a3f42); for (let i = 0; i < 5; i++) t.box(1.13, 2.0 + i * 0.12, 0.95, 0.02, 0.05, 1.2, DK); t.rod([0.75, 2.6, 1.3], [0.75, 3.0, 1.3], 0.06, KO, 10);
  { const x = -0.72, S = 0x9fc0cc; t.box(x, 1.72, -0.6, 0.86, 0.22, 1.5, ZL).box(x, 3.12, -0.55, 0.92, 0.08, 1.56, ZL).box(x, 2.47, 0.16, 0.86, 1.3, 0.06, ZL); for (const a of [-0.41, 0.41]) for (const z of [-1.3, 0.1]) t.box(x + a, 2.45, z, 0.06, 1.3, 0.06, DK); t.box(x, 2.12, -1.3, 0.76, 0.04, 0.04, DK).box(x, 1.95, -0.2, 0.46, 0.14, 0.46, DK).box(x, 2.3, 0.02, 0.46, 0.6, 0.1, DK).box(x - 0.24, 2.2, -0.62, 0.05, 0.05, 0.05, DK); void S; }
  t.box(0.05, 2.35, 0.1, 0.36, 1.0, 0.9, 0xc99412); T.add(mesh(t)); { const m = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.2, 1.34), SKLO()); m.position.set(-0.72, 2.45, -0.6); T.add(m); const f = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffa11a, fog: false })); f.position.set(-0.72, 3.26, 0); T.add(f); G.userData.maj = f; }
  R.position.set(0.05, RAMENO, 0.2); const D = [0.34, 0.27, 0.2].map((w, i) => { const b = new Builder(); b.box(0, 0, -1.9, w, w + 0.04, 3.8, i ? KO : ZL).box(0, 0, -3.76, w + 0.05, w + 0.09, 0.12, DK); const m = mesh(b); R.add(m); return m; }); { const b = new Builder(); b.rod([0, -0.75, -0.55], [0, -0.16, -2.0], 0.07, 0xc9cdcf, 10); T.add(((m) => { m.position.copy(R.position); return m; })(mesh(b))); } T.add(R); G.add(T, H);
  const h = new Builder(); h.rod([0, 0, 0], [0, -0.32, 0], 0.09, DK, 12).box(0, 0.02, 0, 0.3, 0.16, 0.3, DK); H.add(mesh(h)); const C = [], N = new Builder(); let nesie = null;
  if (nastroj === 'spreader') { N.box(0, -0.38, 0, 0.5, 0.14, 5.2, ZL); for (const e of [-1, 1]) { N.box(0, -0.4, e * 2.85, 2.34, 0.16, 0.22, ZL); for (const k of [-1, 1]) N.box(k * 1.1, -0.52, e * 2.9, 0.12, 0.2, 0.12, DK); } H.add(mesh(N)); nesie = new THREE.Mesh(new THREE.BufferGeometry(), MAT); nesie.castShadow = true; }
  else { const kl = nastroj === 'klieste'; h.p.length = 0; N.box(0, -0.4, 0, 0.7, 0.2, kl ? 0.7 : 1.0, ZL); H.add(mesh(N)); for (const k of [-1, 1]) { const b = new Builder(), g = new THREE.Group(); g.position.set(k * 0.3, -0.45, 0); if (kl) for (const z of [-0.3, 0.3]) b.rod([0, 0, z], [k * 0.32, -0.42, z], 0.06, DK, 8).rod([k * 0.32, -0.42, z], [k * 0.22, -0.86, z], 0.055, DK, 8).rod([k * 0.22, -0.86, z], [-k * 0.12, -1.0, z], 0.04, DK, 8); else { const P = [[0, 0], [0.5, -0.32], [0.46, -0.62], [-0.28, -0.98]]; for (let i = 1; i < P.length; i++) { const [p, q] = [P[i - 1], P[i]], Q = [[k * p[0], p[1], 0.55], [k * p[0], p[1], -0.55], [k * q[0], q[1], -0.55], [k * q[0], q[1], 0.55]]; b.quad(...Q, DK); b.quad(...Q.slice().reverse(), 0x3b4043); } for (const z of [-0.55, 0.55]) for (const r of [0, 1]) { const A = [[0, 0, z], [k * 0.5, -0.32, z], [k * 0.46, -0.62, z], [-k * 0.28, -0.98, z]]; for (let i = 1; i < 3; i++) { const q = [A[0], A[i], A[i + 1]]; b.tri(...(r ? q : [q[0], q[2], q[1]]), ZL); } } } g.add(mesh(b)); g.userData.k = k; H.add(g); C.push(g); }
    const b = new Builder(); if (kl) { const F = [0x6b4a30, 0x7a5638, 0x5c4029, 0x84603f]; [[0, 0], [-0.33, 0], [0.33, 0], [-0.17, 0.29], [0.17, 0.29], [-0.17, -0.29], [0.17, -0.29]].forEach(([x, y], i) => { b.rod([x * 0.9, -0.98 + y * 0.9 + 0.12, -4.1], [x * 0.9, -0.98 + y * 0.9 + 0.12, 4.1], 0.15, F[i % 4], 9); for (const e of [-1, 1]) b.rod([x * 0.9, -0.86 + y * 0.9, e * 4.1], [x * 0.9, -0.86 + y * 0.9, e * 4.112], 0.14, 0xd9b888, 9); }); } else for (let i = 0; i < 16; i++) b.geo(new THREE.IcosahedronGeometry(0.16 + (i % 3) * 0.05, 0), i % 2 ? 0x1c1c1e : 0x2a2a2d, new THREE.Matrix4().makeTranslation(((i * 0.37) % 0.7) - 0.35, -0.72 - ((i * 0.23) % 0.2), ((i * 0.53) % 0.9) - 0.45)); nesie = mesh(b); }
  nesie.visible = false; H.add(nesie); Object.assign(G.userData, { T, R, D, H, C, nesie }); return G;
}
let _s = null; const SKLO = () => _s || (_s = new THREE.MeshStandardMaterial({ color: 0x20333a, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.5, depthWrite: false }));

export class Nakladanie {
  /** o = Online (h, duchovia) */
  constructor(o) { this.o = o; this.h = o.h; this.L = []; this.uloha = null; this.kl = ''; this.t = 0; this.tO = 0; }
  /** práve sa pracuje: vykl = vykládka, k = naložený podiel vlaku */
  pracuj(vykl, k) { this.uloha = { vykl, k }; this.cas = 0.5; }
  /** susedná koľaj pozdĺž vlaku na strane s: body po 4 m od D0 do D1 (metre za stredom rušňa) */
  susedna(s, D0, D1) {
    const { net, vlak } = this.h, b0 = vlak.loko.bogie, O = [], a = {}; let d = 4.7; for (let D = D0; D <= D1 + 3.9; D += 4) {
      const l = vlak.at(b0 + D); net.at(l.e, l.s, a); const fx = a.tx * l.d, fz = a.tz * l.d, rx = -fz * s, rz = fx * s; let n = 9, q = 0; const skus = (v) => { const m = net.near(a.x + rx * v, a.z + rz * v, 1.5); if (m < n) { n = m; q = v; } };
      for (let v = 3.9; v <= 6.3; v += 0.4) skus(v); if (n < 0.6) { const z = q; for (const v of [-0.3, -0.2, -0.1, 0.1, 0.2, 0.3]) skus(z + v); } const ok = n < 0.2 && Math.abs(q - d) < 0.8 + (O.length ? 0 : 9); if (ok) d = q; const x = a.x + rx * d, z = a.z + rz * d; O.push({ D, ok, d, x, z, y: ok ? net.yNear(x, z, 3) ?? net.y(l.e, l.s) : 0, ry: Math.atan2(-fx, -fz) });
    } return O;
  }
  bod(O, D) { const u = med((D - O[0].D) / 4, 0, O.length - 1.001), i = Math.floor(u), k = u - i, a = O[i], b = O[i + 1]; let r = b.ry - a.ry; if (r > Math.PI) r -= 2 * Math.PI; if (r < -Math.PI) r += 2 * Math.PI; return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, z: a.z + (b.z - a.z) * k, d: a.d + (b.d - a.d) * k, ry: a.ry + r * k }; }
  /** rozdelí vlak na úseky a ku každému postaví stroj */
  postav() {
    this.zrus(); const { vlak, scene, net } = this.h, W = vlak.nakladne; if (!W.length || !W.some((w) => PRACE[druh(w)])) return; const n = useky(W.length), a = W[0], b = W[W.length - 1], D0 = a.D - a.z.len / 2 - 27, D1 = b.D + b.z.len / 2 + 6; let naj = null;
    for (const s of [1, -1]) { const O = this.susedna(s, D0, D1), U = []; for (let j = 0; j < n; j++) { const w = W.slice(Math.round(j * W.length / n), Math.round((j + 1) * W.length / n)), z = w[w.length - 1], od = w[0].D - w[0].z.len / 2 - 25, po = z.D + z.z.len / 2 + 2; U.push({ w, od, po, ok: O.every((q) => q.D < od || q.D > po || q.ok) && w.some((q) => PRACE[druh(q)]) }); } const h = U.filter((q) => q.ok).length; if (h && (!naj || h > naj.h)) naj = { s, O, U, h }; }
    this.gen = net.gen; if (!naj) return; this.s = naj.s; this.O = naj.O; const m = (this.mat = this.mat || new THREE.MeshLambertMaterial({ vertexColors: true }));
    for (const u of naj.U) { if (!u.ok) continue; const c = sprievodca(m, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0xf4f4ee, uniforma: 0, prazdne: 1 }); c.rotation.order = 'YXZ'; c.traverse((x) => { if (x.isMesh) x.castShadow = true; }); scene.add(c); Object.assign(c.userData, { kr: 0, w: 0 }); this.L.push({ ...u, P: [], c, G: {}, zas: {}, dn: null, f0: 0 }); for (const w of u.w) { const p = PRACE[druh(w)]; (p ? p.z : [0]).forEach((z) => this.L[this.L.length - 1].P.push({ w, z, p, t: druh(w) })); } this.L[this.L.length - 1].P.reverse(); }
    for (const q of this.L) { q.P.sort((x, y) => y.w.D + y.z - x.w.D - x.z); }
  }
  /** bager a prekladací vozeň pre druh t, postavia sa pri prvom použití */
  stroj(q, t) {
    for (const k in q.G) if (k !== t) { q.G[k].visible = false; const v = q.zas[k]; if (v) for (const o of [v.G, ...v.B]) o.visible = false; } if (!q.G[t]) { const V = new Vlak(this.h.scene, this.h.net); V.set([t], { len: 0, bogie: 0, mass: 0, bv: 0 }); q.zas[t] = V.voz[0]; q.G[t] = bager(PRACE[t].n); this.h.scene.add(q.G[t]); if (t === 'SGS') { const g = V.voz[0].nk.geometry, n = q.G[t].userData.nesie; for (const a of ['position', 'normal', 'color']) n.geometry.setAttribute(a, g.attributes[a]); const pr = (q.zas[t].pr = new THREE.Mesh(n.geometry, MAT)); pr.castShadow = true; q.zas[t].G.add(pr); const K = V.voz[0].nk.userData.d.casti; g.setDrawRange(K[0], K[2] - K[0]); } } return q.G[t];
  }
  zrus() { for (const q of this.L) { this.h.scene.remove(q.c, ...Object.values(q.G), ...Object.values(q.zas).flatMap((v) => [v.G, ...v.B])); for (const g of Object.values(q.G)) g.traverse((o) => { if (o.geometry && o !== g.userData.nesie) o.geometry.dispose(); }); } this.L = []; this.uloha = null; this.kl = ''; this.motor(0); }
  /** je na susednej koľaji v úseku iné vozidlo, alebo sa k nemu blíži vlak? */
  obsadene(q) {
    const { ai } = this.h, V = []; for (const g of ai.V.values()) if (g.ok) V.push([g.L.body.position, g.v || 0], ...g.V.voz.map((w) => [w.G.position, g.v || 0])); for (const g of this.o.duchovia.values()) V.push([g.L.body.position, 1], ...g.V.voz.map((w) => [w.G.position, 1])); for (const o of ai.h.odstavene ? ai.h.odstavene() : []) V.push(...o.voz.map((w) => [w.G.position, 0]));
    const a = this.bod(this.O, q.od), b = this.bod(this.O, q.po), dx = b.x - a.x, dz = b.z - a.z, l = Math.hypot(dx, dz) || 1; return V.some(([p, v]) => { const u = ((p.x - a.x) * dx + (p.z - a.z) * dz) / l, r = Math.abs((p.x - a.x) * dz - (p.z - a.z) * dx) / l, za = Math.abs(v) > 0.3 ? 260 : 14; return r < (u > -14 && u < l + 14 ? 2.3 : 3.4) && u > -za && u < l + za; });
  }
  motor(v) { const { snd } = this.h; if (!snd.c) return; if (!this.zv) { if (!v) return; const c = snd.c, o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.value = 38; o2.type = 'square'; o2.frequency.value = 57.4; f.type = 'lowpass'; f.frequency.value = 210; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(snd.g.okolie); o.start(); o2.start(); this.zv = { o, f, g }; } this.zv.g.gain.setTargetAtTime(v * 0.16, snd.c.currentTime, 0.25); this.zv.f.frequency.setTargetAtTime(170 + 130 * (this.zat || 0), snd.c.currentTime, 0.2); }
  krok(dt) {
    const u = this.uloha, { S, vlak, net, ai } = this.h; if (u && (this.cas -= dt) <= 0) this.uloha = null; if (this.L.length && this.gen !== net.gen) return this.zrus(); if (u) { const kl = vlak.voz.map((w) => w.t.m.id).join() + Math.round(vlak.H.s) + vlak.H.e + u.vykl; if (kl !== this.kl) { this.postav(); this.kl = kl; this.tO = 0; } } if (!this.L.length) return;
    this.t += dt; const cam = ai.h.cam.position; if (!u) { this.kon = (this.kon || 0) + dt; const p = this.L[0].c.position; if (!S.run || (this.kon > 6 && Math.hypot(p.x - cam.x, p.z - cam.z) > 320)) return this.zrus(); } else { this.kon = 0; this.u = u; } if ((this.tO -= dt) <= 0) { this.tO = 0.5; for (const q of this.L) q.obs = this.obsadene(q); }
    let bl = 1e9; for (const q of this.L) { this.hyb(q, this.u, !!u, dt); if (!q.obs) bl = Math.min(bl, Math.hypot(q.c.position.x - cam.x, q.c.position.z - cam.z)); } this.motor(bl < 160 ? med(1 - bl / 160, 0, 1) ** 2 * (S.view === 0 ? 0.35 : 1) * (u ? 1 : 0.5) : 0);
  }
  /** jeden stroj: v cykle naberie, zdvihne, otočí sa, položí a vráti sa; k ďalšiemu miestu sa presúva, kým je rameno nad prekladacím vozňom */
  hyb(q, u, robi, dt) {
    const M = q.P.length, x = med(u.vykl ? 1 - u.k : u.k, 0, 1) * M, j = Math.min(M - 1, Math.floor(x)), hot = x >= M - 1e-6 || !robi, f = hot ? 0 : x - j, I = (i) => q.P[u.vykl ? M - 1 - med(i, 0, M - 1) : med(i, 0, M - 1)], p = I(j), c = p.p || PRACE.EAS, t = p.p ? p.t : 'EAS', G = this.stroj(q, t), Z = q.zas[t], { T, R, D, H, C, nesie, maj } = G.userData, vid = !q.obs; G.visible = q.c.visible = vid; for (const o of [Z.G, ...Z.B]) o.visible = vid; if (!vid) return;
    // presun medzi miestami: mimo času, keď je rameno nad vlakom
    const dk = (i) => I(i).w.D + I(i).z, naz = u.vykl ? 0.2 : 0.66, kon = u.vykl ? 0.9 : 1.42; let Dm = dk(j); if (f > naz) Dm += (dk(j + 1) - dk(j)) * hl(f, naz, kon); else if (j && f < kon - 1) Dm = dk(j - 1) + (dk(j) - dk(j - 1)) * hl(f + 1, naz, kon); if (q.Dm !== undefined && Math.abs(Dm - q.Dm) < 30) Dm = q.Dm + med(Dm - q.Dm, -6 * dt, 6 * dt); const posun = (Dm - (q.Dm ?? Dm)) / Math.max(dt, 1e-3); q.Dm = Dm;
    const a = this.bod(this.O, Dm), L = Z.z.len, zD = Dm - 3.3 - L / 2, z = this.bod(this.O, zD); G.position.set(a.x, a.y, a.z); G.rotation.y = a.ry; Z.G.position.set(z.x, z.y, z.z); Z.G.rotation.y = z.ry; Z.B.forEach((B, i) => { const b = this.bod(this.O, zD + (i ? 1 : -1) * Z.z.bogie); B.position.set(b.x, b.y, b.z); B.rotation.y = b.ry; for (const o of B.userData.wheels) o.rotation.x += -posun * dt / 0.46; });
    // cyklus ramena: th = 0 nad prekladacím vozňom, 1 nad vlakom; y = výška hlavy
    const nap = (u.vykl ? 1 - f : f) * 0.5 + (I(j).p && t === 'RES' ? ((M - 1 - j) % 2) * 0 : 0), yV = c.poloz[0] + (c.poloz[1] - c.poloz[0]) * med(p.w.nal ?? nap, 0, 1), yZ = c.naber, od = u.vykl ? yV : yZ, kam = u.vykl ? yZ : yV; let th = hl(f, 0.2, 0.46) - hl(f, 0.72, 0.96), y; if (f < 0.46) y = od + (c.prenos - od) * hl(f, 0.09, 0.22); else if (f < 0.72) y = c.prenos + (kam - c.prenos) * (hl(f, 0.46, 0.57) - hl(f, 0.64, 0.73)); else y = c.prenos + (od - c.prenos) * hl(f, 0.92, 1); if (u.vykl) th = 1 - th; if (hot) { th = 0; y = c.prenos; }
    const k = hot ? Math.min(1, dt * 1.5) : 1; q.th = (q.th ?? th) + (th - (q.th ?? th)) * k; q.y = (q.y ?? y) + (y - (q.y ?? y)) * k; const rZ = 3.3 + c.do, r = rZ + (a.d - rZ) * q.th, al = this.s * q.th * HL, hx = -Math.sin(al) * r, hz = -Math.cos(al) * r; T.rotation.y = al; H.position.set(hx, q.y, hz);
    const dl = Math.hypot(r + 0.2, q.y - RAMENO); R.rotation.x = Math.atan2(q.y - RAMENO, r + 0.2); D[1].position.z = -Math.max(0, dl - 3.8) * 0.5; D[2].position.z = -Math.max(0, dl - 3.8); const drzi = !hot && f > 0.05 && f < 0.6; nesie.visible = drzi; for (const g of C) g.rotation.z = g.userData.k * (drzi ? 0.12 : hot ? 0.05 : 0.12 + 0.75 * (f >= 0.6 ? hl(f, 0.6, 0.64) : 1 - hl(f, 0.01, 0.05)));
    { const g = Z.nk, s = t === 'SGS'; if (s) { /* najbližší kontajner zmizne, keď ho zdvihne */ const chyba = u.vykl ? !(f > 0.6 && f < 0.97) : !hot && f > 0.05 && f < 0.94; Z.pr.visible = !chyba; const i = c.z.indexOf(p.p ? p.z : 6.15), K = g.userData.d.casti; if (i >= 0 && Z.i !== i) { /* nesie sa presne ten kontajner, ktorý na vozni pribudne alebo ubudne */ Z.i = i; nesie.geometry.setDrawRange(i ? K[i - 1] : 0, K[i] - (i ? K[i - 1] : 0)); nesie.position.set(0, -4.3, -c.z[i]); Z.pr.position.z = c.z[0] - c.z[i]; } } else { const n = u.vykl ? 0.25 + 0.75 * (x / M) : 1 - 0.75 * (x / M); if (Math.abs(n - Z.nal) > 0.015) Vlak.nalozVoz(Z, n); } }
    maj.visible = this.t * 1.7 % 1 < 0.45; this.zat = drzi ? 1 : 0.3; const cy = j + f; if (robi && !hot) { const ub = q.cy === undefined || Math.abs(cy - q.cy) > 0.5 ? null : q.cy, pres = (v) => ub !== null && ub < j + v && cy >= j + v, cam = this.h.ai.h.cam.position, hl2 = Math.max(0, 1 - Math.hypot(a.x - cam.x, a.z - cam.z) / 130) * (this.h.S.view === 0 ? 0.35 : 1); if (pres(0.05) || pres(0.6)) { this.h.snd.hit(0.55 * hl2, c.zvuk); if (t !== 'EAS') this.h.snd.hit(0.3 * hl2, c.zvuk * 2.4); }
      if (t === 'EAS' && f > 0.6 && f < 0.7) { H.getWorldPosition(V3); efekty(this.h.scene).daj('uhlie', [V3.x, V3.y - 1.1, V3.z], [0, -1.6, 0], 90 * dt, 0.7, 0.35); } } q.cy = cy;
    // pracovník medzi koľajami chodí so strojom, po skončení zamáva
    const w = q.c.userData, b = this.bod(this.O, Dm + 4.6), rx = Math.cos(b.ry), rz = -Math.sin(b.ry), e = -this.s * (b.d / 2 - 0.05), ide = Math.abs(posun) > 0.15; q.c.position.set(b.x + rx * e, b.y - 0.19, b.z + rz * e); w.w += ((ide ? 1 : 0) - w.w) * Math.min(1, dt * 6); w.kr += Math.min(6, Math.abs(posun) * 3.4) * dt; let na = ide ? b.ry + (posun > 0 ? Math.PI : 0) : b.ry + (this.s > 0 ? 0.5 : -0.5), rr = na - q.c.rotation.y; while (rr > Math.PI) rr -= 6.283185; while (rr < -Math.PI) rr += 6.283185; q.c.rotation.y += rr * Math.min(1, dt * 5); w.hyb(w.kr, w.w, this.t); (hot && (this.kon || 0) < 9 ? POZY.mava : POZY.volny || (() => {}))(q.c, this.t);
  }
}
const V3 = new THREE.Vector3(), druh = (w) => w.t.m.zaklad || w.t.m.id;
