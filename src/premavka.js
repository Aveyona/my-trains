// Cestná premávka podľa mapy: autá na cestách okolo vlaku, závory a výstražníky na priecestiach, čakajúce kolóny.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Flota, DRUHY, FARBY } from './auta.js';

const KL = { motorway: [31, 2.6, 2.6], trunk: [25, 2.2, 2], primary: [21, 1.8, 1.7], secondary: [19, 1.7, 1.2], tertiary: [15, 1.6, 0.9], minor: [10.5, 1.4, 0.32], service: [6, 1.0, 0.1] }; // rýchlosť m/s, odstup pruhu, hustota
const R = 1000;
const BL = [0, 900, 1800]; // stredy oblastí s premávkou: vlak a dve miesta na trati pred ním

export class Premavka {
  constructor(scene, net, world, land, snd) {
    Object.assign(this, { scene, net, world, land, snd }); this.fl = new Flota(scene, 230); this.max = 90; this.reset();
    const a = new Builder(); for (let i = 0; i < 8; i++) a.box(-0.3 - i * 0.55 - 0.27, 0, 0, 0.55, 0.11, 0.05, i % 2 ? 0xf4f2ec : 0xc4261d); a.box(0.35, 0, 0, 0.6, 0.22, 0.12, 0x2e3235); this.armG = a.build(); const p = new Builder(); p.box(0, 0.45, 0, 0.36, 1.5, 0.36, 0xb9bcbd).box(0, 1.24, 0, 0.44, 0.08, 0.44, 0x55595b); this.postG = p.build();
    this.lampG = new THREE.CircleGeometry(0.11, 16); this.red = new THREE.MeshBasicMaterial({ color: 0xff2412, fog: false }); this.off = new THREE.MeshBasicMaterial({ color: 0x2a0d0a });
  }
  reset() { this.cars = []; this.lines = []; this.keys = ''; for (const g of this.groups || []) this.scene.remove(g.G); this.groups = []; this.gn = -1; this.t = 0; if (this.fl) this.fl.clear(); }

  // --- cesty z načítaných dlaždíc
  roads(c) {
    this.C = this.spots(c); const T = this.land.t, ts = [...T.v.values()].filter((t) => t.z === 14 && t.ok === 1), k = ts.map((t) => t.x + '/' + t.y).sort().join() + '|' + this.world.crossings.length; if (k === this.keys && Math.hypot(c.x - this.lx, c.z - this.lz) < 250) return; this.keys = k; this.lx = c.x; this.lz = c.z;
    const old = new Map(this.lines.map((l) => [l.g, l])), L = [];
    for (const t of ts) for (const f of t.data.transportation || []) { if (f.t !== 2 || !KL[f.c] || f.pe || f.za /* pešia cesta alebo zákaz vjazdu */ || f.b === 'tunnel' || !this.C.some((q) => !(f.x1 < q[0] - R || f.x0 > q[0] + R || f.z1 < q[1] - R || f.z0 > q[1] + R))) continue;
      for (const g of f.r) { let l = old.get(g); if (!l) { const n = g.length / 2, s = [0]; for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(g[2 * i] - g[2 * i - 2], g[2 * i + 1] - g[2 * i - 1])); if (s[n - 1] < 12) continue; l = { g, n, s, len: s[n - 1], c: f.c, k: KL[f.c], f, id: L.length }; } l.x = []; L.push(l); } }
    this.lines = L; for (const c of this.cars) if (!L.includes(c.l)) c.dead = true;
    for (const G of this.groups) for (const l of L) { let b = 9, bs = 0; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, q = Math.max(0, Math.min(1, ((G.x - x0) * dx + (G.z - z0) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(x0 + dx * q - G.x, z0 + dz * q - G.z); if (d < b) { b = d; bs = l.s[i - 1] + (l.s[i] - l.s[i - 1]) * q; } } if (b < 7) l.x.push({ G, s: bs }); }
    // pri trati je premávka hustejšia
    this.W = []; let w = 0; for (const l of L) { let m = 1e9; for (const q of this.way || []) { if (q[2] > 2700) break; for (let i = 0; i < l.n; i += Math.max(1, l.n >> 3)) m = Math.min(m, Math.hypot(l.g[2 * i] - q[0], l.g[2 * i + 1] - q[1])); } w += l.len * l.k[2] * (m < 350 ? 2.6 : 1); this.W.push(w); } this.want = Math.min(this.max, Math.round(w / 260));
  }
  spots(c) { const a = [[c.x, c.z]]; for (const b of BL) if (b) { const w = (this.way || []).find((q) => q[2] === b); if (w) a.push(w); } return a; }
  inside(x, z, m = 1) { return this.C.some((q) => Math.hypot(x - q[0], z - q[1]) < R * m); }
  pt(l, s, o = {}) { let i = 1; while (i < l.n - 1 && l.s[i] < s) i++; const d = l.s[i] - l.s[i - 1] || 1e-9, k = (s - l.s[i - 1]) / d, x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1]; o.tx = (l.g[2 * i] - x0) / d; o.tz = (l.g[2 * i + 1] - z0) / d; o.x = x0 + o.tx * d * k; o.z = z0 + o.tz * d * k; return o; }

