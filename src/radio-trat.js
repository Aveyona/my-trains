// Hlásenia staníc a dispečera počas jazdy: vchod, prechod, križovanie, vlak vpredu, hmla. Len zo skutočného stavu a najviac raz za ODSTUP.
// Zastavenie, odchod, čakanie, výluku a nehody hlási hra už inde (online.js, trat-ulohy.js), tu sa neopakujú. Znenie viet je odhad.
import { vzd, min, vyp } from './radio-prikazy.js';
export const ODSTUP = 100000;
const vel = (t) => t.charAt(0).toUpperCase() + t.slice(1);

export class HlaseniaTrate {
  constructor(rnd = Math.random) { this.rnd = rnd; this.reset(); }
  reset() { this.tP = 0; this.bolo = new Map(); this.minula = null; this.var = {}; }
  /** jedna z viet, nikdy nie tá istá dvakrát po sebe */
  veta(k, V) { let i = Math.floor(this.rnd() * V.length); if (V.length > 1 && i === this.var[k]) i = (i + 1) % V.length; this.var[k] = i; return V[i]; }
  /** vráti { kto, t } alebo null; c = stav() */
  krok(c) {
    if (!c.bezi || c.havaria || c.priprava || c.posun || (c.cp && (c.cp.zav || c.cp.hotovo))) return null;
    const D = c.dalsia, m = this.minula; this.minula = D ? { i: D.i, meno: D.meno, d: D.d, zast: D.zast, v: c.v } : m && c.stoji ? m : null; const s = this.najdi(c, D, m); if (!s || !c.klud || c.now - this.tP < ODSTUP) return null; const b = this.bolo.get(s.k); if (b && c.now - b < 9e5) return null;
    this.bolo.set(s.k, c.now); this.tP = c.now; return { kto: s.kto, t: s.t() };
  }
  najdi(c, D, m) {
    const v = 'vlak ' + c.vlak, Vl = vel(v), stoj = c.nav && c.nav.stav === 'stoj' && c.nav.d < 2500, n = c.nav, disp = c.kto || 'Dispečer', S = c.cp && c.cp.stoj, tu = S && D && S.i === D.i;
    if (m && !m.zast && m.d < 250 && m.v > 15 && c.v > 15 && (!D || D.i !== m.i)) return { k: 'pr' + m.i, kto: vel(vyp({ ...c, stanica: m.meno })), t: () => this.veta('pr', [`${Vl}, stanicou ${m.meno} ste prešli celý. Šťastnú cestu.`, `${Vl}, vidím koniec vlaku, je všetko v poriadku. Šťastnú cestu.`, `${Vl}, koncové svetlá svietia, pokračujte.`]) + (c.cp && c.cp.meska >= 5 ? ` Idete s meškaním ${min(c.cp.meska)}.` : '') };
    if (D && !D.zast && D.d < 3000 && D.d > 500 && c.v > 15) {
      const kto = vel(vyp({ ...c, stanica: D.meno })), kol = c.kolaj ? ` na ${c.vedlajsia ? 'vedľajšiu' : 'hlavnú'} koľaj` : '';
      if (stoj && n.pre) return { k: 'kr' + n.pre, kto, t: () => this.veta('kr', [`${Vl}, pri stanici ${D.meno} križujete s vlakom ${n.pre}. Návestidlo máte na Stoj, vyčkajte.`, `${Vl}, čakáte na protiidúci ${n.pre}. Pripravte sa zastaviť.`]) + (n.kedy ? ` Odhadujem ${min(n.kedy)}.` : '') };
      if (stoj) return { k: 'st' + D.i, kto, t: () => `${Vl}, vchod do stanice ${D.meno} ešte nemáte. Zastavte pred návestidlom.` };
      if (tu && !S.zast) return { k: 'vc' + D.i, kto, t: () => this.veta('vp', [`${Vl}, stanicou ${D.meno} prechádzate bez zastavenia.`, `${Vl}, máte postavený prechod${c.kolaj ? ` po ${c.vedlajsia ? 'vedľajšej' : 'hlavnej'} koľaji` : ''}, stanica ${D.meno}.`]) };
      if (tu) return { k: 'vc' + D.i, kto, t: () => this.veta('vz', [`${Vl}, vchod${kol} dovolený, v stanici ${D.meno} zastavujete.`, `${Vl}, stanica ${D.meno}, vchádzate${kol}, zastavte pri nástupišti.`]).replace('zastavte pri nástupišti', c.cp.ludia ? 'zastavte pri nástupišti' : 'zastavte v stanici') };
      return { k: 'vc' + D.i, kto, t: () => this.veta('v', [`${Vl}, vchod${kol} dovolený, stanica ${D.meno}.`, `${Vl}, stanica ${D.meno}, cestu máte postavenú.`]) };
    }
    if (c.v > 15 && c.pred && !c.pred.oproti && !c.pred.vrak && c.pred.d > 700 && c.pred.d < 4000 && c.pred.v > 1 && c.pred.v < c.v - 10) return { k: 'pd' + c.pred.cislo, kto: disp, t: () => `${Vl}, pred vami ide ${c.pred.cislo}, ${vzd(c.pred.d)}. Je pomalší, sledujte návestidlá.` };
    if (c.hmla && c.v > 40) return { k: 'hmla', kto: disp, t: () => `${Vl}, na trati je hustá hmla. Prispôsobte rýchlosť a sledujte návestidlá.` };
    return null;
  }
}
