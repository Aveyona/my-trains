// Priebeh misie v Map editore: skutočná trasa vlaku po koľajach od začiatku po cieľ. Hľadá ju tá istá funkcia ako v hre (cestaKolaj), len dopredu a bez jazdy.
import { cestaKolaj } from './cestovny.js';

const OKOLO = 5000, SKOK = 3, KROK = 40; // m okolo stanice, ktoré sa načítajú; koľko staníc sa smie preskočiť; najväčšia vzdialenosť bodov čiary

/** sieť len na hľadanie trasy, do krajiny editora sa nič nepridáva */
export function novaSiet(net, st) { const N = new net.constructor(net.idx, net.base, net.ver); N.setOrigin(st); return N; }

export class Trasa {
  /** N = vlastná sieť, S = poradia staníc od začiatku po cieľ */
  constructor(N) { this.N = N; this.U = []; /* úseky { e, d, a, b (podiel hrany), od (m), l } */ this.B = []; /* body čiary [lon, lat, výška, m] */ this.Z = []; /* stanice { st, d } */ this.L = 0; this.nahradna = false; }
  gps(x, z) { const r = this.N.raw; return [r.lon + x / r.kx, r.lat - z / r.ky]; }
  bod(e, s, m) { const p = this.N.at(e, s), [lo, la] = this.gps(p.x, p.z); this.B.push([lo, la, this.N.y(e, s) + this.N.raw.h0, m]); }
  usek(e, d, s0, s1) {
    const E = this.N.edges[e], l = Math.abs(s1 - s0); if (l < 0.01) return; const od = this.L, n = Math.max(1, Math.ceil(l / KROK)); if (!this.U.length) this.bod(e, s0, 0); for (let i = 1; i <= n; i++) this.bod(e, s0 + (s1 - s0) * i / n, od + l * i / n);
    this.U.push({ e, d, a: s0 / E.len, b: s1 / E.len, od, l, v: Math.max(15, Math.min(this.N.limit(e, (s0 + s1) / 2), 160)) }); this.L += l;
    for (const q of this.N.onEdge.get(e) || []) { const m = (q.s - s0) * d; if (m >= -0.2 && m <= l + 0.2 && !this.Z.some((z) => z.st === q.st)) this.Z.push({ st: q.st, d: od + Math.max(0, m) }); }
  }
  /** priebeh cestaKolaj od miesta loc sa pripojí k trase */
  pridaj(loc, c) {
    const E = this.N.edges; if (!c.sw.length) { this.usek(loc.e, loc.d, loc.s, c.l.s); return; } const P = c.sw.map((q) => q[0]).reverse().map((k) => [k >> 1, k & 1 ? 1 : -1]); P.push([c.l.e, c.l.d]);
    P.forEach(([e, d], i) => this.usek(e, d, i ? (d > 0 ? 0 : E[e].len) : loc.s, i < P.length - 1 ? (d > 0 ? E[e].len : 0) : c.l.s));
  }
  /** úsek trasy v m-tom metri */
  naUseku(m) { const U = this.U; let a = 0, b = U.length - 1; while (a < b) { const c = (a + b + 1) >> 1; if (U[c].od <= m) a = c; else b = c - 1; } return a; }
  /** miesto na trase: { lon, lat, h, uhol v stupňoch od východu } */
  miesto(m) { const B = this.B; let a = 0, b = B.length - 2; while (a < b) { const c = (a + b + 1) >> 1; if (B[c][3] <= m) a = c; else b = c - 1; } const p = B[a], q = B[a + 1] || p, k = q[3] > p[3] ? Math.max(0, Math.min(1, (m - p[3]) / (q[3] - p[3]))) : 0; return { lon: p[0] + (q[0] - p[0]) * k, lat: p[1] + (q[1] - p[1]) * k, h: p[2] + (q[2] - p[2]) * k }; }
  /** poloha vlaku pre Vlak.zPolohy v sieti M, čelo v m-tom metri, dl = dĺžka vlaku; null = koľaje tam ešte nie sú načítané */
  poloha(M, m, dl) { const U = this.U; if (!U.length) return null; const i = this.naUseku(m), u = U[i], E = M.edges[u.e]; if (!E) return null; const P = []; for (let j = i; j >= 0; j--) { if (!M.edges[U[j].e]) return null; if (!P.length || P[0][0] !== U[j].e || P[0][1] !== U[j].d) P.unshift([U[j].e, U[j].d]); if (U[j].od < m - dl - 5) break; } const s = (u.a + (u.b - u.a) * Math.min(1, (m - u.od) / u.l)) * E.len; return { P, e: u.e, s, d: u.d }; }
  rychlost(m) { return this.U.length ? this.U[this.naUseku(m)].v / 3.6 : 20; }
}

/** nájde trasu; S = stanice od začiatku po cieľ, postup(0–1) sa volá pri načítavaní, plati() = false hľadanie zruší */
export async function najdiTrasu(net, S, postup, plati) {
  const st = net.stations, N = novaSiet(net, st[S[0]]), okolo = (i, R) => N.load(N.X(st[i].lon), N.Z(st[i].lat), R, () => {});
  const hladaj = (loc, i) => { for (let k = 1; k <= SKOK && i + k < S.length; k++) { const c = cestaKolaj(N, loc, S[i + k], 60000); if (c) return [i + k, c]; } return null; };
  for (const R of [OKOLO, 12000]) {
    let hot = 0; for (let i = 0; i < S.length; i += 6) { await Promise.all(S.slice(i, i + 6).map((q) => okolo(q, R))); hot = Math.min(S.length, i + 6); postup(hot / S.length); if (!plati()) return null; }
    // z ktorej koľaje a ktorým smerom vlak vyrazí: najkratšia cesta k ďalšej stanici
    let naj = null; for (const o of N.stations[S[0]].on) for (const d of [1, -1]) { const loc = { e: o.e, s: o.s, d }, c = hladaj(loc, 0); if (!c) continue; const l = c[1].E.reduce((a, e) => a + N.edges[e].len, 0) + c[0] * 1e5; if (!naj || l < naj.l) naj = { l, loc }; } if (!naj) continue;
    const T = new Trasa(N); let loc = naj.loc, i = 0; while (i < S.length - 1) { const c = hladaj(loc, i); if (!c) break; T.pridaj(loc, c[1]); loc = c[1].l; i = c[0]; await null; } if (i === S.length - 1) return T;
  }
  // koľaje sa nespojili: aspoň čiara cez stanice, bez vlaku
  const T = new Trasa(N); T.nahradna = true; let m = 0; S.forEach((q, i) => { const s = N.stations[q], x = N.X(s.lon), z = N.Z(s.lat); if (i) { const p = N.stations[S[i - 1]]; m += Math.hypot(N.X(p.lon) - x, N.Z(p.lat) - z); } T.B.push([s.lon / 1e7, s.lat / 1e7, N.yNear(x, z, 400) !== null ? (N.yNear(x, z, 400) ?? 0) + N.raw.h0 : 0, m]); T.Z.push({ st: q, d: m }); }); T.L = m; return T;
}
