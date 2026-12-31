// Chodci: na hrádzach, chodníkoch a cyklotrasách podľa mapy, v obciach po kraji ulíc a na zastávkach autobusov.
// Kreslí ich Cestujuci spolu s ľuďmi na nástupištiach.
// Kto kde kráča, vychádza zo spoločného plánu (plan-aut.js), takže ich všetci hráči vidia rovnako.
import { sirka } from './paint.js';
import { PlanAut, nah, cislo, zRetazca, stupne } from './plan-aut.js';
import { kto, KROK } from './dav-model.js';
import { PriZavorach } from './pri-zavorach.js';
import { podNohami } from './zem-ludi.js';
const ULICA = { minor: 1, tertiary: 1, secondary: 1 };
const R = 520, PESO = { footway: 1, pedestrian: 1, cycleway: 1 };
export const jePesia = (f) => f.pe || (f.c === 'path' && PESO[f.s] === 1);

export class Chodci {
  constructor(world, net, vzhlad) { Object.assign(this, { world, net, vzhlad, L: [], lines: [], t: 0, max: 60, podiel: 1, bol: new Set() }); this.plan = new PlanAut(this, { P: 200, DALEKO: 170, NECH: 260, maj: 0, volno: 0, hust: (l) => Math.min(l.len, 1200) * (l.ul ? 1.6 : 1) / 75, v: (q) => q.r }); this.zav = new PriZavorach(this); }
  /** bicykle cyklistov na cyklotrasách pre hromadné kreslenie áut */
  bicykle() { return this.L.filter((q) => q.bic && !q.skry && q.a !== null).map((q) => ({ k: 16, x: q.x, y: q.y - 0.01, z: q.z, a: q.a, c: [0x1c1d20, 0xb02a22, 0x2a62a8, 0x2f6b3f, 0xe9eaec][(q.bc >>> 0) % 5], ro: q.ro })); }
  posun() { return this.cars && this.cars.posun ? this.cars.posun() : 0; }
  pt(l, s, p) { return this.bod(l, s, 0, p); }
  inside(x, z) { return Math.hypot(x - this.c.x, z - this.c.z) < R; }
  vycisti() { this.L = this.L.filter((q) => q.zas); }
  /** po cyklotrase jazdia aj cyklisti; starší s paličkou a rodič s kočíkom idú pomalšie */
  vlastnosti(l, h) { if (l.f.s === 'cycleway' && nah(h, 13) < 0.6) return { r: 3.9 + nah(h, 12) * 1.4, bic: 1 }; return { r: (1.05 + nah(h, 12) * 0.45) * KROK[kto(h)] }; }
  /** ulica medzi domami: aspoň pri dvoch z piatich miest stojí do 32 m dom; null = krajina tu ešte nie je */
  obec(g) {
    if (g.ob !== undefined) return g.ob; let n = 0; for (let k = 0; k < 5; k++) { const i = Math.min(g.length / 2 - 1, Math.round(k / 4 * (g.length / 2 - 1))) * 2, x = g[i], z = g[i + 1], c = this.world.land.ch.get(Math.floor(x / 200) + ',' + Math.floor(z / 200)); if (!c) continue; if (c.hs.some((h) => x > h.x0 - 32 && x < h.x1 + 32 && z > h.z0 - 32 && z < h.z1 + 32)) n++; } if (!this.world.land.ch.has(Math.floor(g[0] / 200) + ',' + Math.floor(g[1] / 200))) return false; return (g.ob = n > 1);
  }
  reset() { this.plan.reset(); this.zav.reset(); this.bol.clear(); this.L = []; this.lines = []; this.t = 0; }
  cesty(c) {
    const land = this.world.land, L = []; if (!land || !land.t) return; let D = 0;
    for (const t of land.t.v.values()) if (t.z === 14 && t.ok === 1) for (const [fi, f] of (t.data.transportation || []).entries()) { const ul = !jePesia(f) && ULICA[f.c] && !f.b && !f.za; if (f.t !== 2 || !(ul || jePesia(f)) || f.b === 'tunnel' || f.x1 < c.x - R || f.x0 > c.x + R || f.z1 < c.z - R || f.z0 > c.z + R) continue;
      for (const [ri, g] of f.r.entries()) { if (!g.cs) { const s = [0]; for (let i = 2; i < g.length; i += 2) s.push(s[s.length - 1] + Math.hypot(g[i] - g[i - 2], g[i + 1] - g[i - 1])); g.cs = s; } const len = g.cs[g.cs.length - 1]; if (len < (ul ? 25 : 6) || (ul && !this.obec(g))) continue; D += Math.min(len, 1200) * (ul ? 1.6 : 1); L.push({ g, f, len, kl: cislo(t.x, t.y, fi, ri, 77), w: D, ul: ul ? sirka(f) / 2 + 0.85 : 0 }); } }
    this.lines = L; this.D = D; this.L = this.L.filter((q) => { if (q.zas) return true; const l = L.find((k) => k.g === q.l.g); if (l) q.l = l; else if (q.pl) q.pl.st = 0; return !!l; }); for (const q of this.plan.m.values()) { const l = L.find((k) => k.g === q.l.g); if (l) q.l = l; }
  }
  bod(l, s, o, q) { const S = l.g.cs, g = l.g; let i = 1; while (i < S.length - 1 && S[i] < s) i++; const d = S[i] - S[i - 1] || 1e-9, k = (s - S[i - 1]) / d, tx = (g[2 * i] - g[2 * i - 2]) / d, tz = (g[2 * i + 1] - g[2 * i - 1]) / d; q.x = g[2 * i - 2] + tx * d * k - tz * o; q.z = g[2 * i - 1] + tz * d * k + tx * o; q.tx = tx; q.tz = tz; return q; }
  /** pri konci cestného mosta stoja vedľa vozovky betónové krídla, kto ide po kraji ulice, ich obíde po vozovke; vráti vzdialenosť od osi cesty */
  priMoste(q, o) {
    if (!q.l.ul || q.x === undefined || q.tx === undefined) return o; let m = Math.abs(o); const M0 = m;
    for (const M of this.world.land.mosty.pri(q.x, q.z)) {
      if (!M.V || M.w < 4) continue; const E = M.kraje || (M.kraje = M.V.flatMap((v, i) => (Math.abs(v[2]) < 0.01 && M.V[i + 1] ? [[v, M.V[i + 1]]] : Math.abs(v[2] - M.L) < 0.01 && i ? [[v, M.V[i - 1]]] : [])));
      for (const [a, b] of E) { const dx = a[0] - b[0], dz = a[1] - b[1], l = Math.hypot(dx, dz) || 1e-9, X = q.x - a[0], Z = q.z - a[1], f = (X * dx + Z * dz) / l; if (f < -1 || f > 10 || Math.abs(X * dz - Z * dx) / l > M.w / 2 + 2.5 || Math.abs(dx * q.tx + dz * q.tz) / l < 0.8) continue; const k = Math.min(1, (10 - f) / 3.5); m = Math.min(m, M0 + (Math.min(M0, M.w / 2 - 0.4) - M0) * k); }
    }
    return m < M0 ? Math.sign(o) * m : o;
  }
  /** ulica vedie popri rampe lávky: jej výška platí len pre toho, kto po nej naozaj ide, nie pre človeka na kraji ulice vedľa nej */
  naMoste(q, y) { const { land } = this.world, z = podNohami(land, q.x, q.z); return z === null || y - z < 0.3 || land.mosty.pri(q.x, q.z).some((M) => M.V && land.mosty.bod(M, q.x, q.z)[0] < M.w / 2 + 1); }
  vyska(q) {
    const land = this.world.land; { const o = this.bod(q.l, Math.max(0, Math.min(q.l.len, q.s)), 0, this._o || (this._o = {})), y = land.mosty.auto(o, q.x, q.z, true) ?? (q.l.f.b === 'bridge' ? land.mosty.vyska(q.l.f, q.x, q.z) : null); if (y !== null && (q.l.f.b || this.naMoste(q, y))) return y; if (q.l.f.b === 'bridge' && q.l.len > 8) return null; }
    for (const { ob: [X, Z, ux, uz, a, b, c, d], y } of this.world.dlazby) { const dx = q.x - X, dz = q.z - Z, u = dx * ux + dz * uz, v = -dx * uz + dz * ux; if (u < a || u > b || v < c - 0.8 || v > d) continue; const w = Math.max(v, c + 0.45); q.x = X + u * ux - w * uz; q.z = Z + u * uz + w * ux; return y; } // nesmie zísť z hrany do koľajiska
    return podNohami(land, q.x, q.z); }
  /** pri koľaji a na nástupišti chodci nie sú, tam patria len cestujúci; mosty a podchody nevadia */
  kolaj(q, y) { if (this.world.platforms.some((p) => p.rows.length > 1 && Math.abs(p.rows[p.rows.length >> 1][0] - q.x) + Math.abs(p.rows[p.rows.length >> 1][1] - q.z) < 900 && this.naPerone(p, q.x, q.z, 1))) return true; if (this.net.near(q.x, q.z, 3) >= 3) return false; const k = this.net.yNear(q.x, q.z, 4); return k !== null && Math.abs(k - y) < 3; }
  /** miesto, kde by chodec stál na koľaji, sa vynechá */
  plno(x, z) { return this.kolaj({ x, z }, this.world.land.y(x, z, null) ?? 0); }
  /** chodec zo spoločného plánu vyjde na cestu, niekedy vo dvojici */
  zPlanu(p) {
    const { l, h } = p, sir = l.f.pe ? 1.4 : 0.5, u = nah(h, 21), o = p.d * (l.ul ? l.ul + u * 0.25 : (0.25 + u * 0.5) * sir);
    for (let i = 0, n = !p.bic && nah(h, 22) < 0.4 ? 2 : 1; i < n; i++) this.L.push({ ...this.vzhlad(cislo(h, 23, i)), typ: p.bic ? 4 : i ? 0 : kto(h), bic: p.bic, bc: cislo(h, 14), ro: 0, h: i ? cislo(h, 23, i) : h, dieta: i ? nah(h, 25) < 0.4 : false, hn: p.hn, pl: p, l, s: p.s - i * (l.ul ? 0.9 : 0.2), d: p.d, o: l.ul ? o : o + i * 0.62 * (o > 0 ? -1 : 1), r: p.r, v: 1, w: 1, f: nah(h, 24, i) * 6, a: null });
  }
  dalsia(q) { const e = this.bod(q.l, q.d > 0 ? q.l.len : 0, 0, {}); let n = null, m = -1; for (const l of this.lines) { if (l.g === q.l.g || e.x < l.f.x0 - 3 || e.x > l.f.x1 + 3 || e.z < l.f.z0 - 3 || e.z > l.f.z1 + 3) continue; for (const k of [0, 1]) { const p = this.bod(l, k ? l.len : 0, 0, {}); if (Math.hypot(p.x - e.x, p.z - e.z) >= 2.5) continue; const u = nah(q.h, q.hn, l.kl, k); if (u > m) { m = u; n = { q: l, s: k ? l.len : 0, d: k ? -1 : 1 }; } } } return n; }
  /** kto kráča, ale nepohne sa z miesta (cestu mu pretína hrana plochy pri koľaji), sa po chvíli otočí; keď to nepomôže, odíde z cesty */
  zasek(q, zt, dt) {
    if (!(zt > 0) || q.zx === undefined || Math.hypot(q.x - q.zx, q.z - q.zz) > 0.9) { if (zt > 0 && q.zx !== undefined && (q.zo = (q.zo || 0) - 1) < 0) q.zo = 0; q.zx = q.x; q.zz = q.z; q.zt = 0; return; }
    if ((q.zt += dt) < 2.2) return; q.zt = 0; if (q.zo > 0) { q.koniec = 1; return; } q.zo = 6; q.d = -q.d; q.o = -q.o; const e = this.najblizsie(q.l, q.x, q.z); q.s = e;
  }
  /** poloha na ceste l najbližšie k bodu */
  najblizsie(l, x, z) { const g = l.g, S = g.cs; let m = 1e9, s = 0; for (let i = 1; i < S.length; i++) { const ax = g[2 * i - 2], az = g[2 * i - 1], dx = g[2 * i] - ax, dz = g[2 * i + 1] - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * k - x, az + dz * k - z); if (d < m) { m = d; s = S[i - 1] + (S[i] - S[i - 1]) * k; } } return s; }
  /** na konci cesty nadviaže na susednú, inak sa otočí */
  dalej(q) { const n = this.dalsia(q); q.hn++; const X = q.x, Z = q.z; if (n) { q.l = n.q; q.s = n.s; const d = n.d; if (d !== q.d) q.o = -q.o; q.d = d; if (n.q.ul || q.ulica) { const v = n.q.ul ? n.q.ul + 0.1 : 0.5, a = this.bod(q.l, q.s, v, {}), b = this.bod(q.l, q.s, -v, {}); q.o = Math.hypot(a.x - X, a.z - Z) < Math.hypot(b.x - X, b.z - Z) ? v : -v; } q.ulica = !!n.q.ul; } else { q.d = -q.d; if (!q.l.ul) q.o = -q.o; } }
  /** kde na zastávke stojí ďalší čakajúci: voľne rozptýlení na chodníku, sem-tam dvaja spolu, nikdy nie v rade; { x, z, a } */
  priZastavke(z, h) {
    const J = this.L.filter((q) => q.zas && Math.hypot(q.x - z.x, q.z - z.z) < 14), cx = Math.cos(z.a), cz = -Math.sin(z.a), bx = Math.sin(z.a), bz = Math.cos(z.a), W = this.world, zle = (x, y) => (W.domMapa && W.domMapa(x, y, 0.4)) || (this.net && this.net.near(x, y, 4) < 3.5);
    const p = J.length ? J[nah(h, 31) * J.length | 0] : null; if (p && !p.dvo && nah(h, 32) < 0.45) { const u = nah(h, 33) * 6.283, x = p.x + Math.cos(u) * 0.8, y = p.z + Math.sin(u) * 0.8; if ((x - z.x) * bx + (y - z.z) * bz > -0.1 && !zle(x, y) && !J.some((q) => q !== p && Math.hypot(q.x - x, q.z - y) < 0.7)) { p.dvo = 1; p.a = Math.atan2(p.x - x, p.z - y) + 0.35; return { x, z: y, a: Math.atan2(x - p.x, y - p.z) - 0.35, dvo: 1 }; } } // dvojica sa rozpráva, stoja tvárou k sebe
    let naj = null, m = -1; for (let i = 0; i < 14; i++) { const o = (nah(h, 34, i) - 0.5) * (4 + Math.min(J.length, 8) * 0.8), w = nah(h, 35, i) * 2.6, x = z.x + cx * o + bx * w, y = z.z + cz * o + bz * w; if (zle(x, y)) continue; const d = J.reduce((k, q) => Math.min(k, Math.hypot(q.x - x, q.z - y)), 9); if (d > m) { m = d; naj = { x, z: y }; } if (d > 1.3) break; }
    const t = nah(h, 5) - 0.5; return { ...(naj || { x: z.x + cx * t * 4, z: z.z + cz * t * 4 }), a: z.a + (nah(h, 36) < 0.6 ? t * 1.2 : t * 4.4) };
  }
  /** zastávka tesne pri trati (Korytnička vedľa hlavnej cesty): na koľaji sa nečaká */
  naKolaji(m) { return !!this.net && this.net.near(m.x, m.z, 4) < 2.2; }
  /** ľudia na autobusovej zastávke: čakajú, a keď autobus zastane, nastúpia */
  zastavky(c, hod, dt) {
    const P = this.cars; if (!P || !P.Z) return; const den = hod < 5 || hod > 22.5 ? 0 : 1; for (const z of P.Z) { const D = Math.hypot(z.x - c.x, z.z - c.z), je = this.L.filter((q) => q.zas === z.id); if (D > R) continue; const v = zRetazca(z.id) >>> 0, chce = Math.round(den * (1 + v % 3) * this.podiel); if (je.length < chce && (D > 120 || !this.bol.has(z.id))) for (let i = je.length; i < chce; i++) { const h = cislo(v, i, Math.floor(this.plan.cas() / 900)), m = this.priZastavke(z, h); if (this.naKolaji(m)) continue; this.L.push({ ...this.vzhlad(h), h, zas: z.id, ...m, r: 1.2, v: 0, w: 0, f: 0, s: 0 }); } this.bol.add(z.id);
      if (z.bus && !z.bus.dead && z.bus.sto > 2) for (const q of je) q.bus = z.bus;
      if (z.bus && !z.bus.dead && z.bus.sto > 1.2 && z.bus.vyst !== z.id) { z.bus.vyst = z.id; this.vystup(z); } }
    const Z = new Set(P.Z.map((z) => z.id)); for (const q of this.L) { if (!q.zas) continue; if (!Z.has(q.zas) || Math.hypot(q.x - c.x, q.z - c.z) > R * 1.3 || (!q.bus && this.naKolaji(q))) { q.koniec = 1; continue; } const y = podNohami(this.world.land, q.x, q.z); q.skry = y === null; if (y !== null) q.y = y + 0.03; q.v = 0; if (q.bus) { const b = q.bus; if (b.dead || b.v > 0.5) { q.bus = null; } else { const fx = -Math.sin(b.a), fz = -Math.cos(b.a), X = b.x + fx * 4.4 - fz * 1.35, Q = b.z + fz * 4.4 + fx * 1.35, dx = X - q.x, dz = Q - q.z, d = Math.hypot(dx, dz); if (d < 0.35) q.koniec = 1; else { const s = Math.min(d, dt * 1.6); q.x += dx / d * s; q.z += dz / d * s; q.a = Math.atan2(-dx, -dz); q.v = 1; q.f += dt * 7; } } } q.w += (q.v - q.w) * Math.min(1, dt * 8); }
  }
  /** z autobusu na zastávke vystúpi niekoľko ľudí: idú na stanicu, ak je blízko, inak ďalej po ulici */
  vystup(z) {
    const b = z.bus, hz = cislo(b.h, zRetazca(z.id)), n = nah(hz, 1) * 4 | 0, fx = -Math.sin(b.a), fz = -Math.cos(b.a), l = this.lines.find((k) => k.g === z.l.g); for (let i = 0; i < n; i++) { const h = cislo(hz, i, 5), x = b.x - fx * (0.7 + i * 0.8) - fz * 1.75, Z = b.z - fz * (0.7 + i * 0.8) + fx * 1.75; if (this.kStanici && this.kStanici(x, Z, h)) continue; if (!l || !l.ul) continue;
      const d = nah(h, 2) < 0.5 ? 1 : -1; this.L.push({ ...this.vzhlad(cislo(h, 23)), h, hn: 0, pl: { st: 1, t0: this.plan.cas(), zije: 150 }, l, s: Math.max(1, Math.min(l.len - 1, z.s - z.d * i * 0.8)), d, o: z.d * (l.ul + 0.1), r: 1.05 + nah(h, 12) * 0.45, v: 1, w: 0, f: 0, a: null, x, z: Z }); }
  }
  update(c, dt, hod, prsi) {
    this.c = c; this.zastavky(c, hod, dt);
    if ((this.t -= dt) <= 0) { this.t = 3; this.cesty(c); }
    const noc = this.hustota = hod < 5.5 || hod > 22 ? 0 : hod < 8 || hod > 19.5 ? 0.45 : 1, T = this.plan.cas(); this.plan.update(c, noc * (prsi ? 0.45 : 1) * Math.min(this.podiel, stupne(this.max / Math.max(1, (this.D || 0) / 75)))); this.zav.krok(c, dt);
    const dt0 = dt; for (const q of this.L) { dt = dt0; if (q.zas) { if (q.hov > 0) q.hov -= dt; continue; } if (q.nt === undefined) q.nt = 0; dt += q.nt; q.nt = 0; if (q.a !== null && q.x !== undefined && dt < 0.06 && Math.abs(q.x - c.x) + Math.abs(q.z - c.z) > 250) { q.nt = dt; continue; } /* ďaleký chodec sa počíta asi 15-krát za sekundu, naraz za celý uplynutý čas */ const X = q.x, Z = q.z, H = this.pesi, hx = H && X !== undefined ? H.x - X : 99, hz = H && X !== undefined ? H.z - Z : 99; if (q.hov > 0 && X !== undefined) { q.hov -= dt; let e = Math.atan2(-hx, -hz) - q.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; if (Math.hypot(hx, hz) < 6) q.a += e * Math.min(1, dt * 5); q.v = 0; q.w *= Math.max(0, 1 - dt * 8); continue; } const zt = this.zav.tempo(q, dt), zo = this.zav.os(q, dt); q.v = zt > 0 ? 1 : 0; q.w += ((zt > 1 ? 1.5 : zt) - q.w) * Math.min(1, dt * 8);
      { const bliz = Math.hypot(hx, hz) < 2.6 && Math.abs(H.y - q.y) < 2, st = q.tx === undefined ? 0 : hx * -q.tz + hz * q.tx; /* hráčovi sa vyhne nabok */ if (bliz && !q.vyh) q.vyh = st > 0 ? -1 : 1; if (!bliz) q.vyh = 0; q.uh = (q.uh || 0) + ((q.vyh || 0) * 0.8 - (q.uh || 0)) * Math.min(1, dt * 2.5); }
      if (!q.daleko) q.s += q.d * q.r * zt * dt; if (q.s > q.l.len || q.s < 0) { this.dalej(q); q.s = Math.max(0, Math.min(q.l.len, q.s)); } /* bez zarovnania by sa pri kratšom ďalšom kroku na konci otáčal stále dokola */ this.bod(q.l, Math.max(0, Math.min(q.l.len, q.s)), (q.osi = this.priMoste(q, q.o + zo + (q.uh || 0))), q); q.daleko = false; if (X !== undefined) { const ex = q.x - X, ez = q.z - Z, e = Math.hypot(ex, ez), m = q.r * Math.max(1, zt) * dt * 1.6 + 0.01; if (e > m && e < 25) { q.x = X + ex / e * m; q.z = Z + ez / e * m; q.daleko = e > 0.8; if (q.daleko) { q.tx = ex / e * q.d; q.tz = ez / e * q.d; } } } const y0 = this.vyska(q), y = this.zav.vyska(q, y0) ?? y0; q.skry = y === null; if (y !== null) q.y = y + 0.03; if (y !== null && !q.zav && !(q.kolX !== undefined && Math.abs(q.x - q.kolX) + Math.abs(q.z - q.kolZ) < 0.45) && (q.kolX = q.x, q.kolZ = q.z, this.kolaj(q, y))) { q.kolX = undefined; if (q.ot > 0 || X === undefined || q.a === null) { q.koniec = 1; q.skry = true; } /* už na začiatku stojí v koľaji: vôbec sa neukáže */ q.ot = 1.5; q.d = -q.d; q.o = -q.o; q.s += q.d * q.r * dt * 2; } else if (q.ot > 0) q.ot -= dt; this.zasek(q, zt, dt); let a = Math.atan2(-q.tx * q.d, -q.tz * q.d); if (!zt) a = this.zav.pohlad(q, a); if (q.a === null) q.a = a; let e = a - q.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; q.a += e * Math.min(1, dt * 5); if (q.bic) { q.ro += dt * q.r * zt; q.f = q.ro / 0.73 - 1.5708; q.w = 0; } else q.f += dt * q.r * zt * (zt > 1 ? 3.4 : 4.9); { const D = Math.hypot(q.x - c.x, q.z - c.z); if (D > R * 1.15) { q.koniec = 1; q.pl.st = 0; } else if (q.koniec || this.plan.koniec(q, T, D)) { q.koniec = 1; q.pl.st = 2; } } }
    this.L = this.L.filter((q) => !q.koniec);
  }
}
