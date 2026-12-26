// Chodci na cestách, kam nesmú autá: hrádze, chodníky a cyklotrasy podľa mapy. Kreslí ich Cestujuci spolu s ľuďmi na nástupištiach.
const R = 520, PESO = { footway: 1, pedestrian: 1, cycleway: 1 };
export const jePesia = (f) => f.pe || (f.c === 'path' && PESO[f.s] === 1);

export class Chodci {
  constructor(world, net, vzhlad) { Object.assign(this, { world, net, vzhlad, L: [], lines: [], t: 0 }); }
  reset() { this.L = []; this.lines = []; this.t = 0; }
  cesty(c) {
    const land = this.world.land, L = []; if (!land || !land.t) return; let D = 0;
    for (const t of land.t.v.values()) if (t.z === 14 && t.ok === 1) for (const f of t.data.transportation || []) { if (f.t !== 2 || !jePesia(f) || f.b === 'tunnel' || f.x1 < c.x - R || f.x0 > c.x + R || f.z1 < c.z - R || f.z0 > c.z + R) continue;
      for (const g of f.r) { if (!g.cs) { const s = [0]; for (let i = 2; i < g.length; i += 2) s.push(s[s.length - 1] + Math.hypot(g[i] - g[i - 2], g[i + 1] - g[i - 1])); g.cs = s; } const len = g.cs[g.cs.length - 1]; if (len < 6) continue; D += Math.min(len, 1200); L.push({ g, f, len, w: D }); } }
    this.lines = L; this.D = D; this.L = this.L.filter((q) => L.some((l) => l.g === q.l.g));
  }
  bod(l, s, o, q) { const S = l.g.cs, g = l.g; let i = 1; while (i < S.length - 1 && S[i] < s) i++; const d = S[i] - S[i - 1] || 1e-9, k = (s - S[i - 1]) / d, tx = (g[2 * i] - g[2 * i - 2]) / d, tz = (g[2 * i + 1] - g[2 * i - 1]) / d; q.x = g[2 * i - 2] + tx * d * k - tz * o; q.z = g[2 * i - 1] + tz * d * k + tx * o; q.tx = tx; q.tz = tz; return q; }
  vyska(q) {
    const land = this.world.land; { const o = this.bod(q.l, Math.max(0, Math.min(q.l.len, q.s)), 0, this._o || (this._o = {})), y = land.mosty.auto(o, q.x, q.z) ?? (q.l.f.b === 'bridge' ? land.mosty.vyska(q.l.f, q.x, q.z) : null); if (y !== null) return y; if (q.l.f.b === 'bridge' && q.l.len > 8) return null; }
    for (const { ob: [X, Z, ux, uz, a, b, c, d], y } of this.world.dlazby) { const dx = q.x - X, dz = q.z - Z, u = dx * ux + dz * uz, v = -dx * uz + dz * ux; if (u < a || u > b || v < c - 0.8 || v > d) continue; const w = Math.max(v, c + 0.45); q.x = X + u * ux - w * uz; q.z = Z + u * uz + w * ux; return y; } // nesmie zísť z hrany do koľajiska
    return land.y(q.x, q.z, null); }
  /** pri koľaji a na nástupišti chodci nie sú, tam patria len cestujúci; mosty a podchody nevadia */
  kolaj(q, y) { if (this.world.platforms.some((p) => p.rows.length > 1 && Math.abs(p.rows[p.rows.length >> 1][0] - q.x) + Math.abs(p.rows[p.rows.length >> 1][1] - q.z) < 900 && this.naPerone(p, q.x, q.z, 1))) return true; if (this.net.near(q.x, q.z, 3) >= 3) return false; const k = this.net.yNear(q.x, q.z, 4); return k !== null && Math.abs(k - y) < 3; }
  pridaj(c, prve) {
    const w = Math.random() * this.D, l = this.lines.find((q) => q.w >= w); if (!l) return; const s = Math.random() * l.len, d = Math.random() < 0.5 ? 1 : -1, sir = l.f.pe ? 1.4 : 0.5, o = d * (0.25 + Math.random() * 0.5) * sir, p = this.bod(l, s, o, {}), D = Math.hypot(p.x - c.x, p.z - c.z); if (D > R || (!prve && D < 140) || this.kolaj(p, this.vyska({ l, s, x: p.x, z: p.z }) ?? 0)) return;
    const v = 1.05 + Math.random() * 0.45; for (let i = 0, n = Math.random() < 0.4 ? 2 : 1; i < n; i++) this.L.push({ ...this.vzhlad(), l, s: s - i * 0.2, d, o: o + i * 0.62 * (o > 0 ? -1 : 1), r: v, v: 1, w: 1, f: Math.random() * 6, a: null });
  }
  /** na konci cesty nadviaže na susednú, inak sa otočí */
  dalej(q) { const e = this.bod(q.l, q.d > 0 ? q.l.len : 0, 0, {}); let n = null; for (const l of this.lines) if (l.g !== q.l.g) for (const k of [0, 1]) { const p = this.bod(l, k ? l.len : 0, 0, {}); if (Math.hypot(p.x - e.x, p.z - e.z) < 2.5 && (!n || Math.random() < 0.5)) n = [l, k]; } if (n) { q.l = n[0]; q.s = n[1] ? q.l.len : 0; const d = n[1] ? -1 : 1; if (d !== q.d) q.o = -q.o; q.d = d; } else { q.d = -q.d; q.o = -q.o; } }
  update(c, dt, hod) {
    if ((this.t -= dt) <= 0) { this.t = 3; const prve = !this.lines.length; this.cesty(c); const noc = hod < 5.5 || hod > 22 ? 0 : hod < 8 || hod > 19.5 ? 0.45 : 1, chce = Math.min(26, Math.round((this.D || 0) / 75 * noc)); for (let i = 0; i < (prve ? 120 : 6) && this.L.length < chce; i++) this.pridaj(c, prve); }
    for (const q of this.L) { q.s += q.d * q.r * dt; if (q.s > q.l.len || q.s < 0) this.dalej(q); this.bod(q.l, Math.max(0, Math.min(q.l.len, q.s)), q.o, q); const y = this.vyska(q); q.skry = y === null; if (y !== null) q.y = y + 0.03; if (y !== null && this.kolaj(q, y)) { if (q.ot > 0) { q.koniec = 1; q.skry = true; } q.ot = 1.5; q.d = -q.d; q.o = -q.o; q.s += q.d * q.r * dt * 2; } else if (q.ot > 0) q.ot -= dt; const a = Math.atan2(-q.tx * q.d, -q.tz * q.d); if (q.a === null) q.a = a; let e = a - q.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; q.a += e * Math.min(1, dt * 5); q.f += dt * q.r * 4.9; if (Math.hypot(q.x - c.x, q.z - c.z) > R * 1.3) q.koniec = 1; }
    this.L = this.L.filter((q) => !q.koniec);
  }
}
