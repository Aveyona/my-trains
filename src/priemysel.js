// Priemyselné stavby pri tratiach podľa OpenStreetMap a laserového merania (assets/priemysel.json, vytvára tools/priemysel.py): komíny, chladiace veže, nádrže, portálové žeriavy, dopravníky a nadzemné potrubia.
// Poloha, výška a šírka sú skutočné; materiál a farba sú pri väčšine odhadnuté podľa rozmerov.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { vystrazne, svetlaKomina } from './vystrazne.js';

/** zvýšiť pri zmene údajov */ const VER = 3, B = 400, DOSAH = 1000;
/** miesta s vlastným modelom, ktorý už tieto stavby má: [dĺžka, šírka, polomer] */ const VLASTNE = [[19.3225, 49.0805, 900], [19.3345, 49.0815, 800], [19.27674, 49.08484, 60], [21.27174, 48.69804, 60], [21.22591, 48.8526, 40], [18.7613, 49.2206, 200], [18.7667, 49.2196, 270], [17.595, 48.3702, 150]];
const BE = 0xb0ada3, BE2 = 0x9c998f, TE = 0x8a4f3b, TE2 = 0x74402f, OC = 0x9aa0a3, OC2 = 0x6c7276, CE = 0xb3202a, BI = 0xe6e4de, TM = 0x26282a, ZL = 0xd9a516;

