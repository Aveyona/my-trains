// Priecestie: stĺpik s krížom a výstražníkom, pohon závory, rameno a skriňa podľa slovenských priecestí.
// Miestna sústava stĺpika: +z hľadí na prichádzajúceho vodiča, cesta je vľavo od neho (−x), y = 0 je povrch cesty.
import * as THREE from 'three';
import { Builder } from './build.js';

/** povrch: do A metrov od osi koľaje rovina, potom klesá so sklonom K až po E */
export const A = 1.9, E = 9.5, K = 0.107;
export const vyska = (h) => { h = Math.abs(h); return h > E ? null : -0.012 - Math.max(0, h - A) * K; };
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
/** rameno: čap v počiatku, vystiera sa k ceste (−x); vráti [rameno, svetlá na ramene] */
export function rameno(L) {
  const b = new Builder(), s = new Builder(), z = 0;
  for (const [p, q, h] of [[[0.12, 0], [-0.32, -0.08], 0.2], [[-0.3, -0.08], [-0.72, 0.0], 0.17], [[-0.68, 0], [-1.0, 0], 0.14]]) { const dx = q[0] - p[0], dy = q[1] - p[1]; b.geo(new THREE.BoxGeometry(Math.hypot(dx, dy) + 0.04, h, 0.075), 0xd4d8d8, M((p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z, Math.atan2(dy, dx))); }
  b.box(0.3, 0.02, z, 0.34, 0.16, 0.07, 0xd4d8d8).box(0.52, -0.02, z - 0.02, 0.3, 0.42, 0.13, SIVA).box(0.52, -0.02, z + 0.07, 0.24, 0.34, 0.05, 0x9aa1a3); // protizávažie
  const n = Math.max(3, Math.round((L - 1) / 0.56) | 1), d = (L - 1) / n; for (let i = 0; i < n; i++) { const x = -1 - (i + 0.5) * d, c = (n - 1 - i) % 2 === 0; b.box(x, 0, z, d, 0.13 - i * 0.035 / n, 0.045, c ? CERV : BIELA); if (c) for (const e of [1, -1]) s.geo(new THREE.CircleGeometry(0.04, 10), 0xffffff, new THREE.Matrix4().makeRotationY(e > 0 ? 0 : Math.PI).setPosition(x, 0, z + e * 0.025)); }
  return [b.build(), s.build()];
}
export function skrina() { const b = new Builder(); b.box(0, 0.1, 0, 1.15, 0.7, 0.75, 0xa9a69c).box(0, 1.15, 0, 1.0, 1.5, 0.6, 0x9aa09f).box(0, 1.93, 0, 1.1, 0.07, 0.7, 0x7f8685); for (const x of [-0.005, 0.005]) b.box(x * 50, 1.15, 0.302, 0.47, 1.36, 0.01, 0xa7adac); b.box(0.02, 1.15, 0.31, 0.03, 0.2, 0.03, 0x3a3f41); pruhy(b, -0.45, 0.42, 1.88, 0.31, 0.1, 1); pruhy(b, 0.45, 0.42, 1.88, 0.31, 0.1, -1); return b.build(); }

/** vozovka priecestia pri jednej koľaji. x = priecestie, vedla = ostatné koľaje na tej istej ceste */
export function vozovka(b, x, p, vedla, ox, oz) {
  const u = x.u, v = [-u[1], u[0]]; let n = [-p.tz, p.tx], nu = n[0] * u[0] + n[1] * u[1]; if (nu < 0) { n = [-n[0], -n[1]]; nu = -nu; } nu = Math.max(0.4, nu); const nv = n[0] * v[0] + n[1] * v[1], W = x.w / 2 + 0.4, X = p.x - ox, Z = p.z - oz, Y = x.y;
  const at = (h, l, y) => { const s = (h - nv * l) / nu; return [X + u[0] * s + v[0] * l, Y + y, Z + u[1] * s + v[1] * l]; }, pas = (h0, h1, y0, y1, c, l0 = -W, l1 = W) => b.quad(at(h0, l1, y0), at(h1, l1, y1), at(h1, l0, y1), at(h0, l0, y0), c);
  const cesta = x.track ? 0x7a6d56 : 0x5b5957, okraj = (h0, h1, y0, y1) => { for (const s of [-1, 1]) { const q = [at(h0, W * s, y0), at(h1, W * s, y1), at(h1, W * s, y1 - 0.75), at(h0, W * s, y0 - 0.75)]; if (s > 0) q.reverse(); b.quad(...q, 0x6e695e); } }, ciara = !x.track && x.w >= 5, biele = (h0, h1, y0, y1) => { if (ciara) for (const s of [-1, 1]) { const l = s * (x.w / 2 - 0.15); pas(h0, h1, y0 + 0.006, y1 + 0.006, 0xd9d8d2, l - 0.06, l + 0.06); } };
  if (x.track) pas(-A, A, -0.012, -0.012, cesta); else { // betónové panely medzi koľajnicami a vedľa nich, tmavé žliabky pri koľajniciach
    const B = 0x8b8982; pas(-0.85, -0.6, -0.035, -0.035, 0x24211e); pas(0.6, 0.85, -0.035, -0.035, 0x24211e); pas(-0.62, 0.62, -0.01, -0.01, B); for (const s of [-1, 1]) { pas(Math.min(s * 0.8, s * 1.5), Math.max(s * 0.8, s * 1.5), -0.01, -0.01, B); pas(Math.min(s * 1.5, s * A), Math.max(s * 1.5, s * A), -0.012, -0.012, cesta); }
    for (let l = -W + 1.2; l < W - 0.3; l += 1.2) for (const [a, c] of [[-1.5, -0.8], [-0.62, 0.62], [0.8, 1.5]]) pas(a, c, -0.006, -0.006, 0x55534e, l - 0.015, l + 0.015); }
  biele(-A, -0.8, -0.01, -0.01); biele(0.8, A, -0.01, -0.01); okraj(-A, A, -0.012, -0.012);
  for (const s of [-1, 1]) { let m = null; for (const q of vedla) { const h = ((q.x - p.x) * n[0] + (q.z - p.z) * n[1]) * s; if (h > 1 && (!m || h < m[0])) m = [h, q.y - Y]; }
    if (m) { const H = Math.max(A + 0.05, m[0] / 2), y1 = m[1] / 2 - 0.012, [h0, h1, a, c] = s > 0 ? [A, H, -0.012, y1] : [-H, -A, y1, -0.012]; pas(h0, h1, a, c, cesta); biele(h0, h1, a, c); okraj(h0, h1, a, c); continue; }
    // nájazd: pri koľaji ide hrana rovnobežne s ňou, na konci kolmo na cestu
    const sA = (l) => (A - nv * l * s) / nu, sE = Math.max(E / nu, (A + Math.abs(nv) * W) / nu + 3), R = (d, l, dy = 0) => [X + u[0] * s * d + v[0] * l, Y - 0.012 + (vyska(E) + 0.012) * Math.max(0, (d - sA(l)) / (sE - sA(l))) + dy, Z + u[1] * s * d + v[1] * l];
    const pl = (d0, d1, l0, l1, dy, c) => { const N = 4; for (let i = 0; i < N; i++) { const k = (t, l) => { const a = d0 ?? sA(l), e = d1 ?? sE; return R(a + (e - a) * t / N, l, dy); }, q = [k(i, l1), k(i + 1, l1), k(i + 1, l0), k(i, l0)]; if (s < 0) q.reverse(); b.quad(...q, c); } };
    pl(null, null, -W, W, 0, cesta); if (ciara) for (const e of [-1, 1]) { const l = e * (x.w / 2 - 0.15); pl(null, null, l - 0.06, l + 0.06, 0.008, 0xd9d8d2); }
    for (const e of [-1, 1]) { const l = e * W, q = [R(sA(l), l), R(sE, l), R(sE, l, -0.75), R(sA(l), l, -0.75)]; if (e * s > 0) q.reverse(); b.quad(...q, 0x6e695e); }
    if (ciara && x.bar) { const o = odstup(x.w, nu, nv) + 0.9, r = -s * (x.w / 2 - 0.3); if (o + 0.4 < sE) pl(o, o + 0.35, Math.min(0, r), Math.max(0, r), 0.012, 0xe4e3dd); } // čiara, pred ktorou auto zastane
  }
}
