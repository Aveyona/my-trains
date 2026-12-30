// Chodci a cyklisti na priecestí: pred závorami alebo výstražníkom zastanú, počkajú na vlak a potom prejdú. Zriedka niekto prebehne ešte pred vlakom.
// Počíta sa z polohy voči priecestiu, nie z cesty: tá je v mape poskladaná z úsekov.
import { nah, cislo, miesto } from './plan-aut.js';
import { kto } from './dav-model.js';
import { povrch } from './priecestie.js';
import { naPriecesti } from './zem-ludi.js';

const BEZI = 4.6, R = 480;
export class PriZavorach {
  /** ch = Chodci; ch.vlak(x, z) → najbližší vlak { x, z, d, v } alebo null, ch.huka() → kto práve húka */
  constructor(ch) { this.ch = ch; this.G = []; this.t = 0; this.bol = new Map(); }
  reset() { this.G = []; this.t = 0; this.bol.clear(); }
  krok(c, dt) {
    if ((this.t -= dt) > 0) return; this.t = 0.5; const C = this.ch.cars; this.G = !C || !C.groups ? [] : C.groups.filter((g) => Math.hypot(g.x - c.x, g.z - c.z) < 640); if (!C || !this.ch.plan) return;
    for (const g of this.G) {
      const v = g.closed && this.ch.vlak ? this.ch.vlak(g.x, g.z) : null; g.vt = v && v.v > 2 ? v.d / v.v : 1e9; g.kvlaku = v && g.vd !== undefined && v.d < g.vd - 0.2; g.vd = v ? v.d : undefined; g.vx = v && v.d < 260 ? v : null; if (!g.closed) g.behal = 0;
      if (g.closed && !this.bol.get(g)) this.prichod(g, c); this.bol.set(g, g.closed);
    }
    for (const g of this.bol.keys()) if (!this.G.includes(g)) this.bol.delete(g);
  }
  /** pri zatvorení sa ďaleko od hráča postaví k priecestiu pár miestnych; pred očami sa nikto nezjaví */
  prichod(g, c) {
    const { ch } = this, D = Math.hypot(g.x - c.x, g.z - c.z); if (D < 170 || D > R || ch.L.length > ch.max + 12) return; const T = ch.plan.cas(), h = cislo(miesto(ch.net, g.x, g.z), Math.floor(T / 120), 31), o = ch.hustota ?? 1, bol = new Set();
    for (const l of ch.lines) { if (l.f.b || g.x < l.f.x0 - 30 || g.x > l.f.x1 + 30 || g.z < l.f.z0 - 30 || g.z > l.f.z1 + 30) continue;
      for (const s of [-1, 1]) { if (bol.has(s)) continue; const S = this.stop(g) + 0.7, X = g.x + g.u[0] * s * S, Z = g.z + g.u[1] * s * S; let b = null, m = 2.6; const p = {}; for (let i = 1; i < l.g.length / 2; i++) { const ax = l.g[2 * i - 2], az = l.g[2 * i - 1], dx = l.g[2 * i] - ax, dz = l.g[2 * i + 1] - az, q = Math.max(0, Math.min(1, ((X - ax) * dx + (Z - az) * dz) / (dx * dx + dz * dz || 1))), d = Math.hypot(ax + dx * q - X, az + dz * q - Z); if (d < m) { m = d; b = l.g.cs[i - 1] + (l.g.cs[i] - l.g.cs[i - 1]) * q; } }
        if (b === null) continue; bol.add(s); ch.bod(l, b, 0, p); const d = -(p.tx * g.u[0] + p.tz * g.u[1]) * s > 0 ? 1 : -1, n = nah(h, s, 1) < 0.62 * o ? 1 + (nah(h, s, 2) * 2.4 | 0) : 0;
        for (let i = 0; i < n; i++) { const e = cislo(h, s, i, 3), bic = l.f.s === 'cycleway' && nah(e, 13) < 0.5 ? 1 : 0; ch.zPlanu({ id: 'z' + e, h: cislo(e, 5), hn: 0, l, s: Math.max(0.1, Math.min(l.len - 0.1, b - d * i * 0.9)), d, st: 1, t0: T, tn: 0, zije: 150, r: bic ? 4.2 : 1.05 + nah(e, 12) * 0.45, bic }); } } }
  }
  /** ako ďaleko od stredu priecestia po ceste sa zastane */
  stop(g) { return Math.max(-g.a, g.b) + (g.off || 4.6) + 1; }
  /** pre chodca q v bode x, z so smerom tx, tz (kam ide): { g, dnu, cakat, o } alebo null, keď pri priecestí nie je. o = ako ďaleko od osi cesty smie ísť */
  kde(q, tx, tz) {
    for (const g of this.G) {
      const dx = q.x - g.x, dz = q.z - g.z; if (Math.abs(dx) > 40 || Math.abs(dz) > 40) continue; const u = dx * g.u[0] + dz * g.u[1], v = -dx * g.u[1] + dz * g.u[0], s = this.stop(g); if (Math.abs(v) > g.w / 2 + 2.6 || Math.abs(u) > s + 4.5) continue;
      const k = u * (tx * g.u[0] + tz * g.u[1]) < 0; return { g, dnu: Math.abs(u) < s - 0.35, blizko: k && Math.abs(u) >= s - 0.35, zost: Math.abs(u) - s, k };
    }
    return null;
  }
  /** vráti násobok rýchlosti chodca: 0 = čaká, 1 = ide, viac = ponáhľa sa preč z koľají; q.zav = priecestie, cez ktoré práve ide */
  tempo(q, dt) {
    if (q.x === undefined || q.tx === undefined) return 1; const e = this.kde(q, q.tx * q.d, q.tz * q.d); q.zav = e && e.dnu ? e.g : null; if (!e) { q.caz = 0; q.beh = 0; if (q.mavz) this.mavaj(q, 0); return 1; }
    const { g } = e, cl = g.closed || g.k > 0.6, h = q.h; if (e.dnu) { if (q.mavz) this.mavaj(q, 0); q.caz = 0; return (q.beh || cl) && !q.bic ? Math.max(1, BEZI * (q.beh ? 1 : 0.62) / q.r) : 1; }
    if (!e.blizko || !cl) { q.caz = 0; if (q.mavz) this.mavaj(q, 0); return 1; } // zastane, len keď k nemu dôjde: každý trochu inde
    if (q.beh) return BEZI / q.r; if (!q.caz && e.zost > nah(h, 81) * 1.7) return 1; q.caz = (q.caz || 0) + dt;
    if (!q.bic && !q.dieta && !g.behal && !(this.ch.bezPrek && this.ch.bezPrek()) && g.kvlaku && kto(h) === 0 && nah(h, 82, Math.floor(this.ch.plan.cas() / 60)) < 0.09 && g.vt < 15 && g.vt > 2 * this.stop(g) / BEZI + 4.5 && !this.huka(g)) { g.behal = 1; q.beh = 1; q.caz = 0; return BEZI / q.r; } // stihne to s rezervou, po zahúkaní už nikto nevybehne
    const m = q.dieta && g.vx && g.vx.d < 90 && nah(h, 64) < 0.7 ? 1 : 0; if (m !== (q.mavz || 0)) this.mavaj(q, m); return 0;
  }
  huka(g) { const H = this.ch.huka && this.ch.huka(); return !!H && Math.hypot(H.x - g.x, H.z - g.z) < 500; }
  mavaj(q, m) { q.mavz = m; q.typ = m ? 10 : 0; q.iv = null; }
  /** výška vozovky priecestia aj jej nájazdu; y = výška okolitej zeme, null = mimo vozovky platí bežná výška cesty */
  vyska(q, y) {
    const { G } = this; if (!G.length && !q.zav) return null; const land = this.ch.world.land, h = naPriecesti(G, land, q.x, q.z, y ?? null, q.l && q.l.ul && !q.daleko ? q : null); if (h !== null || !q.zav || !q.zav.m.length) return h;
    const [k, d] = povrch(q.zav.m, land, q.x, q.z); return d < 1.5 ? k : null; // vedľa vozovky, ale nad koľajou: ide sa po lôžku v úrovni koľajníc
  }
  /** kam sa čakajúci pozerá: na vlak, keď je blízko, inak pred seba */
  pohlad(q, a) { const g = this.G.find((k) => Math.abs(k.x - q.x) < 40 && Math.abs(k.z - q.z) < 40), v = g && g.vx; if (!v || q.bic) return a; let e = Math.atan2(-(v.x - q.x), -(v.z - q.z)) - a; e = Math.atan2(Math.sin(e), Math.cos(e)); return a + Math.max(-1.2, Math.min(1.2, e)); }
  /** cez koľaje sa ide po vozovke priecestia, nie popri stĺpiku závory ani po štrku vedľa nej, aj keď chodník v mape vedie mimo vozovky; k = 0 až 1 */
  os(q, dt) {
    const g = q.zav, W = g ? g.w / 2 - 0.55 : 0; q.kz = Math.max(0, Math.min(1, (q.kz || 0) + (g ? dt * 1.1 : -dt * 0.7)));
    if (g) { const n = q.tz * g.u[1] + q.tx * g.u[0]; q.oz = Math.sign(q.o || 1) * Math.max(0.35, Math.min(Math.abs(q.o), W)); if (!q.l.ul && Math.abs(n) > 0.5 && !q.daleko && q.osi !== undefined) { const v = -(q.x - g.x) * g.u[1] + (q.z - g.z) * g.u[0] - n * q.osi; /* os chodníka voči osi cesty */ q.oz = (Math.max(-W, Math.min(W, v + n * q.o)) - v) / n; } }
    return q.kz > 0 ? (q.oz - q.o) * q.kz : 0; }
}
