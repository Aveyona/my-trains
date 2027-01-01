// Letiská ako údaje: dráhy, rolovacie dráhy, odstavné plochy, hangáre, budovy, veže, rukávy, svetlá a ploty. Kreslí ich rovnako hra aj Map editor.
// Základ je assets/letiska.json ({ L: [letisko] }, letisko: { id, icao, n, p, typ, vyska, hr, prvky, m, zr }), úpravy z editora sú v tej istej tabuľke ako ostatné (src/upravy.js).
// Prvok: { k, t: 'let', d: 'letisko', p: [lon·1e7, lat·1e7] stred, q: druh, l, w, h: dĺžka, šírka a výška v decimetroch, a: uhol dĺžky od severu v smere hodín v desatinách stupňa, po: povrch, f: farba, n: nápis alebo označenie dráhy,
//   b: pôdorys [východ, sever] v dm od p (len plochy a budovy; l, w a a sú potom iba obal), vk: výška zeme na koncoch dráhy v m n. m., s: strecha 0 rovná, 1 sedlová, 2 oblúková, od: 1 = odhad, o: číslo prvku v OpenStreetMap }. Úprava s rovnakým k nahradí základ, x: 1 ho odstráni.
import * as THREE from 'three';
import { Builder } from './build.js';
import { poVetre } from './dym.js';

export const DRUHY_LET = [
  { n: 'Dráha', l: 8000, w: 300, po: 2, ciara: 1, min: [1000, 60], max: [45000, 1000] },
  { n: 'Rolovacia dráha', l: 2000, w: 100, po: 0, ciara: 1, min: [50, 30], max: [45000, 600] },
  { n: 'Odstavná plocha', l: 800, w: 500, po: 1, min: [50, 50], max: [20000, 10000] },
  { n: 'Hangár', l: 250, w: 300, h: 80, s: 2, f: 0xb9c2c4, min: [60, 60], max: [2500, 2500], hh: [30, 500] },
  { n: 'Budova', l: 300, w: 120, h: 70, s: 0, f: 0xd9d6cc, min: [30, 30], max: [4000, 3000], hh: [25, 600] },
  { n: 'Riadiaca veža', l: 70, w: 70, h: 250, f: 0xe2e2dc, min: [30, 30], max: [300, 300], hh: [60, 1000] },
  { n: 'Veterný rukáv', l: 10, w: 10, h: 60, f: 0xff6a1f, min: [10, 10], max: [10, 10], hh: [20, 150] },
  { n: 'Svetlá dráhy', l: 8000, w: 320, ciara: 1, min: [200, 30], max: [45000, 1000] },
  { n: 'Plot', l: 1000, w: 10, h: 20, ciara: 1, min: [20, 10], max: [45000, 10], hh: [5, 50] },
];
export const POVRCH_LET = ['Asfalt', 'Betón', 'Tráva'];
const RAD = Math.PI / 180, B = 5000, FAR = [['#4c4e51', '#5b5d60', '#8c8b85'], ['#a3a19a', '#96948d', '#a5a39b'], ['#7f9c4c', '#86a152', '#7f9c4c']];

