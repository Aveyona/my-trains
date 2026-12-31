// Spoločný základ pre život v krajine: miesta sa hľadajú po štvorcoch 200 m, po jednom, a kto na nich práve je, vychádza z mapy a zo spoločného času.
// Používajú ho noc.js a pri-vode.js. Potomok dopĺňa miesta(ch) → zoznam alebo null, sanca(s, H) a obsad(s, h) → ľudia.
import { nah, cislo } from './plan-aut.js';

import { cezPlot } from './zasah.js';

/** je okolo bodu x, z voľná rovná tráva? Obdĺžnik u0 až u1 pozdĺž smeru a, polovičná šírka V, výška sa líši najviac o dY. true | false | null = krajina ešte nie je */
export function plocha({ net, land, world, ces, domoch, okolie }, x, z, a, u0, u1, V, dY) {
  const c = Math.cos(a), s = Math.sin(a), y = land.y(x, z, null); if (y === null) return null; const st = (u0 + u1) / 2, X = x + st * c, Z = z - st * s, R = (u1 - u0) / 2 + V, W = (u, v) => [x + u * c + v * s, z - u * s + v * c], nu = Math.ceil((u1 - u0) / 2.8), nv = Math.ceil(V * 2 / 2.8), bl = world.blocked(X, Z, R); let nic = false;
  const C = ces.chodci.lines.filter((l) => l.ul), cesta = (px, pz) => C.some((l) => { for (let k = 2; k < l.g.length; k += 2) { const ax = l.g[k - 2], az = l.g[k - 1], dx = l.g[k] - ax, dz = l.g[k + 1] - az, u = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(ax + dx * u - px, az + dz * u - pz) < l.ul + 1) return true; } return false; });
  for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [px, pz] = W(u0 + (u1 - u0) * i / nu, -V + 2 * V * j / nv), v = domoch.volne(px, pz, 1.5); if (v === null) { nic = true; continue; } if (!v || Math.abs(land.y(px, pz, 1e4) - y) > dY || (bl && bl(px, pz, 1.5)) || cesta(px, pz)) return false; } if (nic) return null;
  for (let cx = Math.floor((X - R) / 200); cx <= Math.floor((X + R) / 200); cx++) for (let cz = Math.floor((Z - R) / 200); cz <= Math.floor((Z + R) / 200); cz++) { const q = land.ch.get(cx + ',' + cz); if (!q || !q.trees) return null; if (q.trees.some((t) => { const dx = t[0] - x, dz = t[2] - z, p = dx * c - dz * s, o = dx * s + dz * c; return p > u0 - 1.5 && p < u1 + 1.5 && Math.abs(o) < V + 1.4; })) return false; } // stromy
  const P = okolie ? okolie.ploty() : []; for (const v of [-V, 0, V]) if (cezPlot(P, ...W(u0, v), ...W(u1, v))) return false; for (const u of [u0, st, u1]) if (cezPlot(P, ...W(u, -V), ...W(u, V))) return false; return true;
}
/** stojí pri úsečke x0, z0 – x1, z1 strom bližšie ako r? true | false | null = stromy ešte nie sú */
export function priStrome(land, x0, z0, x1, z1, r) {
  const dx = x1 - x0, dz = z1 - z0, d2 = dx * dx + dz * dz || 1, f = (v) => Math.floor(v / 200);
  for (let i = f(Math.min(x0, x1) - r); i <= f(Math.max(x0, x1) + r); i++) for (let j = f(Math.min(z0, z1) - r); j <= f(Math.max(z0, z1) + r); j++) { const q = land.ch.get(i + ',' + j); if (!q || !q.trees) return null; for (const t of q.trees) { const u = Math.max(0, Math.min(1, ((t[0] - x0) * dx + (t[2] - z0) * dz) / d2)); if (Math.hypot(x0 + dx * u - t[0], z0 + dz * u - t[2]) < r) return true; } }
  return false;
}
const mod = (a, n) => ((a % n) + n) % n;
export class Stvorce {
  /** h = { scene, net, land, ces, plan, hod(), domoch } */
  constructor(h, dosah = 240, slot = 1800) { this.h = h; this.DOSAH = dosah; this.SLOT = slot; this.S = new Map(); this.A = []; this.tH = 0; }
  reset() { this.S.clear(); this.A = []; this.tH = 0; }
  clovek(s, h, i, o) { const q = this.h.domoch.clovek(cislo(h, i, 4), { y: 0, typ: 0, dieta: false, ...o }); q.y = this.h.land.y(q.x, q.z, s.y) + 0.02; return q; }
  hladaj(c) {
    const { land, plan } = this.h, H = this.h.hod(), T = plan.cas(), X = Math.floor(c.x / 200), Z = Math.floor(c.z / 200), zive = new Set(); let nove = 1;
    for (let i = X - 2; i <= X + 2; i++) for (let j = Z - 2; j <= Z + 2; j++) { const k = i + ',' + j, ch = land.ch.get(k); if (!ch) continue; zive.add(k); const s = this.S.get(k); if ((s && s.ch === ch && s.n === (ch.hs || []).length) || nove <= 0) continue; nove--; const o = this.miesta(ch); if (o) this.S.set(k, { ch, n: (ch.hs || []).length, o }); }
    for (const k of this.S.keys()) if (!zive.has(k)) this.S.delete(k); this.tH = nove < 1 ? 0.25 : 1.1; const A = [];
    for (const { o } of this.S.values()) for (const s of o) { s.D = Math.hypot(s.x - c.x, s.z - c.z); const y = land.y(s.x, s.z, null); if (y === null || s.D > this.DOSAH) { s.L = null; s.kl = undefined; continue; } s.y = y; const kl = Math.floor((T + mod(s.id, this.SLOT)) / this.SLOT), h = cislo(s.id, kl), je = nah(h, 1) < this.sanca(s, H) * (this.h.ces.podiel ?? 1); if (s.kl === undefined || ((s.kl !== kl || !!s.L !== je) && s.D > 120)) { s.kl = kl; s.L = je ? this.obsad(s, h) : null; } if (s.L) A.push(s); } // pred očami nikto nezmizne
    this.A = A.sort((a, b) => a.D - b.D);
  }
}
