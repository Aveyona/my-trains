// Výletná loď na Liptovskej Mare: biely katamarán s modrou palubou, kormidlovňou vpredu a plachtovou strechou nad lavicami vzadu.
// Predloha je skutočná vyhliadková loď z Liptovskej Mary. Rozmery nie sú zverejnené, 17 × 4,8 m je odhad z fotografií. Skutočný názov, logo ani reklamy na lodi nie sú.
// Súradnice lode: x vpravo, y nad hladinou, z dozadu (prova je −z).
import * as THREE from 'three';
import { Builder } from './build.js';
import { VIETOR } from './dym.js';
import { textMat } from './world.js';
import { Ludia } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';

export const PALUBA = 1.05, SIR = 2.4, PROVA = -7.6, KORMA = 8.4;
const BIELA = 0xf1f2ee, MODRA = 0x2f63ba, CERVENA = 0x7a1c1c, KOV = 0xd9dcdc, DREVO = 0x8a5a32, ORANZ = 0xf0641e, PLACHTA = 0x3068c4;
/** kormidlovňa a WC, cez ktoré sa neprejde: [x0, x1, z0, z1] */
const KAB = [-1.15, 1.15, -3.7, -1.5], WC = [-2.25, -0.95, 6.5, 8.1];
const RADY = [0.2, 1.45, 2.7, 3.95, 5.2], BRANA = -0.85; // lavice a miesto, kde sa nastupuje (pravý bok)
export { BRANA };
/** miesta na sedenie: [x, z, natočenie] */
export const SEDADLA = [...RADY.flatMap((z) => [-1.9, -1.2, 1.2, 1.9].map((x) => [x, z, 0])), ...[1.2, 1.9].map((x) => [x, 7.6, 0]), ...[-0.75, 0, 0.75].map((x) => [x, -4.1, 0])];
const LUDIA = [0, 1, 5, 6, 7, 10, 13, 16, 17, 20]; // obsadené miesta počas dňa
export const OBSADENE = new Set(LUDIA);
const v = (x, z, [a, b, c, d], m) => x > a - m && x < b + m && z > c - m && z < d + m;
/** dá sa na palube stáť v bode x, z? */
export const volno = (x, z) => { if (Math.abs(x) > SIR - 0.32 || z < PROVA + 0.4 || z > KORMA - 0.35 || v(x, z, KAB, 0.2) || v(x, z, WC, 0.2)) return false; for (const r of RADY) if (Math.abs(x) > 0.62 && z > r - 0.32 && z < r + 0.42) return false; return !(Math.abs(x) > 0.62 && x > 0 && z > 7.25) && !(Math.abs(x) < 1.2 && z > -4.45 && z < -3.7); };

