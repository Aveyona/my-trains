// Vysielače a veže mobilných sietí celého Slovenska podľa OpenStreetMap (assets/vysielace.json, vytvára tools/vysielace.py).
// Tvary sú zjednodušené podľa druhu a výšky, rovnaké veže v okolí sa kreslia naraz. Veže od 40 m a televízne vysielače majú červené svetlá, nízke stožiare sú bez nich.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { vystrazne } from './vystrazne.js';

/** zvýšiť pri zmene údajov */ const VER = 2;
const CE = 0xb3202a, BI = 0xe6e4de, SI = 0x8d9395, TM = 0x555c60, CV = 0x8e1512, R4 = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
/** pásy: striedavo červená a biela, hore červená */ const pas = (y, H, n) => (Math.floor(Math.min(0.999, y / H) * n) % 2 ? BI : CE);
const lampa = (b, x, y, z) => b.box(x, y, z, 0.4, 0.45, 0.4, CV);
/** doskové antény mobilnej siete dookola */ const sektory = (b, y, r, n = 3, f = 0) => { for (let i = 0; i < n; i++) for (const e of [-0.35, 0.35]) { const a = f + i * 2 * Math.PI / n + e, x = Math.cos(a) * r, z = Math.sin(a) * r; b.rod([x * 0.5, y, z * 0.5], [x, y, z], 0.03, SI, 3).box(x, y, z, 0.16, 1.9, 0.3, BI, -a); } };
const tanier = (b, x, y, z, r, a) => { const s = Math.sin(a), c = Math.cos(a); b.rod([x, y, z], [x + s * 0.25, y, z + c * 0.25], r, BI, 10); };

