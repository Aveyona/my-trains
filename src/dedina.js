// Všedný deň v dedine: poštár s taškou ide po ulici od domu k domu a smetiari pri zastávkach smetiarskeho auta vyprázdňujú nádoby, ktoré ráno stoja pri ceste.
// Ulice, zastávky aj časy sú zo spoločného plánu (plan-aut.js), všetci hráči vidia to isté. Ľudí kreslí Cestujuci (cez pri-domoch.js).
import * as THREE from 'three';
import { Builder } from './build.js';
import { nah, cislo, zber } from './plan-aut.js';
import { chlad } from './dav-model.js';
import { sirka } from './paint.js';

const NADOB = 70, U = 48, STOJ = 8, mod = (a, n) => ((a % n) + n) % n, f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; }, hl = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
/** nádoba na odpad na kolieskach, veko dozadu (+z) */
function nadoba() { const b = new Builder(), Z = 0xffffff, T = 0x17181a, q = (w0, d0, y0, w1, d1, y1) => { const A = [[-w0, y0, -d0], [w0, y0, -d0], [w0, y0, d0], [-w0, y0, d0]], B = [[-w1, y1, -d1], [w1, y1, -d1], [w1, y1, d1], [-w1, y1, d1]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad(A[j], A[i], B[i], B[j], Z); } }; q(0.21, 0.24, 0.1, 0.28, 0.32, 0.98); b.box(0, 1.01, 0, 0.6, 0.06, 0.68, Z).box(0, 0.1, 0, 0.42, 0.03, 0.48, Z).rod([-0.24, 0.96, 0.4], [0.24, 0.96, 0.4], 0.018, T, 6); for (const s of [-1, 1]) b.rod([s * 0.23, 0.1, 0.24], [s * 0.29, 0.1, 0.24], 0.1, T, 10); return b.build(); }
function taska() { const b = new Builder(); b.box(-0.27, 0.92, 0.0, 0.15, 0.3, 0.4, 0xf0b81c).box(-0.352, 0.95, 0, 0.012, 0.2, 0.41, 0x1f3f7a).rod([-0.25, 1.05, 0], [0.12, 1.47, 0.0], 0.014, 0x1f2a44, 5).box(-0.27, 1.09, -0.02, 0.11, 0.06, 0.3, 0xf4f4ee); return b.build(); }

/** vedie ulica cez koľaje? Poštár na priecestí na vlak nečaká, taká ulica sa vynechá; ráta sa raz */
function cezKolaj(l, net) { const g = l.g; if (g.kolaj !== undefined) return g.kolaj; for (let i = 2; i < g.length; i += 2) { const dx = g[i] - g[i - 2], dz = g[i + 1] - g[i - 1], n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 5)); for (let k = 0; k <= n; k++) if (net.near(g[i - 2] + dx * k / n, g[i - 1] + dz * k / n, 9) < 7) return (g.kolaj = true); } return (g.kolaj = false); }