/** trup s = −1 ľavý, 1 pravý: pásy farieb od kýlu po palubu, vpredu zahrotený */
function trup(b, s) {
  const Y = [[-0.6, CERVENA, 0.25], [0.04, BIELA, 0.92], [0.42, MODRA, 1], [0.56, BIELA, 1], [0.93, BIELA, 1]], N = 12, x0 = s * 1.72, bod = (i, k) => { const u = i / N, y = Y[k][0], zp = -8.5 + (0.95 - y) * 0.75, z = 8.4 + (zp - 8.4) * u, w = 0.62 * Y[k][2] * (u < 0.62 ? 1 : Math.sqrt(Math.max(0, 1 - ((u - 0.62) / 0.38) ** 2))) + 0.012; return [y, z, w]; };
  for (let k = 0; k < 4; k++) for (let i = 0; i < N; i++) { const [y0, z0, w0] = bod(i, k), [, z1, w1] = bod(i + 1, k), [y1, z2, w2] = bod(i, k + 1), [, z3, w3] = bod(i + 1, k + 1), c = Y[k][1]; b.quad([x0 + w0, y0, z0], [x0 + w1, y0, z1], [x0 + w3, y1, z3], [x0 + w2, y1, z2], c); b.quad([x0 - w1, y0, z1], [x0 - w0, y0, z0], [x0 - w2, y1, z2], [x0 - w3, y1, z3], c); }
  for (let k = 0; k < 4; k++) { const [y0, z0, w0] = bod(0, k), [y1, z1, w1] = bod(0, k + 1); b.quad([x0 - w0, y0, z0], [x0 + w0, y0, z0], [x0 + w1, y1, z1], [x0 - w1, y1, z1], Y[k][1]); }
  for (let i = 0; i < N; i++) { const [y, z0, w0] = bod(i, 4), [, z1, w1] = bod(i + 1, 4); b.quad([x0 - w0, y, z0], [x0 + w0, y, z0], [x0 + w1, y, z1], [x0 - w1, y, z1], MODRA); }
}
/** zábradlie medzi bodmi [x, z] */
function zabradlie(b, L) { for (let i = 1; i < L.length; i++) { const [a, c] = L[i - 1], [d, e] = L[i], l = Math.hypot(d - a, e - c), n = Math.max(1, Math.round(l / 1.2)); for (const y of [0.35, 0.62, 1.02]) b.rod([a, PALUBA + y, c], [d, PALUBA + y, e], y > 1 ? 0.028 : 0.014, BIELA, 6); for (let k = 0; k <= n; k++) { const x = a + (d - a) * k / n, z = c + (e - c) * k / n; b.rod([x, PALUBA, z], [x, PALUBA + 1.02, z], 0.022, BIELA, 6); } } }
const koleso = (b, x, y, z, ry) => { const m = new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z); for (let i = 0; i < 4; i++) b.geo(new THREE.TorusGeometry(0.29, 0.062, 7, 6, Math.PI / 2 * 0.7).rotateZ(i * Math.PI / 2), ORANZ, m).geo(new THREE.TorusGeometry(0.29, 0.064, 7, 3, Math.PI / 2 * 0.3).rotateZ((i + 0.7) * Math.PI / 2), BIELA, m); };

