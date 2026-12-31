// Priecestie: stĺpik s krížom a výstražníkom, pohon závory, rameno a skriňa podľa slovenských priecestí.
// Miestna sústava stĺpika: +z hľadí na prichádzajúceho vodiča, cesta je vľavo od neho (−x), y = 0 je povrch cesty.
import * as THREE from 'three';
import { kolajnica } from './uzke.js';
import { Stavbar as Builder } from './build.js';
import { ROADS, sirka } from './paint.js';
import { MEADOW } from './nature.js';
import { zasnez } from './rocne.js';
import { VR } from './upravy.js';

/** ako ďaleko po ceste od krajnej koľaje stojí závora: stĺpik ani koniec ramena nesmú zasahovať do prejazdu, ani keď cesta ide šikmo */
export const odstup = (w, nu, nv) => Math.max(4.6, 3.0 + Math.abs(nv) * (w / 2 + 1.2)) / Math.max(0.4, nu);

const ZLTA = 0xf0c21c, CIERNA = 0x17191b, BIELA = 0xf1f0ea, CERV = 0xc4231d, SIVA = 0xc3c8c8, KOV = 0x8f979a;
const doska = (w, h, r) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y).lineTo(x - r, -y).quadraticCurveTo(x, -y, x, -y + r).lineTo(x, y - r).quadraticCurveTo(x, y, x - r, y).lineTo(-x + r, y).quadraticCurveTo(-x, y, -x, y - r).lineTo(-x, -y + r).quadraticCurveTo(-x, -y, -x + r, -y); return s; };
const M = (x, y, z, rz = 0) => new THREE.Matrix4().makeRotationZ(rz).setPosition(x, y, z);
/** šikmé žlto-čierne pruhy na hrane skrine */
const pruhy = (b, x, y0, y1, z, w, dir = 1) => { b.box(x, (y0 + y1) / 2, z, w, y1 - y0, 0.012, ZLTA); for (let y = y0; y < y1 - 0.12; y += 0.24) b.quad([x - w / 2, y + (dir > 0 ? 0 : 0.1), z + 0.008], [x + w / 2, y + (dir > 0 ? 0.1 : 0), z + 0.008], [x + w / 2, y + (dir > 0 ? 0.22 : 0.12), z + 0.008], [x - w / 2, y + (dir > 0 ? 0.12 : 0.22), z + 0.008], CIERNA); };

export const LAMPY = [[-0.19, 2.5], [0.19, 2.5]], OS = 0.98, RZ = 0.36; // stredy červených svetiel, výška čapu ramena a jeho rovina

