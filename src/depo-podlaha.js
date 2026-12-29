// Kadiaľ sa dá v depe chodiť pešo: podlaha, žľaby koľají, montážne jamy, steny a stroje. Prekážky sa odčítajú priamo z postavenej haly,
// preto netreba udržiavať ich zoznam: čo v hale pribudne, to ľudia aj hráč začnú obchádzať.
import * as THREE from 'three';
import { HALA } from './hala.js';

const { x: HX, z0: Z0, z1: Z1, kol: KOL, jama: JZ, jamy: JAMY, jw: JW, zw: ZW, zl: ZL } = HALA;
const B = 0.2, X0 = -HX, ZP = Z0 - 5, NX = Math.round(2 * HX / B), NZ = Math.round((Z1 - ZP) / B); // mriežka s bunkou 20 cm, od kraja dvora po zadnú stenu
const OD = 0.3, PO = 1.85, TELO = 0.3; // prekážka vo výške od, po; polovica šírky človeka

export class Podlaha {
  /** S = skupiny haly, vozidla() → [[x0, x1, z0, z1], …] vozidlá, ktoré v hale práve stoja */
  constructor(S, vozidla = () => []) {
    this.vozidla = vozidla; const T = new Uint8Array(NX * NZ), P = (this.M = new Uint8Array(NX * NZ)); this.odcitaj(S, T);
    const n = Math.ceil(TELO / B), K = []; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (Math.hypot(Math.max(0, Math.abs(i) - 0.5), Math.max(0, Math.abs(j) - 0.5)) * B < TELO) K.push([i, j]);
    for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { if (T[j * NX + i]) for (const [a, b] of K) { const x = i + a, z = j + b; if (x >= 0 && z >= 0 && x < NX && z < NZ) P[z * NX + x] = 1; } if (this.vJame(X0 + (i + 0.5) * B, ZP + (j + 0.5) * B, TELO)) P[j * NX + i] = 1; if (i < 2 || i >= NX - 2 || j < 2 || j >= NZ - 2) P[j * NX + i] = 1; }
  }
  /** trojuholníky haly vo výške človeka premietne na podlahu */
  odcitaj(S, T) {
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), bod = (x, z) => { const i = Math.floor((x - X0) / B), j = Math.floor((z - ZP) / B); if (i >= 0 && j >= 0 && i < NX && j < NZ) T[j * NX + i] = 1; };
    const hrana = (p, q) => { const n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.z - p.z) / (B / 2))); for (let i = 0; i <= n; i++) { const k = i / n, y = p.y + (q.y - p.y) * k; if (y > OD - 0.1 || Math.abs(q.y - p.y) > 1) bod(p.x + (q.x - p.x) * k, p.z + (q.z - p.z) * k); } };
    S.updateMatrixWorld(true); S.traverse((o) => {
      if (!o.isMesh || o.isInstancedMesh) return; const g = o.geometry, p = g.attributes.position, I = g.index, m = I ? I.count : p.count; for (let k = 0; k + 2 < m; k += 3) {
        [a, b, c].forEach((v, i) => v.fromBufferAttribute(p, I ? I.getX(k + i) : k + i).applyMatrix4(o.matrixWorld)); if (Math.max(a.y, b.y, c.y) < OD || Math.min(a.y, b.y, c.y) > PO) continue; const x0 = Math.min(a.x, b.x, c.x), x1 = Math.max(a.x, b.x, c.x), z0 = Math.min(a.z, b.z, c.z), z1 = Math.max(a.z, b.z, c.z); if (x0 > HX || x1 < -HX || z0 > Z1 || z1 < ZP) continue;
        hrana(a, b); hrana(b, c); hrana(c, a); const D = (b.z - c.z) * (a.x - c.x) + (c.x - b.x) * (a.z - c.z); if (Math.abs(D) < 0.02) continue;
        for (let x = Math.max(X0, X0 + Math.floor((x0 - X0) / B) * B) + B / 2; x < Math.min(x1, HX); x += B) for (let z = Math.max(ZP, ZP + Math.floor((z0 - ZP) / B) * B) + B / 2; z < Math.min(z1, Z1); z += B) { const u = ((b.z - c.z) * (x - c.x) + (c.x - b.x) * (z - c.z)) / D, w = ((c.z - a.z) * (x - c.x) + (a.x - c.x) * (z - c.z)) / D; if (u >= 0 && w >= 0 && u + w <= 1) bod(x, z); } }
    });
  }
  /** je miesto nad montážnou jamou? m = rezerva od kraja */
  vJame(x, z, m = 0) { return z > JZ[0] - m && z < JZ[1] + m && JAMY.some((k) => Math.abs(x - k) < JW + m); }
  /** výška, v ktorej človek stojí: podlaha, dno žľabu koľaje alebo hlava koľajnice */
  zem(x, z) { for (const k of KOL) { const d = Math.abs(x - k); if (d < ZW) return z < ZP ? -0.235 : Math.abs(d - 0.755) < 0.05 ? 0 : ZL; } return 0; }
  /** stojí na mieste vozidlo? m = rezerva */
  auto(x, z, m = TELO, V = this.vozidla()) { return V.some((q) => x > q[0] - m && x < q[1] + m && z > q[2] - m && z < q[3] + m); }
  volne(x, z, V) { const i = Math.floor((x - X0) / B), j = Math.floor((z - ZP) / B); return i >= 0 && j >= 0 && i < NX && j < NZ && !this.M[j * NX + i] && !this.auto(x, z, 0.26, V); }
  /** najbližšie voľné miesto */
  najblizsie(x, z, V = this.vozidla()) { if (this.volne(x, z, V)) return [x, z]; for (let r = B; r < 8; r += B) for (let i = 0; i < 24; i++) { const X = x + Math.cos(i / 24 * 6.2832) * r, Z = z + Math.sin(i / 24 * 6.2832) * r; if (this.volne(X, Z, V)) return [X, Z]; } return null; }
  /** dá sa prejsť rovno? */
  rovno(a, b, V) { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.08); for (let i = 0; i <= n; i++) if (!this.volne(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n, V)) return false; return true; }
  /** body cesty z miesta a na miesto b okolo jám, strojov a vozidiel; keď cesta nie je, [] */
  trasa(ax, az, bx, bz) {
    const V = this.vozidla(), a = this.najblizsie(ax, az, V), b = this.najblizsie(bx, bz, V); if (!a || !b) return []; if (this.rovno(a, b, V)) return [b];
    const ci = (p) => Math.floor((p[1] - ZP) / B) * NX + Math.floor((p[0] - X0) / B), st = (n) => [X0 + (n % NX + 0.5) * B, ZP + (Math.floor(n / NX) + 0.5) * B], s = ci(a), t = ci(b), G = new Map([[s, 0]]), O = new Map(), H = [[0, s]], tx = t % NX, tz = Math.floor(t / NX), Z = new Set();
    const daj = (q) => { let i = H.push(q) - 1; while (i) { const r = (i - 1) >> 1; if (H[r][0] <= H[i][0]) break; [H[r], H[i]] = [H[i], H[r]]; i = r; } }, ber = () => { const q = H[0], l = H.pop(); if (H.length) { H[0] = l; let i = 0; for (;;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[i][0] <= H[k][0]) break; [H[i], H[k]] = [H[k], H[i]]; i = k; } } return q; };
    while (H.length) {
      const n = ber()[1]; if (n === t) break; if (Z.has(n)) continue; Z.add(n); const x = n % NX, z = Math.floor(n / NX); for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { if (!i && !j) continue; const m = (z + j) * NX + x + i; if (Z.has(m) || (m !== t && !this.volne(...st(m), V)) || (i && j && (!this.volne(...st(z * NX + x + i), V) || !this.volne(...st((z + j) * NX + x), V)))) continue; const g = G.get(n) + (i && j ? 1.4142 : 1); if (g < (G.get(m) ?? 1e9)) { G.set(m, g); O.set(m, n); daj([g + Math.hypot(x + i - tx, z + j - tz), m]); } }
    }
    if (!O.has(t)) return []; const C = [b]; for (let n = O.get(t); n !== undefined && n !== s; n = O.get(n)) C.push(st(n)); C.push(a); C.reverse(); const R = []; let i = 0; while (i < C.length - 1) { let k = C.length - 1; while (k > i + 1 && !this.rovno(C[i], C[k], V)) k--; R.push(C[k]); i = k; } return R;
  }
}
