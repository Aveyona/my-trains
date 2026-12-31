// Nakládka a vykládka po častiach: stroj má jedno stanovište pri koľaji, naloží časť vlaku a rušňovodič potom vlak popotiahne, aby bola pri stroji ďalšia časť.
// p.us = { n: počet častí, i: ktorá sa práve robí, m: kam treba popotiahnuť čelo (hrana, miesto, smer) alebo null }; p.us = null je práca naraz pri stojacom vlaku.
import { arealNaZemi } from './mondi.js';

/** sekundy na jednu časť a rezerva v poriadku na jedno popotiahnutie */
export const CAST = { nakladka: 50, vykladka: 40 }, POSUN = 45;
/** o koľko metrov smie vlak zastať skôr alebo ďalej */
export const PRED = 5, ZA = 4;
/** najvyššia rýchlosť pri popotiahnutí, v km/h */
export const POMALY = 10;
export const casti = (n) => (n < 4 ? 1 : n < 9 ? 2 : 3);
/** o koľko dlhšie ako stojaci vlak trvá nakládka n vozňov po častiach, v sekundách */
export const navyse = (n, naraz) => { const k = casti(n); return k < 2 ? 0 : k * CAST.nakladka + (k - 1) * POSUN - naraz; };
/** zadný koniec každej časti v metroch za rušňom, rovnaké delenie ako Vlak.naloz */
export const konce = (N, n) => Array.from({ length: n }, (_, i) => { const w = N[Math.round((i + 1) * N.length / n) - 1]; return w.D + w.z.len / 2; });

export class Pristavenie {
  /** pr = Praca */
  constructor(pr) { this.pr = pr; this.h = pr.h; }
  /** v areáli, kde stroj stojí na zemi, prejde popri celom vlaku sám a vlak nepopoťahuje */
  naZemi() { const { o } = this.pr, c = this.h.center; return !!(c && arealNaZemi(o.cp, o.st, c.x, c.z)); }
  /** koľko metrov koľaje je pred vlakom po hlavné návestidlo alebo koniec koľaje */
  volno() { const { net, vlak, world: W } = this.h, P = net.ahead(vlak.H, 1, 700); let v = P.length ? P[P.length - 1].d0 + P[P.length - 1].len : 0; for (const q of P) for (const n of W.navest.get(q.e) || []) { const d = (n.s - q.from) * q.sign; if (n.dir === q.sign && !n.dwarf && n.kind === 'm' && d > 0) v = Math.min(v, q.d0 + d); } return v - vlak.loko.len / 2 + vlak.loko.bogie - PRED - 8; }
  /** rozhodne, či a na koľko častí sa pracuje; pred začiatkom misie môže vlak stáť o kúsok ďalej vzadu */
  zacni(p) {
    const { vlak, S, net } = this.h, N = vlak.nakladne; p.us = null; if (this.naZemi() && casti(N.length) > 1) { p.us = { n: casti(N.length), i: 0, m: null }; return true; } if (casti(N.length) < 2 || S.flip < 0 || N.every((w) => w.t.m.autovoz)) return false; const V = this.volno();
    for (let n = casti(N.length); n > 1; n--) {
      const K = konce(N, n), X = K[n - 1] - K[0] - V; if (X > 0) { if (p.typ !== 'nakladka' || S.dist > 5 || X > 110) continue; const B = net.ahead(vlak.T, -1, X + 60), z = B.length ? B[B.length - 1].d0 + B[B.length - 1].len : 0; if (z < X + 25 || this.pr.ns.obsadene(vlak.T, X)) continue; const l = vlak.at(vlak.L / 2), c = { e: l.e, s: l.s, d: l.d }; net.move(c, -X); vlak.place(c); this.h.locs(); }
      p.us = { n, i: 0, m: null }; return true;
    } return false;
  }
  /** časť je hotová, ďalšia príde na rad po popotiahnutí; vráti metre */
  dalsia(p) { /* keď je pred vlakom málo miesta po návestidlo, stroj príde za vlakom a ďalšia časť sa robí na mieste */ const { net, vlak } = this.h, u = p.us; if (this.naZemi()) { u.i++; u.m = null; return 0; } const K = konce(vlak.nakladne, u.n), x = K[u.i + 1] - K[u.i], q = net.ahead(vlak.H, 1, x + 5).find((o) => x >= o.d0 && x < o.d0 + o.len); u.i++; if (x > this.volno() + 8) { u.m = null; return 0; } u.m = q ? { e: q.e, s: +(q.from + q.sign * (x - q.d0)).toFixed(2), d: q.sign } : null; return Math.round(x); }
  /** koľko metrov ešte treba popotiahnuť, záporné = vlak zašiel ďalej; null = miesto sa na koľaji nenašlo */
  kolko(m) { const { net, vlak } = this.h; if (!net.edges[m.e]) return null; for (const sg of [1, -1]) for (const q of net.ahead(vlak.H, sg, 400)) { const d = (m.s - q.from) * q.sign; if (q.e === m.e && d >= 0 && d <= q.len + 0.01) return sg * (q.d0 + d); } return null; }
}