export function stlpik(bar, el) {
  const b = new Builder(); b.box(0, -0.62, 0, 0.62, 1.2, 0.62, 0xa9a69c).rod([0, -0.05, 0], [0, 3.62, 0], 0.062, KOV, 10).rod([0, 0, 0], [0, 0.9, 0], 0.085, KOV, 10);
  b.box(0, 0.24, 0.02, 0.34, 0.42, 0.34, CIERNA).box(0, 0.36, 0.2, 0.28, 0.24, 0.03, BIELA); pruhy(b, 0, 0.05, 0.22, 0.2, 0.28); // päta
  for (const [w, h, z, d, c] of [[0.86, 0.84, 0.1, 0.05, BIELA], [0.78, 0.76, 0.13, 0.03, CIERNA]]) b.geo(new THREE.ExtrudeGeometry(doska(w, h, 0.09), { depth: d, bevelEnabled: false, curveSegments: 3 }), c, M(0, 2.4, z)); b.box(0, 2.42, 0.0, 0.62, 0.56, 0.2, CIERNA).box(0, 2.05, 0.0, 0.16, 0.1, 0.2, KOV);
  for (const [x, y] of [...LAMPY, [0, 2.2]]) { const v = new THREE.CylinderGeometry(0.135, 0.135, 0.2, 12, 1, true, -Math.PI / 2, Math.PI); const g = v.toNonIndexed(), h = g.clone(); { const p = h.attributes.position, q = h.attributes.normal; for (let i = 0; i < p.count; i += 3) { const t = [p.getX(i), p.getY(i), p.getZ(i)]; p.setXYZ(i, p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1)); p.setXYZ(i + 1, ...t); } for (let i = 0; i < q.count; i++) q.setXYZ(i, -q.getX(i), -q.getY(i), -q.getZ(i)); } const m = new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(x, y, 0.25); b.geo(g, CIERNA, m).geo(h, 0x0c0d0e, m); }
  b.geo(new THREE.CircleGeometry(0.1, 16), 0x2b2e2f, M(0, 2.2, 0.166)); // biele svetlo, zhasnuté
  for (const r of [1, -1]) { const m = M(0, 3.28, r > 0 ? 0.1 : 0.075, r * 0.98); for (const [x, l, c] of [[0, 0.74, BIELA], [-0.5, 0.26, CERV], [0.5, 0.26, CERV]]) b.geo(new THREE.BoxGeometry(l, 0.19, 0.024), c, m.clone().multiply(M(x, 0, 0))); } // výstražný kríž
  if (el) b.tri([-0.045, 3.26, 0.118], [0.03, 3.28, 0.118], [0.03, 3.41, 0.118], CERV), b.tri([-0.03, 3.29, 0.118], [-0.03, 3.15, 0.118], [0.045, 3.3, 0.118], CERV);
  if (bar) { b.box(0.06, 0.98, 0.02, 0.5, 0.52, 0.4, SIVA).box(0.06, 1.25, 0.02, 0.54, 0.035, 0.44, 0xe2e4e2).box(0.06, 0.98, 0.225, 0.36, 0.36, 0.012, 0xaeb5b6).rod([0, OS, 0.2], [0, OS, RZ + 0.06], 0.055, 0x6d7578, 12).box(0.24, 0.72, -0.02, 0.16, 0.22, 0.24, SIVA); }
  return b.build();
}
/** nezabezpečené priecestie: na stĺpiku je len výstražný kríž */
export function kriz(el) {
  const b = new Builder(); b.box(0, -0.62, 0, 0.42, 1.2, 0.42, 0xa9a69c).rod([0, -0.05, 0], [0, 2.95, 0], 0.045, KOV, 10);
  for (const r of [1, -1]) { const m = M(0, 2.6, r > 0 ? 0.1 : 0.075, r * 0.98); for (const [x, l, c] of [[0, 0.74, BIELA], [-0.5, 0.26, CERV], [0.5, 0.26, CERV]]) b.geo(new THREE.BoxGeometry(l, 0.19, 0.024), c, m.clone().multiply(M(x, 0, 0))); } // výstražný kríž
  if (el) b.tri([-0.045, 2.58, 0.118], [0.03, 2.60, 0.118], [0.03, 2.73, 0.118], CERV), b.tri([-0.03, 2.61, 0.118], [-0.03, 2.47, 0.118], [0.045, 2.62, 0.118], CERV);
  return b.build();
}
/** rameno: čap v počiatku, vystiera sa k ceste (−x); vráti [rameno, svetlá na ramene] */
export function rameno(L) {
  const b = new Builder(), s = new Builder(), z = 0;
  for (const [p, q, h] of [[[0.12, 0], [-0.32, -0.08], 0.2], [[-0.3, -0.08], [-0.72, 0.0], 0.17], [[-0.68, 0], [-1.0, 0], 0.14]]) { const dx = q[0] - p[0], dy = q[1] - p[1]; b.geo(new THREE.BoxGeometry(Math.hypot(dx, dy) + 0.04, h, 0.075), 0xd4d8d8, M((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z, Math.atan2(dy, dx))); }
  b.box(0.3, 0.02, z, 0.34, 0.16, 0.07, 0xd4d8d8).box(0.52, -0.02, z - 0.02, 0.3, 0.42, 0.13, SIVA).box(0.52, -0.02, z + 0.07, 0.24, 0.34, 0.05, 0x9aa1a3); // protizávažie
  const n = Math.max(3, Math.round((L - 1) / 0.56) | 1), d = (L - 1) / n; for (let i = 0; i < n; i++) { const x = -1 - (i + 0.5) * d, c = (n - 1 - i) % 2 === 0; b.box(x, 0, z, d, 0.13 - i * 0.035 / n, 0.045, c ? CERV : BIELA); if (c) for (const e of [1, -1]) s.geo(new THREE.CircleGeometry(0.04, 10), 0xffffff, new THREE.Matrix4().makeRotationY(e > 0 ? 0 : Math.PI).setPosition(x, 0, z + e * 0.025)); }
  return [b.build(), s.build()];
}
export function skrina() { const b = new Builder(); b.box(0, 0.1, 0, 1.15, 0.7, 0.75, 0xa9a69c).box(0, 1.15, 0, 1.0, 1.5, 0.6, 0x9aa09f).box(0, 1.93, 0, 1.1, 0.07, 0.7, 0x7f8685); for (const x of [-0.005, 0.005]) b.box(x * 50, 1.15, 0.302, 0.47, 1.36, 0.01, 0xa7adac); b.box(0.02, 1.15, 0.31, 0.03, 0.2, 0.03, 0x3a3f41); pruhy(b, -0.45, 0.42, 1.88, 0.31, 0.1, 1); pruhy(b, 0.45, 0.42, 1.88, 0.31, 0.1, -1); return b.build(); }

/** koľaje pri sebe tvoria jedno priecestie; q.n = kolmica na koľaj v smere cesty, q.sl = sklon koľaje */
export function skupiny(L, net) {
  const O = [], used = new Set(); for (const a of L) { if (used.has(a)) continue; const m = [a]; used.add(a); for (let i = 0; i < m.length; i++) for (const b of L) if (!used.has(b) && !!b.track === !!a.track && Math.hypot(b.x - m[i].x, b.z - m[i].z) < 14) { used.add(b); m.push(b); }
    const u = a.u; for (const q of m) { const t = net.at(q.e, q.s), k = -t.tz * u[0] + t.tx * u[1] < 0 ? -1 : 1, l = net.edges[q.e].len, s0 = Math.max(0, q.s - 4), s1 = Math.min(l, q.s + 4); q.n = [-t.tz * k, t.tx * k]; q.t = [t.tx, t.tz]; q.sl = s1 > s0 ? (net.y(q.e, s1) - net.y(q.e, s0)) / (s1 - s0) : 0; } O.push(m); }
  return O;
}
const POD = 0.02, ROV = 2, NAJ = 12, mäk = (t) => (t = Math.max(0, Math.min(1, t)), t * t * (3 - 2 * t)); // povrch 2 cm pod temenom koľajnice, rovina pri koľaji, dĺžka nájazdu
/** výška nakresleného terénu: na zlomoch svahu sú jeho trojuholníky vyššie než hladko dopočítaná výška a presvitali by cez vozovku */
const teren = (land, x, z) => {
  const y = land.y(x, z, null), C = 200, cx = Math.floor(x / C), cz = Math.floor(z / C), c = y === null || !land.ch ? null : land.ch.get(cx + ',' + cz); if (!c || !c.g) return y;
  const u = (x - cx * C) / c.st, v = (z - cz * C) / c.st, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, g = c.g, m = c.m, k = (j + 1) * m + i + 1, A = g[k], B = g[k + 1], D = g[k + m], E = g[k + m + 1];
  return Math.max(y, (i + j) & 1 ? (a + b <= 1 ? A + (B - A) * a + (D - A) * b : E + (D - E) * (1 - a) + (B - E) * (1 - b)) : a > b ? A + (B - A) * a + (E - B) * b : A + (D - A) * b + (E - D) * a);
};
/** ako ďaleko od koľaje na strane znamienka z sa cesta končí na križovatke s cestou popri trati; bez križovatky nekonečno */
const hranica = (m, z) => (m[0].kriz ? m[0].kriz[z < 0 ? 0 : 1] : Infinity);
/** dĺžka nájazdu na strane znamienka z: na vysoký násyp dlhší, aby nebol strmý */
const najazd = (m, z) => (m[0].naj ? m[0].naj[z < 0 ? 0 : 1] : NAJ);
/** [výška cesty, vzdialenosť od krajnej koľaje (medzi koľajami 0), temeno koľaje, vzdialenosť so znamienkom strany]: pri koľaji rovina, potom plynule do terénu */
export function povrch(m, land, x, z) {
  let a = null, b = null; for (const q of m) { const dx = x - q.x, dz = z - q.z, h = dx * q.n[0] + dz * q.n[1], y = q.y + q.sl * (dx * q.t[0] + dz * q.t[1]); if (h >= 0 && (!a || h < a[0])) a = [h, y]; if (h < 0 && (!b || h > b[0])) b = [h, y]; }
  if (a && b) { const y = a[1] + (b[1] - a[1]) * a[0] / (a[0] - b[0]); return [y - POD, 0, y]; } const c = a || b, h = Math.abs(c[0]), lim = hranica(m, c[0]), kr = lim < ROV + NAJ, R = kr && (lim < 4.5 || m.every((q) => q.uz)) ? 1.2 : ROV, N = Math.max(0.8, Math.min(najazd(m, c[0]), lim - R)), t = land && land.t ? teren(land, x, z) : null, k = t === null ? c[1] - 0.8 : t + 0.035, w = (h - R) / N;
  /* krátky nájazd ku križovatke je rovný, aby nebol v strede strmší */ return [Math.max(k, c[1] - POD + (k - c[1] + POD) * (kr ? Math.max(0, Math.min(1, w)) : mäk(w))), h, c[1], c[0]];
}

/** vozovky priecestí: jedna súvislá plocha cez všetky koľaje, presne po ceste z mapy, na koncoch sa stratí v namaľovanej ceste */
export class Vozovky {
  constructor(world) { this.w = world; this.L = []; this.n = -1; this.t = 0; }
  reset() { this.rob = null; for (const g of this.L) this.zrus(g); this.L = []; this.n = -1; }
  zrus(g) { if (!g.G) return; this.w.scene.remove(g.G); g.G.children.forEach((o) => o.geometry.dispose()); g.G = null; }
  /** davky = priecestie sa stavia po kúskoch vo viacerých snímkach, stará vozovka zatiaľ ostáva */
  update(c, davky) {
    const w = this.w; if (this.n !== w.crossings.length) { const kl = (m) => m.map((q) => q.e + ':' + q.s).join(), mam = new Map(this.L.map((g) => [kl(g.m), g])); this.rob = null; this.n = w.crossings.length; /* postavené priecestia, ktorých sa nové koľaje netýkajú, ostávajú */
      this.L = skupiny(w.crossings, w.net).map((m) => { const k = kl(m), g = mam.get(k); mam.delete(k); return g ? Object.assign(g, { m }) : ({ m, x: m.reduce((s, q) => s + q.x, 0) / m.length, z: m.reduce((s, q) => s + q.z, 0) / m.length }); }); for (const g of mam.values()) this.zrus(g); }
    if (this.rob) { const R = this.rob, t0 = performance.now(); let q; do q = R.it.next(); while (!q.done && (!davky || performance.now() - t0 < 2)); if (!q.done) return; R.g.k = R.k; this.rob = null; }
    if (this.t-- > 0) return; this.t = 20; let nove = 0;
    for (const g of this.L) { const D = Math.hypot(g.x - c.x, g.z - c.z); if (D > 1500) { this.zrus(g); continue; } const k = this.stav(g); if (k === null && g.G) continue; if (g.G && k === g.k) continue; if (nove++ > 1) { this.t = 1; continue; } if (k === null && (g.cak = (g.cak || 0) + 1) < 6) continue; if (davky) { this.rob = { g, k, it: this.stavaj(g) }; this.t = 1; return; } g.k = k; this.postav(g); }
  }
  /** výšky terénu okolo: keď sa krajina spresní, vozovka sa položí znova */
  stav(g) { const l = this.w.land; if (!l || !l.t) return null; const T = l.t.v.get && [...l.t.v.values()].some((t) => t.z === 14 && t.ok === 1); if (!T) return null; const u = g.m[0].u, o = []; for (const s of [-15, -8, 8, 15]) { const y = l.y(g.x + u[0] * s, g.z + u[1] * s, null); if (y === null) return null; o.push(Math.round(y * 12)); } return o.join(); }
  /** os cesty z mapy: body na obe strany od priecestia */
  os(g) {
    const F = [], MO = [], a = g.m[0], u = a.u, l = this.w.land; if (l && l.t) for (const t of l.t.v.values()) if (t.z === 14 && t.ok === 1) for (const f of t.data.transportation || []) if (f.t === 2 && ROADS[f.c] && f.b !== 'tunnel' && f.x1 > g.x - 60 && f.x0 < g.x + 60 && f.z1 > g.z - 60 && f.z0 < g.z + 60) for (const r of f.r) (f.b === 'bridge' ? MO : F).push([r, f]);
    let n = null, m = 1e9; for (const [r, f] of F) for (let i = 2; i < r.length; i += 2) { const dx = r[i] - r[i - 2], dz = r[i + 1] - r[i - 1], L = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((g.x - r[i - 2]) * dx + (g.z - r[i - 1]) * dz) / (L * L))), x = r[i - 2] + dx * k, z = r[i - 1] + dz * k, co = (dx * u[0] + dz * u[1]) / L; if (Math.abs(co) < 0.8) continue; const d = Math.hypot(x - g.x, z - g.z) + Math.abs(sirka(f) - a.w) * 0.6; if (d < m) { m = d; n = { r, i, x, z, co, f }; } }
    if (!n || m > 4) { const o = []; for (let s = -45; s <= 45; s += 3) o.push([g.x + u[0] * s, g.z + u[1] * s]); return [o, a.w, a.track ? 'track' : 'minor']; }
    const ide = (sg) => { const o = []; let r = n.r, d = n.co * sg > 0 ? 1 : -1, i = d > 0 ? n.i : n.i - 2, L = 0, p = [n.x, n.z]; for (let kr = 0; kr < 5 && L < 48; kr++) { for (; i >= 0 && i < r.length && L < 48; i += 2 * d) { const q = [r[i], r[i + 1]], e = Math.hypot(q[0] - p[0], q[1] - p[1]); if (e < 0.05) continue; o.push(q); L += e; p = q; } if (L >= 48) break; const z = o.length > 1 ? o[o.length - 2] : [n.x, n.z], t0 = Math.hypot(p[0] - z[0], p[1] - z[1]) < 0.05, tx = t0 ? u[0] * sg : p[0] - z[0], tz = t0 ? u[1] * sg : p[1] - z[1] /* cesta sa v mape delí presne na priecestí: smer dáva samo priecestie */, tl = Math.hypot(tx, tz) || 1; let b = null, bs = 0.4; for (const [R] of [...F, ...MO] /* aj cez most, inak by pred mostovkou ostala diera */) for (const e of [0, 1]) { const j = e ? R.length - 2 : 0, j2 = e ? j - 2 : 2; if (R === r || Math.hypot(R[j] - p[0], R[j + 1] - p[1]) > 1.6) continue; const x = R[j2] - R[j], y = R[j2 + 1] - R[j + 1], c = (x * tx + y * tz) / tl / (Math.hypot(x, y) || 1); if (c > bs) { bs = c; b = [R, e]; } } if (!b) { o.ma ??= L; o.push([p[0] + tx / tl * (48 - L), p[1] + tz / tl * (48 - L)]); break; } r = b[0]; d = b[1] ? -1 : 1; i = b[1] ? r.length - 2 : 0; } return o; };
    const A = ide(-1), B = ide(1); return [[...A.slice().reverse(), [n.x, n.z], ...B], sirka(n.f), n.f.c, [A.ma, B.ma], F];
  }
  /** kde cesta na strane d vchádza do cesty popri trati (alebo sa tam končí): [vzdialenosť od koľaje so znamienkom strany] alebo null. Za okrajom tej cesty by vozovka priecestia prekryla cudziu cestu a pokračovala v tráve */
  krizovatka(bod, sg, d, Lc, w, koniec, F, m) {
    for (let k = 0; k < 40; k += 0.25) { const s = sg + d * k; if (s < 0.5 || s > Lc - 0.5) return null; const p = bod(s), v = povrch(m, null, p[0], p[1]); if (v[1] < 2.2) continue; if (v[1] > ROV + najazd(m, v[3]) + 1) return null; const a = bod(s - 1), b = bod(s + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, tz = (b[1] - a[1]) / l, von = koniec !== undefined && k >= koniec;
      if (von) return [v[3]];
      for (const [r, f] of F) { const W = sirka(f); if (W < w - 0.6 && !(koniec !== undefined && k > koniec - W)) continue; if (p[0] < f.x0 - W || p[0] > f.x1 + W || p[1] < f.z0 - W || p[1] > f.z1 + W) continue; for (let i = 2; i < r.length; i += 2) { const dx = r[i] - r[i - 2], dz = r[i + 1] - r[i - 1], L = Math.hypot(dx, dz) || 1e-9; if (Math.abs(dx * tx + dz * tz) / L > 0.8) continue; const t = Math.max(0, Math.min(1, ((p[0] - r[i - 2]) * dx + (p[1] - r[i - 1]) * dz) / (L * L))); if (Math.hypot(r[i - 2] + dx * t - p[0], r[i - 1] + dz * t - p[1]) < W / 2) return [v[3]]; } } }
    return null;
  }
  postav(g) { const it = this.stavaj(g); while (!it.next().done); }
  * stavaj(g) {
    const { net, land } = this.w, m = g.m, [P, w, c, koniec, F] = this.os(g), S = [0]; for (let i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const Lc = S[S.length - 1];
    const bod = (s) => { s = Math.max(0, Math.min(Lc, s)); let i = 1; while (i < P.length - 1 && S[i] < s) i++; const k = (s - S[i - 1]) / (S[i] - S[i - 1] || 1); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; };
    const os = (s) => { const a = bod(s - 1.5), b = bod(s + 1.5), p = bod(s), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(p[0] * 2 + a[0] + b[0]) / 4, (p[1] * 2 + a[1] + b[1]) / 4, -(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }; // bod a kolmica doprava
    let sg = 0, bd = 1e9; for (let s = 0; s <= Lc; s += 0.5) { const p = bod(s), d = Math.hypot(p[0] - g.x, p[1] - g.z); if (d < bd) { bd = d; sg = s; } } for (const q of m) q.kriz = q.naj = null, q.uz = net.edges[q.e].rz < 1435; { const N = [NAJ, NAJ], u = m[0].u; for (const e of [-1, 1]) for (const s of [9, 14, 20]) { const x = g.x + u[0] * s * e, z = g.z + u[1] * s * e, y = land && land.t ? land.y(x, z, null) : null, v = povrch(m, null, x, z); if (y !== null && v[3]) N[v[3] < 0 ? 0 : 1] = Math.max(N[v[3] < 0 ? 0 : 1], Math.min(26, Math.abs(y - v[2]) * 8.3)); } for (const q of m) q.naj = N; }
    if (F) { const z = [Infinity, Infinity]; for (const d of [-1, 1]) { const v = this.krizovatka(bod, sg, d, Lc, w, koniec[d < 0 ? 0 : 1], F, m); if (v) z[v[0] < 0 ? 0 : 1] = Math.abs(v[0]); } if (z[0] < 60 || z[1] < 60) for (const q of m) q.kriz = z; }
    const konz = (z) => { const l = hranica(m, z); const N = ROV + najazd(m, z) + 1; return l < N ? l + 0.5 : N; }, ide = (d) => { let s = sg; while (s > 0.5 && s < Lc - 0.5 && Math.abs(s - sg) < 44) { const p = bod(s), v = povrch(m, null, p[0], p[1]); if (v[1] >= konz(v[3] || 0)) break; s += d * 0.5; } return s; }, s0 = ide(-1), s1 = ide(1), skupina = new THREE.Group(); yield; if (s1 - s0 < 6) { this.zrus(g); g.G = skupina; return; }
    const ox = Math.round(g.x), oz = Math.round(g.z), zem = c === 'track' || !!m[0].track, AS = zem ? 0x84745a : { tertiary: 0x666665, secondary: 0x626263, primary: 0x5e5f61, minor: 0x6d6c69, service: 0x787570 }[c] || 0x6a6967, W = w / 2, C1 = new THREE.Color();
    const siet = () => ({ p: [], c: [], i: [] }), A0 = siet(), B0 = siet(), K0 = siet(), vr = (T, x, y, z, col, a) => { C1.set(col); T.p.push(x - ox, y, z - oz); T.c.push(C1.r, C1.g, C1.b, a); return T.p.length / 3 - 1; }, alfa = (h, z = 0) => { const k = konz(z); return k < ROV + najazd(m, z) + 1 ? 1 - mäk((h - (k - 0.9)) / 0.9) : 1 - mäk((h - (k - 5)) / 4); };
    // mostovka hneď za priecestím: vozovka leží na nej, inak by z nej trčal kus mosta
    const MM = land && land.mosty ? land.mosty.pri(g.x, g.z).filter((M) => M.Y && M.w >= Math.min(4, W * 1.6) && !M.kol && g.x > M.x0 - 45 && g.x < M.x1 + 45 && g.z > M.z0 - 45 && g.z < M.z1 + 45) : [], naM = (x, z, y, h, yr) => { if (h > 2) for (const M of MM) { const b = land.mosty.bod(M, x, z); if (b[0] < M.w / 2 + 0.4 && b[1] > y - 0.03 && (b[1] < y + 0.6 || (b[1] > yr - 2.5 && b[1] < yr + Math.min(1.2, h * 0.12)))) y = b[1] + 0.03; } return y; };
    // plocha: priečne rezy po 0,6 m, krajnica klesá do lôžka alebo terénu
    const N = Math.ceil((s1 - s0) / 0.6), LT = [[-W - 1.7, 3], [-W - 0.55, 2], [-W - 0.1, 1], [-W * 0.75, 0], [-W * 0.5, 0], [-W * 0.25, 0], [0, 0], [W * 0.25, 0], [W * 0.5, 0], [W * 0.75, 0], [W + 0.1, 1], [W + 0.55, 2], [W + 1.7, 3]]; for (let i = 0; i <= N; i++) { if (i % 4 === 3) yield; const q = os(s0 + (s1 - s0) * i / N); LT.forEach(([l, d], j) => { const x = q[0] + q[2] * l, z = q[1] + q[3] * l, [y0, h, yr, zn] = povrch(m, land, x, z), y = naM(x, z, y0, h, yr), t = land && land.t ? land.y(x, z, null) ?? yr - 0.8 : yr - 0.8, dole = h < 5 ? yr - 0.5 + (t - 0.05 - yr + 0.5) * mäk((h - 2.4) / 2.6) : t - 0.05; const k = vr(A0, x, d === 3 ? Math.min(y - 0.02, dole) : d === 2 ? y - 0.03 : y, z, d >= 2 ? 0x80795f : AS, d === 3 ? 1 - mäk((h - 2.4) / 3) : alfa(h, zn)); if (i && j) A0.i.push(k, k - LT.length, k - 1, k - 1, k - LT.length, k - LT.length - 1); }); }
    const pas = (a, b, l0, l1, col, dy = 0.008, al = 1) => { const n = Math.max(1, Math.ceil((b - a) / 0.6)); for (let i = 0; i <= n; i++) { const q = os(a + (b - a) * i / n); for (const l of [l0, l1]) { const x = q[0] + q[2] * l, z = q[1] + q[3] * l, [y, h, yr, zn] = povrch(m, land, x, z), k = vr(B0, x, naM(x, z, y, h, yr) + dy, z, col, al * alfa(h, zn)); if (i && l === l1) B0.i.push(k, k - 2, k - 1, k - 1, k - 2, k - 3); } } };
    // pri každej koľaji panely a žliabky popri koľajniciach; konce presne po okraji cesty
    const bok = (x, z) => { let d = 1e9, r = 0; for (let i = 1; i < P.length; i++) { const dx = P[i][0] - P[i - 1][0], dz = P[i][1] - P[i - 1][1], l = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((x - P[i - 1][0]) * dx + (z - P[i - 1][1]) * dz) / (l * l))), D = Math.hypot(P[i - 1][0] + dx * k - x, P[i - 1][1] + dz * k - z); if (D < d) { d = D; r = D; } } return r; };
    for (const q of m) { yield; const E = net.edges[q.e], na = (t, d) => { const p = net.at(q.e, Math.max(0, Math.min(E.len, q.s + t))); return [p.x - p.tz * d, p.z + p.tx * d]; }, roz = (d, W1) => { let a = null, b = null; for (let t = -13; t <= 13; t += 0.08) { const p = na(t, d); if (bok(p[0], p[1]) < W1) { if (a === null) a = t; b = t; } } return a === null ? null : [a, b]; }, RZ = new Map(), rozP = (d, W1) => { const k = d + '|' + W1; let v = RZ.get(k); if (v === undefined) RZ.set(k, (v = roz(d, W1))); return v; };
      const pruh = (d0, d1, col, dy, W1 = W + 0.08, T = B0) => { const a = rozP(d0, W1), b = rozP(d1, W1); if (!a || !b) return; const n = Math.max(1, Math.ceil((a[1] - a[0]) / 1)); for (let i = 0; i <= n; i++) for (const [d, r] of [[d0, a], [d1, b]]) { const t = r[0] + (r[1] - r[0]) * i / n, p = na(t, d), k = vr(T, p[0], net.y(q.e, Math.max(0, Math.min(E.len, q.s + t))) - POD + dy, p[1], col, 1); if (i && d === d1) T.i.push(k, k - 1, k - 2, k - 1, k - 3, k - 2); } };
      const [ko, hl] = kolajnica(E.rz), von = ko + 0.746; // stred koľajnice podľa rozchodu
      if (!zem) { const G = 0x575756; pruh(0.099 - ko, ko - 0.099, G, 0.003); yield; pruh(ko + 0.061, von, G, 0.003); pruh(-von, -ko - 0.061, G, 0.003); for (const d of [-von, von]) { yield; pruh(d - 0.012, d + 0.012, 0x3a3937, 0.005); } }
      for (const s of [-1, 1]) for (const [a, b] of [[ko - 0.124, ko - hl], [ko + hl, ko + 0.111]]) { yield; pruh(Math.min(s * a, s * b), Math.max(s * a, s * b), 0x2a1810, 0.008, W + 0.3, K0); } }
    yield; if (!zem && w >= 6.5) { const hl = true, a = s0, b = s1; for (const e of [-1, 1]) { pas(a, b, e * (W - 0.35) - 0.09, e * (W - 0.35) + 0.09, 0xc9c8c0, 0.01); yield; } // krajné čiary nadväzujú na namaľované
      const kr = (d) => { let s = sg; while (s > s0 && s < s1) { const p = bod(s); if (povrch(m, null, p[0], p[1])[1] > ROV) break; s += d * 0.25; } return s; }, off = Math.max(...m.map((q) => odstup(w, Math.abs(q.n[0] * q.u[0] + q.n[1] * q.u[1]), -q.n[0] * q.u[1] + q.n[1] * q.u[0]))); if (hl) for (const d of [-1, 1]) { const k = kr(d); pas(Math.min(k, d < 0 ? s0 : s1), Math.max(k, d < 0 ? s0 : s1), -0.07, 0.07, 0xd8d7cf, 0.01); }
      if (m.some((q) => q.bar)) for (const d of [-1, 1]) { let kk = sg; const N2 = m.map((q) => { let b1 = 1e9, s9 = sg; for (let s = s0; s <= s1; s += 0.25) { const p = bod(s), D = Math.hypot(p[0] - q.x, p[1] - q.z); if (D < b1) { b1 = D; s9 = s; } } return s9; }); kk = (d < 0 ? Math.min(...N2) : Math.max(...N2)) + d * (off + 0.9); const l = d < 0 ? [0.15, W - 0.5] : [-W + 0.5, -0.15]; pas(Math.min(kk, kk + d * 0.4), Math.max(kk, kk + d * 0.4), l[0], l[1], 0xdedcd4, 0.012); } } // čiara, pred ktorou auto zastane
    const mat = this.M || (this.M = [0, 1, 2].map((i) => { const q = zasnez(new THREE.MeshLambertMaterial({ vertexColors: true, transparent: true, polygonOffset: !!i, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), 'cesta' + (i > 1 ? 'k' : ''), i > 1 ? 0.03 : 0.4, MEADOW); return q; }));
    for (const [i, T] of [A0, B0, K0].entries()) { if (!T.i.length) continue; yield; for (let j = 0; j < T.i.length; j += 3) { const [a, b, c] = [T.i[j] * 3, T.i[j + 1] * 3, T.i[j + 2] * 3], p = T.p; if ((p[b + 2] - p[a + 2]) * (p[c] - p[a]) - (p[b] - p[a]) * (p[c + 2] - p[a + 2]) < 0) { const q = T.i[j + 1]; T.i[j + 1] = T.i[j + 2]; T.i[j + 2] = q; } } /* všetko lícom hore */ const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(T.p, 3)); G.setAttribute('color', new THREE.Float32BufferAttribute(T.c, 4)); G.setIndex(T.i); G.computeVertexNormals(); { const n = G.attributes.normal; for (let j = 0; j < n.count; j++) if (n.getY(j) < 0) n.setXYZ(j, -n.getX(j), -n.getY(j), -n.getZ(j)); } const o = new THREE.Mesh(G, mat[i]); o.receiveShadow = true; o.renderOrder = 1 + i; if (this.w.vrstvy) o.layers.set(VR.kolaje); skupina.add(o); }
    this.zrus(g); g.G = skupina; g.G.position.set(ox, 0, oz); this.w.scene.add(g.G);
  }
}