/** 0: štíhly stožiar mobilnej siete – oceľová rúra alebo úzka priehradovina, pri päte skrinka a plot */
function stoziar(b, H, v) {
  if (v & 1) { const s = (y) => 0.85 - 0.5 * y / H, n = Math.round(H / 2.2); for (let k = 0; k < n; k++) { const a = H * k / n, c = H * (k + 1) / n, P = (y, i) => [Math.cos(i * 2.0944) * s(y), y, Math.sin(i * 2.0944) * s(y)]; for (let i = 0; i < 3; i++) b.rod(P(a, i), P(c, i), 0.055, SI, 4).rod(P(k % 2 ? a : c, i), P(k % 2 ? c : a, i + 1), 0.028, SI, 3); } }
  else b.geo(new THREE.CylinderGeometry(0.2, 0.52, H, 12, 1), 0x9da2a3, new THREE.Matrix4().setPosition(0, H / 2, 0));
  b.box(0, -1.4, 0, 2.2, 3.2, 2.2, 0xa39d90); b.geo(new THREE.CylinderGeometry(1.15, 1.15, 0.08, 12), TM, new THREE.Matrix4().setPosition(0, H - 3.2, 0)); sektory(b, H - 1.8, 1.15); if (H > 30) sektory(b, H - 5.2, 0.95, 3, 0.6); tanier(b, 0.6, H - 7.6, 0.3, 0.32, 1); tanier(b, -0.5, H - 8.8, 0.4, 0.3, 5);
  if (!(v & 2)) { b.box(2.6, 0.9, 0.4, 1, 2, 2.2, 0xc4c6c1).box(2.6, -0.6, 0.4, 1.4, 1.2, 2.6, 0xa39d90); for (const [p, q] of [[0, 1], [1, 2], [2, 3], [3, 0]]) { const A = R4[p].map((k) => k * 4), D = R4[q].map((k) => k * 4); for (let i = 0; i < 3; i++) { const x = A[0] + (D[0] - A[0]) * i / 3, z = A[1] + (D[1] - A[1]) * i / 3; b.rod([x, -1.5, z], [x, 1.8, z], 0.04, SI, 4); } for (const y of [0.3, 1, 1.75]) b.rod([A[0], y, A[1]], [D[0], y, D[1]], 0.014, SI, 3); } } // pri koľaji bez skrinky a plota
  b.rod([0, H, 0], [0, H + 0.5, 0], 0.04, SI, 4); if (!(v & 4)) lampa(b, 0, H + 0.6, 0); return [];
}
/** 1: štvorhranná priehradová veža s červenými a bielymi pásmi, plošinami a anténami */
function veza(b, H, v) {
  const T = H * 0.9, w = Math.max(2, H * 0.062), s = (y) => 0.55 + w * Math.max(0, 1 - y / (T * 0.82)) ** 1.15, n = Math.round(T / 3.4), P = (y, i, r = s(y)) => [R4[i % 4][0] * r, y, R4[i % 4][1] * r], L = [];
  for (let k = 0; k < n; k++) { const a = T * k / n, c = T * (k + 1) / n, col = pas((a + c) / 2, H, 7), t = 0.13 - 0.06 * k / n; for (let i = 0; i < 4; i++) { const m = P(c, i).map((v, j) => (v + P(c, i + 1)[j]) / 2); b.rod(P(a, i), P(c, i), t, col, 4).rod(P(c, i), P(c, i + 1), t * 0.55, col, 3).rod(P(a, i), m, t * 0.5, col, 3).rod(P(a, i + 1), m, t * 0.5, col, 3); } }
  for (let i = 0; i < 4; i++) { const q = P(0, i); b.box(q[0], -1.3, q[2], 1.2, 3.2, 1.2, 0xa39d90); } b.rod([0, 0, 0], [0, T, 0], 0.12, 0x33383b, 4);
  for (const [f, r] of [[0.52, 1.1], [0.8, 0.8]]) { const y = T * f, q = s(y) + r; b.box(0, y, 0, q * 2, 0.12, q * 2, TM); for (let i = 0; i < 4; i++) { for (const h of [0.55, 1.1]) b.rod([P(y, i, q)[0], y + h, P(y, i, q)[2]], [P(y, i + 1, q)[0], y + h, P(y, i + 1, q)[2]], 0.03, SI, 3); if (f < 0.7) L.push([...P(y, i, q)].map((v, j) => j === 1 ? v + 1.4 : v)); } tanier(b, q, y + 1.6, 0, 0.55, 1.57); tanier(b, -q, y + 1.9, 0.5, 0.45, 4.6); }
  sektory(b, T - 1.2, 1.3); b.rod([0, T, 0], [0, H, 0], 0.14, BI, 6); if (!(v & 4)) lampa(b, 0, H + 0.2, 0); b.box(w + 4, 1.1, 0, 3.2, 2.7, 5, 0xd2d0c6).box(w + 4, 2.5, 0, 3.5, 0.14, 5.3, TM).box(w + 4, -1, 0, 3.4, 2, 5.2, 0xa39d90); return L;
}
/** 2: vysoký kotvený stožiar: červeno-biela rúra držaná lanami do troch strán */
function kotveny(b, H) {
  const r = Math.min(1.35, 0.5 + H * 0.0028), n = Math.max(7, Math.round(H / 22)) | 1, L = [], N = Math.max(2, Math.round(H / 75)); for (let k = 0; k < n; k++) b.geo(new THREE.CylinderGeometry(k === n - 1 ? r * 0.55 : r, r, H / n, 12, 1), k % 2 ? BI : CE, new THREE.Matrix4().setPosition(0, H * (k + 0.5) / n, 0));
  b.box(0, -1, 0, 5, 3, 5, 0xa39d90); for (let k = 1; k <= N; k++) { const y = H * 0.86 * k / N, d = H * (k <= N / 2 ? 0.24 : 0.42); b.geo(new THREE.CylinderGeometry(r + 1, r + 1, 0.15, 14), TM, new THREE.Matrix4().setPosition(0, y, 0)); for (let i = 0; i < 3; i++) { const a = 0.5 + i * 2.0944; b.rod([Math.cos(a) * r, y, Math.sin(a) * r], [Math.cos(a) * d, -H * 0.05, Math.sin(a) * d], 0.05, SI, 3); L.push([Math.cos(a) * (r + 0.8), y + 0.6, Math.sin(a) * (r + 0.8), k]); } }
  b.box(9, 1.8, 0, 9, 4.6, 12, 0xd8d5ca).box(9, 4.2, 0, 9.6, 0.25, 12.6, TM); lampa(b, 0, H + 0.2, 0); return L;
}
/** 3: televízna veža na Kamzíku: betónový driek, rozšírená hlavica s oknami a červeno-biely anténny nadstavec */
function televizna(b, H) {
  const vrstva = (y0, y1, a, c, col, n = 4) => b.geo(new THREE.CylinderGeometry(c * 1.414, a * 1.414, y1 - y0, n, 1), col, new THREE.Matrix4().makeRotationY(Math.PI / 4).setPosition(0, (y0 + y1) / 2, 0)), BE = 0xb5b2a8, L = [];
  vrstva(-4, 9, 11, 8, 0xa8a59b); vrstva(9, 62, 5.2, 4, BE); vrstva(62, 80, 4.2, 9.6, BE); vrstva(66, 68, 6, 6.6, 0x2b3740); vrstva(71.5, 74, 7.7, 8.5, 0x2b3740); vrstva(80, 83.5, 9.8, 9.8, 0x2b3740); vrstva(83.5, 85, 9.9, 9.2, BE); vrstva(85, 104, 6.8, 3.6, BE); vrstva(104, 112, 3.4, 3, 0x9da2a3);
  const n = 7; for (let k = 0; k < n; k++) b.geo(new THREE.CylinderGeometry(1.5 - k * 0.16, 1.65 - k * 0.16, (H - 112) / n, 12), k % 2 ? BI : CE, new THREE.Matrix4().setPosition(0, 112 + (H - 112) * (k + 0.5) / n, 0)); for (let i = 0; i < 10; i++) tanier(b, Math.cos(i * 2.4) * 5.2, 88 + i * 1.5, Math.sin(i * 2.4) * 5.2, 0.9, Math.PI / 2 - i * 2.4);
  for (let i = 0; i < 4; i++) L.push([R4[i][0] * 9.4, 85.6, R4[i][1] * 9.4, 0], [R4[i][0] * 2.8, 112.6, R4[i][1] * 2.8, 1]); lampa(b, 0, H + 0.2, 0); return L;
}