  spawn(c, l, s, d, v) { if (l.f.o) d = l.f.o; /* jednosmerná cesta */ const r = Math.random(), k = l.k[0] > 14 ? (r < 0.42 ? 0 : r < 0.78 ? 1 : r < 0.88 ? 2 : r < 0.97 ? 3 : 4) : r < 0.5 ? 0 : r < 0.9 ? 1 : 2; const q = { l, s, d, k, v: v ?? l.k[0] * 0.8, f: 0.85 + Math.random() * 0.3, c: k === 3 ? FARBY[Math.random() * 6 | 0] : k === 4 ? [0xe9eaec, 0x1f5f9a, 0xc23a1c][Math.random() * 3 | 0] : FARBY[Math.random() * FARBY.length | 0], a: null, lp: l.f.o && KL[l.c][1] > 2 && Math.random() < 0.3 ? -1 : 1 }; this.cars.push(q); return q; }
  fill(c, first) {
    for (let t = 0; t < 24 && this.cars.length < this.want; t++) { const w = Math.random() * this.W[this.W.length - 1], l = this.lines[this.W.findIndex((q) => q >= w)]; if (!l) return; const s = Math.random() * l.len, d = l.f.o || (Math.random() < 0.5 ? 1 : -1), p = this.pt(l, s), D = Math.hypot(p.x - c.x, p.z - c.z); if (!this.inside(p.x, p.z) || (!first && D < 750) || this.cars.some((q) => q.l === l && q.d === d && Math.abs(q.s - s) < 16) || l.x.some((x) => Math.abs(x.s - s) < 18)) continue; this.spawn(c, l, s, d); }
  }

