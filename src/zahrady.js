// Záhrady pri rodinných domoch: hriadky so zeleninou, fóliovník alebo skleník, kompost, sud na dažďovú vodu a trampolína. Kreslia sa len blízko hráča, na Mobile vôbec.
// Kde čo je, vychádza z miesta domu na mape, všetci hráči vidia to isté. Stavby (kôlne, garáže) tu nie sú, tie sú len tam, kde ich má mapa.
import * as THREE from 'three';
import { Rastlina, tuhe, material } from './pri-kolaji.js';
import { nah, miesto } from './plan-aut.js';
import { priStrome } from './stvorce.js';

const ZEM = 0x4a3626, ZEM2 = 0x5a4330, DREVO = 0x8a6a45, LIST = [0.1, 0.24, 0.05], LIST2 = [0.17, 0.3, 0.09], KAPUSTA = [0.2, 0.33, 0.2];
/** hriadka 2,4 × 5 m so štyrmi hriadkami pozdĺž z */
const hriadka = () => tuhe((b) => { for (let i = 0; i < 4; i++) { const x = -0.9 + i * 0.6; b.box(x, -0.06, 0, 0.34, 0.3, 5, i % 2 ? ZEM : ZEM2); } b.box(0, -0.1, 0, 2.5, 0.22, 5.1, 0x6b5238); });
/** zelenina: kríky na paličkách, kapusta, cibuľa a mrkva po riadkoch */
const zelenina = () => { const r = new Rastlina(); for (let i = 0; i < 4; i++) { const x = -0.9 + i * 0.6, kr = [0.55, 0.45, 0.22, 0.3][i], n = Math.floor(4.7 / kr); for (let j = 0; j < n; j++) { const z = -2.35 + (j + 0.5) * kr, o = nah(i, j, 3) * 6.283, m = 0.8 + nah(i, j, 4) * 0.4;
  if (i === 0) for (let k = 0; k < 6; k++) r.list(x, z, o + k * 1.05, 0.2 * m, 0.45 * m + (k % 3) * 0.2, 0.05, k % 2 ? LIST : LIST2); else if (i === 1) for (let k = 0; k < 6; k++) r.list(x, z, o + k * 1.05, 0.21 * m, 0.24 * m, 0.09, KAPUSTA); else for (let k = 0; k < 3; k++) r.list(x, z, o + k * 2.1, 0.08, (i === 2 ? 0.34 : 0.26) * m, i === 2 ? 0.012 : 0.03, LIST2); } } return r; };