/** murované komíny s hranatým podstavcom podľa leteckej snímky: [dĺžka, šírka] v 1e-6 stupňa (Šenkvice, bývalá tehelňa) */ const PODSTAVEC = new Set(['17353148,48299427']);
/** polomer komína alebo chladiacej veže (4) v pomernej výške t, päta alebo vrch = 1 */ const DOLE = [1.75, 1.5, 1.05, 1.75], polomer = (d, t) => d === 7 ? polomer(1, t) : d === 4 ? 0.56 * Math.sqrt(1 + ((t - 0.78) / 0.78) ** 2 * 2.05) : DOLE[d] + (1 - DOLE[d]) * t;
/** jednotkový komín (výška 1, polomer hore 1): 0 betónový, 1 murovaný, 2 oceľový, 3 betónový s výstražnými pásmi */
function komin(d, pods) {
  const b = new Builder(), r = (t) => polomer(d, t), cast = (a, c, col, k = 0) => b.geo(new THREE.CylinderGeometry(r(c) + k, r(a) + k, c - a, d === 2 ? 12 : 18, 1, true), col, new THREE.Matrix4().setPosition(0, (a + c) / 2, 0));
  const F = [BE, TE, OC, BE][d]; cast(-0.06, 0, F); if (d === 3) { cast(0, 0.64, F); for (let i = 0; i < 6; i++) cast(0.64 + i * 0.06, 0.7 + i * 0.06, i % 2 ? CE : BI); } else if (d === 1) { cast(0, 0.955, F); cast(0.955, 1, TE2, 0.14); for (let i = 1; i < 6; i++) cast(i * 0.16, i * 0.16 + 0.004, 0x4c4a47, 0.03); } else { cast(0, 1, F); for (let i = 1; i < 5; i++) cast(i * 0.2, i * 0.2 + 0.006, d ? OC2 : BE2, 0.05); }
  if (d === 0 || d === 3) for (const y of [0.62, 0.95]) b.geo(new THREE.CylinderGeometry(r(y) + 0.45, r(y) + 0.45, 0.004, 14), OC2, new THREE.Matrix4().setPosition(0, y, 0)); // ochodza
  b.geo(new THREE.CylinderGeometry(d === 1 ? 1.14 : 1, d === 1 ? 1.14 : 1, 0.002, 18), OC2, new THREE.Matrix4().setPosition(0, 1, 0)); b.geo(new THREE.CylinderGeometry(0.8, 0.8, 0.002, 16), TM, new THREE.Matrix4().setPosition(0, 1.006, 0));
  if (pods) for (const [y0, y1, w, col] of [[-0.06, 0.15, 4.5, TE], [0.15, 0.162, 4.9, TE2], [0.162, 0.18, 3.6, TE]]) b.geo(new THREE.BoxGeometry(w, y1 - y0, w), col, new THREE.Matrix4().makeRotationY(-0.5).setPosition(0, (y0 + y1) / 2, 0)); return b.build();
}
/** jednotková chladiaca veža: betónový hyperboloid na šikmých stĺpoch (výška 1, polomer päty 1) */
function chladiaca() {
  const b = new Builder(), P = []; for (let i = 0; i <= 14; i++) { const y = 0.075 + 0.925 * i / 14, u = (y - 0.78) / 0.78; P.push(new THREE.Vector2(0.56 * Math.sqrt(1 + u * u * 2.05), y)); } b.geo(new THREE.LatheGeometry(P, 40), 0xb4b1a8);
  b.geo(new THREE.LatheGeometry(P.map((p) => new THREE.Vector2(p.x - 0.012, p.y)).reverse(), 40), 0x77756e); const r0 = P[0].x, r1 = P[14].x; b.geo(new THREE.CylinderGeometry(r1 + 0.012, r1 + 0.012, 0.014, 40, 1, true), BE2, new THREE.Matrix4().setPosition(0, 0.99, 0));
  for (let i = 0; i < 32; i++) for (const s of [-1, 1]) { const a = i / 32 * 6.28319, c = a + s * 0.098; b.rod([Math.cos(c), -0.02, Math.sin(c)], [Math.cos(a) * r0, 0.08, Math.sin(a) * r0], 0.01, BE2, 4); } b.geo(new THREE.CylinderGeometry(1.03, 1.03, 0.05, 40), BE2, new THREE.Matrix4().setPosition(0, -0.01, 0)); return b.build();
}
/** jednotková nádrž (výška 1, polomer 1); 1 = s kupolou plynojemu */
function nadrz(k) {
  const b = new Builder(), V = (r, y0, y1, col, r1 = r) => b.geo(new THREE.CylinderGeometry(r1, r, y1 - y0, 28, 1, true), col, new THREE.Matrix4().setPosition(0, (y0 + y1) / 2, 0)); if (k) { V(1, -0.15, 0.4, 0x7f8a80); b.geo(new THREE.SphereGeometry(1, 28, 8, 0, 6.28319, 0, Math.PI / 2), 0xc9ccc6, new THREE.Matrix4().makeScale(1, 0.6, 1).setPosition(0, 0.4, 0)); return b.build(); }
  V(1, -0.15, 0.94, 0xc4c6c1); for (let i = 1; i < 5; i++) V(1.008, i * 0.19, i * 0.19 + 0.012, OC); V(1.02, 0.93, 0.95, OC2); V(1.02, 0.95, 1, 0xb1b4b0, 0.02); return b.build();
}
/** portálový žeriav: nohy na kolesách, dva priehradové nosníky, mačka a kabína; u = rozpätie, v = šírka, h = výška */
function zeriav(b, x, y, z, a, u, v, h, kde) {
  const c = Math.cos(a), s = Math.sin(a), P = (p, q, r) => [x + p * c - q * s, y + r, z + p * s + q * c], w = Math.min(v / 2 - 0.4, 5), t = h - 1.6, U = u / 2 - 0.6;
  for (const e of [-1, 1]) { const m = kde(e * U, P); for (const f of [-1, 1]) { b.rod(P(m, f * w, 0.7), P(m, f * w * 0.45, t), 0.24, ZL, 6); b.box(...P(m, f * w, 0.35), 0.5, 0.7, 1.6, OC2, -a); } b.rod(P(m, -w, 0.9), P(m, w, 0.9), 0.2, ZL, 5).rod(P(m, -w * 0.72, t * 0.5), P(m, w * 0.72, t * 0.5), 0.13, ZL, 5); }
  for (const f of [-1, 1]) { const q = f * w * 0.45; b.rod(P(-u / 2, q, t), P(u / 2, q, t), 0.17, ZL, 5).rod(P(-u / 2, q, t + 1.5), P(u / 2, q, t + 1.5), 0.14, ZL, 5); const n = Math.max(4, Math.round(u / 2.4)); for (let i = 0; i < n; i++) b.rod(P(-u / 2 + u * i / n, q, t + (i % 2 ? 1.5 : 0)), P(-u / 2 + u * (i + 1) / n, q, t + (i % 2 ? 0 : 1.5)), 0.06, ZL, 4); }
  for (const e of [-1, 1]) b.rod(P(e * u / 2, -w * 0.45, t), P(e * u / 2, w * 0.45, t), 0.17, ZL, 5); const k = u * 0.18; b.box(...P(k, 0, t + 1.9), 2.4, 1, w * 0.9 + 0.8, 0x5b6368, -a).box(...P(-U + 2.4, w * 0.45 + 0.9, t - 1.3), 1.7, 2, 1.5, 0xe2e4e0, -a).box(...P(-U + 2.4, w * 0.45 + 0.9, t - 1), 1.75, 0.8, 1.55, 0x22303a, -a); for (const f of [-0.3, 0.3]) b.rod(P(k + f, 0, t + 1.4), P(k + f, 0, t * 0.55), 0.025, TM, 3); b.box(...P(k, 0, t * 0.55 - 0.3), 1, 0.6, 0.5, ZL, -a);
}
/** krytý dopravník: plechová chodba na oceľových podperách; Q = body [x, y zeme, z, výška vrchu] */
function dopravnik(b, Q, volno) {
  const hw = 1.15, vy = 2.3; for (let i = 1; i < Q.length; i++) { const p = Q[i - 1], q = Q[i], l = Math.hypot(q[0] - p[0], q[2] - p[2]); if (l < 0.3) continue; const nx = -(q[2] - p[2]) / l * hw, nz = (q[0] - p[0]) / l * hw, A = (e, f, g) => [e[0] + nx * f, e[1] + e[3] - g, e[2] + nz * f];
    const S = 0x8d979c, ST = 0x6f787d; b.quad(A(p, 1, vy), A(q, 1, vy), A(q, 1, 0.3), A(p, 1, 0.3), S); b.quad(A(q, -1, vy), A(p, -1, vy), A(p, -1, 0.3), A(q, -1, 0.3), S); b.quad(A(p, 1, 0.3), A(q, 1, 0.3), A(q, 0, 0), A(p, 0, 0), ST); b.quad(A(p, 0, 0), A(q, 0, 0), A(q, -1, 0.3), A(p, -1, 0.3), ST); b.quad(A(q, 1, vy), A(p, 1, vy), A(p, -1, vy), A(q, -1, vy), 0x4c5357);
    for (const f of [1.01, -1.01]) { const u = [A(p, f, 1.35), A(q, f, 1.35), A(q, f, 0.85), A(p, f, 0.85)]; if (f < 0) u.reverse(); b.quad(...u, 0x2a363d); } if (q[3] - vy > 1.2 && volno(q[0], q[2])) for (const f of [-1, 1]) b.rod([q[0] + nx * f * 1.5, q[1] - 0.6, q[2] + nz * f * 1.5], [q[0] + nx * f * 0.8, q[1] + q[3] - vy, q[2] + nz * f * 0.8], 0.13, OC2, 5); }
  for (const [e, g, z] of [[Q[0], Q[1], 1], [Q[Q.length - 1], Q[Q.length - 2], -1]]) { const l = Math.hypot(g[0] - e[0], g[2] - e[2]) || 1, nx = -(g[2] - e[2]) / l * hw * z, nz = (g[0] - e[0]) / l * hw * z, A = (f, k) => [e[0] + nx * f, e[1] + e[3] - k, e[2] + nz * f], u = [A(1, vy), A(1, 0.3), A(0, 0), A(-1, 0.3), A(-1, vy)]; for (let i = 1; i < 4; i++) { b.tri(u[0], u[i], u[i + 1], 0x7d878c); b.tri(u[0], u[i + 1], u[i], 0x7d878c); } }
}
/** nadzemné potrubie na podperách; plyn = jedna žltá rúra, inak dvojica izolovaných rúr teplovodu */
function potrubie(b, Q, plyn, volno) {
  const r = plyn ? 0.11 : 0.27, R = plyn ? [[0, ZL]] : [[-0.42, 0xa9aeb0], [0.42, 0xb7bbbc]]; for (let i = 1; i < Q.length; i++) { const p = Q[i - 1], q = Q[i], l = Math.hypot(q[0] - p[0], q[2] - p[2]); if (l < 0.2) continue; const nx = -(q[2] - p[2]) / l, nz = (q[0] - p[0]) / l, sk = Math.abs(p[3] - q[3]) > l * 0.6;
    for (const [o, col] of R) { const A = [p[0] + nx * o, p[1] + p[3] - r, p[2] + nz * o], D = [q[0] + nx * o, q[1] + q[3] - r, q[2] + nz * o]; if (sk) { const m = [A[0], D[1], A[2]]; b.rod(A, m, r, col, 8).rod(m, D, r, col, 8); } else b.rod(A, D, r, col, 8); }
    if (volno(q[0], q[2])) { const y = q[1] + q[3] - r * 2; if (q[3] > 2.2) { b.rod([q[0], q[1] - 0.5, q[2]], [q[0], y - 0.1, q[2]], 0.11, OC2, 5); b.rod([q[0] - nx * 0.8, y - 0.07, q[2] - nz * 0.8], [q[0] + nx * 0.8, y - 0.07, q[2] + nz * 0.8], 0.07, OC2, 4); } else b.box(q[0], q[1] + (y - q[1]) / 2 - 0.3, q[2], 0.4, Math.max(0.3, y - q[1] + 0.6), plyn ? 0.4 : 1.4, BE2, Math.atan2(nx, nz)); } }
}

