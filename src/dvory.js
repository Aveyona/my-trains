// Život na dvoroch pri trati: záhradný traktorík kosí trávnik, na šnúre sa suší bielizeň a v chladnejšej časti roka si ľudia skladajú drevo na kúrenie.
// Kde čo je, vychádza z domov na mape a zo spoločného času, všetci hráči vidia to isté. Ľudí kreslí Cestujuci (cez pri-domoch.js).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { Stvorce, priStrome } from './stvorce.js';

const NAJ = 6, mod = (a, n) => ((a % n) + n) % n, DREVO = [0xb08a5a, 0xa67d4c, 0xc09a68, 0x8d6a44], LATKY = [0xf2f2ee, 0x7fa3c7, 0xd98a8a, 0xf0e2b0, 0x4a6a8f, 0xa8c49a, 0xc8506a];
/** záhradný traktorík, predok = −z, sedadlo vo výške 0,45 m */
function traktorik() {
  const b = new Builder(), C = 0xc23a26, T = 0x1b1d1f; b.box(0, 0.5, -0.62, 0.52, 0.34, 0.72, C).box(0, 0.5, -0.995, 0.44, 0.24, 0.03, T).box(0, 0.24, -0.05, 0.62, 0.1, 1.5, 0x33373a).box(0, 0.17, -0.02, 1.04, 0.13, 0.72, C).box(0, 0.36, 0.42, 0.7, 0.16, 0.5, C).box(0, 0.42, 0.1, 0.42, 0.06, 0.4, T).box(0, 0.62, 0.36, 0.42, 0.34, 0.07, T).rod([0, 0.62, -0.3], [0, 0.86, -0.2], 0.022, T, 6).box(0, 0.45, 0.88, 0.74, 0.62, 0.46, 0x3f4a3c);
  b.geo(new THREE.TorusGeometry(0.15, 0.018, 6, 16), T, new THREE.Matrix4().makeRotationX(-1.15).setPosition(0, 0.87, -0.19)); for (const s of [-1, 1]) { b.rod([s * 0.34, 0.25, 0.42], [s * 0.54, 0.25, 0.42], 0.25, T, 16).rod([s * 0.545, 0.25, 0.42], [s * 0.55, 0.25, 0.42], 0.12, 0xd8d8d2, 12).rod([s * 0.3, 0.18, -0.72], [s * 0.44, 0.18, -0.72], 0.18, T, 14).rod([s * 0.445, 0.18, -0.72], [s * 0.45, 0.18, -0.72], 0.08, 0xd8d8d2, 10).box(s * 0.16, 0.54, -1.0, 0.1, 0.07, 0.02, 0xf4f3e0); } return b.build();
}
/** šnúra s bielizňou medzi dvoma stĺpikmi, pozdĺž x */
function snura(v) {
  const b = new Builder(), S = 0x8d9296; for (const s of [-1, 1]) b.rod([s * 3, -0.3, 0], [s * 3, 1.95, 0], 0.035, S, 8).rod([s * 3, 1.9, -0.45], [s * 3, 1.9, 0.45], 0.025, S, 6); const y = (x) => 1.9 - 0.09 * (1 - (x / 3) ** 2);
  for (const z of [-0.4, 0.4]) for (let i = 0; i < 8; i++) { const a = -3 + i * 0.75, c = a + 0.75; b.rod([a, y(a), z], [c, y(c), z], 0.006, 0xd9d9d4, 4); }
  const r = (i, k) => nah(v + 5, i, k), kus = (x, z, w, h, c) => { const Y = y(x), n = 4; for (let j = 0; j < n; j++) { const a = j / n, e = (j + 1) / n, d0 = Math.sin(a * 2.4 + x) * 0.05 * a, d1 = Math.sin(e * 2.4 + x) * 0.05 * e, P = [[x - w / 2, Y - a * h, z + d0], [x + w / 2, Y - a * h, z + d0], [x + w / 2, Y - e * h, z + d1], [x - w / 2, Y - e * h, z + d1]]; b.quad(P[3], P[2], P[1], P[0], c); b.quad(P[0], P[1], P[2], P[3], c); } };
  for (const z of [-0.4, 0.4]) { let x = -2.7, i = z > 0 ? 40 : 0; while (x < 2.4) { const u = r(i, 1), c = LATKY[r(i, 2) * LATKY.length | 0]; i++; if (u < 0.35) { kus(x + 0.6, z, 1.15, 1.35, r(i, 3) < 0.6 ? 0xf2f2ee : c); x += 1.32; } else if (u < 0.7) { kus(x + 0.24, z, 0.44, 0.62, c); kus(x + 0.24, z, 0.72, 0.2, c); x += 0.86; } else { kus(x + 0.13, z, 0.17, 0.85, c); kus(x + 0.33, z, 0.17, 0.85, c); kus(x + 0.23, z, 0.37, 0.16, c); x += 0.62; } } } return b.build();
}
const poleno = (b, x, y, z, a, i) => b.rod([x - Math.cos(a) * 0.17, y, z - Math.sin(a) * 0.17], [x + Math.cos(a) * 0.17, y, z + Math.sin(a) * 0.17], 0.055 + (i % 3) * 0.008, DREVO[i % 4], 6);
/** kopa rúbaného dreva a klát */
function kopa() { const b = new Builder(); for (let i = 0; i < 46; i++) { const a = nah(i, 1) * 6.283, e = Math.sqrt(nah(i, 2)) * 1.05; poleno(b, Math.cos(a) * e, 0.05 + (1 - e / 1.05) * 0.5 * nah(i, 3) + 0.04, Math.sin(a) * e * 0.8, nah(i, 4) * 6.283, i); } b.rod([1.55, -0.1, 0.3], [1.55, 0.42, 0.3], 0.24, 0x7a5a3a, 12).rod([1.55, 0.42, 0.3], [1.55, 0.425, 0.3], 0.22, 0xc9a877, 12).rod([1.5, 0.43, 0.3], [1.86, 0.92, 0.42], 0.018, 0xb58a55, 6).box(1.52, 0.47, 0.3, 0.17, 0.09, 0.035, 0x8d9296, 0.3); return b.build(); }
/** hranica naskladaného dreva pod strieškou, pozdĺž x, čelo = +z */
function hranica() { const b = new Builder(); for (const x of [-1.5, 1.5]) for (const z of [-0.24, 0.24]) b.box(x, 0.75, z, 0.08, 1.8, 0.08, 0x6f5338); b.box(0, 1.68, 0, 3.4, 0.05, 0.95, 0x7a3a2c, 0, 0.12).box(0, 0.06, 0, 3.0, 0.08, 0.5, 0x6f5338); for (let r = 0; r < 9; r++) { const n = r < 6 ? 22 : 22 - (r - 5) * 6; for (let i = 0; i < n; i++) { const x = -1.38 + i * 0.131 + (r % 2) * 0.05, k = nah(r, i, 9) * 4 | 0; if (x > 1.42) continue; b.rod([x, 0.17 + r * 0.128, -0.2], [x, 0.17 + r * 0.128, 0.2 + nah(r, i, 8) * 0.03], 0.062, DREVO[k], 6); } } return b.build(); }
function naruc() { const b = new Builder(); for (let i = 0; i < 5; i++) poleno(b, 0, (i > 2 ? 0.1 : 0), (i % 3) * 0.11 - 0.11 + (i > 2 ? 0.055 : 0), 0, i); return b.build(); }