  // --- priecestia: koľaje pri sebe tvoria jedno
  crossings() {
    if (this.gn === this.world.crossings.length) return; this.gn = this.world.crossings.length; for (const g of this.groups) this.scene.remove(g.G); this.groups = []; const L = this.world.crossings.filter((x) => !x.track), used = new Set();
    for (const a of L) { if (used.has(a)) continue; const m = [a]; used.add(a); for (let i = 0; i < m.length; i++) for (const b of L) if (!used.has(b) && Math.hypot(b.x - m[i].x, b.z - m[i].z) < 14) { used.add(b); m.push(b); }
      const u = a.u, x = m.reduce((s, q) => s + q.x, 0) / m.length, z = m.reduce((s, q) => s + q.z, 0) / m.length, y = m.reduce((s, q) => s + q.y, 0) / m.length, pr = m.map((q) => (q.x - x) * u[0] + (q.z - z) * u[1]); this.groups.push({ m, u, x, z, y, a: Math.min(...pr), b: Math.max(...pr), w: a.w, bar: m.some((q) => q.bar), k: 0, closed: false, sk: Math.max(0.45, Math.min(...m.map((q) => { const t = this.net.at(q.e, q.s); return Math.abs(-t.tx * u[1] + t.tz * u[0]); }))) }); }
    this.keys = '';
  }
  gear(g) { // závory a svetlá, až keď je priecestie blízko
    const G = g.G = new THREE.Group(); G.position.set(g.x, g.y, g.z); g.arms = []; g.lamps = []; const v = [-g.u[1], g.u[0]], mt = this.world.m.stat;
    for (const s of [-1, 1]) { const o = (s < 0 ? g.a : g.b) + s * 5.4 / g.sk, side = g.w / 2 + 0.75, px = g.u[0] * o + v[0] * side * -s, pz = g.u[1] * o + v[1] * side * -s, ry = Math.atan2(g.u[0] * s, g.u[1] * s); if (this.net.near(g.x + px, g.z + pz, 4) < 2.4) continue;
      if (g.bar) { const P = new THREE.Mesh(this.postG, mt); P.position.set(px, -0.35, pz); P.rotation.y = ry; P.castShadow = true; const A = new THREE.Mesh(this.armG, mt), H = new THREE.Group(); H.position.set(px + g.u[0] * s * 0.24, 0.78, pz + g.u[1] * s * 0.24); H.rotation.y = ry + Math.PI; A.castShadow = true; H.add(A); H.scale.setScalar(1); A.scale.x = Math.min(1.35, (g.w / 2 + 0.5) / 4.4 + 0.25); g.arms.push([A, 1]); G.add(P, H); }
      for (const k of [-0.16, 0.16]) { const l = new THREE.Mesh(this.lampG, this.off); l.position.set(px + g.u[0] * s * 0.26 + v[0] * k + (g.bar ? v[0] * -s * 0.7 : 0), 2.05, pz + g.u[1] * s * 0.26 + v[1] * k + (g.bar ? v[1] * -s * 0.7 : 0)); l.rotation.y = ry; g.lamps.push(l); G.add(l); }
      const b = new Builder(); b.rod([px + (g.bar ? v[0] * -s * 0.7 : 0), -0.7, pz + (g.bar ? v[1] * -s * 0.7 : 0)], [px + (g.bar ? v[0] * -s * 0.7 : 0), 2.4, pz + (g.bar ? v[1] * -s * 0.7 : 0)], 0.05, 0xd8d8d2).box(px + g.u[0] * s * 0.2 + (g.bar ? v[0] * -s * 0.7 : 0), 2.05, pz + g.u[1] * s * 0.2 + (g.bar ? v[1] * -s * 0.7 : 0), 0.68, 0.4, 0.08, 0x17191b, ry); G.add(new THREE.Mesh(b.build(), mt)); }
    this.scene.add(G);
  }
  /** vlak = { front, rear, v, sg } a cesta vpredu */
  guard(tr, cam, dt) {
    const path = new Map(); for (const p of tr.path) { if (p.d0 > 1600) break; path.set(p.e, p); } const cov = new Set([tr.front.e, tr.rear.e]), v = Math.abs(tr.v); let bell = false;
    const veh = tr.ext && tr.ext.length ? tr.veh.concat(...tr.ext.map((x) => x.veh)) : tr.veh; for (const g of this.groups) {
      const D = Math.hypot(g.x - cam.x, g.z - cam.z); if (D > 2200) { if (g.G) { this.scene.remove(g.G); g.G = null; } g.closed = false; g.k = 0; continue; } if (!g.G) this.gear(g);
      let near = 1e9, ai = false; for (const x of g.m) { const p = path.get(x.e); if (p) { const d = p.d0 + (x.s - p.from) * p.sign; if (d > -2) near = Math.min(near, d); } } for (const x of tr.ext || []) for (const y of g.m) { const p = x.path.get(y.e); if (p && x.v > 0.6) { const d = p.d0 + (y.s - p.from) * p.sign; if (d > -2 && d < Math.max(120, x.v * 34)) ai = true; } } const on = veh.some((q) => Math.hypot(q[0] - g.x, q[1] - g.z) < q[2] + (g.b - g.a));
      const want = on || ai || (near < 1e8 && (v > 0.6 ? near < Math.max(120, v * 34) : near < (g.closed ? 260 : 45))); if (want && !g.closed) { g.closed = true; if (g.bar || v > 0.6) this.queue(g, cam); } else if (!want && g.closed) g.closed = false;
      g.k += Math.max(-dt / 5, Math.min(dt / 7, (g.closed ? 1 : 0) - g.k)); const e = g.k * g.k * (3 - 2 * g.k); for (const [A] of g.arms) A.rotation.z = -(1 - e) * 1.45; const bl = g.closed || g.k > 0.05, ph = Math.floor(this.t * 1.9) % 2; g.lamps.forEach((l, i) => { l.material = bl && i % 2 === ph ? this.red : this.off; }); if (bl && D < 60) bell = Math.max(bell || 0, (1 - D / 60) ** 1.5);
    }
    if (bell && (this.bt = (this.bt || 0) + dt) > 0.52) { this.bt = 0; this.snd.bell(bell * 0.5); }
  }
  queue(g, cam) { // pri zatvorení pribudnú čakajúce autá, ak je priecestie ešte ďaleko od pohľadu
    if (Math.hypot(g.x - cam.x, g.z - cam.z) < 200) return; for (const l of this.lines) for (const x of l.x) if (x.G === g) for (const d of l.f.o ? [l.f.o] : [1, -1]) { const n = l.k[2] > 0.5 ? 1 + (Math.random() * 4 | 0) : Math.random() < 0.5 ? 1 : 0; for (let i = 0; i < n && this.cars.length < 220; i++) { const h = (d > 0 ? -g.a : g.b) + 7.4 / g.sk + 2.2 + i * 7.4, s = x.s - d * (Math.abs(h) + 0); if (s > 2 && s < l.len - 2 && !this.cars.some((q) => q.l === l && q.d === d && Math.abs(q.s - s) < 6.6)) this.spawn(cam, l, s, d, 0); } }
  }

