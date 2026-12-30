// Farmy proti nákaze v krajine (includes/farmy.php). Budovy dvora sú skutočné z mapy, tu sú len veci okolo nich: brána, ohrada, tabule, dezinfekcia, ľudia, kravy.
// Každý hráč vidí stav podľa seba: 0 na predaj, 1 v nákaze (zatvorené, prázdny výbeh, veterinári), 2 zachránená (otvorené, kravy s teľatami, gazda, traktor, svetlo).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { textMat } from './world.js';
import { lampy } from './svetla.js';
import { Clen } from './clen.js';
import { spolu } from './odev.js';
import { strojePole, zafarbene } from './na-poli.js';
import { efekty } from './efekty.js';

/** miesta v metroch od stredu dvora: x v smere trate, z od trate preč; u = smer trate v stupňoch, brana.s -1 = dvor je na strane menšieho x */
export const FARMY = {
  agat: { n: 'Agátový dvor', lo: 178534400, la: 478066100, u: 22.5, brana: { x: -103, z: 9 }, ohrada: [-97, -30, -78, 1], tabula: [-87.5, -32.5], rohoz: [-97, 9], auto: [-88, 15, 0.2], traktor: [-66, 14.5, 1.9], gazda: [-79.5, -32.6], kravy: [[-91, -22], [-85, -16], [-90, -10], [-84, -7], [-87, -24]], telata: [[-88, -14], [-86, -19], [-89, -8]], lampy: [[-75.2, -28], [-75.2, 3], [-45, 4.6]] },
  topol: { n: 'Topoľový majer', lo: 186468500, la: 479526800, u: 100, brana: { x: 50, z: 30.5, s: -1 }, ohrada: [32, -20, 54, 8], tabula: [43, -25.5], rohoz: [44, 30.5], auto: [29, 31.5, 0.2], traktor: [16, 30, 1.9], gazda: [50, -25.6], kravy: [[37, -13], [43, -8], [49, -14], [38, -2], [48, -3]], telata: [[41, -14], [46, -10], [36, -7]], lampy: [[31, 9.5], [55, 9.5], [40, 25]] },
  cer: { n: 'Cerový dvor', lo: 199300000, la: 482360000, u: 46, brana: { x: 21, z: 31, s: -1 }, ohrada: [-14, 38, 12, 60], tabula: [-8, -1.5], rohoz: [14, 31.5], auto: [-7, 16, 0.3], traktor: [-14, 18, 1.9], gazda: [0, -1.6], kravy: [[-9, 44], [-2, 48], [6, 43], [-7, 54], [5, 55]], telata: [[-4, 43], [2, 51], [-10, 49]], lampy: [[-15, 36.5], [13, 36.5], [-14, 14]] },
};
const VIDNO = 1300, LUDIA = 260, DREVO = 0x7a5b3c, KOV = 0x8d9396, BIELA = 0xf2f3f1, CERV = 0xc4231d, ZLTA = 0xf0c419, MAT = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), SVIETI = new THREE.MeshBasicMaterial({ color: 0xffa11a, fog: false });

