// Hlásenie „Ideš po nesprávnej koľaji“: patrí len hráčovi, ktorý tam odbočil sám. Kto ide po ceste, ktorú postavila hra podľa trasy, výpravca alebo jediná koľaj, je tam správne, aj keď tadiaľ vlaky z grafikonu jazdia opačne.
import { cestaKolaj } from './cestovny.js';
/** kratší kúsok v protismere je len prechod medzi koľajami vo zhlaví */
const KUS = 900;
export class NespravnaKolaj {
  constructor(net) { this.net = net; this.reset(); }
  reset() { this.R = new Set(); this.P = []; this.vina = null; this.bola = false; this.V = null; }
  /** hráč sám prestavil výhybku */
  rucna(key) { this.R.add(key); }
  /** cesta hry od výhybky, na ktorej hráč odbočil, k staniciam B vedie aj tak po hrane e */
  ajTrasa(e, B) {
    const { net, vina: k } = this, kl = [k, e, ...B].join(); if (this.V && this.V[0] === kl) return this.V[1];
    const E = net.edges[k >> 1], l = E && { e: k >> 1, s: k & 1 ? E.len - 0.1 : 0.1, d: k & 1 ? 1 : -1 }, je = !!l && B.some((q) => net.stations[q] && net.stations[q].on.length && (cestaKolaj(net, l, q) || { E: [] }).E.includes(e)); this.V = [kl, je]; return je;
  }
  /** P = cesta pred vlakom (net.ahead), B = najbližšie stanice trasy; vráti true, keď hráč sám zišiel na koľaj opačného smeru */
  krok(P, B = []) {
    const { net } = this, S = net.smer, p = P[0]; if (!p || !S) return false;
    if (this.P.length && this.P[0].e !== p.e) { const na = p.e * 2 + (p.sign > 0 ? 0 : 1), i = this.P.findIndex((q) => (net.links.get(q.key) || []).includes(na)) + 1; /* nie podľa starej cesty: hra mohla ďalšiu výhybku medzitým prestaviť */ if (!i) this.vina = null; /* zmena smeru jazdy alebo premiestnenie vlaku */ else for (const q of this.P.slice(0, i)) if (this.R.delete(q.key)) this.vina = q.key; }
    this.P = P; for (const k of this.R) if (!P.some((q) => q.key === k)) this.R.delete(k);
    const s = S.get(p.e); if (s === p.sign && net.edges[p.e].len > 300) this.vina = null; /* krátky kúsok pred ďalšou výhybkou k správnej koľaji ešte nestačí */ if (s !== -p.sign || this.vina === null) { if (this.bola) { this.vina = null; this.bola = false; } return false; }
    let d = 0; for (const q of P) { if (S.get(q.e) !== -q.sign) break; d += net.edges[q.e].len; } if (!this.bola && d < KUS) return false;
    return (this.bola = !this.ajTrasa(p.e, B));
  }
}