let MAT = null, MAT2 = null, VSETKO = null; const TV = {}; const tvar = (k) => TV[k] || (TV[k] = k < 4 ? komin(k) : k === 4 ? chladiaca() : k === 7 ? komin(1, 1) : nadrz(k - 5));
export class Priemysel {
  constructor(scene, world) { this.G = new THREE.Group(); this.G.name = 'priemysel'; this.H = new THREE.Group(); this.H.name = 'priemysel-ciary'; this.world = world; this.L = []; this.V = []; this.S = new Map(); this.K = new Map(); this.CI = new Set(); this.cas = 9; this.pod = ''; scene.add(this.G, this.H); }
  zaciatok(raw, base) {
    this.uprac(); this.L = []; this.V = []; this.S = new Map(); const T = this.raw = raw; (VSETKO || (VSETKO = fetch(base + 'priemysel.json?v=' + VER).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }))).then((d) => { if (this.raw === T) this.priprav(d, raw); }).catch(() => { VSETKO = null; }); // bez zoznamu sa hrá ďalej
  }
  priprav(d, raw) {
    this.CI = new Set(); const X = (lo) => (lo / 1e6 - raw.lon) * raw.kx, Z = (la) => (raw.lat - la / 1e6) * raw.ky, vl = (x, z) => VLASTNE.some(([lo, la, r]) => Math.hypot((lo - raw.lon) * raw.kx - x, (raw.lat - la) * raw.ky - z) < r), do_ = (k, q) => { const a = this.S.get(k); if (a) a.push(q); else this.S.set(k, [q]); };
    const bod = (lo, la, o) => { const x = X(lo), z = Z(la); if (!vl(x, z)) this.L.push({ x, z, ...o }); };
    for (const [lo, la, h, r, s, g] of d.k) bod(lo, la, { t: s === 0 && h >= 70 ? 3 : s === 1 && PODSTAVEC.has(lo + ',' + la) ? 7 : s, h, r: r / 10, y: g - raw.h0, s: 1, R: Math.max(2200, Math.min(14000, h * 110)), m: r / 5 + 1 });
    for (const [lo, la, h, r, g] of d.c) bod(lo, la, { t: 4, h, r: r / 10, y: g - raw.h0, s: 2, R: 16000, m: r / 10 + 2, dom: 1 }); for (const [lo, la, h, r, p, dm] of d.n) bod(lo, la, { t: 5 + p, h: h / 10, r: r / 10, y: null, s: 0, R: 1600, m: r / 10 + 1, dom: dm });
    const klb = (x, z) => Math.floor(x / B) + ',' + Math.floor(z / B); for (const [lo, la, dx, dy, u, v, h] of d.z) { const x = X(lo), z = Z(la); if (!vl(x, z)) do_(klb(x, z), { t: 'z', x, z, a: Math.atan2(-dy * raw.ky, dx * raw.kx), u: u / 10, v: v / 10, h: h / 10 }); }
    for (const [t, D] of [['d', d.d], ['p', d.p]]) for (const q0 of D) { const plyn = t === 'p' ? q0[0] : 0, q = t === 'p' ? q0.slice(1) : q0; let lo = 0, la = 0, k0 = '', P = [], z0 = null; for (let i = 0; i < q.length; i += 3) { lo += q[i]; la += q[i + 1]; const n = [X(lo), Z(la), q[i + 2] / 10], k = klb(n[0], n[1]); if (i) this.zapis(z0, n); z0 = n; if (P.length && k !== k0) { P.push(n); do_(k0, { t, plyn, P }); P = []; } P.push(n); k0 = k; } if (P.length > 1) do_(k0, { t, plyn, P }); } this.pod = '-';
  }
  /** pás pod potrubím a dopravníkom v mriežke 2 m */
  zapis(a, b) { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.ceil(l / 1.8)); for (let i = 0; i <= n; i++) { const x = Math.round((a[0] + (b[0] - a[0]) * i / n) / 2), z = Math.round((a[1] + (b[1] - a[1]) * i / n) / 2); for (const u of [-1, 0, 1]) for (const v of [-1, 0, 1]) this.CI.add((x + u) * 1e6 + z + v); } }
  naCiare(x, z) { return this.CI.has(Math.round(x / 2) * 1e6 + Math.round(z / 2)); }
  /** v okolí štvorca: stavby, kde nesmie rásť strom */
  okolo(x0, z0, x1, z1) { return this.L.filter((q) => q.x > x0 && q.x < x1 && q.z > z0 && q.z < z1); }
  /** chladiacu vežu a plynojem mapa pozná ako budovu; tá sa nekreslí */
  naDome(x, z) { return this.L.some((q) => q.dom && Math.hypot(q.x - x, q.z - z) < q.r * 0.7 + 2); }
  uprac() { for (const o of [...this.G.children]) { this.G.remove(o); if (o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); } for (const o of this.K.values()) if (o) { this.H.remove(o); o.geometry.dispose(); } this.K.clear(); this.pod = ''; }
  update(cam, land, dt) {
    if ((this.cas += dt) < 0.7 || !this.L.length) return; this.cas = 0; MAT = MAT || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05 }); if (land.len) { if (this.pod) this.uprac(); return; } this.ciary(cam, land); const pl = land.full ? 1 : 0.6, S = [];
    for (const q of this.L) { const d = Math.hypot(q.x - cam.x, q.z - cam.z); if (d > q.R * pl * (q.vid ? 1.05 : 1)) { q.vid = false; continue; } const a = land.at(q.x, q.z); if (a) q.yy = a[0]; else if (q.y !== null) q.yy = q.y; else continue; q.vid = true; S.push(q); }
    const pod = S.map((q) => Math.round(q.x) + '_' + Math.round(q.yy * 4)).join(); if (pod === this.pod) return; for (const o of [...this.G.children]) { this.G.remove(o); if (o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); } this.pod = pod; if (!S.length) return;
    const X = Math.round(cam.x), Z = Math.round(cam.z), M = new Map(), I = [], m = new THREE.Matrix4(), v = new THREE.Vector3(), q0 = new THREE.Quaternion(), e = new THREE.Vector3(); this.G.position.set(X, 0, Z); for (const q of S) { if (!M.has(q.t)) M.set(q.t, []); M.get(q.t).push(q); if (q.s) I.push(...svetlaKomina(q.x - X, q.yy, q.z - Z, q.h, (y) => q.r * polomer(q.t, y / q.h))); }
    for (const [t, Q] of M) { const o = new THREE.InstancedMesh(tvar(t), MAT, Q.length); Q.forEach((q, i) => o.setMatrixAt(i, m.compose(v.set(q.x - X, q.yy, q.z - Z), q0, e.set(q.r, q.h, q.r)))); o.computeBoundingSphere(); o.castShadow = o.receiveShadow = true; this.G.add(o); } if (I.length) this.G.add(vystrazne(I));
  }
  /** čiarové stavby po štvorcoch 400 m; naraz sa postaví najviac jeden */
  ciary(cam, land) {
    const i0 = Math.floor(cam.x / B), j0 = Math.floor(cam.z / B), D = land.full ? DOSAH : DOSAH * 0.6, vz = (i, j) => Math.hypot(Math.max(i * B - cam.x, 0, cam.x - (i + 1) * B), Math.max(j * B - cam.z, 0, cam.z - (j + 1) * B)); for (const [k, o] of this.K) { const [i, j] = k.split(',').map(Number); if (vz(i, j) > D * 1.15) { if (o) { this.H.remove(o); o.geometry.dispose(); } this.K.delete(k); } }
    let naj = null, m = D; for (let i = i0 - 3; i <= i0 + 3; i++) for (let j = j0 - 3; j <= j0 + 3; j++) { const k = i + ',' + j; if (this.K.has(k) || !this.S.has(k)) continue; const d = vz(i, j); if (d < m) { m = d; naj = [k, i, j]; } } if (!naj) return; const [k, i, j] = naj, ox = (i + 0.5) * B, oz = (j + 0.5) * B, L = this.S.get(k), y = (x, z) => { const a = land.at(x, z); return a ? a[0] : null; };
    for (const q of L) for (const p of q.P || [[q.x, q.z]]) if (y(p[0], p[1]) === null) return; // terén ešte nie je
    const net = this.world.net, b = new Builder(), volno = (x, z) => net.near(x + ox, z + oz, 3) >= 2.6; for (const q of L) { if (q.t === 'z') { const c = Math.cos(q.a), s = Math.sin(q.a); zeriav(b, q.x - ox, y(q.x, q.z), q.z - oz, q.a, q.u, q.v, q.h, (m0) => { for (const o of [0, -0.8, 0.8, -1.6, 1.6, -2.4, 2.4, -3.2, 3.2]) { const m = m0 + o; if ([-1, 0, 1].every((f) => net.near(q.x + m * c - f * q.v / 2 * s, q.z + m * s + f * q.v / 2 * c, 4) >= 2.4)) return m; } return m0; }); continue; }
      // nad koľajou musí ostať miesto pre vlak a trolej
      const mn = q.t === 'd' ? 9.8 : 7.4, Q = []; q.P.forEach((p, n) => { const e = q.P[n + 1]; Q.push([p[0], p[1], p[2]]); if (!e) return; const l = Math.hypot(e[0] - p[0], e[1] - p[1]), N = Math.ceil(l / 2); let z = 0; for (let u = 0; u <= N; u++) { const x = p[0] + (e[0] - p[0]) * u / N, w = p[1] + (e[1] - p[1]) * u / N, bl = net.near(x, w, 3) < 2.7; if (bl && !z) Q.push([x, w, mn]); else if (!bl && z) Q.push([x, w, mn]); z = bl; } });
      const T = Q.map((p) => { const g = y(p[0], p[1]) ?? 0, kr = net.near(p[0], p[1], 3.4) < 3.2 ? net.yNear(p[0], p[1], 4) : null; return [p[0] - ox, g, p[1] - oz, kr !== null && kr !== undefined ? Math.max(p[2], kr + mn - g) : p[2]]; }); if (T.length > 1) (q.t === 'd' ? dopravnik(b, T, volno) : potrubie(b, T, q.plyn, volno)); }
    if (b.empty) { this.K.set(k, null); return; } MAT2 = MAT2 || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 }); const o = new THREE.Mesh(b.build(), MAT2); o.position.set(ox, 0, oz); o.castShadow = o.receiveShadow = true; this.H.add(o); this.K.set(k, o);
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { tvar, zeriav };