// ---------------------------------------------------------------- tvary (y = výška zeme v bode)
/** ohrada z dvoch drevených žrdí okolo obdĺžnika [x0, z0, x1, z1]; paska = s výstražnou páskou */
export function ohrada(b, [x0, z0, x1, z1], y, paska) {
  const R = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]; R.forEach((A, i) => {
    const B = R[(i + 1) % 4], n = Math.round(Math.hypot(B[0] - A[0], B[1] - A[1]) / 3), P = (k) => { const X = A[0] + (B[0] - A[0]) * k / n, Z = A[1] + (B[1] - A[1]) * k / n; return [X, y(X, Z), Z]; };
    for (let k = 0; k < n; k++) { const p = P(k), q = P(k + 1); b.rod([p[0], p[1] - 0.3, p[2]], [p[0], p[1] + 1.25, p[2]], 0.07, DREVO, 7); for (const h of [0.6, 1.08]) b.rod([p[0], p[1] + h, p[2]], [q[0], q[1] + h, q[2]], 0.045, 0x8f6d49, 6); if (paska) pas(b, [p[0], p[1] + 1.2, p[2]], [q[0], q[1] + 1.2, q[2]]); }
  });
}
/** červeno-biela páska, medzi stĺpikmi trochu ovisnutá */
function pas(b, A, B) { const n = 8, P = (i) => { const k = i / n; return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k - Math.sin(k * Math.PI) * 0.09, A[2] + (B[2] - A[2]) * k]; }; for (let i = 0; i < n; i++) { const p = P(i), q = P(i + 1); b.quad([p[0], p[1] - 0.04, p[2]], [q[0], q[1] - 0.04, q[2]], [q[0], q[1] + 0.04, q[2]], [p[0], p[1] + 0.04, p[2]], i % 2 ? BIELA : CERV); } }
/** dvojkrídlová brána cez cestu, ktorá ide pozdĺž x; o = otvorenie 0 až 1 */
export function brana(b, { x, z, s: d = 1 }, y, o, paska) {
  const s = 3.1, h = y(x, z); for (const e of [-1, 1]) {
    const Z = z + e * s, Y = y(x, Z); b.box(x, Y + 0.85, Z, 0.16, 1.9, 0.16, 0x4d5558).box(x, Y + 1.83, Z, 0.22, 0.06, 0.22, 0x3a4042); const a = o * 1.45, dx = d * Math.sin(a), dz = -e * Math.cos(a), K = (r, v) => [x + dx * r, h + v, Z + dz * r]; // krídlo sa otvára do dvora, d = na ktorej strane x dvor je
    for (const v of [0.18, 1.55]) b.rod(K(0.1, v), K(s - 0.06, v), 0.03, KOV, 7); for (let r = 0.1; r < s; r += 0.246) b.rod(K(r, 0.18), K(r, 1.55), r < 0.2 || r > 2.9 ? 0.03 : 0.014, KOV, 6); b.rod(K(0.1, 0.18), K(s - 0.06, 1.55), 0.018, KOV, 6);
  }
  if (paska) for (const v of [0.75, 1.25]) pas(b, [x - 0.12, h + v, z - s], [x - 0.12, h + v, z + s]);
}
/** dezinfekčná rohož s penou a rám s tryskami cez cestu, vedľa nádrž */
export function dezinfekcia(b, [x, z], y) {
  const h = y(x, z); b.box(x, h + 0.05, z, 5, 0.1, 4.4, 0x2f5a4a).box(x, h + 0.105, z, 4.7, 0.02, 4.1, 0x8fb0a4); for (let i = 0; i < 26; i++) { const p = Math.sin(i * 12.9) * 0.5, q = Math.sin(i * 78.2) * 0.5; b.box(x + p * 4.4, h + 0.12, z + q * 3.8, 0.35, 0.02, 0.28, 0xdfe8e4, i); }
  for (const e of [-1, 1]) { const Z = z + e * 2.75; b.rod([x, h - 0.2, Z], [x, h + 4.4, Z], 0.06, 0x2b6cab, 10); for (let v = 0.6; v < 4.2; v += 0.7) b.rod([x, h + v, Z], [x, h + v, Z - e * 0.2], 0.03, ZLTA, 7); } b.rod([x, h + 4.4, z - 2.75], [x, h + 4.4, z + 2.75], 0.06, 0x2b6cab, 10); for (let q = -2; q <= 2; q++) b.rod([x, h + 4.4, z + q], [x, h + 4.2, z + q], 0.03, ZLTA, 7);
  const Z = z + 4.6, H = y(x, Z); b.box(x, H + 0.62, Z, 1.1, 1, 1.2, 0xdfe6e8).box(x, H + 0.08, Z, 1.2, 0.14, 1.3, DREVO); for (const X of [-0.56, 0, 0.56]) for (const e of [-1, 1]) b.box(x + X, H + 0.62, Z + e * 0.62, 0.04, 1.04, 0.04, KOV); for (const v of [0.35, 0.7, 1.1]) for (const e of [-1, 1]) b.box(x, H + v, Z + e * 0.63, 1.16, 0.04, 0.03, KOV); b.rod([x, H + 1.12, Z], [x, H + 1.2, Z], 0.2, 0x26282b, 12).rod([x, H + 0.2, Z - 0.6], [x, h + 0.2, z + 2.75], 0.03, 0x1b1d1f, 7);
}
/** jasle so senom a napájadlo */
export function jasle(b, x, z, y) { const h = y(x, z); for (const e of [-1, 1]) { b.box(x, h + 0.62, z + e * 0.55, 3, 0.08, 0.08, DREVO).box(x, h + 1.15, z + e * 0.75, 3, 0.08, 0.08, DREVO); for (const X of [-1.45, 1.45]) b.box(x + X, h + 0.55, z + e * 0.55, 0.1, 1.2, 0.1, DREVO); for (let X = -1.3; X < 1.4; X += 0.32) b.rod([x + X, h + 0.62, z + e * 0.45], [x + X, h + 1.15, z + e * 0.75], 0.02, DREVO, 5); } b.box(x, h + 0.92, z, 2.8, 0.5, 1, 0xb79a4c).box(x + 0.2, h + 1.2, z, 2.2, 0.18, 0.7, 0xc9ad5c, 0.1); b.box(x + 4, h + 0.35, z, 2.4, 0.6, 0.8, KOV).box(x + 4, h + 0.62, z, 2.2, 0.08, 0.6, 0x3d5a68); }