export class Dvory extends Stvorce {
  /** h navyše rok() → jar, leto, jesen, zima */
  constructor(h) { super(h, 230, 2100); const m = new THREE.MeshLambertMaterial({ vertexColors: true }), siet = (g) => { const o = new THREE.InstancedMesh(g, m, NAJ); o.count = 0; o.visible = false; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; h.scene.add(o); return o; }; this.V = { trak: siet(traktorik()), snA: siet(snura(1)), snB: siet(snura(7)), kopa: siet(kopa()), hran: siet(hranica()), nar: siet(naruc()) }; this.M = new THREE.Matrix4(); this.R = new THREE.Matrix4(); }
  reset() { super.reset(); for (const o of Object.values(this.V || {})) { o.count = 0; o.visible = false; } }
  /** voľná rovná tráva u × v metrov okolo bodu; true | false | null */
  rovno(x, z, a, u, v, dY) {
    const { land, domoch: D } = this.h, c = Math.cos(a), s = Math.sin(a), y = land.y(x, z, null); if (y === null) return null; for (let i = -2; i <= 2; i++) for (let j = -1; j <= 1; j++) { const X = x + i / 2 * u * c + j * v * s, Z = z - i / 2 * u * s + j * v * c, o = D.volne(X, Z, 0.8); if (o === null) return null; if (!o || Math.abs(land.y(X, Z, 1e4) - y) > dY) return false; }
    const t = priStrome(land, x - u * c, z + u * s, x + u * c, z - u * s, v + 0.9); return t === null ? null : !t;
  }
  miesta(ch) {
    const { net } = this.h, o = [], hs = ch.hs || []; if (!hs.length || hs.length > 70) return o;
    for (const d of hs) {
      const S = (d.x1 - d.x0) * (d.z1 - d.z0), id = miesto(net, d.ax, d.az), u = nah(id, 181); if (S < 45 || S > 300 || u > 0.34 || nah(id, 171) < 0.27) continue; const typ = u < 0.12 ? 'kosi' : u < 0.23 ? 'snura' : 'drevo', [L, W, dY] = typ === 'kosi' ? [4.2, 3, 0.7] : typ === 'snura' ? [3.2, 0.9, 0.35] : [3.4, 1.7, 0.3];
      for (let i = 0; i < 9; i++) { const f = nah(id, 182) * 6.283 + i * 2.39996, r = Math.max(d.x1 - d.x0, d.z1 - d.z0) / 2 + W + 1.6 + (i % 3) * 1.4, x = d.ax + Math.cos(f) * r, z = d.az + Math.sin(f) * r, a = Math.atan2(Math.cos(f), Math.sin(f)); if (net.near(x, z, 24) < 14) continue; const v = this.rovno(x, z, a, L, W, dY); if (v === null) return null; if (!v) continue; if (o.some((q) => Math.hypot(q.x - x, q.z - z) < 11)) continue; o.push({ typ, id: cislo(id, 183), x, z, a }); break; }
    } return o;
  }
  sanca(s, H) {
    const r = this.h.rok(), y = s.y ?? 0, sn = this.h.domoch.sneh(y), prsi = this.h.ces.prsi; if (s.typ === 'kosi') return prsi || sn || r === 'zima' || H < 9 || H > 19 ? 0 : r === 'leto' ? 0.42 : r === 'jar' ? 0.36 : 0.18;
    if (s.typ === 'snura') return prsi || sn || r === 'zima' || H < 8.5 || H > 18.5 ? 0 : 0.75; return H < 8 || H > (r === 'zima' ? 16.2 : 18) || prsi ? 0 : r === 'jesen' ? 0.8 : r === 'zima' ? 0.6 : 0.25;
  }
  obsad(s, h) { if (s.typ === 'snura') return nah(h, 2) < 0.4 ? [this.clovek(s, h, 1, { ...this.kde(s, -1.4 + nah(h, 3) * 2.8, 1.05), a: s.a, typ: 9 })] : []; const q = this.clovek(s, h, 1, { x: s.x, z: s.z, a: s.a, typ: s.typ === 'kosi' ? 5 : 0 }); if (s.typ === 'drevo') q.fl = nah(h, 5) < 0.3 ? 1 : 0; return [q]; }
  kde(s, u, v) { const c = Math.cos(s.a), n = Math.sin(s.a); return { x: s.x + u * c + v * n, z: s.z - u * n + v * c }; }
  /** kosenie po pásoch: [u, v, smer] v čase T; na konci pásu oblúk na ďalší, potom späť */
  pas(s, T) { const L = 3.1, W = 2.5, N = 6, dv = 2 * W / (N - 1), R = dv / 2, v = 0.95, rov = 2 * L / v, ob = Math.PI * R / v, C = N * rov + (N - 1) * ob, P = 2 * C + 12; let t = mod(T + s.id % 997, P), sp = 0; /* otočenie: 0 tam, 1 späť, medzi tým sa otáča na mieste */ if (t > C) { if (t < C + 6) { sp = (t - C) / 6; t = C; } else if (t < 2 * C + 6) { t = 2 * C + 6 - t; sp = 1; } else { sp = 1 - (t - 2 * C - 6) / 6; t = 0; } } const i = Math.min(N - 1, Math.floor(t / (rov + ob))), e = t - i * (rov + ob), k = i % 2 ? -1 : 1, z0 = -W + i * dv; let u, w, f; if (e <= rov || i === N - 1) { u = k * (-L + Math.min(rov, e) * v); w = z0; f = k > 0 ? 0 : Math.PI; } else { const o = (e - rov) / ob * Math.PI; u = k * (L + Math.sin(o) * R); w = z0 + R - Math.cos(o) * R; f = k > 0 ? o : Math.PI - o; } return [u, w, f + sp * Math.PI]; }
  krok(dt, c) {
    if ((this.tH -= dt) <= 0) this.hladaj(c); const { land, plan, domoch } = this.h, T = plan.cas(), P = [], n = {}, daj = (k, x, y, z, a, sk = 0) => { const i = n[k] || 0; if (i >= NAJ) return; n[k] = i + 1; this.M.makeRotationY(a); if (sk) this.M.multiply(this.R.makeRotationX(sk)); this.V[k].setMatrixAt(i, this.M.setPosition(x, y, z)); };
    for (const s of this.A) {
      if (s.typ === 'snura') { daj(s.id & 1 ? 'snA' : 'snB', s.x, s.y, s.z, s.a); for (const q of s.L) { q.f = T % 10000 * 1.4; P.push(q); } continue; } const q = s.L[0]; if (!q) continue;
      if (s.typ === 'kosi') { const [u, v, f] = this.pas(s, T), p = this.kde(s, u, v), y = land.y(p.x, p.z, s.y), a = s.a + Math.atan2(-Math.cos(f), -Math.sin(f)), X = p.x - Math.sin(a) * 0.5, Z = p.z - Math.cos(a) * 0.5, sk = Math.atan2(land.y(X, Z, y) - y, 0.5); daj('trak', p.x, y + 0.01, p.z, a, sk); q.x = p.x + Math.sin(a) * 0.1; q.z = p.z + Math.cos(a) * 0.1; q.y = y + 0.05; q.a = a; q.w = 0; P.push(q); continue; }
      const k = this.kde(s, -2.3, 0.4), h = this.kde(s, 1.7, -0.7); daj('kopa', k.x, land.y(k.x, k.z, s.y), k.z, s.a); daj('hran', h.x, land.y(h.x, h.z, s.y), h.z, s.a);
      const A = [-1.35, 1.1], B = [1.2 + (nah(s.id, Math.floor(T / 40)) - 0.5) * 1.4, 0.05], D = Math.hypot(B[0] - A[0], B[1] - A[1]), v = 0.8, t1 = D / v, C = 2 * t1 + 9, t = mod(T + s.id % 997, C), f = t < 5 ? 0 : t < 5 + t1 ? (t - 5) / t1 : t < 9 + t1 ? 1 : 1 - (t - 9 - t1) / t1, ide = f > 0 && f < 1, tam = t < 7 + t1, p = this.kde(s, A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f), K = tam && t >= 5 ? (ide ? this.kde(s, B[0], B[1]) : h) : ide ? this.kde(s, ...A) : k; // kľakne si po drevo, odnesie ho a uloží
      const a = Math.atan2(-(K.x - p.x), -(K.z - p.z)), skok = q.nova === undefined || Math.hypot(q.x - p.x, q.z - p.z) > 2; q.nova = 0; let e = a - q.a; e = Math.atan2(Math.sin(e), Math.cos(e)); q.a += skok ? e : e * Math.min(1, dt * 6); q.x = p.x; q.z = p.z; q.y = land.y(p.x, p.z, s.y) + 0.02; const typ = t < 3.6 ? 7 : 0; if (q.typ !== typ) { q.typ = typ; q.iv = null; } q.w = ide ? 0.75 : 0; q.f = typ === 7 ? T % 10000 * 2 : ide ? T % 10000 * v * 4.9 : 0; P.push(q); if (t > 3.6 && t < 7.4 + t1) daj('nar', q.x - Math.sin(q.a) * 0.3, q.y + 0.95, q.z - Math.cos(q.a) * 0.3, q.a);
    }
    for (const [k, o] of Object.entries(this.V)) { o.count = n[k] || 0; o.visible = o.count > 0; if (o.count) o.instanceMatrix.needsUpdate = true; } if (P.length) domoch.navyse = (domoch.navyse || []).concat(P);
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { traktorik, snura, kopa, hranica };
