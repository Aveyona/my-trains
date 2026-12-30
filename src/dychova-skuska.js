// Dychová skúška po zavinenej nehode: sleduje, ako hráč v posledných minútach hýbal pákami, a z toho vyjde, či jazdil chaoticky.
// Počty pošle hra serveru hneď pri zrážke. O výsledku aj treste rozhoduje server (includes/dychova-skuska.php) podľa rovnakých hraníc, vo voľnej jazde sa výsledok len ukáže.
import { brzdna } from './brzdna.js';

/** hranice, rovnaké ako MYTN_DYCH na serveri: s = najmenej sekúnd jazdy, sam = zmien páky, ktoré stačia samy, spolu = zmien, keď je k nim ešte jeden z príznakov stoj, nad, ryc alebo tru */
export const DYCH = { s: 60, sam: 14, spolu: 8, stoj: 1, nad: 20, ryc: 2, tru: 12 };
const OKNO = 180, ROZKMIT = 6, RYCHLO = 8, DOVOD = 10; // sekundy pamäte; stupne páky, ktoré sú už prudká zmena; sekundy medzi dvoma prudkými zmenami; ako dlho platí dôvod na zmenu
/** pozitívna skúška? d = { s, str, skok, stoj, nad, ryc, tru } */
export function pozitivna(d) { const z = d.str + d.skok; return d.s >= DYCH.s && (z >= DYCH.sam || (z >= DYCH.spolu && (d.stoj >= DYCH.stoj || d.nad >= DYCH.nad || d.ryc >= DYCH.ryc || d.tru >= DYCH.tru))); }

/** Záznam ovládania bez väzby na hru, aby sa dal skúšať na príkladoch. */
export class Zaznam {
  constructor() { this.nova(); }
  nova() { this.T = 0; this.E = []; this.jazda = []; this.zlom(); this.em = this.hu = this.ce = 0; this.tDov = -99; }
  /** od tejto chvíle sa zmeny páky rátajú odznova */
  zlom() { this.smer = 0; this.min = this.max = null; this.tZ = -99; this.rad = 0; this.kmit = null; }
  pridaj(k, n = 1) { this.E.push([this.T, k, n]); }
  /** q = { v m/s, tah 0–10, brzda 0–10, emerg, nad = km/h nad povolenú rýchlosť, cervena, huka, dovod = zmena má dôvod (návestidlo, stanica, nižšia rýchlosť), nutne = zmeny si vynútila situácia (šmyk, výstraha, udalosť), hukDov() = húkanie má dôvod } */
  krok(dt, q) {
    this.T += dt; const od = this.T - OKNO; while (this.E.length && this.E[0][0] < od) this.E.shift(); while (this.jazda.length && this.jazda[0][0] < od) this.jazda.shift();
    const em = q.emerg ? 1 : 0, hu = q.huka ? 1 : 0, ce = q.cervena ? 1 : 0, novy = { em: em && !this.em, hu: hu && !this.hu, ce: ce && !this.ce }; this.em = em; this.hu = hu; this.ce = ce; if (novy.ce) this.pridaj('stoj'); if (q.v < 3) return this.zlom();
    const p = this.jazda[this.jazda.length - 1]; if (p && this.T - p[0] < 1) p[1] += dt; else this.jazda.push([this.T, dt]); if (q.nad > 20) this.pridajCas(dt); if (novy.em && !q.nutne && !q.dovod) this.pridaj('ryc'); if (novy.hu && !(q.hukDov && q.hukDov())) this.pridaj('tru');
    if (q.nutne) this.tDov = this.T + 1e3; else if (this.tDov > this.T) this.tDov = this.T; if (q.dovod) this.tDov = Math.max(this.tDov, this.T); this.paka(q.brzda > 0 || q.emerg ? -(q.emerg ? 10 : q.brzda) : q.tah, !!q.nutne);
  }
  pridajCas(dt) { const e = this.E[this.E.length - 1]; if (e && e[1] === 'nad' && this.T - e[0] < 1) e[2] += dt; else this.pridaj('nad', dt); }
  /** páka u = −10 plná brzda až 10 plný ťah; prudká zmena je pohyb aspoň o ROZKMIT stupňov a ráta sa, len keď prišla rýchlo po opačnej */
  paka(u, nutne) {
    if (this.max === null) { this.min = this.max = u; return; }
    this.max = Math.max(this.max, u); this.min = Math.min(this.min, u); const hore = this.smer <= 0 && u - this.min >= ROZKMIT, dolu = this.smer >= 0 && this.max - u >= ROZKMIT;
    if (hore || dolu) {
      const a = hore ? this.min : this.max, hned = this.smer && this.T - this.tZ < RYCHLO; this.smer = hore ? 1 : -1; this.min = this.max = u; this.rad = hned ? this.rad + 1 : 0; this.tZ = this.T;
      this.kmit = hned && !nutne && !(this.T - this.tDov < DOVOD && this.rad < 3) ? { a, e: null } : null; // jedna či dve zmeny pred návestidlom alebo stanicou sú v poriadku
    } else if (this.smer > 0) this.min = u; else if (this.smer < 0) this.max = u;
    const k = this.kmit; if (!k || (Math.min(k.a, u) < 0 && Math.max(k.a, u) < 3)) return; // pridávanie a uberanie brzdy je bežné brzdenie
    if (!k.e) { this.pridaj('skok'); k.e = this.E[this.E.length - 1]; } if (Math.min(k.a, u) <= -3) k.e[1] = 'str';
  }
  /** počty za posledné 3 minúty */
  sucet() { const o = { s: Math.round(this.jazda.reduce((a, q) => a + q[1], 0)), str: 0, skok: 0, stoj: 0, nad: 0, ryc: 0, tru: 0 }; for (const [, k, n] of this.E) o[k] += n; o.nad = Math.round(o.nad); return o; }
}

