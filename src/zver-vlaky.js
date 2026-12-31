// Zver a vlaky: kde práve stoja a idú vozidlá na koľajach (hráčov vlak, automatické vlaky, vlaky ostatných hráčov, odstavené vozne),
// aby zver neprebehla cez vozne. Zoznam sa skladá, len keď sa naň niečo pýta, najviac trikrát za sekundu, poloha je vždy čerstvá.
import { stredne } from './dvojica.js';

const W = 1.55, KON = 1.2, VYSKA = 4, KROK = 0.3; // m: polovica šírky vozidla, presah na koncoch (medzera medzi vozňami nie je cesta), koľajnice nad sebou; s: ako často sa zoznam obnoví

export class ZverVlaky {
  /** h = { ai, spr, vlak, loco(), spec(), online(), cest() = hráč nemá vlastný vlak } */
  constructor(h) { this.h = h; this.V = []; this.t = -1e9; this.p = new WeakMap(); }
  zoznam() {
    const T = performance.now() / 1000; if (T - this.t < KROK && T >= this.t) return this.V; this.t = T; const { ai, spr, vlak, loco, spec, online, cest } = this.h, o = [], on = online && online();
    const daj = (G, L, moj) => { if (!G) return; const { x, z } = G.position, p = this.p.get(G), dt = p ? T - p.t : 0; let vx = 0, vz = 0; if (p && dt < 2 && dt > 0.05) { vx = (x - p.x) / dt; vz = (z - p.z) / dt; if (Math.hypot(vx, vz) > 90) vx = vz = 0; } this.p.set(G, { x, z, t: T }); o.push({ G, L: L + KON, moj, vx, vz }); };
    const cely = (V, L, len, moj) => { if (L) for (const D of [L, L.par, ...stredne(L)]) if (D && D.body) daj(D.body, len / 2, moj); for (const w of V.voz) daj(w.G, w.z.len / 2, moj); };
    if (!cest()) cely(vlak, loco(), spec().len, 1); for (const g of ai.V.values()) if (g.ok || g.vrak) cely(g.V, g.L, g.V.loko.len, 0); if (on && on.duchovia) for (const g of on.duchovia.values()) if (g.V && g.V.H && g.ok) cely(g.V, g.L, g.V.loko.len, 0); for (const V of spr.vsetky) for (const w of V.voz) daj(w.G, w.z.len / 2, 0);
    return (this.V = o);
  }
  /** vozidlo v miestnych osiach: a = os vozidla, l = pozdĺž, o = nabok od osi */
  os(q, x, z) { const r = q.G.quaternion; let ax = 2 * (r.x * r.z + r.w * r.y), az = 1 - 2 * (r.x * r.x + r.y * r.y); const n = Math.hypot(ax, az) || 1; ax /= n; az /= n; const dx = x - q.G.position.x, dz = z - q.G.position.z; return { ax, az, l: dx * ax + dz * az, o: dx * az - dz * ax }; }
  /** ako ďaleko je z bodu v smere (ux, uz) najbližší bok vozidla, najviac d metrov; Infinity = cesta je voľná. pred = o koľko sekúnd jazdy dopredu sa cudzie vlaky predĺžia */
  cesta(x, y, z, ux, uz, d, pred = 0) {
    let naj = Infinity; for (const q of this.zoznam()) {
      const v = q.moj ? 0 : Math.hypot(q.vx, q.vz) * pred, P = q.G.position, R = q.L + W + d + v; if (Math.abs(P.x - x) > R || Math.abs(P.z - z) > R || Math.abs(P.y - y) > VYSKA + 2) continue;
      const { ax, az, l, o } = this.os(q, x, z), s = q.vx * ax + q.vz * az, k0 = -q.L - (s < 0 ? v : 0), k1 = q.L + (s > 0 ? v : 0), ul = ux * ax + uz * az, uo = ux * az - uz * ax; let a = 0, b = d, je = true;
      for (const [p, u, m, n] of [[l, ul, k0, k1], [o, uo, -W, W]]) { if (Math.abs(u) < 1e-6) { if (p < m || p > n) je = false; continue; } const t0 = (m - p) / u, t1 = (n - p) / u; a = Math.max(a, Math.min(t0, t1)); b = Math.min(b, Math.max(t0, t1)); } if (je && a <= b && a < naj) naj = a;
    } return naj;
  }
  /** bod je vo vozidle: najkratší posun nabok von [dx, dz], inak null */
  von(x, y, z) { for (const q of this.zoznam()) { const P = q.G.position, R = q.L + W; if (Math.abs(P.x - x) > R || Math.abs(P.z - z) > R || Math.abs(P.y - y) > VYSKA + 2) continue; const { ax, az, l, o } = this.os(q, x, z); if (Math.abs(l) > q.L || Math.abs(o) > W) continue; const k = (o < 0 ? -1 : 1) * (W + 0.05) - o; return [az * k, -ax * k]; } return null; }
}

/** Vyplašená zver neuteká cez koľaje: smer úteku najbližší k u (uhol, x = cos, z = sin), ktorý na d metrov koľaj nekrižuje. Vráti [uhol, koľko metrov je voľných, bol zmenený?] */
export function utek(net, x, z, u, d) {
  let naj = null; for (const o of [0, 0.5, -0.5, 1, -1, 1.5, -1.5, 2.1, -2.1, 2.7, -2.7, Math.PI]) { const c = Math.cos(u + o), s = Math.sin(u + o); let m = 3; while (m < d && net.near(x + c * m, z + s * m, 4) >= 4) m += 3; m = m >= d ? d : m - 3; if (m >= d) return [u + o, d, o !== 0]; if (!naj || m > naj[1]) naj = [u + o, m, true]; } return naj;
}
