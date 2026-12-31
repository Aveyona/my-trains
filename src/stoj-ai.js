// Kde v stanici stojí automatický vlak: o koľko metrov je stred vlaku posunutý od bodu stanice, aby celý stál pri nástupišti a neblokoval výhybky.
// Miesto počíta src/zastavenie.js. Medzi stanicami sa posun mení plynulo, aby vlak nikde neposkočil.
import { kolajStanice, kolajVlaku, miestoZastavenia } from './zastavenie.js';

const NAJ = 450; // ďalej od bodu stanice sa neposúva
const hrana = (k) => [k >> 1, k & 1 ? -1 : 1];
export class StojAi {
  /** D = zastavenia() alebo null, X = trate.json */
  constructor(D, X) { this.D = D; this.X = X; this.M = new Map(); }
  /** posun v zastávke i pre vlak dĺžky L, v smere príchodu (v prvej stanici v smere odchodu) */
  vStanici(T, i, L) {
    const kl = T.id + ':' + i + ':' + Math.round(L), m = this.M.get(kl); if (m !== undefined) return m; if (this.M.size > 4000) this.M.clear(); const { D, X } = this, R = X.t[T.id % 10000] || [], Z = T.Z[i], a = X.u[R[i - 1]], b = X.u[R[i]], n = a || b; let p = 0;
    if (n && Z && (i === 0 || i === T.Z.length - 1 || Z.od - Z.pr >= 20000 || !/^(Pn|Sl|Mn|Lv)/.test(T.cislo))) { // nákladný vlak, ktorý stanicou len prejde, neposúvať; vlak s cestujúcimi stojí v každej svojej zastávke, aj keď má v poriadku jeden čas
      const k = a ? a.length - 2 : 2, [e, d] = hrana(n[k]), s = (a ? a[1] : b[0]) / 1e4 * n[k + 1], q = a ? kolajVlaku(D, R[i - 1], R[i], e, Z.st) : kolajStanice(D.k, e, Z.st);
      if (q) { p = miestoZastavenia(q, d, L, /^(Pn|Sl)/.test(T.cislo)).celo - L / 2 + ((q[6] ?? q[1]) - s) * d; if (!(Math.abs(p) <= NAJ)) p = 0; }
    } this.M.set(kl, p); return p;
  }
  /** posun na úseku j (zo zastávky j do j + 1), f = prejdená časť 0 až 1 */
  posun(T, j, f, L) {
    if (!this.D) return 0; const R = this.X.t[T.id % 10000] || [], a = this.X.u[R[j - 1]], b = this.X.u[R[j]]; let z = this.vStanici(T, j, L); if (z && a && b && a[a.length - 2] >> 1 === b[2] >> 1 && a[a.length - 2] !== b[2]) z = -z; /* úvrať: ten istý bod, opačný smer */ return z + (this.vStanici(T, j + 1, L) - z) * f;
  }
}
