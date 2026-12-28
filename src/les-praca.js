// Práca v lese: na kraji lesa pri trati drevorubač píli kmeň, traktor sťahuje kmene ku kope a hydraulická ruka ich nakladá na auto.
// Miesto aj to, či sa práve pracuje, vychádza z miesta na mape a zo spoločného času (plan-aut.js), všetci hráči vidia to isté.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { efekty } from './efekty.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { zafarbene } from './na-poli.js';

const DOSAH = 430, SLOT = 2700, KORA = 0x5d4630, REZ = 0xcfa468, HL = 0x2b2e31;
const ruky = (G, a, b, za = 0, zb = 0) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
POZY.pili = (G, t) => { const s = Math.sin(t * 38) * 0.012; ruky(G, 0.72 + s, 0.6 + s, 0.42, -0.1); G.rotation.x = -0.3 - 0.05 * Math.sin(t * 0.8); G.children[1].rotation.x = -0.2; }; POZY.ukazuje = (G, t) => { ruky(G, 0.1, 1.5 + Math.sin(t * 2.2) * 0.4, 0, -0.25); };
/** kmeň dlhý l so stredom v bode, pozdĺž osi x; rezané čelá sú svetlé */
const kmen = (b, x, y, z, l, r, ry = 0) => { const c = Math.cos(ry), s = Math.sin(ry), d = (k) => [x + c * k, y, z - s * k]; b.rod(d(-l / 2), d(l / 2), r, KORA, 9).rod(d(-l / 2 - 0.012), d(-l / 2 + 0.01), r * 0.93, REZ, 9).rod(d(l / 2 - 0.01), d(l / 2 + 0.012), r * 0.93, REZ, 9); };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), sietka = (b) => { const m = new THREE.Mesh(b.isBufferGeometry ? b : b.build(), mat); m.castShadow = m.receiveShadow = true; return m; };
/** auto na drevo bez zloženej ruky, namiesto nej je pohyblivá */
function bezRuky(g0) { const g = g0.index ? g0.toNonIndexed() : g0, p = g.attributes.position, c = g.attributes.color, F = [0xc8741c, 0xd9832a].map((h) => new THREE.Color(h)), I = []; for (let i = 0; i < p.count; i += 3) if (!F.some((f) => Math.abs(c.getX(i) - f.r) + Math.abs(c.getY(i) - f.g) + Math.abs(c.getZ(i) - f.b) < 0.02) || p.getY(i) < 1.25) I.push(i, i + 1, i + 2); g.setIndex(I); return g; }
const pila = (b) => { b.box(0, -0.6, -0.08, 0.16, 0.17, 0.3, 0xd8641a).box(0, -0.66, -0.45, 0.02, 0.09, 0.5, 0xb9bec2).rod([-0.09, -0.52, -0.02], [0.09, -0.52, -0.02], 0.014, 0x17181a, 5); };
const prilba = (b) => { b.geo(new THREE.SphereGeometry(0.128, 12, 8, 0, 6.3, 0, 1.7), 0xe8701c, new THREE.Matrix4().setPosition(0, 1.67, 0.005)).box(0, 1.665, -0.13, 0.18, 0.02, 0.08, 0xe8701c); for (const s of [-1, 1]) b.box(s * 0.105, 1.63, 0.01, 0.035, 0.085, 0.07, 0xd9b13a); b.box(0, 1.16, 0, 0.37, 0.05, 0.27, 0xe9ee5a); };