function telo() {
  const b = new Builder(), P = PALUBA; trup(b, -1); trup(b, 1); b.box(0, 0.84, 0.4, 4.8, 0.14, 16, BIELA); b.box(0, 0.98, 0.4, 4.86, 0.14, 16.04, MODRA); b.box(0, 1.052, 0.4, 4.5, 0.012, 15.7, 0x5b84b8); b.box(0, 0.5, 3, 2.3, 0.5, 0.2, BIELA); b.box(0, 0.5, -3, 2.3, 0.5, 0.2, BIELA);
  // zábradlie; vpravo je pri kormidlovni brána, vpredu v strede zdvihnutá lávka
  zabradlie(b, [[-0.55, PROVA + 0.1], [-2.3, PROVA + 0.1], [-2.3, -1.3]]); zabradlie(b, [[0.55, PROVA + 0.1], [2.3, PROVA + 0.1], [2.3, -1.4]]); zabradlie(b, [[-2.3, KORMA - 0.1], [2.3, KORMA - 0.1]]);
  b.box(0, P + 0.62, PROVA + 0.08, 0.96, 1.24, 0.09, DREVO); for (const s of [-1, 1]) b.rod([s * 0.5, P, PROVA + 0.02], [s * 0.5, P + 1.3, PROVA + 0.02], 0.03, KOV, 6); for (let i = 0; i < 4; i++) b.box(0, P + 0.2 + i * 0.3, PROVA + 0.02, 0.96, 0.04, 0.06, 0x5e3c20);
  // plné biele boky pod strechou
  for (const s of [-1, 1]) { const a = s > 0 ? -0.35 : -1.2; b.box(s * 2.34, P + 0.36, (a + 8.3) / 2, 0.05, 0.72, 8.3 - a, BIELA); b.box(s * 2.345, P + 0.76, (a + 8.3) / 2, 0.075, 0.05, 8.3 - a, MODRA); b.rod([s * 2.34, P + 1.02, a], [s * 2.34, P + 1.02, 8.3], 0.024, KOV, 6); }
  // kormidlovňa
  const [x0, x1, z0, z1] = KAB, w = x1 - x0, h = z1 - z0, zc = (z0 + z1) / 2; for (const x of [x0, x1]) b.box(x, P + 0.45, zc, 0.06, 0.9, h, MODRA); for (const z of [z0, z1]) b.box(0, P + 0.45, z, w, 0.9, 0.06, MODRA); for (const x of [x0, x1]) for (const z of [z0, zc, z1]) b.box(x, P + 1.32, z, 0.09, 0.9, 0.09, BIELA); b.box(0, P + 1.32, z0, 0.07, 0.9, 0.07, BIELA);
  for (const x of [x0, x1]) b.box(x, P + 1.93, zc, 0.08, 0.36, h + 0.08, BIELA); for (const z of [z0, z1]) b.box(0, P + 1.93, z, w, 0.36, 0.08, BIELA); b.box(0, P + 2.15, zc, w + 0.5, 0.09, h + 0.6, BIELA); b.box(0, P + 2.21, zc, w + 0.3, 0.05, h + 0.4, 0xdfe2de);
  b.box(0, P + 0.72, z0 + 0.32, w - 0.2, 0.3, 0.42, 0x3a3f45); b.geo(new THREE.TorusGeometry(0.24, 0.022, 6, 16), 0x22262a, new THREE.Matrix4().makeRotationX(-0.4).setPosition(0, P + 1.02, z0 + 0.6)); b.rod([0, P + 0.8, z0 + 0.4], [0, P + 1.02, z0 + 0.6], 0.025, KOV, 6);
  // stožiar so žltým kosoštvorcom, svetlomet, anténa
  b.rod([0, P + 2.2, zc], [0, P + 4.1, zc], 0.035, BIELA, 8); b.rod([-0.42, P + 3.15, zc], [0.42, P + 3.15, zc], 0.018, BIELA, 6); b.geo(new THREE.ConeGeometry(0.26, 0.3, 14), 0xf4d21c, new THREE.Matrix4().makeTranslation(0, P + 3.72, zc)); b.geo(new THREE.ConeGeometry(0.26, 0.3, 14).rotateX(Math.PI), 0xf4d21c, new THREE.Matrix4().makeTranslation(0, P + 3.42, zc));
  b.rod([-0.8, P + 2.2, z1 - 0.2], [-0.8, P + 3.7, z1 - 0.2], 0.01, 0x30343a, 5); b.rod([0.62, P + 2.2, z0 + 0.1], [0.62, P + 2.42, z0 + 0.1], 0.03, KOV, 6); b.geo(new THREE.CylinderGeometry(0.13, 0.1, 0.18, 12).rotateX(Math.PI / 2), 0x2c3036, new THREE.Matrix4().makeTranslation(0.62, P + 2.5, z0 + 0.1));
  // plachtová strecha na bielych stĺpikoch
  const S0 = -1.25, S1 = 8.3, sy = (x) => P + 2.42 - 0.24 * (x / 2.4) ** 2; for (const s of [-1, 1]) for (const z of [-1.15, 0.8, 2.7, 4.6, 6.45, 8.2]) b.rod([s * 2.3, P, z], [s * 2.3, sy(2.3), z], 0.03, BIELA, 8); for (let i = 0; i < 8; i++) { const a = -2.45 + i * 0.6125, c = a + 0.6125; b.quad([a, sy(a) + 0.03, S1], [c, sy(c) + 0.03, S1], [c, sy(c) + 0.03, S0], [a, sy(a) + 0.03, S0], PLACHTA); b.quad([a, sy(a), S0], [c, sy(c), S0], [c, sy(c), S1], [a, sy(a), S1], 0x3a6fc8); for (const z of [S0, S1]) { const q = [[a, sy(a) - 0.16, z], [c, sy(c) - 0.16, z], [c, sy(c) + 0.03, z], [a, sy(a) + 0.03, z]]; b.quad(...(z > 0 ? q : q.reverse()), PLACHTA); } } for (const s of [-1, 1]) b.box(s * 2.45, P + 2.08, (S0 + S1) / 2, 0.03, 0.26, S1 - S0, PLACHTA);
  for (const x of [-1.2, 1.2]) { b.geo(new THREE.CylinderGeometry(0.25, 0.25, 1.1, 14).rotateX(Math.PI / 2), 0xb3261e, new THREE.Matrix4().makeTranslation(x, P + 2.62, 6.9)); for (const z of [6.55, 7.25]) b.geo(new THREE.CylinderGeometry(0.256, 0.256, 0.06, 14).rotateX(Math.PI / 2), BIELA, new THREE.Matrix4().makeTranslation(x, P + 2.62, z)); }
  // lavice
  const lavica = (x, z, l) => { b.box(x, P + 0.43, z, l, 0.05, 0.42, DREVO); for (const y of [0.62, 0.78]) b.box(x, P + y, z + 0.25, l, 0.11, 0.035, DREVO); for (const s of [-1, 1]) { b.box(x + s * (l / 2 - 0.1), P + 0.2, z, 0.05, 0.4, 0.38, KOV); b.box(x + s * (l / 2 - 0.1), P + 0.62, z + 0.28, 0.05, 0.45, 0.04, KOV); } }; for (const z of RADY) for (const s of [-1, 1]) lavica(s * 1.55, z, 1.45); lavica(1.55, 7.6, 1.45); lavica(0, -4.1, 2.25);
  // WC
  { const [a, c, d, e] = WC; b.box((a + c) / 2, P + 1.02, (d + e) / 2, c - a, 2.04, e - d, 0xeceeea); b.box(c + 0.006, P + 0.96, (d + e) / 2, 0.03, 1.8, 0.72, 0xc9ced0); b.box(c + 0.03, P + 1, (d + e) / 2 + 0.28, 0.04, 0.04, 0.1, 0x555b60); }
  koleso(b, -2.38, P + 0.62, -5.6, Math.PI / 2); koleso(b, 2.38, P + 0.62, -5.6, Math.PI / 2); koleso(b, -1.6, P + 1.35, 6.45, 0); koleso(b, 0, P + 0.62, KORMA - 0.02, 0);
  // vlajka na prove, tyč; pacholatá a odrazníky z pneumatík na pravom boku
  b.rod([-0.75, P, PROVA + 0.1], [-0.75, P + 2.3, PROVA + 0.1], 0.02, BIELA, 6); for (const s of [-1, 1]) for (const z of [-6.6, 7.7]) { b.rod([s * 2.05, P, z], [s * 2.05, P + 0.22, z], 0.06, 0x33383c, 8); } for (const z of [-3, 0.6, 4.2]) b.geo(new THREE.TorusGeometry(0.2, 0.08, 6, 12).rotateY(Math.PI / 2), 0x1d1f21, new THREE.Matrix4().makeTranslation(2.46, 0.72, z));
  return b.build();
}
function vlajka() { const b = new Builder(); [[0xffffff, 0], [0x0b4ea2, 1], [0xee1c25, 2]].forEach(([c, i]) => b.box(0.34, PALUBA + 2.18 - i * 0.14, 0, 0.62, 0.14, 0.008, c)); b.box(0.24, PALUBA + 2.04, 0, 0.17, 0.2, 0.02, 0xffffff); b.box(0.24, PALUBA + 2.05, 0, 0.13, 0.17, 0.026, 0xee1c25); b.box(0.24, PALUBA + 2.05, 0, 0.022, 0.13, 0.032, 0xffffff); b.box(0.24, PALUBA + 2.075, 0, 0.07, 0.018, 0.032, 0xffffff); b.box(0.24, PALUBA + 2.045, 0, 0.09, 0.018, 0.032, 0xffffff); return b.build(); }
/** brázda za loďou, farba vrcholov má aj priehľadnosť */
function brazda() {
  const p = [], c = [], q = (x0, w0, z0, A, x1, w1, z1, B) => { // pás s mäkkými okrajmi: v strede najhustejší, na kraji priehľadný
    for (const s of [-1, 1]) for (const [x, z, k] of [[x0, z0, A], [x1, z1, B], [x0 + s * w0, z0, 0], [x0 + s * w0, z0, 0], [x1, z1, B], [x1 + s * w1, z1, 0]]) { p.push(x, 0, z); c.push(1, 1, 1, k); } }, N = 14;
  for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const z = (k) => -7 + k * 4.4, x = (k) => s * (1.72 + Math.max(0, k - 1) * 0.66), w = (k) => 0.5 + k * 0.24, A = (k) => 0.7 * (1 - k / N) ** 1.8; q(x(i), w(i), z(i), A(i), x(i + 1), w(i + 1), z(i + 1), A(i + 1)); }
  for (const s of [-1, 1]) for (let i = 0; i < N; i++) { const z = (k) => 8 + k * 2.4, w = (k) => 0.75 + k * 0.13, A = (k) => 1 * (1 - k / N) ** 1.6; q(s * 1.72 * (1 - i / N * 0.4), w(i), z(i), A(i), s * 1.72 * (1 - (i + 1) / N * 0.4), w(i + 1), z(i + 1), A(i + 1)); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 4)); return g;
}
function svetla() { const b = new Builder(), k = (x, y, z, c, r = 0.07) => b.geo(new THREE.SphereGeometry(r, 8, 6), c, new THREE.Matrix4().makeTranslation(x, y, z)); k(-1.3, PALUBA + 2.05, -3.6, 0xff2a1c); k(1.3, PALUBA + 2.05, -3.6, 0x1cff52); k(0, PALUBA + 4.14, -2.6, 0xffffff); k(0, PALUBA + 0.9, KORMA + 0.02, 0xffffff, 0.06); for (const z of [0.8, 2.7, 4.6, 6.4]) b.box(0, PALUBA + 2.36, z, 0.5, 0.04, 0.12, 0xffe2a8); return b.build(); }

