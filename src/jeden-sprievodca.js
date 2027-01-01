// Vo vlaku je len jeden sprievodca. Keď túto prácu robí hráč, sprievodca hry z vlaku zmizne u všetkých: nechodí vozňami, nestojí na nástupišti,
// nekontroluje lístky a nehovorí. Vlaky, v ktorých pracuje hráč, posiela server (pole spv, includes/vezie.php). Vlak je označený ako v dvere-online.js (h12, g345).
/** práce, v ktorých hráč vo vozni kontroluje lístky; rovnaký zoznam je v includes/vezie.php (MYTN_VEZIE_SPR) */
export const SPR_PRACE = new Set(['sprievodca', 'tunelar', 'usporiadatel', 'agent']);

export class JedenSprievodca {
  /** h = { S, ja() → id hráča, moj() → označenie vlaku na obrazovke, online(), spol() → spoločná misia alebo null, vlak, ai, peso() } */
  constructor(h) { this.h = h; this.M = new WeakMap(); }
  /** robí vo vlaku s označením id sprievodcu hráč? */
  ma(id) {
    const { S } = this.h, d = this.h.spol(), on = this.h.online(); if (!id) return false; if (S.vezie && SPR_PRACE.has(S.vezie.rola) && id === this.h.moj()) return true;
    if (d && SPR_PRACE.has(d.rola) && (d.vediem ? d.vovlaku && id === 'h' + this.h.ja() : S.sleduj === d.s && id === 'h' + d.s)) return true; return !!(on && on.spv && on.spv.has(id) && performance.now() - on.tOk < 40000);
  }
  id(V) { const { vlak, ai } = this.h, on = this.h.online(); if (V === vlak) return this.h.moj(); for (const [k, g] of ai.V) if (g.V === V) return 'g' + k; if (on) for (const [k, g] of on.duchovia) if (g.V === V) return 'h' + k; return ''; }
  /** to isté pre súpravu (Vlak), zisťuje sa dvakrát za sekundu */
  vo(V) { const t = performance.now(); let q = this.M.get(V); if (!q) this.M.set(V, (q = { t: -1e9, a: false })); if (t - q.t > 500) { q.t = t; q.a = this.ma(this.id(V)); } return q.a; }
  /** vlak, v ktorom hráč práve je alebo ktorý vedie */
  tu() { const p = this.h.peso(), w = p && p.on ? p.vo : null; return p && p.on && !w ? false : this.vo(w ? w.V : this.h.vlak); }
}

const NAVRAT = 4, SAM = 90; // s: ako dlho po odchode hráča sa sprievodca hry vráti; v jedinom vozni pri hráčovi až neskôr
/** jeden krok pre súpravu V; ma = sprievodcu robí hráč, hrac = { car, x, z } alebo null. Vráti false, keď sprievodca hry vo vlaku nie je. */
export function sprievodcaVlaku(V, ma, hrac, dt) {
  const c = V.con; if (ma) V.bezSpr = 0.001; else if (!V.bezSpr) return true; c.car = -9; c.osl = c.listok = 0; if (ma) return false;
  if ((V.bezSpr += dt) < NAVRAT) return false; let n = 0, z = 0; const kraj = (i, s) => s * (V.voz[i - 1].z.len / 2 - 1); // vráti sa tam, kde ho hráč neuvidí prísť: čo najďalej od neho
  if (!hrac) n = 1 + (Math.random() * V.osob | 0); else for (let i = 1; i <= V.osob; i++) if (i !== hrac.car && (!n || Math.abs(i - hrac.car) > Math.abs(n - hrac.car))) n = i;
  if (n) z = kraj(n, !hrac || n > hrac.car ? 1 : -1); else { z = kraj(1, hrac.z > 0 ? -1 : 1); if (V.bezSpr < SAM || Math.abs(z - hrac.z) < 8) return false; n = 1; }
  V.bezSpr = 0; Object.assign(c, { car: n, z, x: 0, dir: z > 0 ? -1 : 1, pauza: 0, w: 1, nove: 0, dalsi: 3 }); return true;
}