/** fóliovník 2,6 × 5 m, oblúk pozdĺž z */
const foliovnik = () => tuhe((b) => { const n = 8, P = [...Array(n + 1)].map((_, i) => { const a = Math.PI * i / n; return [Math.cos(a) * 1.3, Math.sin(a) ** 0.8 * 2.05]; }); for (let i = 0; i < n; i++) { const [x, y] = P[i], [u, v] = P[i + 1]; b.quad([x, y, 2.5], [x, y, -2.5], [u, v, -2.5], [u, v, 2.5], i % 2 ? 0xc9d6d2 : 0xd5dfdb); for (const s of [1, -1]) { const A = [[0, 0, s * 2.5], [x, y, s * 2.5], [u, v, s * 2.5]]; b.tri(...(s > 0 ? A : A.reverse()), 0xbfcdc8); } } for (const z of [-2.52, -1.25, 0, 1.25, 2.52]) for (let i = 0; i < n; i++) b.rod([P[i][0] * 1.01, P[i][1] * 1.01, z], [P[i + 1][0] * 1.01, P[i + 1][1] * 1.01, z], 0.018, 0x8d9296, 4); b.box(0, 0.95, 2.53, 0.8, 1.7, 0.03, 0xaebdb8).box(0, 0, 0, 2.66, 0.24, 5.04, ZEM); });
/** skleník 2,4 × 3,6 m so sedlovou strechou a rámom */
const sklenik = () => tuhe((b) => { const S = 0xa9c0bd, S2 = 0xbccfcb, R = 0x4f6a5a, L = 1.8, W = 1.2, H = 1.55, V = 2.25; for (const s of [1, -1]) { const q = [[s * W, 0, s * L], [s * W, 0, -s * L], [s * W, H, -s * L], [s * W, H, s * L]]; b.quad(...q, S); b.quad([s * W, H, s * L], [s * W, H, -s * L], [0, V, -s * L], [0, V, s * L], S2); b.quad([-s * W, 0, s * L], [s * W, 0, s * L], [s * W, H, s * L], [-s * W, H, s * L], S); b.tri([-s * W, H, s * L], [s * W, H, s * L], [0, V, s * L], S); for (let z = -L; z <= L + 0.01; z += 0.9) { b.box(s * W, H / 2, z, 0.045, H, 0.045, R); b.rod([s * W, H, z], [0, V, z], 0.022, R, 4); } b.box(s * W, H, 0, 0.05, 0.05, 2 * L, R); for (const x of [-0.4, 0.4]) b.box(x, 0.95, s * L, 0.045, 1.9, 0.05, R); } b.box(0, V, 0, 0.05, 0.05, 2 * L, R).box(0, 0, 0, 2.46, 0.26, 2 * L + 0.06, 0x9a958a); });
/** kompost z latiek a sud na vodu */
const kompost = () => tuhe((b) => { for (const s of [-0.55, 0.55]) for (let i = 0; i < 4; i++) { b.box(s, 0.12 + i * 0.22, 0, 0.03, 0.13, 1.16, DREVO); b.box(0, 0.12 + i * 0.22, s, 1.16, 0.13, 0.03, 0x7d5f3d); } for (const x of [-0.55, 0.55]) for (const z of [-0.55, 0.55]) b.box(x, 0.4, z, 0.07, 1, 0.07, 0x6f5338); b.box(0, 0.25, 0, 1.05, 0.6, 1.05, ZEM).box(0.1, 0.57, -0.1, 0.6, 0.14, 0.6, 0x556032, 0.5); b.rod([1.3, -0.1, 0], [1.3, 0.88, 0], 0.29, 0x2b5f8f, 12).rod([1.3, 0.88, 0], [1.3, 0.9, 0], 0.25, 0x26363a, 12); });
/** trampolína so sieťou na stĺpikoch */
const trampolina = () => tuhe((b) => { const n = 12, R = 1.5, B = (i, r = R) => [Math.cos(i / n * 6.2832) * r, Math.sin(i / n * 6.2832) * r]; for (let i = 0; i < n; i++) { const [x, z] = B(i), [u, w] = B(i + 1), [c, d] = B(i, 1.24), [e, f] = B(i + 1, 1.24); b.tri([0, 0.7, 0], [e, 0.7, f], [c, 0.7, d], 0x1b1d20); b.quad([c, 0.72, d], [e, 0.72, f], [u, 0.72, w], [x, 0.72, z], 0x2f6fb0); b.rod([x, 0.68, z], [u, 0.68, w], 0.03, SIVA, 5).rod([x * 1.03, 2.3, z * 1.03], [u * 1.03, 2.3, w * 1.03], 0.012, 0x24282a, 4); if (i % 2 === 0) b.rod([x * 1.03, -0.2, z * 1.03], [x * 1.03, 2.35, z * 1.03], 0.028, SIVA, 6); } });
const SIVA = 0x8d9296;

/** tvar, najviac naraz, rastlina, polovica šírky a dĺžky, dovolený rozdiel výšok */
const DRUHY = [[hriadka, 90], [zelenina, 90, 1], [foliovnik, 40], [sklenik, 40], [kompost, 60], [trampolina, 30]], HRI = 0, ZEL = 1, FOL = 2, SKL = 3, KOM = 4, TRA = 5;
const ROZ = { [HRI]: [1.3, 2.6, 0.18], [FOL]: [1.4, 2.6, 0.22], [SKL]: [1.3, 1.9, 0.2], [KOM]: [1.6, 0.7, 0.2], [TRA]: [1.6, 1.6, 0.18] };