/** prvok v metroch sveta hry: stred, polovice strán, smer dĺžky [dx, dz] a kolmica doprava [nx, nz], pôdorys */
export function geom(net, u) {
  const x = net.X(u.p[0]), z = net.Z(u.p[1]), a = u.a / 10 * RAD, dx = Math.sin(a), dz = -Math.cos(a), g = { u, q: u.q, x, z, L: u.l / 20, W: u.w / 20, H: (u.h || 0) / 10, dx, dz, nx: -dz, nz: dx };
  g.pts = u.b ? u.b.map(([e, n]) => [x + e / 10, z - n / 10]) : [[1, -1], [1, 1], [-1, 1], [-1, -1]].map(([s, t]) => [x + dx * g.L * s + g.nx * g.W * t, z + dz * g.L * s + g.nz * g.W * t]);
  g.x0 = Math.min(...g.pts.map((p) => p[0])); g.x1 = Math.max(...g.pts.map((p) => p[0])); g.z0 = Math.min(...g.pts.map((p) => p[1])); g.z1 = Math.max(...g.pts.map((p) => p[1])); return g;
}
/** zmení rozmery alebo uhol; pôdorys sa natiahne a otočí s nimi. Ručne zadaný rozmer už nie je odhad. */
export function zmenPrvok(u, z) {
  const o = { ...u, ...z }; delete o.od; if (u.b && (o.l !== u.l || o.w !== u.w || o.a !== u.a)) {
    const a = u.a / 10 * RAD, c = o.a / 10 * RAD; o.b = u.b.map(([e, n]) => { const s = (e * Math.sin(a) + n * Math.cos(a)) * o.l / u.l, t = (e * Math.cos(a) - n * Math.sin(a)) * o.w / u.w; return [Math.round(s * Math.sin(c) + t * Math.cos(c)), Math.round(s * Math.cos(c) - t * Math.sin(c))]; });
  }
  if (u.vk && (o.l !== u.l || o.a !== u.a || o.p !== u.p)) delete o.vk; return o;
}
const vnutri = (P, x, z) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };
const kraj2 = (P, x, z) => { let m = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const dx = P[i][0] - P[j][0], dz = P[i][1] - P[j][1], k = Math.max(0, Math.min(1, ((x - P[j][0]) * dx + (z - P[j][1]) * dz) / (dx * dx + dz * dz || 1e-9))); m = Math.min(m, Math.hypot(P[j][0] + dx * k - x, P[j][1] + dz * k - z)); } return m; };
/** označenie prahu, na ktorý sa pristáva v smere a (stupne), z textu „08/26“; bez textu z uhla */
export function cisloDrahy(n, a) { const P = String(n || '').split('/').map((t) => t.trim()).filter(Boolean), r = (t) => Math.abs(((parseInt(t, 10) * 10 - a) % 360 + 540) % 360 - 180); return P.length && P.every((t) => /^\d{1,2}[LRC]?$/i.test(t)) ? P.sort((x, y) => r(x) - r(y))[0].toUpperCase().padStart(/\d{2}/.test(P[0]) ? 2 : 1, '0') : String(Math.round(a / 10) % 36 || 36).padStart(2, '0'); }

