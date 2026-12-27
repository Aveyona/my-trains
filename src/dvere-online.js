// Dvere, ktoré hráči otvoria alebo zatvoria, vidia aj ostatní. Každý posiela so svojou polohou zoznam svojich posledných zásahov:
// [vlak, diel, dvere, 1 = otvoril | 0 = zatvoril, pred koľkými sekundami]. Pri tých istých dverách platí najnovší zásah, nech ho urobil ktokoľvek.
// vlak: h12 = vlak hráča 12, g345 = vlak z grafikonu, v7 a p7 = odstavené vozne; diel = poradie: najprv diely jednotky od čela, potom vozne
import { Dvere } from './dvere.js';
import { stredne } from './dvojica.js';

const DRZ = 20000, NAJ = 24; // ako dlho sa posiela zatvorenie, koľko zásahov najviac
export class DvereOnline {
  /** h = { dvere, online, ja(): { id, L, V }, ai, spr } */
  constructor(h) { this.h = h; this.Z = []; h.dvere.zasah = (w, i, c, dlho) => { this.Z = this.Z.filter((z) => z.w !== w || z.i !== i); const t = performance.now(); this.Z.push({ w, i, c: c ? 1 : 0, t, k: c && dlho ? t + dlho * 1000 : 0 }); const o = h.online(); if (o) o.skor(); }; }
  /** všetky vlaky, ktoré poznajú aj ostatní: [označenie, rušeň, súprava] */
  *vlaky() {
    const { ai, spr } = this.h, o = this.h.online(), j = this.h.ja(); if (j.id) yield ['h' + j.id, j.L, j.V]; if (o) for (const [id, g] of o.duchovia) yield ['h' + id, g.L, g.V];
    for (const [id, g] of ai.V) if (g.ok && !g.vrak && /^\d+$/.test(id)) yield ['g' + id, g.L, g.V]; for (const V of spr.vsetky) if (/^[vp]\d+$/.test(V.id)) yield [String(V.id), null, V];
  }
  static diely(L, V) { const B = L ? [L.body, ...stredne(L).map((m) => m.body), ...(L.par ? [L.par.body] : [])] : []; return [...B.map((b) => { const D = Dvere.diel(b); return D && D.w; }), ...V.voz]; }
  /** pre server; null = nič */
  posli() {
    const t = performance.now(); this.Z = this.Z.filter((z) => z.k ? t < z.k + DRZ : z.c || t - z.t < DRZ); if (!this.Z.length) return null; const o = [];
    for (const [id, L, V] of this.vlaky()) { const D = DvereOnline.diely(L, V); for (const z of this.Z) { const d = D.indexOf(z.w); if (d >= 0) { const hot = z.k && t > z.k; o.push([id, d, z.i, hot ? 0 : z.c, +Math.min(99999, (t - (hot ? z.k : z.t)) / 1000).toFixed(1)]); } } } return o.length ? o.slice(-NAJ) : null;
  }
  krok() {
    const { dvere } = this.h, on = this.h.online(); if (this.Z.length) this.Z = this.Z.filter((z) => z.w.G.parent && !(z.w.vd && z.w.vd.ide > 0.6)); if (!on) return; let N = null;
    for (const q of on.hraci) { if (q.id === on.cfg.id || !q.d.dv || on.vek(q) > 20) continue; for (const [id, d, i, c, s] of q.d.dv) { const k = id + ',' + d + ',' + i, t = q.dvT - s * 1000, p = (N = N || new Map()).get(k); if (!p || t > p.t) N.set(k, { id, d, i, c, t }); } }
    if (!N) return; const M = new Map(); for (const [id, L, V] of this.vlaky()) M.set(id, [L, V]); const W = new Map();
    for (const n of N.values()) { const m = M.get(n.id); if (!m) continue; let D = W.get(n.id); if (!D) W.set(n.id, (D = DvereOnline.diely(...m))); const w = D[n.d]; if (!w || !Dvere.ma(w) || (!w.t.dvv[n.i] && Dvere.plos(w, n.i) < 0)) continue; const z = this.Z.find((x) => x.w === w && x.i === n.i); if (z && z.t >= n.t) continue; if (z) this.Z.splice(this.Z.indexOf(z), 1); if (z || n.c) dvere.cudzie(w, n.i, n.c); }
  }
}