export class Zahrady {
  constructor(scene, net, land) { Object.assign(this, { scene, net, land }); this.Q = new Map(); this.S = null; this.R = 0; this.t = 0; }
  reset() { this.Q.clear(); this.rob = null; this.t = 0; if (this.S) for (const o of this.S) o.visible = false; }
  /** dokiaľ sa kreslia, podľa kvality grafiky (trees.nearR); 0 = nič */
  dosah() { const n = this.land.trees ? this.land.trees.nearR : 0; return n < 60 ? 0 : Math.min(260, 90 + n * 0.6); }
  siete() {
    const M = this.mat = [material(0), material(1)]; return DRUHY.map(([f, n, r]) => { let g = f(); if (r) g = g.build(); for (const k of ['i1', 'i2']) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4)); g.instanceCount = 0;
      const o = new THREE.Mesh(g, M[r ? 1 : 0]); o.name = 'zahrady'; o.frustumCulled = false; o.receiveShadow = true; o.visible = false; o.raycast = () => {}; this.scene.add(o); return o; });
  }
  update(c) {
    const R = this.dosah(); if (!R) { if (this.R) { this.R = 0; this.reset(); } return; } if (this.gen !== this.net.gen) { this.reset(); this.gen = this.net.gen; } if (!this.S) this.S = this.siete(); this.R = R;
    const n = performance.now(); for (const m of this.mat) { m.userData.u.uD.value = R; m.userData.u.uT.value = n / 1000 % 3600; }
    if (this.rob) { const t = performance.now(); let q; do q = this.rob.it.next(); while (!q.done && performance.now() - t < 0.7); if (q.done) { const { k, hs } = this.rob; this.rob = null; if (q.value) { this.Q.set(k, { hs, L: q.value }); this.zmena = 1; } else this.Q.set(k, { hs: null, L: [], do: n + 900 }); } }
    if (n - this.t < 400 && !(this.zmena && !this.rob)) return; this.t = n; const C = 200, X = Math.floor(c.x / C), Z = Math.floor(c.z / C), r = Math.ceil(R / C); let naj = null;
    for (const k of this.Q.keys()) { const [i, j] = k.split(',').map(Number); if (Math.abs(i - X) > r || Math.abs(j - Z) > r || !this.land.ch.has(k)) { this.Q.delete(k); this.zmena = 1; } }
    if (!this.rob) for (let i = X - r; i <= X + r; i++) for (let j = Z - r; j <= Z + r; j++) { const k = i + ',' + j, ch = this.land.ch.get(k), q = this.Q.get(k); if (!ch || !ch.hs || !ch.trees || (q && (q.hs === ch.hs || q.do > n))) continue; const d = Math.hypot((i + 0.5) * C - c.x, (j + 0.5) * C - c.z); if (d < R + 150 && (!naj || d < naj.d)) naj = { d, k, ch }; }
    if (naj) this.rob = { k: naj.k, hs: naj.ch.hs, it: this.hladaj(naj.ch) };
    if (this.zmena || !this.c0 || Math.hypot(c.x - this.c0.x, c.z - this.c0.z) > 25) { this.zmena = 0; this.c0 = { x: c.x, z: c.z }; this.zloz(c); }
  }
  /** je obdĺžnik voľná rovná tráva mimo cesty, domu, stromu a koľaje? sklon pozdĺž z | false | null = krajina ešte nie je */
  volne(x, z, a, [W, L, dY], O) {
    const { land, net } = this, c = Math.cos(a), s = Math.sin(a), q = land.at(x, z); if (!q) return null; if (O.some((o) => Math.hypot(o[1] - x, o[3] - z) < o[5] + Math.hypot(W, L) + 0.4) || net.near(x, z, 16) < 11 || land.vDome(x, z, Math.min(W, L) + 1)) return false; const y = [];
    for (const v of [-1, 0, 1]) for (const u of [-1, 0, 1]) { const X = x + u * W * c + v * L * s, Z = z - u * W * s + v * L * c, b = land.at(X, Z); if (!b) return null; if (b[2] > 25 || b[3] > 60 || b[1] < 100 || land.vDome(X, Z, 0.9)) return false; y.push(b[0]); }
    for (let i = 0; i < 8; i++) { const b = land.at(x + Math.cos(i * 0.785) * 6.5, z + Math.sin(i * 0.785) * 6.5); if (!b) return null; if (b[2] > 60) return false; } // záhrada je za domom, nie pri ceste
    const sk = (y[6] + y[7] + y[8] - y[0] - y[1] - y[2]) / 6 / L; if (Math.abs(sk) > 0.13 || y.some((h, i) => Math.abs(h - y[4] - sk * L * (Math.floor(i / 3) - 1)) > dY)) return false;
    const t = priStrome(land, x - s * L, z - c * L, x + s * L, z + c * L, W + 1.1); return t === null ? null : t ? false : { y: y[4], sk };
  }
  /** čo je pri domoch v jednom štvorci; po krokoch: zoznam [druh, x, y, z, otočenie, polomer, sklon, odtieň] alebo null */
  * hladaj(ch) {
    const O = [], hs = ch.hs, ST = this.net.stations.filter((q) => Math.abs(q.x - ch.cx * 200 - 100) < 200 && Math.abs(q.z - ch.cz * 200 - 100) < 200); if (hs.length > 90) return O; // hustá zástavba mesta záhrady nemá
    for (const d of hs) {
      const S = (d.x1 - d.x0) * (d.z1 - d.z0), id = miesto(this.net, d.ax, d.az); if (S < 50 || S > 340 || !d.kom /* bez komína je to kôlňa alebo sklad */ || (d.druh > 1 && d.druh !== 8) || ST.some((q) => Math.hypot(q.x - d.ax, q.z - d.az) < 70) || d.vy > 11 || nah(id, 171) < 0.27 || nah(id, 181) < 0.34 || nah(id, 71) < 0.23 || nah(id, 191) >= (this.podiel ?? 1)) continue; // pri ostatných domoch sú ľudia, zvieratá a drevo
      let a0 = 0, D = 0; for (let i = 0; i < d.n; i++) { const e = (i + 1) % d.n, x = d.g[2 * e] - d.g[2 * i], z = d.g[2 * e + 1] - d.g[2 * i + 1], l = Math.hypot(x, z); if (l > D) { D = l; a0 = Math.atan2(x, z); } }
      const u = nah(id, 302), V = [HRI]; if (u < 0.3) V.push(FOL); else if (u < 0.5) V.push(SKL); if (nah(id, 303) < 0.55) V.push(KOM); if (nah(id, 304) < 0.22) V.push(TRA); if (nah(id, 305) < 0.4) V.push(HRI);
      const f0 = nah(id, 306) * 6.283, R = Math.max(d.x1 - d.x0, d.z1 - d.z0) / 2; let zc = null;
      for (const v of V) for (let i = 0; i < 20; i++) {
        yield; let x, z; if (zc) { const f = nah(id, v, 307) * 6.283 + i * 2.4, r = 3.2 + i * 0.35; x = zc[0] + Math.cos(f) * r; z = zc[1] + Math.sin(f) * r; } else { const f = f0 + i * 2.4, r = R + 4 + (i % 5) * 1.7; x = d.ax + Math.cos(f) * r; z = d.az + Math.sin(f) * r; }
        if (Math.hypot(x - d.ax, z - d.az) > R + 14) continue; const a = a0 + (v === FOL || v === SKL ? 0 : nah(id, v, 308) < 0.5 ? Math.PI / 2 : 0), q = this.volne(x, z, a, ROZ[v], O); if (q === null) return null; if (!q) continue;
        const e = [v, x, q.y, z, a, Math.hypot(ROZ[v][0], ROZ[v][1]), q.sk, nah(id, v, 309)]; O.push(e); if (!zc) zc = [x, z]; if (v === HRI) O.push([ZEL, ...e.slice(1)]); break;
      }
    }
    return O;
  }
  zloz(c) {
    const X = Math.round(c.x / 50) * 50, Z = Math.round(c.z / 50) * 50, L = []; for (const q of this.Q.values()) for (const o of q.L) { const d = Math.hypot(o[1] - c.x, o[3] - c.z); if (d < this.R + 26) L.push([d, o]); } L.sort((a, b) => a[0] - b[0]);
    this.S.forEach((m, d) => { const g = m.geometry, A = g.attributes.i1, B = g.attributes.i2, max = A.count; let k = 0; for (const [, o] of L) { if (o[0] !== d || k >= max) continue; A.setXYZW(k, o[1] - X, o[2] + (d === ZEL ? 0.09 : 0), o[3] - Z, o[4]); B.setXYZW(k, 1, 1, d === ZEL ? 0 : o[6], o[7]); k++; } A.needsUpdate = B.needsUpdate = true; m.position.set(X, 0, Z); g.instanceCount = k; m.visible = k > 0; });
  }
}