export class Dedina {
  /** h = { scene, land, ces, cars, plan, hod(), domoch } */
  constructor(h) { this.h = h; this.tH = 0; this.P = []; this.N = []; this.Z = new Map(); const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), siet = (g, n) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.visible = false; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; h.scene.add(o); return o; }; this.nad = siet(nadoba(), NADOB + 6); this.nad.setColorAt(0, new THREE.Color(1, 1, 1)); this.tas = siet(taska(), 8); this.M = new THREE.Matrix4(); this.R = new THREE.Matrix4(); this.C = new THREE.Color(); this.S = new THREE.Vector3(); }
  reset() { this.P = []; this.N = []; this.Z.clear(); this.tH = 0; this.nad.count = this.tas.count = 0; }
  pracovny() { const k = new Date(this.h.plan.cas() * 1000).getDay(); return this.vzdy || (k > 0 && k < 6); }
  hladaj(c) {
    const { ces, cars, hod, land, net } = this.h, H = hod(), prac = this.pracovny(); // poštár
    if (!prac || H < 7.8 || H > 13.6) this.P = this.P.filter((p) => p.D < 120); else for (const l of ces.chodci.lines) { if (!l.ul || l.len < 90 || nah(l.kl, 91) > (this.cast ?? 0.35) || this.P.length > 7 || cezKolaj(l, net) || this.P.some((p) => p.l.kl === l.kl)) continue; const o = ces.chodci.bod(l, l.len / 2, 0, {}); if (Math.hypot(o.x - c.x, o.z - c.z) > 260) continue; const q = this.h.domoch.clovek(cislo(l.kl, 92), { x: o.x, z: o.z, y: 0, a: 0, typ: 0, dieta: false }); q.fl = nah(l.kl, 93) < 0.5 ? 1 : 0; q.c1 = f3(0x1f3f7a); q.c2 = f3(0x23293a); q.nova = 1; this.P.push({ l, q, D: 0 }); }
    this.P = this.P.filter((p) => { const l = ces.chodci.lines.find((k) => k.g === p.l.g); if (l) p.l = l; return !!l && p.D < 330; });
    // nádoby pri cestách, kde smetiari zbierajú
    const N = []; if (prac && H > 5.3 && H < 15.7) for (const l of cars.lines) { if (!zber(l) || l.f.b) continue; const f = nah(l.kl, 61) * U; for (let z = f; z < l.len - 14; z += U) { if (z < 14 || l.x.some((x) => Math.abs(x.s - z) < 30)) continue; const p = cars.pt(l, z), D = Math.hypot(p.x - c.x, p.z - c.z); if (D > 210) continue; for (const d of [1, -1]) { if (l.f.o && l.f.o !== d) continue; const o = sirka(l.f) / 2 + 0.7, x = p.x - p.tz * o * d, zz = p.z + p.tx * o * d, y = land.y(x, zz, null); if (y === null || land.vDome(x, zz, 0.5)) continue; N.push({ D, x, z: zz, y, a: Math.atan2(-p.tx * d, -p.tz * d) + Math.PI / 2, id: l.kl + ':' + Math.round((z - f) / U) + d, h: cislo(l.kl, Math.round(z), d) }); } } }
    this.N = N.sort((a, b) => a.D - b.D).slice(0, NADOB / 2);
  }
  krok(dt, c) {
    if ((this.tH -= dt) <= 0) { this.tH = 1.7; this.hladaj(c); } const T = this.h.plan.cas(), V = []; this.posta(T, dt, c, V); this.smeti(T, dt, c, V); if (V.length) this.h.domoch.navyse = (this.h.domoch.navyse || []).concat(V);
  }
  posta(T, dt, c, V) {
    const { ces } = this.h, z = chlad(), v = 1.15, us = 23, st = 6; let n = 0; for (const p of this.P) { const { l, q } = p, k = Math.max(1, Math.floor((l.len - 16) / us)), P = k * (us / v + st), e = mod(T + nah(l.kl, 94) * 900, 2 * P), tam = e < P, f = tam ? e : e - P, i = Math.floor(f / (us / v + st)), r = f - i * (us / v + st), ide = r < us / v, s0 = 8 + (i * us + Math.min(us, r * v)), s = tam ? s0 : l.len - s0, sm = tam ? 1 : -1, bok = l.ul + 0.35;
      const o = ces.chodci.bod(l, Math.max(0, Math.min(l.len, s)), bok * sm, {}), y = ces.chodci.vyska({ ...o, l, s }); p.D = Math.hypot(o.x - c.x, o.z - c.z); if (y === null || y === undefined || p.D > 230) continue; let ciel = ide ? Math.atan2(-o.tx * sm, -o.tz * sm) : Math.atan2(o.tz * sm, -o.tx * sm); const skok = q.nova || Math.hypot(o.x - q.x, o.z - q.z) > 4; q.nova = 0; let a = ciel - q.a; a = Math.atan2(Math.sin(a), Math.cos(a)); q.a += skok ? a : a * Math.min(1, dt * 5); q.x = o.x; q.z = o.z; q.y = y + 0.03; const typ = ide ? 0 : 9; if (q.typ !== typ || !q.iv || q.ivz !== z) { q.typ = typ; q.iv = [q.fl ? 2 : 0, z > 0.8 ? 1 : 0, 4 * typ, 0.98, 1]; q.ivz = z; } q.w = ide ? 0.95 : 0; q.f = ide ? T % 10000 * v * 4.9 : T % 1000 * 4; V.push(q); if (n < 8) this.tas.setMatrixAt(n++, this.M.makeRotationY(q.a).scale(this.S.setScalar(q.m)).setPosition(q.x, q.y, q.z)); }
    this.tas.count = n; this.tas.visible = n > 0; if (n) this.tas.instanceMatrix.needsUpdate = true;
  }
  smeti(T, dt, c, V) {
    const { cars, land } = this.h, zive = new Set(), vzate = new Set(); let n = 0; const daj = (x, y, z, a, sk, h) => { if (n >= NADOB + 6) return; this.M.makeRotationY(a); if (sk) this.M.multiply(this.R.makeRotationX(sk)); this.nad.setMatrixAt(n, this.M.setPosition(x, y, z)); this.nad.setColorAt(n++, this.C.set([0x2b2e31, 0x2b2e31, 0xd9b81c, 0x2b62a8][nah(h, 1) * 4 | 0])); };
    for (const k of cars.cars) { if (k.k !== 17 || k.x === undefined || k.dead || k.a === null || Math.hypot(k.x - c.x, k.z - c.z) > 170) continue; zive.add(k); let z = this.Z.get(k); if (!z) { z = { q: [0, 1].map((i) => { const q = this.h.domoch.clovek(cislo(k.h | 0, 95, i), { x: k.x, z: k.z, y: k.y, a: k.a, typ: 0, dieta: false }); q.fl = 0; q.c1 = f3(0xe0621c); q.c2 = f3(0x2c3a52); return q; }), f: 0 }; this.Z.set(k, z); }
      const s = Math.sin(k.a), ca = Math.cos(k.a), W = (u, v) => [k.x + u * ca + v * s, k.z - u * s + v * ca], sto = k.sto > 0 ? k.sto : 0; if (sto && !z.B) { let b = null, D = 9; const [rx, rz] = W(2.2, 0); for (const e of this.N) { const d = Math.hypot(e.x - rx, e.z - rz); if (d < D) { D = d; b = e; } } z.B = b || { x: 0, z: 0, nic: 1 }; } if (!sto) z.B = null;
      const B = z.B && !z.B.nic ? z.B : null, t = sto, [zx, zz] = W(0.55, 5.35), h1 = W(1.0, 4.4), h2 = W(-1.0, 4.4); let P1 = h1, P2 = h2, y1 = k.y + 0.47, a1 = k.a, w1 = 0, w2 = 0, nes = 0; if (B) { vzate.add(B.id); const cy = [1.1, 2.9, 3.4, 4.9, 5.4, 7.2], p = (a, b, u) => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u], pri = [B.x + s * 0.75, B.z + ca * 0.75], za = W(0.55, 6.0); y1 = 0;
        if (t < cy[0]) P1 = p(h1, pri, t / cy[0]); else if (t < cy[1]) { P1 = p(pri, za, (t - cy[0]) / (cy[1] - cy[0])); nes = 1; } else if (t < cy[3]) { P1 = za; nes = 2; } else if (t < cy[4] + 1.2) { P1 = p(za, pri, (t - cy[3]) / 1.7); nes = 1; } else P1 = p(pri, h1, (t - cy[4] - 1.2) / 1.3); w1 = nes === 2 ? 0 : 1; const [qx, qz] = z.P1 || P1; if (w1 && Math.hypot(P1[0] - qx, P1[1] - qz) > 1e-3) a1 = Math.atan2(-(P1[0] - qx), -(P1[1] - qz)); else a1 = k.a;
        if (nes === 1) { const X = P1[0] - Math.sin(z.a ?? a1) * 0.62, Z = P1[1] - Math.cos(z.a ?? a1) * 0.62; daj(X, land.y(X, Z, k.y) + 0.08, Z, z.a ?? a1, 0.42, B.h); } else if (nes === 2) { const u = hl((t - cy[1]) / 0.8) * (1 - hl((t - cy[3] + 0.8) / 0.8)); daj(zx, k.y + 0.05 + u * 1.25, zz - 0, k.a, -u * 2.1, B.h); } else daj(B.x, B.y, B.z, B.a, 0, B.h); }
      z.P1 = P1; let da = a1 - (z.a ?? a1); da = Math.atan2(Math.sin(da), Math.cos(da)); z.a = (z.a ?? a1) + da * Math.min(1, dt * 9); if (k.v > 9) continue; /* na dlhšom presune sedia v kabíne */ const [q1, q2] = z.q; Object.assign(q1, { x: P1[0], z: P1[1], y: y1 || land.y(P1[0], P1[1], k.y) + 0.02, a: z.a, w: w1, f: w1 ? T % 1000 * 8 : 0 }); Object.assign(q2, { x: P2[0], z: P2[1], y: k.y + 0.47, a: k.a, w: w2, f: 0 }); V.push(q1, q2); }
    for (const k of this.Z.keys()) if (!zive.has(k)) this.Z.delete(k); for (const e of this.N) { if (vzate.has(e.id)) continue; daj(e.x, e.y, e.z, e.a, 0, e.h); if (nah(e.h, 2) < 0.45) daj(e.x + Math.cos(e.a) * 0.72, e.y, e.z - Math.sin(e.a) * 0.72, e.a + 0.1, 0, cislo(e.h, 3)); } this.nad.count = n; this.nad.visible = n > 0; if (n) { this.nad.instanceMatrix.needsUpdate = true; this.nad.instanceColor.needsUpdate = true; }
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { nadoba, taska };