/** celý oblek veterinára: biela kombinéza s kapucňou, respirátor, rukavice */
export const OBLEK = { hore: 0xf1f4f5, dole: 0xf1f4f5, ciapka: 0, uniforma: 0 };
export const kapucna = Object.assign((b) => { b.geo(new THREE.SphereGeometry(0.135, 14, 10, 0, 6.3, 0, 2.1), 0xf1f4f5, new THREE.Matrix4().setPosition(0, 1.63, 0.022)); b.box(0, 1.655, -0.115, 0.17, 0.05, 0.03, 0x24313a).box(0, 1.575, -0.12, 0.1, 0.08, 0.06, 0xdfe4e6); }, { o: { schov: 1 } });
/** postrekovač: nádržka na chrbte a dýza v ruke */
export const nadrzka = (b) => b.box(0, 1.22, 0.23, 0.32, 0.44, 0.17, 0x2b6cab).box(0, 1.46, 0.23, 0.1, 0.04, 0.1, 0x16181a);
export const dyza = (b) => b.rod([0.02, -0.52, 0.02], [0.02, -0.72, -0.62], 0.014, ZLTA, 7).rod([0.02, -0.72, -0.62], [0.02, -0.75, -0.68], 0.024, 0x1a1c1e, 7);
const GAZDA = { hore: 0x3f5a78, dole: 0x3a3f35, ciapka: 0x5a4a34, uniforma: 0 };