export class LodModel {
  constructor(scene) {
    this.scene = scene; const G = (this.G = new THREE.Group()), L = (this.lod = new THREE.Group()), m = (this.m = new THREE.MeshLambertMaterial({ vertexColors: true })), t = new THREE.Mesh(telo(), m); t.castShadow = t.receiveShadow = true; L.add(t); G.add(L);
    const sk = new Builder(), [x0, x1, z0, z1] = KAB; for (const x of [x0, x1]) sk.box(x, PALUBA + 1.32, (z0 + z1) / 2, 0.02, 0.86, z1 - z0, 0x24435c); for (const z of [z0, z1]) sk.box(0, PALUBA + 1.32, z, x1 - x0, 0.86, 0.02, 0x24435c); L.add(new THREE.Mesh(sk.build(), new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false })));
    this.vl = new THREE.Mesh(vlajka(), m); this.vl.position.set(-0.75, 0, PROVA + 0.1); L.add(this.vl);
    const na = textMat('LIPTOVSKÁ MARA', { bg: '#f1f2ee', fg: '#1f4fa8', w: 720, h: 104, frame: false }), wc = textMat('WC', { bg: '#1f4fa8', fg: '#ffffff', w: 128, h: 128 }); for (const s of [-1, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 0.62), na); q.rotation.y = s * Math.PI / 2; q.position.set(s * 2.37, PALUBA + 0.36, 4); L.add(q); } { const q = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), wc); q.rotation.y = Math.PI / 2; q.position.set(WC[1] + 0.028, PALUBA + 1.55, 7.3); L.add(q); }
    this.sv = new THREE.Mesh(svetla(), new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); L.add(this.sv);
    this.br = new THREE.Mesh(brazda(), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.br.position.y = 0.16; G.add(this.br);
    const K = new Ludia(562); K.stoji(0, PALUBA, KAB[2] + 0.95, 0, { drzi: 0, uniforma: 0 }); this.kap = new THREE.Mesh(K.build(), HV); L.add(this.kap); const C = new Ludia(1975); for (const i of LUDIA) C.sedi(SEDADLA[i][0], PALUBA, SEDADLA[i][1], SEDADLA[i][2]); this.cest = new THREE.Mesh(C.build(), HV); L.add(this.cest); scene.add(G);
  }
  /** T = { x, y = hladina, z, a, v }, t = čas v sekundách, noc 0 až 1, den = na palube sú výletníci */
  daj(T, t, noc, den) {
    this.G.visible = true; this.G.position.set(T.x, T.y, T.z); this.G.rotation.y = T.a; const k = 0.4 + Math.min(1, T.v / 5) * 0.6; this.lod.position.y = Math.sin(t * 0.9) * 0.025 * k; this.lod.rotation.set(Math.sin(t * 0.7 + 1) * 0.004 * k, 0, Math.sin(t * 0.85) * 0.008 * k);
    { const W = VIETOR.value, c = Math.cos(T.a), s = Math.sin(T.a), ax = W.x * c - W.y * s, az = W.x * s + W.y * c + T.v; /* zdanlivý vietor: vietor sveta a jazda lode */ this.vl.rotation.y = (Math.hypot(ax, az) > 0.5 ? Math.atan2(-az, ax) : -0.7) + Math.sin(t * 3.1) * 0.16; } this.cest.visible = den; this.sv.visible = noc > 0.3; const r = Math.min(1, T.v / 5); this.br.visible = r > 0.03; this.br.material.opacity = r; this.br.material.color.setScalar(1 - 0.82 * noc); this.br.scale.set(1, 1, 0.45 + 0.55 * r);
  }
  skry() { this.G.visible = false; }
  uprac() { this.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
}

