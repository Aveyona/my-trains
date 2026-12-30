// Zhlavie stanice: miesto, kde sa zbiehajú alebo križujú koľaje, má v jednej chvíli len jeden vlak.
// Automatický vlak si pred zhlavím zaberie všetky výhybky, ktoré po sebe prejde. Kým má niektorú z nich hráč alebo iný vlak, zastane pred prvou z nich.
// Vlak stojaci v stanici si zhlavie pred sebou berie až PRED ms pred odchodom, aby pustil protiidúci vlak, s ktorým sa križuje.
// Hráč má prednosť, okrem vlaku, ktorý zhlavie uvoľní skôr, než hráč príde, alebo už nestihne zabrzdiť; vtedy má hráč pred zhlavím Stoj.
const MEDZERA = 250, NAJ = 1500, REZERVA = 15, CAKA = 90, ODIDE = 240, PRED = 20000, brzd = (v) => v * v / 1.24;

export class Zhlavia {
  /** ai = AiVlaky */
  constructor(ai) { this.ai = ai; this.reset(); }
  /** Z: vlak -> { U: Map(uzol -> { a, b, pod }), v }, C: vlak -> odkedy čaká */
  reset() { this.Z = new Map(); this.C = new Map(); this.prek = []; }
  /** miesto na konci hrany e v smere d; kde končí jedna koľaj a začína druhá, vyjde to isté */
  uzol(e, d) { const E = this.ai.h.net.edges[e], i = d > 0 ? E.n - 1 : 0; return Math.round(E.x[i] * 2) + ',' + Math.round(E.z[i] * 2); }
  /** stretne sa cesta a → b s cestou, ktorú má na tom istom mieste niekto iný? Za sebou a čelom na jednej koľaji sa riešia inde. */
  ina(p, a, b) { return !(p.a === a || (p.b === a && p.a === b)); }

  /** vlaky, ktoré nevedie automatika: H = [{ id, v, P: [[hrana, smer, d]] }], d = vzdialenosť začiatku hrany od čela, záporná je pod vlakom; Stoj = kam najďalej smie */
  hraci(H, dt) {
    for (const id of [...this.Z.keys()]) if (typeof id === 'string' && !H.some((h) => h.id === id)) this.Z.delete(id);
    for (const h of H) {
      const N = this.ai.h.net, U = new Map(), z = this.Z.get(h.id), v = Math.abs(h.v), st = v < 0.3 ? ((z && z.st) || 0) + dt : 0, kam = Math.min(h.stoj ?? 1e9, st > 45 ? 0 : Math.max(60, v * 45 + 150, brzd(v) + 200));
      for (let i = 0; i + 1 < h.P.length; i++) { const [e, d] = h.P[i], q = h.P[i + 1]; if (!N.edges[e] || !N.edges[q[0]]) break; if (q[2] > kam) break; U.set(this.uzol(e, d), { a: e, b: q[0], pod: q[2] <= 0, d: q[2] }); }
      this.Z.set(h.id, { U, v, st, hrac: 1 });
    }
  }
  /** vlak automatiky: d = hlásenie z hlas(), v = rýchlosť, dlz = dĺžka. Vráti, o koľko metrov má najneskôr stáť, null = voľno, -1 = má zmiznúť, lebo zhlavie je zablokované, -2 = ešte sa nemá ukázať, stál by na zhlaví, ktoré má niekto iný */
  vlak(id, d, v, dlz, stoji, dt, este = 0) {
    const net = this.ai.h.net, U = new Map(), L = []; let x = d.zv; for (let i = d.i; i + 1 < d.K.length && x < 6000; i++) { const [e, s] = d.K[i], b = d.K[i + 1][0]; if (!net.edges[e] || !net.edges[b]) break; L.push({ k: this.uzol(e, s), a: e, b, x }); x += net.edges[b].len; }
    for (let i = d.ch; i < d.i; i++) { const [e, s] = d.K[i], b = d.K[i + 1][0]; if (net.edges[e] && net.edges[b]) U.set(this.uzol(e, s), { a: e, b, pod: true, d: 0 }); }
    if (!this.Z.has(id)) for (const [k, q] of U) for (const z of this.Z.values()) { const p = z.U.get(k); if (p && (p.pod || (z.hrac && p.d < 600)) && this.ina(p, q.a, q.b)) return -2; }
    const br = brzd(v), dohl = stoji && v < 0.3 && este > PRED ? -1 : br + 120, stare = this.Z.get(id); let kon = 0; while (kon < L.length && (L[kon].x < dohl || (kon && L[kon].x - L[kon - 1].x < MEDZERA && L[kon].x < dohl + NAJ))) kon++;
    let zle = -1, kto = null; const caka = this.C.get(id) || 0; for (let i = 0; i < kon && zle < 0; i++) { const q = L[i]; for (const [j, z] of this.Z) { if (j === id) continue; const p = z.U.get(q.k); if (!p || !this.ina(p, q.a, q.b)) continue;
      if (!p.pod) { if (z.hrac) { if (stare && stare.U.has(q.k) && !stare.U.get(q.k).pod && q.x < br + 5) continue; /* už nezabrzdí */ if (z.v > 0.3 && (q.x + dlz) / Math.max(4, v) + REZERVA < (p.d - brzd(z.v)) / z.v) continue; } else if (caka > CAKA && z.v < 0.3) { z.U.delete(q.k); continue; } }
      zle = i; kto = z; break; } }
    let kam = null; if (zle >= 0) { let m = zle; while (m > 0 && L[m].x - L[m - 1].x < MEDZERA && L[m - 1].x - 12 > br) m--; kon = m; kam = Math.max(0, L[m].x - 12); }
    for (let i = 0; i < kon; i++) U.set(L[i].k, { a: L[i].a, b: L[i].b, pod: false, d: L[i].x }); this.Z.set(id, { U, v }); const cak = zle >= 0 && (v < 0.3 || stoji) ? caka + dt : 0; if (cak) this.C.set(id, cak); else this.C.delete(id);
    if (cak > ODIDE && !stoji && kto && !kto.hrac && kto.v < 0.3) { this.zmaz(id); return -1; } return kam;
  }
  zmaz(id) { this.Z.delete(id); this.C.delete(id); }
  /** Stoj pre hráča pred zhlavím, ktoré má zabrané automatický vlak; cesta = I.path */
  stoj(cesta, cislo) {
    this.prek = []; const N = this.ai.h.net; for (let i = 0; i + 1 < cesta.length; i++) { const p = cesta[i], b = cesta[i + 1]; if (b.d0 > 4200) break; if (!N.edges[p.e] || !N.edges[b.e]) break; const k = this.uzol(p.e, p.sign); for (const [id, z] of this.Z) { if (z.hrac) continue; const q = z.U.get(k); if (!q || !this.ina(q, p.e, b.e)) continue; const l = N.edges[b.e].len, m = Math.min(5, l); this.prek.push({ id: 'ide' + id, cislo: cislo(id), v: 0, sm: 1, d: b.d0, M: new Map([[b.e, b.sign > 0 ? [0, m, 1] : [l - m, l, -1]]]) }); break; } }
  }
}
