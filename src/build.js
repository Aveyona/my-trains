// Skladačka geometrie: kvádre, valce a pásy s farbou vrcholov do jednej siete.
import * as THREE from 'three';

const _c = new THREE.Color(), _m = new THREE.Matrix4(), _e = new THREE.Euler(0, 0, 0, 'YXZ'), _q = new THREE.Quaternion(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _d = new THREE.Vector3(), HORE = new THREE.Vector3(0, 1, 0), JEDNA = new THREE.Vector3(1, 1, 1);
let KVADER = null; const VALCE = new Map(); // jednotkové tvary, z ktorých sa skladajú všetky kvádre a tyče
/** Grafika Mobil: tenké tyče stavieb (zábradlia, stožiare, stĺpiky) majú tri alebo štyri steny a tenké nemajú konce, ktoré na telefóne nevidno. Mení to world.stupen, vozidiel sa netýka. */
export const TYCE = { hrube: false };
const sablona = (g) => { const q = g.toNonIndexed(); return { p: Float64Array.from(q.attributes.position.array), n: Float64Array.from(q.attributes.normal.array) }; };
/** Stráž blikania. Dve rôzne farebné plochy v tej istej rovine sa v obraze bijú (blikajú). Každá skladačka si preto pamätá rovné steny kvádrov, obdĺžnikov a konce zvislých tyčí
 *  a novú stenu, ktorá by padla na inú, posunie o 2 až 5 mm: menšia ide pred väčšiu. Zblízka to nevidno. Používajú ju stavby a drobnosti (`import { Stavbar as Builder }`),
 *  vozidlá a kabíny nie, tie majú vrstvy tenšie. */
class Steny {
  constructor() { this.m = new Map(); }
  /** rovina: g = natočenie, os 0 až 2, s = strana (1 alebo -1), d = poloha, u a v = rozsah steny; vráti novú polohu, hr = koľko sa dá stena posunúť dovnútra */
  pridaj(g, os, s, d, u0, u1, v0, v1, col, hr) {
    const du = u1 - u0, dv = v1 - v0; if (!(du > 0.012 && dv > 0.012)) return d; const pl = du * dv, z = (g * 6 + os * 2 + (s > 0 ? 1 : 0)) * 4e6; let D = d;
    const R = 0.02, bunka = (i) => { const L = this.m.get(z + i); return L ? najdi(L.velke, 0, s, d, D, u0, u1, v0, v1, col) || najdi(L.male, Math.max(0, L.male.length - 300), s, d, D, u0, u1, v0, v1, col) : null; };
    for (let k = 0; k < 6; k++) {
      const i = Math.floor(D / R), f = D - i * R, q = bunka(i) || (f < 0.0055 ? bunka(i - 1) : f > R - 0.0055 ? bunka(i + 1) : null);
      if (!q) break;
      const r = (d - q.d0) * s, o = Math.min(0.005, Math.max(0.0024, 0.03 * Math.min(du, dv, q.u1 - q.u0, q.v1 - q.v0))); let von = r > 3e-4 || r > -3e-4 && pl <= q.pl;
      if (!von && hr < o * 1.5) { if (r < -3e-4) break; von = true; } D = q.d + (von ? s : -s) * o;
    }
    const q = { d: D, d0: d, u0, u1, v0, v1, col, pl }, i = z + Math.floor(D / R); let L = this.m.get(i); if (!L) this.m.set(i, L = { velke: [], male: [] }); (pl > 6 ? L.velke : L.male).push(q); return D;
  }
}
/** prvá iná farebná stena, ktorá je bližšie než 2,3 mm, alebo sa po posunutí dostala na opačnú stranu, než kde mala byť */
const najdi = (L, od, s, d, D, u0, u1, v0, v1, col) => {
  for (let i = od; i < L.length; i++) {
    const q = L[i], r = (d - q.d0) * s, t = (D - q.d) * s; if (q.col !== col && (r > 3e-4 ? t < 0.0023 : r < -3e-4 ? t > -0.0023 : Math.abs(t) < 0.0023) && Math.min(q.u1, u1) - Math.max(q.u0, u0) > 0.008 && Math.min(q.v1, v1) - Math.max(q.v0, v0) > 0.008) return q;
  }
  return null;
};
const STVRT = Math.PI / 2;
export class Builder {
  constructor() { this.p = []; this.n = []; this.c = []; this.stena = null; }
  tri(a, b, c, col, n) {
    if (!n) { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]; n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const l = Math.hypot(...n) || 1; n = [n[0] / l, n[1] / l, n[2] / l]; }
    _c.set(col);
    for (const q of [a, b, c]) { this.p.push(q[0], q[1], q[2]); this.n.push(n[0], n[1], n[2]); this.c.push(_c.r, _c.g, _c.b); }
  }
  quad(a, b, c, d, col) {
    if (this.stena) for (let o = 0; o < 3; o++) if (Math.abs(a[o] - b[o]) < 5e-4 && Math.abs(a[o] - c[o]) < 5e-4 && Math.abs(a[o] - d[o]) < 5e-4) {
      const u = (o + 1) % 3, v = (o + 2) % 3, u0 = Math.min(a[u], b[u], c[u], d[u]), u1 = Math.max(a[u], b[u], c[u], d[u]), v0 = Math.min(a[v], b[v], c[v], d[v]), v1 = Math.max(a[v], b[v], c[v], d[v]);
      const S = (c[u] - a[u]) * (d[v] - b[v]) - (c[v] - a[v]) * (d[u] - b[u]); if (Math.abs(S) / 2 < 0.97 * (u1 - u0) * (v1 - v0)) break; /* nie je to obdĺžnik v osiach */
      const D = this.stena.pridaj(0, o, S > 0 ? 1 : -1, a[o], u0, u1, v0, v1, col, 9); if (D !== a[o]) [a, b, c, d] = [a, b, c, d].map((q) => { const w = [q[0], q[1], q[2]]; w[o] += D - a[o]; return w; }); break;
    }
    this.tri(a, b, c, col); this.tri(a, c, d, col);
  }
  geo(g, col, m) {
    let q = g.index ? g.toNonIndexed() : g; if (m) q = (q === g ? g.clone() : q).applyMatrix4(m);
    const P = q.attributes.position, N = q.attributes.normal; _c.set(col);
    for (let i = 0; i < P.count; i++) { this.p.push(P.getX(i), P.getY(i), P.getZ(i)); this.n.push(N.getX(i), N.getY(i), N.getZ(i)); this.c.push(_c.r, _c.g, _c.b); }
    return this;
  }
  /** posunie steny kvádra, ktoré by padli na inú farebnú stenu; g = natočenie */
  odsad(x0, x1, y0, y1, z0, z1, col, g) {
    const t = this.stena; if (!t) return [x0, x1, y0, y1, z0, z1];
    x0 = t.pridaj(g, 0, -1, x0, y0, y1, z0, z1, col, x1 - x0); x1 = t.pridaj(g, 0, 1, x1, y0, y1, z0, z1, col, x1 - x0);
    y0 = t.pridaj(g, 1, -1, y0, z0, z1, x0, x1, col, y1 - y0); y1 = t.pridaj(g, 1, 1, y1, z0, z1, x0, x1, col, y1 - y0);
    z0 = t.pridaj(g, 2, -1, z0, x0, x1, y0, y1, col, z1 - z0); z1 = t.pridaj(g, 2, 1, z1, x0, x1, y0, y1, col, z1 - z0); return [x0, x1, y0, y1, z0, z1];
  }
  /** kváder: stred, rozmery, farba, otočenie okolo y (a x) */
  box(x, y, z, w, h, d, col, ry = 0, rx = 0) {
    if (this.stena && !rx) {
      const k = Math.round(ry / STVRT), zv = ry - k * STVRT, c = Math.cos(zv), s = Math.sin(zv), W = Math.abs(k % 2 ? d : w) / 2, H = Math.abs(h) / 2, Z = Math.abs(k % 2 ? w : d) / 2, X = c * x - s * z, Q = s * x + c * z, g = Math.round(zv * 2000);
      const r = this.odsad(X - W, X + W, y - H, y + H, Q - Z, Q + Z, col, g);
      if (r[0] !== X - W || r[1] !== X + W || r[2] !== y - H || r[3] !== y + H || r[4] !== Q - Z || r[5] !== Q + Z) { const A = (r[0] + r[1]) / 2, B = (r[4] + r[5]) / 2; x = c * A + s * B; z = c * B - s * A; y = (r[2] + r[3]) / 2; w = r[1] - r[0]; h = r[3] - r[2]; d = r[5] - r[4]; ry = zv; }
    }
    _m.makeRotationFromEuler(_e.set(rx, ry, 0)).setPosition(x, y, z); return this.tvar(KVADER || (KVADER = sablona(new THREE.BoxGeometry(1, 1, 1))), w, h, d, col);
  }
  /** valec medzi dvoma bodmi */
  rod(a, b, r, col, seg = 6) {
    if (this.stena && r > 0.025 && Math.abs(a[0] - b[0]) < 1e-6 && Math.abs(a[2] - b[2]) < 1e-6) {
      const q = r * 0.75, hr = Math.abs(a[1] - b[1]), s = b[1] > a[1] ? 1 : -1, A = this.stena.pridaj(0, 1, -s, a[1], a[2] - q, a[2] + q, a[0] - q, a[0] + q, col, hr), B = this.stena.pridaj(0, 1, s, b[1], a[2] - q, a[2] + q, a[0] - q, a[0] + q, col, hr);
      if (A !== a[1]) a = [a[0], A, a[2]]; if (B !== b[1]) b = [b[0], B, b[2]];
    }
    _a.set(a[0], a[1], a[2]); _b.set(b[0], b[1], b[2]); _d.copy(_b).sub(_a); const l = _d.length(); let duta = false;
    if (TYCE.hrube && this.stena) { const s = r < 0.04 ? 3 : r < 0.12 ? 4 : r < 0.4 ? 6 : 10; duta = r < 0.12 && l > r * 2.5; if (s < seg) { seg = s; if (s < 5) r *= s < 4 ? 1.22 : 1.1; } }
    const kl = duta ? -seg : seg; let T = VALCE.get(kl); if (!T) VALCE.set(kl, T = sablona(new THREE.CylinderGeometry(1, 1, 1, seg, 1, duta)));
    _m.compose(_a.add(_b).multiplyScalar(0.5), _q.setFromUnitVectors(HORE, _d.normalize()), JEDNA); return this.tvar(T, r, l, r, col);
  }
  /** pridá hotovú šablónu s rozmermi sx, sy, sz, posunutú maticou _m; kvádrov a tyčí sú v stanici desaťtisíce, preto bez medzikrokov */
  tvar(T, sx, sy, sz, col) {
    const { p, n } = T, e = _m.elements, ku = sx > 0 ? 1 : -1, kv = sy > 0 ? 1 : -1, kw = sz > 0 ? 1 : -1, P = this.p, N = this.n, K = this.c; _c.set(col); const { r, g, b } = _c;
    for (let i = 0; i < p.length; i += 3) {
      const x = p[i] * sx, y = p[i + 1] * sy, z = p[i + 2] * sz, u = n[i] * ku, v = n[i + 1] * kv, w = n[i + 2] * kw; P.push(e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]);
      N.push(e[0] * u + e[4] * v + e[8] * w, e[1] * u + e[5] * v + e[9] * w, e[2] * u + e[6] * v + e[10] * w); K.push(r, g, b);
    }
    if (this.dopln) this.dopln(); /* autá si ku každému bodu pridávajú povrch (src/vozidla.js) */ return this;
  }
  get empty() { return !this.p.length; }
  build() {
    if (this.stena) this.stena.m.clear();
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); return g;
  }
}
/** Drobné trojuholníky (tenké tyče, hrany a malé diely) presunie na koniec siete a do userData.hl zapíše, koľko bodov má zvyšok. Z diaľky sa potom kreslí len ten: menej ako 12 cm na telefóne od 90 m nevidno. */
export function drobneNaKoniec(g) {
  const P = g.attributes.position.array, n = P.length / 9, D = new Uint8Array(n); let k = 0;
  for (let t = 0, i = 0; t < n; t++, i += 9) {
    const ax = P[i + 3] - P[i], ay = P[i + 4] - P[i + 1], az = P[i + 5] - P[i + 2], bx = P[i + 6] - P[i], by = P[i + 7] - P[i + 1], bz = P[i + 8] - P[i + 2], cx = bx - ax, cy = by - ay, cz = bz - az;
    const l = Math.sqrt(Math.max(ax * ax + ay * ay + az * az, bx * bx + by * by + bz * bz, cx * cx + cy * cy + cz * cz)), w = Math.hypot(ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx) / (l || 1); // l = najdlhšia strana, w = šírka
    if (w < 0.06 || (w < 0.12 && l < 1.5)) D[t] = 1; else k++;
  }
  g.userData.hl = k * 3; if (!k || k === n) return g;
  for (const a of Object.values(g.attributes)) { const A = a.array, s = a.itemSize * 3, B = new A.constructor(A.length); let i = 0, j = k * s; for (let t = 0; t < n; t++) { const o = t * s; if (D[t]) { for (let q = 0; q < s; q++) B[j++] = A[o + q]; } else for (let q = 0; q < s; q++) B[i++] = A[o + q]; } a.array = B; }
  return g;
}
/** skladačka stavieb: to isté, len sa v nej nebijú plochy v tej istej rovine */
export class Stavbar extends Builder {
  constructor() { super(); this.stena = new Steny(); /** zvislé tyče od 3 m [x, z] v súradniciach skladačky: stožiare, vysielače a lampy, ktorým sa vyhýbajú stromy (land.stoziare) */ this.zvisle = []; /** zvislé valce [x, z, y0, y1, polomery], z nich src/vystrazne.js spozná komíny */ this.valce = []; }
  geo(g, col, m) {
    const o = this.p.length; super.geo(g, col, m); if (g.type !== 'CylinderGeometry') return this; const P = this.p; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = o; i < P.length; i += 3) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); y0 = Math.min(y0, P[i + 1]); y1 = Math.max(y1, P[i + 1]); z0 = Math.min(z0, P[i + 2]); z1 = Math.max(z1, P[i + 2]); }
    const x = (x0 + x1) / 2, z = (z0 + z1) / 2, r = Math.max(x1 - x0, z1 - z0) / 2; if (y1 - y0 < 0.3 || r > 9) return this; let a = 0, b = 0; for (let i = o; i < P.length; i += 3) { const d = Math.hypot(P[i] - x, P[i + 2] - z); if (P[i + 1] > y1 - 0.01) b = Math.max(b, d); else if (P[i + 1] < y0 + 0.01) a = Math.max(a, d); else return this; /* ležatý alebo šikmý */ }
    this.valce.push({ x, z, y0, y1, r0: a, r1: b }); return this;
  }
  rod(a, b, r, col, seg) {
    const h = Math.abs(a[1] - b[1]); if (h >= 3 && Math.hypot(a[0] - b[0], a[2] - b[2]) < h * 0.2) { const d = a[1] < b[1] ? a : b; if (!this.zvisle.some((q) => Math.abs(q[0] - d[0]) < 0.1 && Math.abs(q[1] - d[2]) < 0.1)) this.zvisle.push([d[0], d[2]]); }
    if (r > 0.3 && h > 1 && Math.hypot(a[0] - b[0], a[2] - b[2]) < 0.01) this.valce.push({ x: a[0], z: a[2], y0: Math.min(a[1], b[1]), y1: Math.max(a[1], b[1]), r0: r, r1: r });
    return super.rod(a, b, r, col, seg);
  }
}