/** plávajúce mólo popri pravom boku lode a lávka na breh; d = dĺžka lávky v m, y = 0 je hladina */
export const MOLO = { x0: 2.75, x1: 5.15, z0: -6, z1: 6, y: 0.5 }, LAVKA = 1.6;
export function molo(d) {
  const b = new Builder(), { x0, x1, z0, z1, y } = MOLO, S = 0x9b8b72, xc = (x0 + x1) / 2; b.box(xc, y - 0.06, 0, x1 - x0, 0.12, z1 - z0, S); for (let z = z0 + 0.25; z < z1; z += 0.5) b.box(xc, y + 0.004, z, x1 - x0, 0.01, 0.03, 0x6f6250); for (const z of [-4.6, -1.5, 1.5, 4.6]) b.box(xc, 0.12, z, x1 - x0 - 0.2, 0.5, 1.2, 0x2f5f9a);
  b.box(x1 + d / 2, y - 0.06, 0, d, 0.12, LAVKA, S); for (let x = x1 + 0.4; x < x1 + d; x += 0.5) b.box(x, y + 0.004, 0, 0.03, 0.01, LAVKA, 0x6f6250); for (let x = x1 + 3; x < x1 + d - 1; x += 5) b.box(x, 0.12, 0, 1.2, 0.5, LAVKA + 0.3, 0x2f5f9a);
  const zab = (A) => { for (let i = 1; i < A.length; i++) { const [a, c] = A[i - 1], [e, f] = A[i], n = Math.max(1, Math.round(Math.hypot(e - a, f - c) / 2)); for (const h of [0.55, 1.05]) b.rod([a, y + h, c], [e, y + h, f], 0.026, 0xc9cdcf, 6); for (let k = 0; k <= n; k++) { const x = a + (e - a) * k / n, z = c + (f - c) * k / n; b.rod([x, y, z], [x, y + 1.05, z], 0.03, 0xc9cdcf, 6); } } }, s = LAVKA / 2; zab([[x0 + 0.1, z0 + 0.05], [x1 - 0.05, z0 + 0.05], [x1 - 0.05, -s], [x1 + d, -s]]); zab([[x0 + 0.1, z1 - 0.05], [x1 - 0.05, z1 - 0.05], [x1 - 0.05, s], [x1 + d, s]]);
  for (const z of [-5.2, 5.2]) { b.rod([x0 + 0.25, y, z], [x0 + 0.25, y + 0.25, z], 0.08, 0x33383c, 8); } for (const z of [z0 - 0.15, z1 + 0.15]) b.rod([x1 - 0.4, -3, z], [x1 - 0.4, 2.1, z], 0.1, 0x7c848a, 10);
  b.rod([x1 - 0.35, y, -2.2], [x1 - 0.35, y + 2.5, -2.2], 0.035, 0xc9cdcf, 6); b.rod([x1 - 0.35, y, -3.8], [x1 - 0.35, y + 2.5, -3.8], 0.035, 0xc9cdcf, 6); koleso(b, x1 - 0.1, y + 0.75, 2.6, Math.PI / 2); return b.build();
}