export class DychovaSkuska extends Zaznam {
  /** h = { S, I, mimo() → jazda sa nesleduje (ľahká obtiažnosť, výcvik, tempomat, spúšťanie, udalosť), nutne() → šmyk alebo výstraha, nav() → { stav, d }, nakl(), brz(), huka(), pred() → vlak pred nami je blízko, priecestia() → [{ e, s }], ludia() → niekto je na trati } */
  constructor(h) { super(); this.h = h; this.tK = 0; }
  krok(dt) {
    const { S, I } = this.h; if (!S.run || S.sleduj || S.havaria) { if (this.jazda.length || this.E.length) { if (!S.havaria) this.nova(); } return; } if (this.h.mimo()) return void (this.zlom(), this.tK = 0);
    if ((this.tK += dt) < 0.1) return; const d = this.tK; this.tK = 0; const v = Math.abs(S.v), lim = I.lim || 160, nakl = this.h.nakl(), brz = this.h.brz(), blizko = (m, w = 0) => m > 0 && m < 2 * brzdna(v, w, nakl, brz) + 250, n = this.h.nav();
    super.krok(d, { v, tah: S.power, brzda: S.brake, emerg: S.emerg, nad: v * 3.6 - lim, cervena: !!(S.ev && S.ev.cervena && performance.now() - S.ev.cervena < 5000), huka: this.h.huka(), nutne: this.h.nutne(), hukDov: () => this.hukDov(), dovod: v * 3.6 > lim - 5 || !!(n && n.stav !== 'volno' && blizko(n.d)) || !!(I.st && blizko(I.st.d)) || !!(I.nl && I.nl.v < lim && blizko(I.nl.d, I.nl.v / 3.6)) || this.h.pred() });
  }
  /** priecestie do 600 m alebo človek na trati */
  hukDov() { if (this.h.ludia()) return true; for (const x of this.h.priecestia()) { const p = (this.h.I.path || []).find((r) => r.e === x.e); if (p) { const d = p.d0 + (x.s - p.from) * p.sign; if (d > -30 && d < 600) return true; } } return false; }
}