export class Farmy {
  /** h = { scene, net, land, ces, zvierata, zem(x, z), noc() 0 až 1, vlak() → [{ x, z, v }] } */
  constructor(h) { this.h = h; this.D = {}; this.M = new Map(); this.t = this.T = 0; }
  /** stav fariem hráča: { agat: 1 nákaza | 2 zachránená } */
  nastav(D) { this.D = D || {}; this.t = 0; for (const k of [...this.M.keys()]) this.zrus(k); }
  zrus(k) { const q = this.M.get(k); if (!q) return; for (const c of q.C) c.zahod(); this.h.scene.remove(q.G); q.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.userData.tab) { o.material.map.dispose(); o.material.dispose(); } }); this.h.zvierata.farma = null; this.M.delete(k); }
  krok(dt, c) {
    const { net, noc } = this.h; this.T += dt; if (!net.raw) return; if (performance.now() - this.t > 1000) { this.t = performance.now(); if (this.gen !== net.gen) { this.gen = net.gen; for (const k of [...this.M.keys()]) this.zrus(k); } for (const [k, F] of Object.entries(FARMY)) { const x = net.X(F.lo), z = net.Z(F.la), d = Math.hypot(x - c.x, z - c.z); if (d < VIDNO) this.postav(k, F, x, z); else this.zrus(k); } }
    for (const q of this.M.values()) {
      const n = noc() > 0.35; for (const m of q.maj) m.visible = n && (this.T * 1.4 + m.position.x) % 1 < 0.5; const d = Math.hypot(q.sx - c.x, q.sz - c.z), bl = d < LUDIA; if (bl && !q.C.length) this.ludia(q); else if (!bl && q.C.length) { for (const o of q.C) o.zahod(); q.C = []; }
      for (const o of q.C) { o.krok(dt, this.T); if (o.striek && d < 160 && o.pt > 1 && (this.T + o.f) % 4 < 2.4) efekty(this.h.scene).daj('voda', [o.x - Math.sin(o.a) * 0.95, o.y + 0.75, o.z - Math.cos(o.a) * 0.95], [-Math.sin(o.a) * 1.6, -0.3, -Math.cos(o.a) * 1.6], 26 * dt, 0.35); if (o.gazda) { const V = this.h.vlak().some((v) => Math.abs(v.v) > 1 && Math.hypot(v.x - o.x, v.z - o.z) < 130); if (o.volny || (V && o.akt !== 'mava')) { o.zrus(); o.cakaj(V ? 4 : 3, V ? 'mava' : 'volny', q.kTrati); } } }
    }
  }
  postav(k, F, x, z) {
    const s = this.D[k] || 0, a = F.u * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), W = (X, Z) => [x + X * co - Z * si, z + X * si + Z * co], H = new Map(); let nic = false;
    const y = (X, Z) => { const g = Math.round(X * 2) + ',' + Math.round(Z * 2); let v = H.get(g); if (v === undefined) { v = this.h.zem(...W(X, Z)); H.set(g, v ?? null); } if (v === null || v === undefined) { nic = true; return 0; } return v; };
    const [x0, z0, x1, z1] = F.ohrada, vz = [[x0, z0], [x1, z0], [x1, z1], [x0, z1], [F.brana.x, F.brana.z], F.rohoz, F.tabula].map(([X, Z]) => Math.round(y(X, Z) * 20)).join(); if (nic) return; const q0 = this.M.get(k); if (q0 && q0.kluc === vz) return; if (q0) this.zrus(k); // terén sa spresňuje postupne
    const G = new THREE.Group(), b = new Builder(), maj = [], T = (t, X, Z, v, w, h, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), textMat(t, { w: 1024, h: Math.round(1024 * h / w), ...o })); m.position.set(X, y(X, Z) + v, Z - 0.055); m.rotation.y = Math.PI; m.userData.tab = 1; G.add(m); }, svetlo = (X, Z, v) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 7), SVIETI); m.position.set(X, y(X, Z) + v, Z); maj.push(m); G.add(m); b.box(X, y(X, Z) + v - 0.17, Z, 0.16, 0.1, 0.16, 0x1b1d1f); };
    ohrada(b, F.ohrada, y, s === 1); brana(b, F.brana, y, s === 2 ? 1 : 0, s === 1);
    { const [X, Z] = F.tabula, h = y(X, Z); for (const e of [-2.6, 2.6]) b.box(X + e, h + 1.6, Z, 0.12, 3.4, 0.12, DREVO); b.box(X, h + 2.55, Z, 5.6, 1.5, 0.08, 0x3a4a3c); T(F.n, X, Z, 2.88, 5.4, 0.72, { bg: '#2c4a34', fg: '#f4efdc', frame: false }); T(['Farma na predaj', 'Nákaza! Zákaz vstupu', 'Zdravý chov'][s], X, Z, 2.18, 5.4, 0.56, s === 1 ? { bg: '#f0c419', fg: '#1b1b1b' } : { bg: s ? '#e9f2e2' : '#f4efdc', fg: '#23402c', frame: false }); }
    if (s === 1) { dezinfekcia(b, F.rohoz, y); const g = zafarbene(2, 0xeef1f2), v = new THREE.Mesh(g, MAT), [X, Z, r] = F.auto; v.position.set(X, y(X, Z), Z); v.rotation.y = r + Math.PI / 2; v.castShadow = true; G.add(v); svetlo(F.brana.x, F.brana.z - 3.1, 2.05); svetlo(F.brana.x, F.brana.z + 3.1, 2.05); svetlo(F.tabula[0] - 2.6, F.tabula[1], 3.5); svetlo(F.tabula[0] + 2.6, F.tabula[1], 3.5); }
    if (s === 2) { jasle(b, (x0 + x1) / 2 - 2, z1 - 3.4, y); const t = strojePole().traktor, [X, Z, r] = F.traktor; t.position.set(X, y(X, Z), Z); t.rotation.y = r; G.add(t); for (const [X2, Z2] of F.lampy) { const h = y(X2, Z2); b.rod([X2, h - 0.3, Z2], [X2, h + 5.2, Z2], 0.06, 0x6a7073, 8).box(X2, h + 5.22, Z2, 0.5, 0.1, 0.24, 0x3a3f42); } const L = F.lampy.map(([X2, Z2]) => { const h = (i, j) => [X2 + i * 9, y(X2 + i * 9, Z2 + j * 9) + 0.14, Z2 + j * 9]; return [X2, y(X2, Z2) + 5.1, Z2, [h(-1, -1), h(1, -1), h(1, 1), h(-1, 1)]]; }); G.add(lampy(L)); }
    if (nic) return; const o = new THREE.Mesh(b.build(), MAT); o.castShadow = o.receiveShadow = true; G.add(o); G.position.set(x, 0, z); G.rotation.y = -a; this.h.scene.add(G); const [sx, sz] = W(...F.tabula); this.M.set(k, { G, C: [], maj, kluc: vz, s, F, W, sx, sz, kTrati: -a });
    if (s === 2) { const { zvierata: Z } = this.h; Z.farma = [...F.kravy.map((p, i) => [p, 1.0 + i % 3 * 0.03, i]), ...F.telata.map((p, i) => [p, 0.58 + i * 0.04, i + 20])].map(([p, m, i]) => Z.kus('krava', 7100 + i * 37, ...W(...p), 0, m)); }
  }
  ludia(q) {
    const { scene, ces } = this.h, { F, W } = q, daj = (o, d, X, Z) => { const c = new Clen({ scene, ces }, MAT, o, d); c.na(...W(X, Z)); q.C.push(c); return c; }, [X, Z] = F.rohoz, smer = (x, z, u, v) => { const [a, b] = W(x, z), [c, d] = W(u, v); return Math.atan2(a - c, b - d); };
    if (q.s === 1) { for (const [x, z] of [[X - 0.8, Z - 3.6], [X + 1.4, Z + 3.4]]) { const c = daj(OBLEK, { doplnky: spolu(kapucna, nadrzka), nastroj: dyza }, x, z); c.striek = 1; c.cakaj(1e9, 'hadica', smer(x, z, X, Z)); c.a = c.U[0].a; } const c = daj(OBLEK, { doplnky: kapucna }, F.brana.x + 1.6, F.brana.z - 4); c.cakaj(1e9, 'zapisuje', smer(F.brana.x + 1.6, F.brana.z - 4, F.brana.x - 4, F.brana.z)); c.a = c.U[0].a; }
    if (q.s === 2) { const c = daj(GAZDA, {}, ...F.gazda); c.gazda = 1; c.a = q.kTrati; }
  }
}
/** ukážky do administrácie */
export const ukazka = (co) => { const b = new Builder(), y = () => 0; if (co === 'brana') { brana(b, { x: 0, z: 0 }, y, 0, 1); } else if (co === 'dez') dezinfekcia(b, [0, 0], y); else { ohrada(b, [-6, -4, 6, 4], y, 0); jasle(b, -2, 0, y); } return b.build(); };