/** všetky prvky letísk: základ zo súboru a úpravy z editora */
export class Letiska {
  constructor(net) { this.net = net; this.L = []; this.Z = new Map(); this.A = new Map(); this.ver = 1; this.C = null; this.caka = Promise.resolve(); }
  /** stiahne základné letiská; bez súboru ostanú len prvky z editora */
  nacitaj(url) { if (!url) return this.caka; return this.caka = fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status)))).then((j) => this.zaklad(j.L || [])).catch(() => {}); }
  zaklad(L) { this.L = L; this.Z.clear(); for (const l of L) if (!l.zr) for (const u of l.prvky || []) if (DRUHY_LET[u.q]) this.Z.set(u.k, { a: 0, ...u, t: 'let', d: 'letisko' }); this.zmena(); }
  pridaj(u) { this.A.set(u.k, u); this.zmena(); } odober(k) { if (this.A.delete(k)) this.zmena(); } vymaz() { this.A.clear(); this.zmena(); }
  zmena() { this.ver++; this.C = null; }
  /** platný prvok podľa kľúča */
  prvok(k) { const u = this.A.get(k) || this.Z.get(k); return u && !u.x ? u : null; }
  /** všetky platné prvky v metroch sveta; počítajú sa raz po zmene alebo po novom počiatku krajiny */
  prvky() {
    const r = this.net.raw; if (!r) return []; if (this.C && this.raw === r) return this.C; this.raw = r; const o = []; for (const [k, u] of this.Z) if (!this.A.has(k)) o.push(geom(this.net, u)); for (const u of this.A.values()) if (!u.x && DRUHY_LET[u.q]) o.push(geom(this.net, u));
    this.C = o; this.hr = this.L.filter((l) => l.hr && !l.zr).map((l) => { const x = this.net.X(l.p[0]), z = this.net.Z(l.p[1]), pts = l.hr.map(([e, n]) => [x + e / 10, z - n / 10]), X = pts.map((p) => p[0]), Y = pts.map((p) => p[1]); return { pts, x0: Math.min(...X), x1: Math.max(...X), z0: Math.min(...Y), z1: Math.max(...Y) }; });
    this.g = new Map(); const K = 200; for (const e of o) if (e.q < 6) { const R = 10; for (let a = Math.floor((e.x0 - R) / K); a <= Math.floor((e.x1 + R) / K); a++) for (let b = Math.floor((e.z0 - R) / K); b <= Math.floor((e.z1 + R) / K); b++) { const k = a + ',' + b; if (!this.g.has(k)) this.g.set(k, []); this.g.get(k).push(e); } } return o;
  }
  /** nesmie tu hra postaviť strom alebo dom z mapy? */
  skr(d, x, z) {
    if (d !== 'strom' && d !== 'dom' && d !== 'lampa') return false; this.prvky(); for (const h of this.hr || []) if (x > h.x0 && x < h.x1 && z > h.z0 && z < h.z1 && vnutri(h.pts, x, z)) return true;
    const l = this.g && this.g.get(Math.floor(x / 200) + ',' + Math.floor(z / 200)); if (!l) return false; const R = d === 'strom' ? 8 : 0.5;
    for (const e of l) if (x > e.x0 - R && x < e.x1 + R && z > e.z0 - R && z < e.z1 + R && (vnutri(e.pts, x, z) || kraj2(e.pts, x, z) < R)) return true; return false;
  }
  /** plochy (q 0 až 2) v obdĺžniku, zoradené tak, ako sa maľujú */
  plochy(x0, z0, x1, z1) { return this.prvky().filter((e) => e.q < 3 && e.x1 > x0 && e.x0 < x1 && e.z1 > z0 && e.z0 < z1).sort((a, b) => b.q - a.q); }
  /** terén pod dráhou so známymi výškami koncov je rovný ako v skutočnosti, 40 m od okraja prejde do svahu */
  rovnaj(g, m, x0, z0, st) {
    const w = (m - 1) * st; for (const e of this.prvky()) { const V = e.u.vk; if (e.q !== 0 || !V || e.x1 + 40 < x0 || e.x0 - 40 > x0 + w || e.z1 + 40 < z0 || e.z0 - 40 > z0 + w) continue; const h0 = this.net.raw.h0;
      for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) { const X = x0 + i * st - e.x, Z = z0 + j * st - e.z, s = X * e.dx + Z * e.dz, t = Math.abs(X * e.nx + Z * e.nz), d = Math.hypot(Math.max(0, Math.abs(s) - e.L), Math.max(0, t - e.W - 3)); if (d > 40) continue; const k = Math.max(0, Math.min(1, (s + e.L) / (2 * e.L))), y = V[0] + (V[1] - V[0]) * k - h0, f = 1 - d / 40, q = f * f * (3 - 2 * f); g[j * m + i] += (y - g[j * m + i]) * q; } }
  }
  /** namaľuje plochy do povrchu krajiny; k = bodov na meter, m = maska porastu (v ďalekej krajine nie je) */
  maluj(c, m, x0, z0, x1, z1, k) {
    const P = this.plochy(x0, z0, x1, z1); if (!P.length) return false; const jemne = k > 1, lw = (v) => Math.max(v, 1.2 / k);
    for (const e of P) {
      const F = FAR[e.u.po ?? 0] || FAR[0], tr = e.u.po === 2, sir = Math.max(2 * e.W, 0.9 / k); for (const g of m ? [c, m] : [c]) { g.save(); g.globalAlpha = 1; g.fillStyle = g === m ? '#000000' : e.u.f !== undefined && e.q === 2 ? '#' + e.u.f.toString(16).padStart(6, '0') : F[e.q]; if (e.u.b) { g.beginPath(); e.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fill(); } g.transform(e.dx, e.dz, e.nx, e.nz, e.x, e.z); if (!e.u.b) g.fillRect(-e.L, -sir / 2, 2 * e.L, sir); }
      const L = e.L, W = e.W, ob = (f, a, b, l, w) => { c.fillStyle = f; c.fillRect(a - l / 2, b - w / 2, l, w); };
      if (e.q === 0 && tr) { if (jemne) { for (let s = -L; s < L; s += 24) ob('rgba(96,128,52,.35)', s + 6, 0, 12, 2 * W); } for (const t of [-1, 1]) { for (let s = -L; s <= L; s += 50) ob('#f2f2ea', Math.max(-L + 1.5, Math.min(L - 1.5, s)), t * W, jemne ? 3 : 6, lw(0.6)); ob('#f2f2ea', t * L, 0, lw(0.5), 2 * W); } }
      if (e.q === 0 && !tr) {
        const bi = '#eeeeea', o = W < 9 ? 0.55 : 1; if (k > 0.1) for (const t of [-1, 1]) ob(bi, 0, t * (W - 0.9), 2 * L - 4, lw(0.6 * o));
        for (let s = -L + 75; s < L - 75; s += 50) ob(bi, s + 15, 0, 30, lw(0.5 * o)); if (jemne) for (const t of [-1, 1]) {
          const n = Math.max(2, Math.floor((W - 2) / 1.8 / 2) * 2); for (let i = 0; i < n; i++) for (const r of [-1, 1]) ob(bi, t * (L - 15), r * (1.6 + i / 2 * 3.6 * (W - 2) / (n * 1.8 + 1)), 20, 1.3 * o); if (L > 600 && W > 14) for (const r of [-1, 1]) ob(bi, t * (L - 320), r * 8, 45, 4);
          c.save(); c.translate(t * (L - 40), 0); c.rotate(t < 0 ? Math.PI / 2 : -Math.PI / 2); c.fillStyle = bi; c.font = `700 ${11 * o}px Arial,sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(cisloDrahy(e.u.n, (e.u.a / 10 + (t < 0 ? 0 : 180)) % 360), 0, 0); c.restore(); }
      }
      if (e.q === 1 && !tr && k > 0.4) ob('#e4b52e', 0, 0, 2 * L, lw(0.25));
      if (e.q === 2 && !tr && jemne) { c.save(); if (e.u.b) { c.transform(e.dx, e.nx, e.dz, e.nz, -e.x * e.dx - e.z * e.dz, -e.x * e.nx - e.z * e.nz); c.beginPath(); e.pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); c.clip(); c.transform(e.dx, e.dz, e.nx, e.nz, e.x, e.z); } for (let s = -L + 7.5; s < L; s += 7.5) ob('rgba(60,60,58,.28)', s, 0, 0.12, 2 * W); for (let t = -W + 7.5; t < W; t += 7.5) ob('rgba(60,60,58,.28)', 0, t, 2 * L, 0.12); c.restore(); }
      c.restore(); if (m) m.restore();
    }
    return true;
  }
}

// ------------------------------------------------------------ budovy a zariadenia v 3D
const SKLO = 0x35505c, tma = (f, k) => new THREE.Color(f).multiplyScalar(k).getHex();
/** stena s oknami a strechou nad ľubovoľným pôdorysom (body [s, t] v metroch, proti smeru hodín pri pohľade zhora sa nerieši, steny sú obojstranné) */
function podorys(b, P, H, f, okna) {
  const n = P.length; let pl = 0; for (let i = 0; i < n; i++) { const a = P[i], c = P[(i + 1) % n]; pl += a[0] * c[1] - c[0] * a[1]; } const Q = pl > 0 ? [...P].reverse() : P; // steny von
  Q.forEach((a, i) => { const c = Q[(i + 1) % n], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (l < 0.1) return; b.quad([a[0], -3, a[1]], [c[0], -3, c[1]], [c[0], H, c[1]], [a[0], H, a[1]], f);
    if (okna && l > 4) { const ox = -(c[1] - a[1]) / l * 0.06, oz = (c[0] - a[0]) / l * 0.06, po = Math.max(1, Math.round(H / 3.6)), vp = H / po, k = Math.floor(l / 3.2); for (let p = 0; p < po; p++) for (let j = 0; j < k; j++) { const u = (j + 0.5) / k, d = 1.15 / l, A = [a[0] + (c[0] - a[0]) * (u - d) + ox, a[1] + (c[1] - a[1]) * (u - d) + oz], C = [a[0] + (c[0] - a[0]) * (u + d) + ox, a[1] + (c[1] - a[1]) * (u + d) + oz], y0 = p * vp + vp * 0.3, y1 = p * vp + vp * 0.8; b.quad([A[0], y0, A[1]], [C[0], y0, C[1]], [C[0], y1, C[1]], [A[0], y1, A[1]], SKLO); } } });
  const S = THREE.ShapeUtils.triangulateShape(Q.map((p) => new THREE.Vector2(p[0], p[1])), []); for (const [i, j, k] of S) { const hore = (Q[j][1] - Q[i][1]) * (Q[k][0] - Q[i][0]) - (Q[j][0] - Q[i][0]) * (Q[k][1] - Q[i][1]) > 0, A = hore ? [i, j, k] : [i, k, j]; b.tri(...A.map((n) => [Q[n][0], H, Q[n][1]]), tma(f, 0.72), [0, 1, 0]); } // strecha musí byť lícom hore
}
/** tvar budovy v metroch: x = smer dĺžky, z = kolmica doprava, zem je y = 0; steny siahajú pod zem kvôli svahu */
export function stavbaLet(u, pts, cast) {
  const b = new Builder(), D = DRUHY_LET[u.q], L = u.l / 20, W = u.w / 20, H = (u.h || D.h || 60) / 10, f = u.f ?? D.f ?? 0xcccccc, s = u.b ? 0 : u.s ?? D.s ?? 0;
  if (u.q === 3 || u.q === 4) {
    const P = pts || [[L, -W], [L, W], [-L, W], [-L, -W]];
    if (!s) podorys(b, P, H, f, u.q === 4); else { // strecha má hrebeň v smere dĺžky
      const n = s === 1 ? 2 : 10, st = H * (s === 1 ? 0.68 : 0.45), R = Array.from({ length: n + 1 }, (_, i) => { const t = -1 + 2 * i / n; return [t * W, s === 1 ? H - Math.abs(t) * (H - st) : st + Math.sqrt(Math.max(0, 1 - t * t)) * (H - st)]; });
      podorys(b, P, st, f, u.q === 4); const r = tma(f, 0.78), o = 0.3; for (let i = 0; i < n; i++) { const [a, ya] = R[i], [c, yc] = R[i + 1]; b.quad([-L - o, ya + 0.08, a], [-L - o, yc + 0.08, c], [L + o, yc + 0.08, c], [L + o, ya + 0.08, a], r); for (const e of [-1, 1]) { const A = [e * L, st, a], B1 = [e * L, st, c], C = [e * L, yc, c], E = [e * L, ya, a]; if (e > 0) b.quad(A, E, C, B1, f); else b.quad(A, B1, C, E, f); } }
    }
    if (u.q === 3) { const v = Math.min((s ? H * 0.72 : H) - 0.6, H - 0.8), w = W * 0.82, n = Math.max(2, Math.round(w * 2 / 5)); for (let i = 0; i < n; i++) { const t = -w + (i + 0.5) * 2 * w / n; b.box(L + 0.08, v / 2, t, 0.16, v, 2 * w / n - 0.12, tma(f, i % 2 ? 0.62 : 0.68)); } b.box(L + 0.1, v + 0.15, 0, 0.3, 0.3, 2 * w + 0.4, 0x5a6064); }
  } else if (u.q === 5) {
    const r = Math.min(L, W), k = H * 0.78; b.box(0, k / 2 - 1.5, 0, 1.3 * r, k + 3, 1.3 * r, f); for (let y = 3; y < k - 3; y += 3.6) b.box(0, y, 0, 1.3 * r + 0.1, 1, 0.9, SKLO); const c = k + 0.3; b.box(0, c, 0, 2.3 * r, 0.6, 2.3 * r, tma(f, 0.8)); b.box(0, c + 1.6, 0, 1.9 * r, 2.6, 1.9 * r, SKLO);
    for (const a of [-1, 1]) for (const e of [-1, 1]) b.box(a * 0.95 * r, c + 1.6, e * 0.95 * r, 0.16, 2.6, 0.16, 0xe8e8e4); b.box(0, c + 3.1, 0, 2.2 * r, 0.4, 2.2 * r, tma(f, 0.7)); b.rod([0, c + 3.2, 0], [0, H + 1.5, 0], 0.07, 0xd8d8d8);
  } else if (u.q === 6) { // rukáv ukazuje v smere dĺžky; cast 1 = len stožiar, 2 = len rukáv s počiatkom v úchyte (v hre sa natáča po vetre)
    if (cast !== 2) b.rod([0, -0.5, 0], [0, H, 0], 0.07, 0xe6e6e2, 6); const Y0 = cast === 2 ? 0 : H - 0.45; if (cast !== 1) for (let i = 0; i < 5; i++) { const a = 0.45 - i * 0.05, c = 0.45 - (i + 1) * 0.05, F = i % 2 ? 0xf4f4f0 : f, X = 0.15 + i * 0.7, Y = Y0 - i * 0.14; for (let j = 0; j < 8; j++) { const q = j / 8 * 6.2832, v = (j + 1) / 8 * 6.2832, M = (x, y, r, g) => [x, y + Math.sin(g) * r, Math.cos(g) * r]; b.quad(M(X, Y, a, q), M(X, Y, a, v), M(X + 0.7, Y - 0.14, c, v), M(X + 0.7, Y - 0.14, c, q), F); b.quad(M(X, Y, a, v), M(X, Y, a, q), M(X + 0.7, Y - 0.14, c, q), M(X + 0.7, Y - 0.14, c, v), tma(F, 0.8)); } }
  } return b;
}

const DOSAH = { 3: 6000, 4: 6000, 5: 9000, 6: 1500, 7: 5000, 8: 900 };
let svetM = null;
export class LetiskoPrvky {
  /** vrstva = vrstva kamery v editore */
  constructor(scene, net, land, vrstva) { Object.assign(this, { scene, net, land, vrstva }); this.M = new Map(); this.L = []; this.t = 0; }
  reset() { for (const m of this.M.values()) this.zrus(m); this.M.clear(); this.L = []; this.t = 0; }
  zrus(m) { if (m.G) { this.scene.remove(m.G); m.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); m.G = null; } }
  /** výška zeme aj mimo hotovej krajiny: z hrubších dlaždíc výšok, ktoré má ďaleká krajina */
  zem(x, z) {
    const a = this.land.at(x, z); if (a) return a[0]; const T = this.land.t; if (!T) return null;
    for (const zz of [12, 10]) { const u = T.tx(x, zz) * 512 - 0.5, v = T.ty(z, zz) * 512 - 0.5, i = Math.floor(u), j = Math.floor(v), q = T.d.get(zz + '/' + (i >> 9) + '/' + (j >> 9)); if (q && q.ok === 1 && q.data.h) { const h = q.data.h[(j & 511) * 512 + (i & 511)]; if (h === h) return h - 0.5; } } return null;
  }
  update(c) {
    const lt = this.land.up && this.land.up.let; if (!lt) return; if (this.gen !== this.net.gen) { this.reset(); this.gen = this.net.gen; } const n = performance.now(); if (this.ver === lt.ver && n - this.t < 1000) return; this.t = n; this.ver = lt.ver; const vid = new Set(); this.L = [];
    for (const e of lt.prvky()) {
      const D = DOSAH[e.q]; if (c.x < e.x0 - (D || 3000) || c.x > e.x1 + (D || 3000) || c.z < e.z0 - (D || 3000) || c.z > e.z1 + (D || 3000)) continue; const k = e.u.k; let y = this.zem(e.x, e.z); if (y === null) continue;
      if (e.q === 3 || e.q === 4 || e.q === 5) y = Math.min(y + 1.5, Math.max(y, ...e.pts.map((p) => this.zem(p[0], p[1]) ?? -1e9))); // budova stojí podľa vyššieho rohu, steny siahajú pod zem
      this.L.push({ d: 'letisko', k, q: e.q, x: e.x, z: e.z, y: e.q < 3 ? y - 0.8 : y - 0.2, r: Math.max(...e.pts.map((p) => Math.hypot(p[0] - e.x, p[1] - e.z))), h: e.q < 3 ? 1.4 : e.q === 7 ? 1.5 : e.H + 0.6, pts: e.pts, u: e.u }); if (e.q < 3) continue;
      vid.add(k); const s = JSON.stringify(e.u) + ':' + Math.round(y * 5) + (e.q > 6 ? ':' + this.ciaraVys(e).map((q) => Math.round(q * 2)).join() : ''); let m = this.M.get(k); if (!m) this.M.set(k, m = {}); if (m.s !== s) { this.zrus(m); m.s = s; this.postav(m, e, y); }
    }
    for (const [k, m] of this.M) if (!vid.has(k)) { this.zrus(m); this.M.delete(k); }
  }
  /** výšky zeme pozdĺž plota alebo radu svetiel po 40 m */
  ciaraVys(e) { const n = Math.max(1, Math.ceil(2 * e.L / 40)), o = []; let y = 0; for (let i = 0; i <= n; i++) { const s = -e.L + 2 * e.L * i / n, h = this.zem(e.x + e.dx * s, e.z + e.dz * s); if (h !== null) y = h; o.push(y); } return o; }
  postav(m, e, y) {
    const G = m.G = new THREE.Group(); G.position.set(e.x, 0, e.z); // x modelu = smer dĺžky, z = kolmica doprava
    G.rotation.y = Math.atan2(-e.dz, e.dx);
    if (e.q === 7 || e.q === 8) {
      const V = this.ciaraVys(e), vy = (s) => { const t = (s + e.L) / (2 * e.L) * (V.length - 1), i = Math.min(V.length - 2, Math.floor(t)); return V[i] + (V[i + 1] - V[i]) * (t - i); };
      if (e.q === 8) { const b = new Builder(), n = Math.max(1, Math.ceil(2 * e.L / 5)), H = e.H || 2, f = e.u.f ?? 0x8a9290; for (let i = 0; i <= n; i++) { const s = -e.L + 2 * e.L * i / n, a = vy(s); b.box(s, a + H / 2, 0, 0.07, H, 0.07, f); if (i < n) { const q = -e.L + 2 * e.L * (i + 1) / n, c = vy(q); for (let j = 1; j <= 5; j++) b.rod([s, a + H * j / 5, 0], [q, c + H * j / 5, 0], 0.014, f, 3); } } const o = new THREE.Mesh(b.build(), this.land.deckM); G.add(o); }
      else { // okraje biele, konce zelené a červené, aby bolo zo vzduchu vidno smer
        const P = [], C = [], b = new Builder(), bod = (s, t, r) => { const h = vy(s); b.box(s, h + 0.15, t, 0.22, 0.3, 0.22, 0xd8d8d0); P.push(s, h + 0.5, t); C.push(...r); }, n = Math.max(1, Math.round(2 * e.L / 60)); for (let i = 0; i <= n; i++) for (const t of [-1, 1]) bod(-e.L + 2 * e.L * i / n, t * e.W, [1, 0.97, 0.85]); const k = Math.max(2, Math.round(2 * e.W / 4)); for (let i = 1; i < k; i++) { bod(-e.L - 1, -e.W + 2 * e.W * i / k, [0.3, 1, 0.45]); bod(e.L + 1, -e.W + 2 * e.W * i / k, [1, 0.25, 0.2]); }
        svetM ||= new THREE.PointsMaterial({ size: 1.5, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, fog: false }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); G.add(new THREE.Points(g, svetM), new THREE.Mesh(b.build(), this.land.deckM)); }
    } else { const P = e.u.b ? e.pts.map(([x, z]) => [(x - e.x) * e.dx + (z - e.z) * e.dz, (x - e.x) * e.nx + (z - e.z) * e.nz]) : null, o = new THREE.Mesh(stavbaLet(e.u, P, e.q === 6 && !this.vrstva ? 1 : 0).build(), this.land.deckM); o.position.y = y; o.castShadow = o.receiveShadow = true; G.add(o);
      if (e.q === 6 && !this.vrstva) { const r = poVetre(new THREE.Mesh(stavbaLet(e.u, null, 2).build(), this.land.deckM), 0, 1.1); r.position.y = y + e.H - 0.45; r.castShadow = true; G.add(r); } }
    if (this.vrstva) G.traverse((q) => q.layers.set(this.vrstva)); this.scene.add(G);
  }
}