export class LesPraca {
  /** h = { scene, net, land, ces, cas(), hod(), prsi(), center } */
  constructor(h) { this.h = h; this.S = new Map(); this.A = null; this.tH = 0; this.T = 0; }
  reset() { this.S.clear(); this.von(); }
  von() { const A = this.A; if (!A) return; this.h.scene.remove(A.G, A.tr); for (const c of A.C) c.zahod(); A.st.geometry.dispose(); this.A = null; }
  /** voľná plocha pri lese v štvorci krajiny; null = krajina ešte nie je hotová */
  miesto(ch) {
    const { net, land } = this.h, id = cislo(miesto(net, (ch.cx + 0.5) * 200, (ch.cz + 0.5) * 200), 231); if (nah(id, 1) > (this.cast ?? 0.16)) return false; const ok = (x, z) => { const a = land.at(x, z); return a ? a[2] < 30 && a[3] < 100 && !land.vDome(x, z, 12) && net.near(x, z, 13) > 12 : null; };
    for (let i = 0; i < 12; i++) { const x = (ch.cx + nah(id, 2, i)) * 200, z = (ch.cz + nah(id, 3, i)) * 200, v = ok(x, z); if (v === null) return null; if (!v) continue; let les = null; for (let k = 0; k < 10 && !les; k++) for (const r of [17, 24]) { const a = nah(id, 4) * 6.28 + k * 0.628, q = land.at(x + Math.cos(a) * r, z + Math.sin(a) * r); if (!q) return null; if (q[3] > 120) { les = a; break; } } if (les === null) continue;
      const c = Math.cos(les), s = Math.sin(les), y0 = land.at(x, z)[0]; let d = true; for (const [u, w] of [[-9, 0], [9, 0], [0, -7], [-9, -7], [9, -7], [4, 5], [-4, 5], [-14, -3]]) { const X = x + w * c - u * s, Z = z + w * s + u * c, q = ok(X, Z); if (q === null) return null; if (!q || Math.abs(land.at(X, Z)[0] - y0) > 1.5) { d = false; break; } } if (d && (ch.trees || []).some((t) => { const dx = t[0] - x, dz = t[2] - z, w = dx * c + dz * s, u = dz * c - dx * s; return u > -13 && u < 11 && w > -8 && w < 5.5; })) d = false; /* medzi stromami sa nepracuje */ if (d) return { id, x, z, c, s, a: les }; } return false;
  }
  /** miestne súradnice: u pozdĺž kraja lesa, w smerom do lesa */
  W(o, u, w) { return [o.x + w * o.c - u * o.s, o.z + w * o.s + u * o.c]; }
  hladaj() {
    const { land, center } = this.h, H = this.h.hod(); if (H < 7 || H > 16.5 || this.h.prsi()) return this.von(); let naj = null, nove = 1; const sl = Math.floor(this.h.cas() / SLOT); for (const [k, ch] of land.ch) { let q = this.S.get(k); if (!q || q.ch !== ch) { if (nove <= 0) continue; nove--; const o = this.miesto(ch); if (o === null) continue; this.S.set(k, (q = { ch, o })); } if (!q.o || nah(q.o.id, sl, 9) > (this.cast ?? 0.7)) continue; const d = Math.hypot(q.o.x - center.x, q.o.z - center.z) - (this.A && this.A.o.id === q.o.id ? 80 : 0); if (d < DOSAH && (!naj || d < naj.d)) naj = { d, o: q.o }; }
    for (const k of this.S.keys()) if (!land.ch.has(k)) this.S.delete(k); if (!naj) return this.von(); if (this.A && this.A.o.id === naj.o.id) return; this.von(); this.zacni(naj.o);
  }
  zacni(o) {
    const { scene, ces, land } = this.h, Y = (u, w) => land.y(...this.W(o, u, w), 0), y0 = Y(0, 0), G = new THREE.Group(), b = new Builder(), R = (i) => nah(o.id, 50, i); G.position.set(o.x, y0, o.z); G.rotation.y = -Math.atan2(o.c, -o.s); // miestne x = u, z = −w... os x skupiny ide pozdĺž kraja lesa
    G.updateMatrixWorld(true); const L = (u, w) => { const [x, z] = this.W(o, u, w), p = G.worldToLocal(new THREE.Vector3(x, Y(u, w), z)); return p; };
    // kopa dreva
    { let i = 0; for (let r = 0; r < 4; r++) for (let k = 0; k < 6 - r; k++, i++) { const p = L(0, -1.2 + k * 0.42 + r * 0.21); kmen(b, p.x + (R(i) - 0.5) * 0.4, p.y + 0.2 + r * 0.35, p.z, 5 + R(i + 30) * 0.5, 0.17 + R(i + 60) * 0.045); } for (const u of [-2, 2]) for (const w of [-1.55, 1.3]) { const p = L(u, w); b.rod([p.x, p.y - 0.2, p.z], [p.x, p.y + 1.1, p.z], 0.05, 0x7a5c3a, 6); } }
    // pne, konáre a kmeň, ktorý sa práve píli
    for (let i = 0; i < 7; i++) { const p = L(-12 + R(i + 100) * 24, 6 + R(i + 110) * 6), r = 0.16 + R(i + 120) * 0.1; b.rod([p.x, p.y - 0.1, p.z], [p.x, p.y + 0.25, p.z], r, KORA, 9).rod([p.x, p.y + 0.24, p.z], [p.x, p.y + 0.262, p.z], r * 0.93, REZ, 9); } for (let i = 0; i < 9; i++) { const p = L(-8 + R(i + 130) * 5, 4 + R(i + 140) * 5), a = R(i + 150) * 6.28; b.rod([p.x, p.y + 0.05, p.z], [p.x + Math.cos(a) * 1.3, p.y + 0.18, p.z + Math.sin(a) * 1.3], 0.025, 0x4a3a28, 4); }
    const pk = L(-6.5, 4.6); kmen(b, pk.x, pk.y + 0.3, pk.z, 8.5, 0.24); b.rod([pk.x + 1.6, pk.y - 0.05, pk.z - 0.3], [pk.x + 1.6, pk.y - 0.05, pk.z + 0.3], 0.1, KORA, 6);
    const st = sietka(b), au = sietka(bezRuky(zafarbene(19, [0x2f6b45, 0x9a3b2c, 0xd9dcd6][nah(o.id, 6) * 3 | 0]))), ap = L(0.6, -4.6); au.position.copy(ap); au.position.y = (L(4, -4.6).y + L(-4, -4.6).y) / 2; au.rotation.set(0, -Math.PI / 2, Math.atan2(L(4, -4.6).y - L(-4, -4.6).y, 8) * 0); G.add(st, au);
    // hydraulická ruka na aute: stĺp, rameno, výložník a drapák
    const st0 = new THREE.Group(), r1 = new THREE.Group(), r2 = new THREE.Group(), dr = new THREE.Group(); { const q = new Builder(); q.rod([0, -0.6, 0], [0, 1.3, 0], 0.13, 0xc42b24, 10).box(0, -0.6, 0, 0.6, 0.3, 0.6, HL); st0.add(sietka(q)); const e = new Builder(); e.box(1.35, 0, 0, 2.7, 0.2, 0.16, 0xc42b24).rod([0.2, -0.3, 0], [1.4, -0.08, 0], 0.05, 0xb9bec2, 7); r1.add(sietka(e)); const f = new Builder(); f.box(1.2, 0, 0, 2.4, 0.15, 0.13, 0xc42b24).rod([0.1, 0.22, 0], [1.1, 0.1, 0], 0.04, 0xb9bec2, 7); r2.add(sietka(f)); const g = new Builder(); g.rod([0, 0, 0], [0, -0.3, 0], 0.05, HL, 7).box(0, -0.35, 0, 0.3, 0.12, 0.2, HL); for (const s of [-1, 1]) g.rod([0, -0.4, s * 0.1], [0, -0.62, s * 0.3], 0.035, HL, 6).rod([0, -0.62, s * 0.3], [0, -0.85, s * 0.1], 0.035, HL, 6); dr.add(sietka(g)); }
    dr.rotation.order = 'ZYX'; r1.position.y = 1.3; r2.position.x = 2.7; dr.position.x = 2.4; st0.add(r1); r1.add(r2); r2.add(dr); const nk = new Builder(); kmen(nk, 0, -0.72, 0, 5, 0.18); const klad = sietka(nk); dr.add(klad); const sp = L(3.45, -4.6); st0.position.set(sp.x, au.position.y + 1.9, sp.z); G.add(st0); scene.add(G);
    // traktor ťahá za sebou kmene
    const tr = new THREE.Group(), tk = new Builder(); for (let i = 0; i < 3; i++) kmen(tk, (i - 1) * 0.36, 0.42 - Math.abs(i - 1) * 0.12, 5.6, 6.5, 0.17, Math.PI / 2); tk.rod([0, 0.8, 1.9], [0, 0.55, 2.6], 0.03, HL, 5); const vlec = sietka(tk); tr.add(sietka(zafarbene(12, 0xb8641c)), vlec); scene.add(tr);
    const novy = (d, n, u, w, k) => { const c = new Clen({ scene, ces }, mat, { hore: 0xd8641a, dole: 0x2f3a2c, ciapka: 0, uniforma: 0, vlasy: 0x4a3020 }, { doplnky: d, nastroj: n }), [x, z] = this.W(o, u, w); c.na(x, z, Y(u, w)); const [X, Z] = this.W(o, ...k); c.a = Math.atan2(-(X - x), -(Z - z)); c.a0 = c.a; return c; }; const C = [novy(prilba, pila, -5.2, 3.75, [-5.2, 4.6]), novy(prilba, null, 5.2, -1.6, [2.9, -4.6])]; this.A = { o, G, st, tr, vlec, C, st0, r1, r2, dr, klad, pk: this.W(o, -5.2, 4.55), pz: Y(-5.2, 4.55) };
  }
  krok(dt, cam) {
    this.T += dt; if ((this.tH -= dt) <= 0) { this.tH = 1.7; this.hladaj(); } const A = this.A; if (!A) return; const { land } = this.h, T = this.h.cas(), { o } = A;
    // ruka: zoberie kmeň z kopy, otočí sa a položí ho na auto
    { const P = 17, t = (T + nah(o.id, 7) * P) % P, s = (a, b) => { const k = Math.max(0, Math.min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); }, ot = s(4, 8) - s(12, 16), dole = Math.max(1 - Math.abs(t - 2) / 2, 1 - Math.abs(t - 10) / 2, 0); A.st0.rotation.y = Math.PI * (0.62 + ot * 0.39); const d = dole * dole * (3 - 2 * dole); A.r1.rotation.z = 0.55 - 0.42 * d; A.r2.rotation.z = -1.0 - 0.1 * d + (ot > 0.5 ? 0.25 : 0); A.dr.rotation.z = -(A.r1.rotation.z + A.r2.rotation.z); A.dr.rotation.y = -A.st0.rotation.y; A.klad.visible = t > 2 && t < 10; }
    // traktor tam a späť: do lesa prázdny, z lesa s kmeňmi
    { const L = 26, v = 1.5, dl = 9 + L, P = 2 * dl / v + 16, t = (T + nah(o.id, 8) * P) % P, h = dl / v, tam = t < h, sm = tam ? -1 : t < h + 8 ? -1 : 1, k = tam ? t / h : t < h + 8 ? 1 : t < 2 * h + 8 ? 1 - (t - h - 8) / h : 0, u = 8 - k * dl, [x, z] = this.W(o, u, 1.9 + 0.0 * u), [X, Z] = this.W(o, u + sm, 1.9), y = land.y(x, z, null), ya = land.y(...this.W(o, u + sm * 1.4, 1.9), y ?? 0), yb = land.y(...this.W(o, u - sm * 1.4, 1.9), y ?? 0); A.tr.visible = y !== null; if (y !== null) { const a = Math.atan2(-(X - x), -(Z - z)); let e = a - (A.ta ?? a); e = Math.atan2(Math.sin(e), Math.cos(e)); A.ta = (A.ta ?? a) + e * Math.min(1, dt * 1.1); A.tr.position.set(x, (ya + yb) / 2 - 0.02, z); A.tr.rotation.set(Math.atan2(ya - yb, 2.8), A.ta, 0, 'YXZ'); A.vlec.visible = !tam && t > h + 4 && t < 2 * h + 13; } }
    const [p, m] = A.C, pil = (T * 0.09 + nah(o.id, 11)) % 1 < 0.7; p.zrus().cakaj(1, pil ? 'pili' : 'volny', p.a0); m.zrus().cakaj(1, (T * 0.13) % 1 < 0.35 ? 'ukazuje' : 'volny', m.a0); for (const c of A.C) c.krok(dt, this.T); if (pil && cam && Math.hypot(cam.x - A.pk[0], cam.z - A.pk[1]) < 130) efekty(this.h.scene).daj('biely', [A.pk[0], A.pz + 0.3, A.pk[1]], [0, 0.3, 0], 3 * dt, 0.3, 0.1);
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { pila, prilba };
