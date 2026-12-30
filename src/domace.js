// Psy a mačky pri domoch blízko trate: pes má plot, a keď ide vlak, beží popri ňom a šteká; mačka leží na kamennom múriku.
// Kde bývajú, určuje zver.js podľa miesta na mape. Tu je len dvor a beh za vlakom.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah } from './plan-aut.js';
import { priStrome } from './stvorce.js';

const DOSAH = 135, PLOT = 1.1;
/** smer ku koľaji [nx, nz] alebo null, keď je ďalej ako r */
function kKolaji(net, x, z, r) { let n = null, m = net.near(x, z, r + 6); if (!(m < r)) return null; for (let i = 0; i < 32; i++) { const a = i / 32 * 6.28318, d = net.near(x + Math.cos(a) * 5, z + Math.sin(a) * 5, r + 6); if (d < m) { m = d; n = [Math.cos(a), Math.sin(a)]; } } return n; }
const trava = (land, net, x, z, r) => { const q = land.at(x, z); return !!q && q[2] < 40 && q[1] > 60 && q[3] < 90 && !land.vDome(x, z, r) && net.near(x, z, 9) > 7; };

/** pripraví dvor pri prvom zobrazení; g.beh = kadiaľ pes behá, g.murik = natočenie múrika */
export function dvor(g, { net, land }) {
  if (g.typ === 'pes' && priStrome(land, g.x - 16, g.z - 16, g.x + 16, g.z + 16, 0) === null) return; g.dvor = 1; if (g.typ === 'macka') { if (nah(g.h, 81) < 0.6) { const m = nah(g.h, 82) * 3.1416, V = [-1.05, 0, 1.05].map((u) => land.y(g.x + u * Math.cos(m), g.z - u * Math.sin(m), 0)); if (Math.max(...V) - Math.min(...V) < 0.3) g.murik = m; } return; } const n = kKolaji(net, g.x, g.z, 75); if (!n) return; const t = [-n[1], n[0]], B = (s, o) => [g.x + t[0] * s + n[0] * o, g.z + t[1] * s + n[1] * o], ok = (s) => trava(land, net, ...B(s, 0), 0.7) && [-0.9, -0.45, 0, 0.45, 0.9].every((e) => trava(land, net, ...B(s + e, PLOT), 0.3)) && !priStrome(land, ...B(s - 0.9, PLOT), ...B(s + 0.9, PLOT), 0.7); if (!ok(0)) return;
  let a = 0, b = 0; while (a > -13 && ok(a - 1.5)) a -= 1.5; while (b < 13 && ok(b + 1.5)) b += 1.5; if (b - a >= 7) g.beh = { n, t, a, b, B };
}
/** bobrí hrad z konárov pri vode a ohryzený strom kúsok od neho; [sieť, výška] v súradniciach od g.hrad */
export function hrad(g, land) {
  const b = new Builder(), [X, Z, ux, uz] = g.hrad, y0 = land.y(X, Z, 0), r = (i, k) => nah(g.h, i, k); b.geo(new THREE.IcosahedronGeometry(1, 2), 0x4a3a2a, new THREE.Matrix4().makeScale(1.25, 0.72, 1.25).setPosition(0, -0.05, 0)); for (let i = 0; i < 46; i++) { const a = r(i, 1) * 6.283, e = r(i, 2) * 1.35, h = 0.95 * (1 - (e / 1.6) ** 2), l = 0.5 + r(i, 3) * 0.75, d = a + 1.2 + r(i, 4) * 0.8, x = Math.cos(a) * e, z = Math.sin(a) * e; b.rod([x - Math.cos(d) * l, h - 0.28, z - Math.sin(d) * l], [x + Math.cos(d) * l, h - 0.05 + r(i, 5) * 0.2, z + Math.sin(d) * l], 0.022 + r(i, 6) * 0.03, [0x6b5138, 0x8a7050, 0x554230, 0xa08a68][r(i, 7) * 4 | 0], 5); }
  const sx = ux * 3.6 - uz * 1.2, sz = uz * 3.6 + ux * 1.2, sy = land.y(X + sx, Z + sz, y0) - y0; for (let i = 0; i < 4; i++) b.rod([sx, sy + i * 0.13 - (i ? 0 : 0.2), sz], [sx, sy + (i + 1) * 0.13, sz], [0.16, 0.13, 0.09, 0.045][i], i ? 0xd8b880 : 0x5a4632, 9); b.rod([sx + ux * 0.5, sy + 0.14, sz + uz * 0.5], [sx + ux * 0.8, sy + 0.14, sz + uz * 0.8], 0.09, 0xd8b880, 8).rod([sx + ux * 0.8, sy + 0.14, sz + uz * 0.8], [sx + ux * 3.6, sy + 0.2, sz + uz * 3.6], 0.13, 0x5a4632, 9); return [b.build(), y0];
}
/** kŕmidlo pre zver: drevené jasle so senom pod strieškou; [sieť, výška] */
export function krmidlo(g, land) {
  const b = new Builder(), y0 = land.y(g.x, g.z, 0), D = 0x6f5338, a = nah(g.h, 84) * 3.1416, S = 0xa89458; for (const x of [-1.1, 1.1]) for (const z of [-0.5, 0.5]) b.rod([x, -0.4, z], [x, 1.95, z * 0.9], 0.065, D, 7); for (const s of [-1, 1]) { b.box(0, 2.13, s * 0.4, 2.9, 0.05, 1.0, 0x5a4632, 0, s * 0.55); for (let i = 0; i < 11; i++) b.rod([-1 + i * 0.2, 0.55, s * 0.08], [-1 + i * 0.2, 1.25, s * 0.45], 0.018, 0x8a6a48, 5); b.rod([-1.1, 1.25, s * 0.45], [1.1, 1.25, s * 0.45], 0.035, D, 6); } b.rod([-1.1, 0.55, 0], [1.1, 0.55, 0], 0.05, D, 6);
  for (let i = 0; i < 60; i++) { const x = -0.95 + nah(g.h, i, 85) * 1.9, y = 0.7 + nah(g.h, i, 86) * 0.65, w = (y - 0.5) * 0.45, z = (nah(g.h, i, 87) - 0.5) * 2 * w, f = nah(g.h, i, 88) * 6.283; b.rod([x - Math.cos(f) * 0.22, y - 0.05, z - Math.sin(f) * 0.12], [x + Math.cos(f) * 0.22, y + 0.06, z + Math.sin(f) * 0.12], 0.035, i % 3 ? S : 0xc2ad6c, 4); } b.box(0, 0.88, 0, 1.95, 0.42, 0.3, S); return [b.build().rotateY(a), y0];
}
/** plot alebo múrik ako jedna sieť, súradnice od bodu g.x, y0, g.z */
export function stavba(g, land) {
  const b = new Builder(), y0 = land.y(g.x, g.z, 0); if (g.murik !== undefined) { const c = Math.cos(g.murik), s = Math.sin(g.murik); for (let i = 0; i < 5; i++) { const u = (i - 2) * 0.42, y = land.y(g.x + u * c, g.z - u * s, y0) - y0 - 0.25; b.box(u * c, (y + 0.57) / 2, -u * s, 0.415, 0.57 - y, 0.3, [0x8f8a80, 0x9b958a, 0x857f75][(i * 7 + (g.h & 3)) % 3], g.murik); } b.box(0, 0.6, 0, 2.2, 0.07, 0.38, 0xb0aba0, g.murik); return [b.build(), y0]; }
  const { a, b: k, B, t } = g.beh, ry = Math.atan2(-t[1], t[0]), F = [[0x8a6a48, 0x6f543a], [0xe6e2d6, 0xcfcabc], [0x5b6b4a, 0x4a583c]][nah(g.h, 83) * 3 | 0], n = Math.round((k - a + 1.6) / 1.8), P = (s) => { const [x, z] = B(s, PLOT); return [x - g.x, land.y(x, z, y0) - y0, z - g.z]; };
  for (let i = 0; i <= n; i++) { const s = a - 0.8 + (k - a + 1.6) * i / n, p = P(s); b.box(p[0], p[1] + 0.45, p[2], 0.09, 1.25, 0.09, F[1], ry); if (i === n) break; const s2 = a - 0.8 + (k - a + 1.6) * (i + 1) / n, q = P(s2); for (const h of [0.3, 0.8]) b.rod([p[0], p[1] + h, p[2]], [q[0], q[1] + h, q[2]], 0.026, F[1], 4); for (let j = 1; j < 9; j++) { const f = j / 9; b.box(p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f + 0.53, p[2] + (q[2] - p[2]) * f, 0.09, 0.9, 0.022, F[0], ry); } } return [b.build(), y0];
}
const uhol = (a, b, k) => { const e = Math.atan2(Math.sin(b - a), Math.cos(b - a)); return a + e * Math.min(1, k); };
/** pes beží za vlakom popri plote; N = idúce vlaky [{ x, z, c = človek }]. Volá sa po bežnom pohybe, prepíše ho, kým pes beží alebo sa vracia */
export function pes(g, q, N, dt, dom) {
  const { a, b, t, B } = g.beh; let n = null, D = DOSAH; for (const v of N || []) if (!v.c) { const d = Math.hypot(v.x - g.x, v.z - g.z); if (d < D) { D = d; n = v; } } q.brese = 0; if (!n && !q.P) return; if (!q.P) q.P = { x: q.x, z: q.z, a: q.a, v: 0, t: 0 }; const P = q.P; let X = q.x, Z = q.z, vm = 1.3; const hx = q.x, hz = q.z, ha = q.a;
  if (n) { P.t = 2.5 + q.s * 2; const s = Math.max(a, Math.min(b, (n.x - g.x) * t[0] + (n.z - g.z) * t[1])); P.c = B(s, 0); P.n = [n.x, n.z]; } else P.t -= dt; const za = P.t > 0; if (za) { [X, Z] = P.c; vm = 6.2; } const dx = X - P.x, dz = Z - P.z, d = Math.hypot(dx, dz);
  P.v += (Math.min(vm, d * 3) - P.v) * Math.min(1, dt * 5); const s = Math.min(d, P.v * dt); if (d > 0.01) { P.x += dx / d * s; P.z += dz / d * s; } const ide = P.v > 0.35 && d > 0.15; P.a = uhol(P.a, ide ? Math.atan2(-dx, -dz) : za ? Math.atan2(-(P.n[0] - P.x), -(P.n[1] - P.z)) : ha, dt * 9); if (!za && d < 0.25) { q.P = null; q.x = hx; q.z = hz; return; }
  P.f = (P.f || 0) + s / (P.v > 2.4 ? 1.9 : 0.6) / q.m * 6.2832; Object.assign(q, { x: P.x, z: P.z, a: P.a, f: P.f, w: ide ? 1 : 0, st: ide && P.v > 2.4 ? 1 : 0, hl: 0, lezi: false }); q.brese = za && n ? 1 : 0; void dom;
}
