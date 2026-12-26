// Chodci: na hrádzach, chodníkoch a cyklotrasách podľa mapy, v obciach po kraji ulíc a na zastávkach autobusov.
// Kreslí ich Cestujuci spolu s ľuďmi na nástupištiach.
import { sirka } from './paint.js';
const ULICA = { minor: 1, tertiary: 1, secondary: 1 };
const R = 520, PESO = { footway: 1, pedestrian: 1, cycleway: 1 };
export const jePesia = (f) => f.pe || (f.c === 'path' && PESO[f.s] === 1);

export class Chodci {
  constructor(world, net, vzhlad) { Object.assign(this, { world, net, vzhlad, L: [], lines: [], t: 0, max: 60, bol: new Set() }); }
  /** ulica medzi domami: aspoň pri dvoch z piatich miest stojí do 32 m dom; null = krajina tu ešte nie je */
  obec(g) {
    if (g.ob !== undefined) return g.ob; let n = 0; for (let k = 0; k < 5; k++) { const i = Math.min(g.length / 2 - 1, Math.round(k / 4 * (g.length / 2 - 1))) * 2, x = g[i], z = g[i + 1], c = this.world.land.ch.get(Math.floor(x / 200) + ',' + Math.floor(z / 200)); if (!c) continue; if (c.hs.some((h) => x > h.x0 - 32 && x < h.x1 + 32 && z > h.z0 - 32 && z < h.z1 + 32)) n++; } if (!this.world.land.ch.has(Math.floor(g[0] / 200) + ',' + Math.floor(g[1] / 200))) return false; return (g.ob = n > 1);
  }
  reset() { this.bol.clear(); this.L = []; this.lines = []; this.t = 0; }
  cesty(c) {
    const land = this.world.land, L = []; if (!land || !land.t) return; let D = 0;
    for (const t of land.t.v.values()) if (t.z === 14 && t.ok === 1) for (const f of t.data.transportation || []) { const ul = !jePesia(f) && ULICA[f.c] && !f.b && !f.za; if (f.t !== 2 || !(ul || jePesia(f)) || f.b === 'tunnel' || f.x1 < c.x - R || f.x0 > c.x + R || f.z1 < c.z - R || f.z0 > c.z + R) continue;
      for (const g of f.r) { if (!g.cs) { const s = [0]; for (let i = 2; i < g.length; i += 2) s.push(s[s.length - 1] + Math.hypot(g[i] - g[i - 2], g[i + 1] - g[i - 1])); g.cs = s; } const len = g.cs[g.cs.length - 1]; if (len < (ul ? 25 : 6) || (ul && !this.obec(g))) continue; D += Math.min(len, 1200) * (ul ? 1.6 : 1); L.push({ g, f, len, w: D, ul: ul ? sirka(f) / 2 + 0.85 : 0 }); } }
    this.lines = L; this.D = D; this.L = this.L.filter((q) => { if (q.zas) return true; const l = L.find((k) => k.g === q.l.g); if (l) q.l = l; return !!l; });
  }
  bod(l, s, o, q) { const S = l.g.cs, g = l.g; let i = 1; while (i < S.length - 1 && S[i] < s) i++; const d = S[i] - S[i - 1] || 1e-9, k = (s - S[i - 1]) / d, tx = (g[2 * i] - g[2 * i - 2]) / d, tz = (g[2 * i + 1] - g[2 * i - 1]) / d; q.x = g[2 * i - 2] + tx * d * k - tz * o; q.z = g[2 * i - 1] + tz * d * k + tx * o; q.tx = tx; q.tz = tz; return q; }
  vyska(q) {
    const land = this.world.land; { const o = this.bod(q.l, Math.max(0, Math.min(q.l.len, q.s)), 0, this._o || (this._o = {})), y = land.mosty.auto(o, q.x, q.z, true) ?? (q.l.f.b === 'bridge' ? land.mosty.vyska(q.l.f, q.x, q.z) : null); if (y !== null) return y; if (q.l.f.b === 'bridge' && q.l.len > 8) return null; }
    for (const { ob: [X, Z, ux, uz, a, b, c, d], y } of this.world.dlazby) { const dx = q.x - X, dz = q.z - Z, u = dx * ux + dz * uz, v = -dx * uz + dz * ux; if (u < a || u > b || v < c - 0.8 || v > d) continue; const w = Math.max(v, c + 0.45); q.x = X + u * ux - w * uz; q.z = Z + u * uz + w * ux; return y; } // nesmie zísť z hrany do koľajiska
    return land.y(q.x, q.z, null); }
  /** pri koľaji a na nástupišti chodci nie sú, tam patria len cestujúci; mosty a podchody nevadia */
  kolaj(q, y) { if (this.world.platforms.some((p) => p.rows.length > 1 && Math.abs(p.rows[p.rows.length >> 1][0] - q.x) + Math.abs(p.rows[p.rows.length >> 1][1] - q.z) < 900 && this.naPerone(p, q.x, q.z, 1))) return true; if (this.net.near(q.x, q.z, 3) >= 3) return false; const k = this.net.yNear(q.x, q.z, 4); return k !== null && Math.abs(k - y) < 3; }
  pridaj(c, prve) {
    const w = Math.random() * this.D, l = this.lines.find((q) => q.w >= w); if (!l) return; const s = Math.random() * l.len, d = Math.random() < 0.5 ? 1 : -1, sir = l.f.pe ? 1.4 : 0.5, o = l.ul ? d * (l.ul + Math.random() * 0.25) : d * (0.25 + Math.random() * 0.5) * sir, p = this.bod(l, s, o, {}), D = Math.hypot(p.x - c.x, p.z - c.z); if (D > R || (!prve && D < 140) || this.kolaj(p, this.vyska({ l, s, x: p.x, z: p.z }) ?? 0)) return;
    const v = 1.05 + Math.random() * 0.45; for (let i = 0, n = Math.random() < 0.4 ? 2 : 1; i < n; i++) this.L.push({ ...this.vzhlad(), l, s: s - i * (l.ul ? 0.9 : 0.2), d, o: l.ul ? o : o + i * 0.62 * (o > 0 ? -1 : 1), r: v, v: 1, w: 1, f: Math.random() * 6, a: null });
  }
  /** na konci cesty nadviaže na susednú, inak sa otočí */
  dalej(q) { const e = this.bod(q.l, q.d > 0 ? q.l.len : 0, 0, {}); let n = null; for (const l of this.lines) if (l.g !== q.l.g) for (const k of [0, 1]) { const p = this.bod(l, k ? l.len : 0, 0, {}); if (Math.hypot(p.x - e.x, p.z - e.z) < 2.5 && (!n || Math.random() < 0.5)) n = [l, k]; } const X = q.x, Z = q.z; if (n) { q.l = n[0]; q.s = n[1] ? q.l.len : 0; const d = n[1] ? -1 : 1; if (d !== q.d) q.o = -q.o; q.d = d; if (n[0].ul || q.ulica) { const v = n[0].ul ? n[0].ul + 0.1 : 0.5, a = this.bod(q.l, q.s, v, {}), b = this.bod(q.l, q.s, -v, {}); q.o = Math.hypot(a.x - X, a.z - Z) < Math.hypot(b.x - X, b.z - Z) ? v : -v; } q.ulica = !!n[0].ul; } else { q.d = -q.d; if (!q.l.ul) q.o = -q.o; } }
  /** ľudia na autobusovej zastávke: čakajú, a keď autobus zastane, nastúpia */
  zastavky(c, hod, dt) {
    const P = this.cars; if (!P || !P.Z) return; const den = hod < 5 || hod > 22.5 ? 0 : 1; for (const z of P.Z) { const D = Math.hypot(z.x - c.x, z.z - c.z), je = this.L.filter((q) => q.zas === z.id); if (D > R) continue; const v = [...z.id].reduce((a, k) => a * 31 + k.charCodeAt(0) | 0, 7) >>> 0, chce = den * (1 + v % 3); if (je.length < chce && (D > 120 || !this.bol.has(z.id))) for (let i = je.length; i < chce; i++) { const o = (i - 1) * 0.9; this.L.push({ ...this.vzhlad(), zas: z.id, x: z.x + Math.cos(z.a) * o, z: z.z - Math.sin(z.a) * o, a: z.a + (Math.random() - 0.5), r: 1.2, v: 0, w: 0, f: 0, s: 0 }); } this.bol.add(z.id);
      if (z.bus && !z.bus.dead && z.bus.sto > 2) for (const q of je) q.bus = z.bus; }
    const Z = new Set(P.Z.map((z) => z.id)); for (const q of this.L) { if (!q.zas) continue; if (!Z.has(q.zas) || Math.hypot(q.x - c.x, q.z - c.z) > R * 1.3) { q.koniec = 1; continue; } const y = this.world.land.y(q.x, q.z, null); q.skry = y === null; if (y !== null) q.y = y + 0.03; q.v = 0; if (q.bus) { const b = q.bus; if (b.dead || b.v > 0.5) { q.bus = null; } else { const fx = -Math.sin(b.a), fz = -Math.cos(b.a), X = b.x + fx * 4.4 - fz * 1.35, Q = b.z + fz * 4.4 + fx * 1.35, dx = X - q.x, dz = Q - q.z, d = Math.hypot(dx, dz); if (d < 0.35) q.koniec = 1; else { const s = Math.min(d, dt * 1.6); q.x += dx / d * s; q.z += dz / d * s; q.a = Math.atan2(-dx, -dz); q.v = 1; q.f += dt * 7; } } } q.w += (q.v - q.w) * Math.min(1, dt * 8); }
  }
  update(c, dt, hod, prsi) {
    this.zastavky(c, hod, dt);
    if ((this.t -= dt) <= 0) { this.t = 3; const prve = !this.lines.length; this.cesty(c); const noc = hod < 5.5 || hod > 22 ? 0 : hod < 8 || hod > 19.5 ? 0.45 : 1, chce = Math.min(this.max, Math.round((this.D || 0) / 75 * noc * (prsi ? 0.45 : 1))); for (let i = 0; i < (prve ? 120 : 6) && this.L.length < chce; i++) this.pridaj(c, prve); }
    for (const q of this.L) { if (q.zas) { if (q.hov > 0) q.hov -= dt; continue; } const X = q.x, Z = q.z, H = this.pesi, hx = H && X !== undefined ? H.x - X : 99, hz = H && X !== undefined ? H.z - Z : 99; if (q.hov > 0 && X !== undefined) { q.hov -= dt; let e = Math.atan2(-hx, -hz) - q.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; if (Math.hypot(hx, hz) < 6) q.a += e * Math.min(1, dt * 5); q.v = 0; q.w *= Math.max(0, 1 - dt * 8); continue; } q.v = 1; q.w += (1 - q.w) * Math.min(1, dt * 8);
      { const bliz = Math.hypot(hx, hz) < 2.6 && Math.abs(H.y - q.y) < 2, st = q.tx === undefined ? 0 : hx * -q.tz + hz * q.tx; /* hráčovi sa vyhne nabok */ if (bliz && !q.vyh) q.vyh = st > 0 ? -1 : 1; if (!bliz) q.vyh = 0; q.uh = (q.uh || 0) + ((q.vyh || 0) * 0.8 - (q.uh || 0)) * Math.min(1, dt * 2.5); }
      if (!q.daleko) q.s += q.d * q.r * dt; if (q.s > q.l.len || q.s < 0) this.dalej(q); this.bod(q.l, Math.max(0, Math.min(q.l.len, q.s)), q.o + (q.uh || 0), q); q.daleko = false; if (X !== undefined) { const ex = q.x - X, ez = q.z - Z, e = Math.hypot(ex, ez), m = q.r * dt * 1.6 + 0.01; if (e > m && e < 25) { q.x = X + ex / e * m; q.z = Z + ez / e * m; q.daleko = e > 0.8; if (q.daleko) { q.tx = ex / e * q.d; q.tz = ez / e * q.d; } } } const y = this.vyska(q); q.skry = y === null; if (y !== null) q.y = y + 0.03; if (y !== null && this.kolaj(q, y)) { if (q.ot > 0) { q.koniec = 1; q.skry = true; } q.ot = 1.5; q.d = -q.d; q.o = -q.o; q.s += q.d * q.r * dt * 2; } else if (q.ot > 0) q.ot -= dt; const a = Math.atan2(-q.tx * q.d, -q.tz * q.d); if (q.a === null) q.a = a; let e = a - q.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; q.a += e * Math.min(1, dt * 5); q.f += dt * q.r * 4.9; if (Math.hypot(q.x - c.x, q.z - c.z) > R * 1.3) q.koniec = 1; }
    this.L = this.L.filter((q) => !q.koniec);
  }
}