  hop(c) { // koniec cesty: nadviazať na ďalšiu
    const l = c.l, p = this.pt(l, c.d > 0 ? l.len : 0), fx = p.tx * c.d, fz = p.tz * c.d; let best = null;
    for (const q of this.lines) { if (q === l && l.len < 60) continue; const f = q.f; if (p.x < f.x0 - 6 || p.x > f.x1 + 6 || p.z < f.z0 - 6 || p.z > f.z1 + 6) continue; for (let i = 1; i < q.n; i++) { const x0 = q.g[2 * i - 2], z0 = q.g[2 * i - 1], dx = q.g[2 * i] - x0, dz = q.g[2 * i + 1] - z0, L = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((p.x - x0) * dx + (p.z - z0) * dz) / (L * L))), D = Math.hypot(x0 + dx * k - p.x, z0 + dz * k - p.z); if (D > 5) continue; const s = q.s[i - 1] + L * k; for (const d of [1, -1]) { if (q.f.o && q.f.o !== d) continue; if (q === l && Math.abs(s - (c.d > 0 ? l.len : 0)) < 8) continue; if (d > 0 ? s > q.len - 6 : s < 6) continue; const co = (dx / L * fx + dz / L * fz) * d; if (co < -0.5) continue; const sc = co + Math.random() * 0.9 + q.k[2] * 0.15 - D * 0.1; if (!best || sc > best.sc) best = { sc, q, s, d }; } } }
    if (best) { c.l = best.q; c.s = best.s; c.d = best.d; c.turn = 1; return true; } return false;
  }
  ground(c, p) { // výška cesty: most, priecestie alebo terén
    const f = c.l.f; let y; if (f.b === 'bridge') y = this.land.mosty.vyska(f, p.x, p.z); y = y ?? this.land.y(p.x, p.z, null);
    if (y === null) return null; for (const x of c.l.x) { const d = c.s - x.s; if (Math.abs(d) > 26) continue; let r = -1e9; for (const m of x.G.m) { const q = Math.abs((p.x - m.x) * x.G.u[0] + (p.z - m.z) * x.G.u[1]), sk = m.sk || 1, a = 1.9 / sk, e = 7.5 / sk; if (q < e) r = Math.max(r, m.y - (q < a ? 0.012 : 0.012 + (q - a) / (e - a) * 0.6)); } if (r > y) y = r; } return y + 0.02;
  }

  update(cam, tr, dt, night) {
    this.t += dt; this.crossings(); this.roads(cam); this.guard(tr, cam, dt); if (!this.lines.length) { this.fl.clear(); return; }
    this.fill(cam, !this.cars.length); const by = new Map(); for (const c of this.cars) { const k = c.l.id * 2 + (c.d > 0 ? 1 : 0); if (!by.has(k)) by.set(k, []); by.get(k).push(c); } const p = {}, q = {};
    for (const L of by.values()) L.sort((a, b) => (b.s - a.s) * a.d);
    for (const L of by.values()) for (let i = 0; i < L.length; i++) { const c = L[i], l = c.l; let gap = 1e9, vL = 0; if (i) { const a = L[i - 1]; gap = (a.s - c.s) * c.d - (DRUHY[a.k].l + DRUHY[c.k].l) / 2; vL = a.v; }
      for (const x of l.x) if (x.G.closed) { const h = (c.d * 1 > 0 ? -x.G.a : x.G.b), d = (x.s - c.s) * c.d - Math.abs(h) - 6.9 / x.G.sk - DRUHY[c.k].l / 2; if (d > -3 && d < gap) { gap = Math.max(0, d); vL = 0; } }
      const v0 = l.k[0] * c.f * (c.turn > 0 ? 0.45 : 1), st = 2 + c.v * 1.2 + c.v * (c.v - vL) / 4.5, a = 1.7 * (1 - (c.v / v0) ** 4 - (gap < 200 ? (Math.max(2, st) / Math.max(0.3, gap)) ** 2 : 0)); c.v = Math.max(0, c.v + Math.max(-7, a) * dt); if (c.turn > 0) c.turn -= dt * 0.6; c.s += c.v * c.d * dt; if (c.s > l.len || c.s < 0) { if (!this.hop(c)) c.dead = true; } }
    const vis = []; for (const c of this.cars) { if (c.dead) continue; this.pt(c.l, Math.max(0, Math.min(c.l.len, c.s)), p); if (!this.inside(p.x, p.z, 1.15)) { c.dead = true; continue; }
      const o = c.l.f.o && c.l.k[1] < 2 ? 0 : c.l.k[1] * (c.l.f.o ? c.lp : 1), fx = p.tx * c.d, fz = p.tz * c.d, x = p.x - fz * o, z = p.z + fx * o, A = Math.atan2(-fx, -fz), y = this.ground(c, p); if (y === null) continue; if (c.a === null) { c.a = A; c.x = x; c.z = z; c.y = y; }
      let da = A - c.a; while (da > Math.PI) da -= 6.283185; while (da < -Math.PI) da += 6.283185; const k = 1 - Math.exp(-dt * (2 + c.v * 0.5)); c.a += da * k; const j = Math.hypot(x - c.x, z - c.z) > 14 ? 1 : 1 - Math.exp(-dt * 7); c.x += (x - c.x) * j + fx * c.v * dt * (1 - j); c.z += (z - c.z) * j + fz * c.v * dt * (1 - j); const dy = y - c.y; c.p = (c.p || 0) * 0.9 + 0.1 * (c.v > 1 && dt > 0 ? Math.max(-0.15, Math.min(0.15, Math.atan2(dy * j, c.v * dt || 1))) : 0); c.y += dy * j; vis.push(c); }
    this.cars = this.cars.filter((c) => !c.dead); this.fl.draw(vis, Math.round(cam.x / 200) * 200, Math.round(cam.z / 200) * 200, night > 0.4, cam);
  }
}