const TVARY = [stoziar, veza, kotveny, televizna], KROK = [4, 5, 1, 1], SKLAD = new Map(); let MAT = null, VSETKO = null;
/** hotový tvar pre druh a výšku; rovnaké veže ho majú spoločný */
function tvar(k, h, v) {
  const H = Math.max(k ? 20 : 14, Math.round(h / KROK[k]) * KROK[k]), kl = k + ',' + H + ',' + v; let q = SKLAD.get(kl); if (q) return q;
  const b = new Builder(), L = TVARY[k](b, H, v); q = { kl, H, L, g: b.build() }; q.g.computeBoundingSphere(); SKLAD.set(kl, q); return q;
}

export class Vysielace {
  constructor(scene, world) { this.G = new THREE.Group(); this.G.name = 'vysielace'; this.world = world; this.L = []; this.ok = false; this.cas = 9; this.pod = ''; scene.add(this.G); }
  /** nový začiatok súradníc; base = priečinok assets/ */
  zaciatok(raw, base) {
    this.uprac(); this.L = []; this.ok = false; const T = this.raw = raw;
    (VSETKO || (VSETKO = fetch(base + 'vysielace.json?v=' + VER).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).then((d) => d.v))).then((V) => { if (this.raw !== T) return; this.L = V.map(([lo, la, h, m, k, s, dom]) => ({ x: (lo / 1e6 - raw.lon) * raw.kx, z: (raw.lat - la / 1e6) * raw.ky, y: m - raw.h0, k, s, dom, u: (lo * 7 + la) % 628 / 100, t: null, h, v: (k ? 0 : (lo + la) % 5 < 3 ? 1 : 0) | (s ? 0 : 4), R: Math.max(3800, Math.min(24000, h * 115)) })); this.ok = true; }).catch(() => { VSETKO = null; if (this.raw === T) this.ok = true; }); // bez zoznamu sa hrá ďalej
  }
  /** v okolí štvorca: miesta, kde nesmie rásť strom */
  okolo(x0, z0, x1, z1) { return this.L.filter((q) => q.x > x0 && q.x < x1 && q.z > z0 && q.z < z1); }
  /** je na mieste domu z mapy v skutočnosti veža? */
  naDome(x, z) { return this.L.some((q) => q.dom && Math.abs(q.x - x) < 14 && Math.abs(q.z - z) < 14); }
  uprac() { for (const o of [...this.G.children]) { this.G.remove(o); if (o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); } this.pod = ''; }
  update(cam, land, dt) {
    if ((this.cas += dt) < 0.8 || !this.L.length) return; this.cas = 0; const pl = land.full ? 1 : 0.6, S = [];
    for (const q of land.len ? [] : this.L) { const d = Math.hypot(q.x - cam.x, q.z - cam.z); if (d > q.R * pl * (q.vid ? 1.05 : 1)) { q.vid = false; continue; } q.vid = true; const a = land.at(q.x, q.z); q.yy = a ? a[0] : q.y; if (!q.k && !(q.v & 2) && d < 1500 && this.world.net.near(q.x, q.z, 7) < 7) { q.v |= 2; q.t = null; } S.push(q); }
    const pod = S.map((q) => Math.round(q.x) + '_' + Math.round(q.yy * 5) + '_' + q.v).join(); if (pod === this.pod) return; this.uprac(); this.pod = pod; if (!S.length) return;
    MAT = MAT || new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.1 }); const X = Math.round(cam.x), Z = Math.round(cam.z), M = new Map(), I = [], m = new THREE.Matrix4(); this.G.position.set(X, 0, Z);
    for (const q of S) { const t = q.t || (q.t = tvar(q.k, q.h, q.v)); if (!M.has(t)) M.set(t, []); M.get(t).push(q); const c = Math.cos(q.u), s = Math.sin(q.u), P = ([x, y, z]) => [q.x - X + x * c + z * s, q.yy + y, q.z - Z - x * s + z * c]; if (q.s) I.push([...P([0, t.H + 0.7, 0]), 1]); if (q.s === 2) for (const l of t.L) I.push([...P(l), (l[3] || 0) % 2]); }
    for (const [t, Q] of M) { const o = new THREE.InstancedMesh(t.g, MAT, Q.length); Q.forEach((q, i) => o.setMatrixAt(i, m.makeRotationY(q.u).setPosition(q.x - X, q.yy, q.z - Z))); o.computeBoundingSphere(); o.castShadow = o.receiveShadow = true; this.G.add(o); }
    if (I.length) this.G.add(vystrazne(I));
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { tvar };
