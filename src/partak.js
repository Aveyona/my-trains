// Sprievodca ako parťák: v osobnej misii online má meno, hlási, čo sa deje vo vozňoch, a pýta sa rušňovodiča. Odpoveď niečo zmení: vlak počká
// na oneskorenca, postojí dlhšie alebo má dobehnúť meškanie. Podľa toho rastie a klesá spokojnosť a s ňou počet ľudí, ktorí ďalej nastúpia (praca.js).
import { dalsi, prichod } from './pripoj.js';
import { hm } from './cestovny.js';

const MENA = ['Marek', 'Peter', 'Milan', 'Juraj', 'Jozef', 'Tomáš', 'Ondrej', 'Rudo'];
/** prosby cestou: T = [tlačidlo, tlačidlo, čo povie rušňovodič], a / b = čo odpoveď spôsobí: sp = spokojnosť, stoj = sekundy navyše v ďalšej stanici, huka = treba zahúkať */
export const PROSBY = [
  { t: 'Pán v druhom vozni zaspal a prespal svoju stanicu. Ak v ďalšej postojíme o chvíľu dlhšie, vybavím mu vlak späť.', T: ['Postojíme', 'Nestíhame', 'Postojíme, vybav to.', 'Nestíhame, nech sa opýta na stanici.'], a: { stoj: 20, sp: 6, t: 'Pán je na správnom vlaku a ďakuje.' }, b: { sp: -4 } },
  { t: 'Vo dverách stojí sedem bicyklov a cez ne sa nikto neprepchá. V ďalšej stanici by som ich preložil dozadu, trvalo by to dvadsať sekúnd.', T: ['Prelož ich', 'Nechaj ich tak', 'Dobre, prelož ich, počkám.', 'Nechaj ich, ideme načas.'], a: { stoj: 20, sp: 6, t: 'Bicykle sú vzadu a ulička je voľná.' }, b: { sp: -5 } },
  { t: 'V ďalšej stanici vystupuje babka s dvomi kuframi a husou v košíku. Pomôžem jej dole, len neodíďte bezo mňa.', T: ['Pomôž jej', 'Zvládne to sama', 'Jasné, pomôž jej.', 'Nech jej pomôžu cestujúci.'], a: { stoj: 15, sp: 7, t: 'Babka je dole aj s husou. Hus ma uštipla.' }, b: { sp: -6 } },
  { t: 'Vezieme deti zo škôlky a celú cestu sa pýtajú, ako húka vlak. Zahúkate im?', T: ['Zahúkam', 'Teraz nie', 'Nech dávajú pozor, zahúkam.', 'Teraz sa to nehodí.'], a: { huka: 1, sp: 8, t: 'Mali ste počuť ten potlesk!', zle: 'Deti stále čakajú na húkačku.' }, b: { sp: -3 } },
  { t: 'V poslednom vozni sa chlapci naháňajú po uličke. Poviete im niečo do vlakového rozhlasu?', T: ['S humorom', 'Prísne', 'Páni bežci, cieľ je až v konečnej. Dovtedy sa sedí.', 'Prosím, posaďte sa. Za jazdy sa vo vlaku nebehá.'], a: { sp: 5, t: 'Celý vozeň sa smeje a chlapci sedia.' }, b: { sp: 2, t: 'Chlapci sedia ako v kostole.' } },
  { t: 'Uvaril som čaj a ostala mi jedna šálka. Dáte si?', T: ['Rád si dám', 'Radšej nie', 'Rád, položte ho na pult.', 'Ďakujem, za jazdy nepijem.'], a: { sp: 1 }, b: { sp: 1 } },
];
const ZAVER = [[85, 'Takto dobre sa mi už dávno nejazdilo. Ľudia pri výstupe ďakovali.'], [65, 'Dobrá jazda, cestujúci sú spokojní.'], [45, 'Sme v cieli. Pár ľudí frflalo, ale dá sa to.'], [0, 'Sme v cieli. Dnes som sa napočúval sťažností viac než dosť.']];
const nah = (l) => l[Math.random() * l.length | 0], LUDI = (n) => n + (n === 1 ? ' človek' : n > 1 && n < 5 ? ' ľudia' : ' ľudí');

export class Partak {
  static PROSBY = PROSBY;
  /** h = { S, ces, radio(kto, text, áno, nie, T) → zruší otázku, cp(), vezie(), klud() = nič iné sa nedeje, otazky(), meska(), meno(st), dalej() = metre k stanici, panel(), huka() } */
  constructor(h) { this.h = h; this.T = 0; this.tK = 0; this.P = null; }
  /** kto sa ozýva vo vysielačke: sprievodca má počas misie vždy to isté meno */
  meno(kto) { if (kto === 'Sprievodca' && this.h.hracSpr()) return 'Vlaková čata'; /* sprievodcu robí hráč, hlásenie k príbehu ostáva */ return this.P && kto === 'Sprievodca' ? 'Sprievodca ' + this.P.m : kto; }
  povedz(t) { this.P.t = this.T; if (!this.h.hracSpr()) this.h.radio('Sprievodca', t); }
  spokoj(n) { const L = this.L; L.sp = Math.max(0, Math.min(100, Math.round(L.sp + n))); this.h.panel(); }
  /** ľudia z vlaku mali prestúpiť na prípoj p v stanici st; ok = stihli to */
  prestup(p, st, ok) {
    const L = this.P && this.L; if (!L) return; if (ok) { const n = Math.min(L.vo, 3 + Math.round(L.vo * (0.05 + Math.random() * 0.12))); L.vo -= n; L.von = (L.von || 0) + n; this.spokoj(6); this.povedz(n ? `Na vlak ${p.cislo} od nás prestúpilo ${LUDI(n)}. Stihli to všetci.` : 'Prípoj sme stihli.'); return; }
    const d = dalsi(this.h.graf(), this.h.meno, st, p); this.spokoj(-8); this.povedz(`Vlak ${p.cislo} odišiel bez našich ľudí. ${d ? `Ďalší im ide o ${hm(d.od)}, vlak ${d.cislo}.` : 'Dnes im už iný nejde, výpravca hľadá náhradu.'}`);
  }
  /** otázka s dvomi odpoveďami; bez odpovede do 40 s platí druhá */
  pytaj(t, T, ano, nie) { if (this.h.hracSpr()) return; const P = this.P, q = (P.q = { od: this.T }), hot = (f) => () => { if (P.q !== q) return; P.q = null; P.t = this.T; if (this.P === P) f(); }; q.nie = hot(nie); q.zrus = this.h.radio('Sprievodca', t, hot(ano), q.nie, T); P.t = this.T; }
  /** zruší otvorenú otázku aj čakanie */
  zrus() { const P = this.P; if (P && P.q) { P.q.zrus(); P.q = null; } if (P) { P.beg = 0; P.prip = null; } }
  /** vlak čaká na oneskorenca, ktorého chce rušňovodič zobrať */
  drzi() { return !!(this.P && (this.P.beg || this.P.prip)); }
  /** odpoveď na prosbu */
  sprav(o) { const P = this.P; if (o.stoj) { P.stoj = o; return; } if (o.huka) { P.huk = { o, do: this.T + 25 }; return; } this.spokoj(o.sp || 0); if (o.t) this.povedz(o.t); }
  krok(dt) {
    this.T += dt; if ((this.tK += dt) < 0.25) return; const d = this.tK; this.tK = 0; const { S } = this.h, c = this.h.cp(), L = c && c.misia && !c.zav && c.ludia && this.h.vezie() ? c.ludia : null; if (!L || !S.run || S.sleduj || S.havaria) { if (this.P) { this.zrus(); this.P = null; } return; }
    if (this.L !== L || !this.P) { this.zrus(); this.L = L; if (L.sp === undefined) L.sp = 60; this.P = L.par || (L.par = { m: nah(MENA), t: this.T - 60, poz: 0, i: -1, em: 0, ryc: 0, vyn: 0, dal: 150 + Math.random() * 120, bol: [] }); this.P.t = Math.min(this.P.t, this.T); }
    const P = this.P, p = c.body[c.i - 1], stoji = S.v === 0 && p && S.stopped === p.st, ticho = this.T - P.t; if (S.start) return; if (this.h.hracSpr()) { if (P.q) { P.q.zrus(); P.q = null; } P.huk = null; }
    if (c.hotovo) { if (!P.kon) { P.kon = 1; this.zrus(); this.pocitaj(c, L); this.povedz(ZAVER.find(([n]) => L.sp >= n)[1]); } return; }
    if (P.huk) { if (this.h.huka()) { const o = P.huk.o; P.huk = null; this.spokoj(o.sp); this.povedz(o.t); } else if (this.T > P.huk.do) { this.povedz(P.huk.o.zle); P.huk = null; this.spokoj(-3); } }
    if (P.q && this.T - P.q.od > 40) { const q = P.q; q.zrus(); q.nie(); } if (!P.poz) { if (L.i !== undefined) { P.poz = 1; this.povedz(`Dobrý deň, tu ${P.m}, dnes som vaším sprievodcom. Nastúpilo ${LUDI(L.vo)}, ideme do stanice ${this.h.meno(c.ciel)}. Keby niečo, ozvem sa.`); } return; }
    if (stoji) this.vStanici(c, p, d); else { P.beg = 0; if (P.prip) { P.prip = null; this.spokoj(-6); this.povedz('Prestupujúcich sme nechali na nástupišti. To ich nepotešilo.'); } this.naTrati(c, L, ticho, d); }
  }
  /** čo sa cestou pokazilo alebo podarilo */
  pocitaj(c, L) { const P = this.P, m = this.h.meska(); let n = m <= 2 ? 3 : m > 5 ? -4 : -1; if ((c.vyn || 0) > P.vyn) n -= 10 * (c.vyn - P.vyn); P.vyn = c.vyn || 0; if ((c.ryc || 0) > P.ryc) n -= 2 * (c.ryc - P.ryc); P.ryc = c.ryc || 0; if (P.slub !== undefined) { const ok = m < P.slub; n += ok ? 8 : -8; P.vysl = ok ? 'Meškanie sme stiahli, ľudia vám tlieskajú.' : 'Sľúbili sme, že to dobehneme, a meškáme ďalej. Ľudia sa hnevajú.'; P.slub = undefined; } void L; this.spokoj(n); }
  vStanici(c, p, dt) {
    const P = this.P, { ces } = this.h, i = c.i - 1; if (P.i !== i) { P.i = i; P.pyt = 0; P.pytP = 0; if (i > 0) { this.pocitaj(c, this.L); if (P.vysl) { this.povedz(P.vysl); P.vysl = ''; } if (P.stoj) { const n = P.stoj.stoj * 1000; P.cak = { o: P.stoj, do: Date.now() + n }; p.od = Math.max(p.od, Date.now() + n); P.stoj = null; this.h.panel(); } } }
    if (P.cak && Date.now() >= P.cak.do) { const o = P.cak.o; P.cak = null; this.spokoj(o.sp); this.povedz(o.t); }
    const B = ces.bezci('ja'); if (P.beg) { P.beg -= dt; if (!B.length || P.beg <= 0) { const ok = !B.length; P.beg = 0; this.spokoj(ok ? 5 : 1); if (ok) { this.L.vo++; this.L.spolu++; } this.povedz(ok ? 'Už je vo vlaku, celý zadýchaný. Ďakuje, že ste počkali.' : 'Nestihol to. Môžeme ísť.'); } return; }
    if (P.prip) { const n = P.prip, pr = prichod(this.h.graf(), n); if (Date.now() > n.naj) { P.prip = null; this.spokoj(1); this.povedz(`Vlak ${n.cislo} ešte nešiel a dlhšie čakať nemôžeme. Odchádzame.`); } else if (Date.now() > pr + 40000) { const k = Math.min(this.L.kap - this.L.vo, 2 + (Math.random() * 12 | 0)); P.prip = null; this.L.vo += k; this.L.spolu += k; this.spokoj(7); this.povedz(`Z vlaku ${n.cislo} prestúpilo ${LUDI(k)}. Ďakujú, že sme počkali, môžeme ísť.`); } return; }
    if (i >= 0 && !P.pytP && !P.q && !p.povol && !P.cak && this.h.klud() && this.h.otazky() && p.od - Date.now() < 30000) { P.pytP = 1; const n = this.h.prestupuju(p.st, p.od); if (n) { this.pytaj(`Vlak ${n.cislo} zo stanice ${n.z} príde o ${hm(n.pr)} a niekoľko ľudí z neho chce prestúpiť k nám. Počkáme na nich?`, ['Počkáme', 'Ideme načas', 'Počkáme na prípoj.', 'Nepočkáme, ideme načas.'], () => { if (S0(this.h, p)) { P.prip = { ...n, naj: Date.now() + 330000 }; this.h.panel(); } }, () => this.spokoj(-4)); return; } }
    if (B.length && !P.pyt && !P.q && !p.povol && this.h.klud() && p.od - Date.now() < 25000) { P.pyt = 1; this.pytaj('Po nástupišti ešte niekto beží a máva na nás. Počkáme naňho?', ['Počkáme', 'Ideme', 'Počkáme naňho.', 'Nepočkáme, ideme načas.'], () => { if (S0(this.h, p)) P.beg = 35; }, () => { ces.nechaj('ja'); this.spokoj(-3); }); }
  }
  naTrati(c, L, ticho, dt) {
    const P = this.P, h = this.h, { S } = h, H = c.hod || {}, em = (H.em || 0) * 2 + (H.trh || 0); if (em > P.em) { const n = em - P.em; P.em = em; this.spokoj(-4 * n); if (ticho > 20 && !P.q) this.povedz(n > 1 ? 'To bolo prudké! Ľudia popadali na seba a po vozni sa kotúľa melón.' : 'Pomalšie s tou brzdou, vo vozni sa vyliala káva.'); return; }
    if (P.cak && S.v > 2) { P.cak = null; this.spokoj(-6); this.povedz('Odišli sme skôr, než som to stihol vybaviť. Nabudúce počkajte, prosím.'); return; }
    if (Math.abs(S.v) < 8) return; P.dal -= dt; if (P.q || P.huk || ticho < 45 || !h.klud() || h.dalej() < 1500) return;
    if (P.vysl) { this.povedz(P.vysl); P.vysl = ''; return; }
    if (P.hl !== P.i && P.i > 0 && P.i % 2 === 0) { P.hl = P.i; this.povedz(L.dnu ? `V poslednej stanici nastúpilo ${LUDI(L.dnu)}, vo vlaku ich je ${L.vo}. Lístky kontrolujem.` : `Vo vlaku je ${LUDI(L.vo)}. Všetko v poriadku.`); return; }
    if (!h.otazky() || P.stoj) return; const m = h.meska(); if (m >= 3 && !P.mes && c.i < c.body.length) { P.mes = 1; this.pytaj(`Meškáme ${m} min a ľudia sa pýtajú, čo bude. Čo im mám povedať?`, ['Povedz pravdu', 'Sľúb, že to dobehneme', 'Povedz im pravdu a ospravedlň sa.', 'Povedz, že to dobehneme.'], () => this.sprav({ sp: 2, t: 'Pochopili to. Horšie je, keď sa nič nedozvedia.' }), () => { P.slub = m; }); return; }
    if (P.dal > 0) return; const V = PROSBY.filter((q) => !P.bol.includes(q)), q = nah(V.length ? V : PROSBY); P.bol.push(q); P.dal = 260 + Math.random() * 200; this.pytaj(q.t, q.T, () => this.sprav(q.a), () => this.sprav(q.b));
  }
  /** veta pri stretnutí so sprievodcom vo vozni */
  oslov() { const P = this.P, L = this.L; if (!P) return ['Dobrý deň, kolega. Vy lístok nepotrebujete.', 'Všetko v poriadku, lístky mám skontrolované.', 'Prejdite, prosím, idem kontrolovať lístky ďalej.'][Math.random() * 3 | 0]; return L.sp >= 75 ? `Vo vlaku je ${LUDI(L.vo)} a všetci sa usmievajú.` : L.sp >= 45 ? `Vo vlaku je ${LUDI(L.vo)}, lístky mám skontrolované.` : 'Ľudia sú dnes nespokojní, skúste jazdiť pokojnejšie a načas.'; }
  html(L) { return L.par ? `<span>${this.h.hracSpr() ? 'Spokojnosť cestujúcich' : `Sprievodca ${L.par.m} · spokojnosť`} <strong>${L.sp} %</strong></span>${L.par.prip ? `<div class="boc"><b>Čakáš na prípoj</b>vlak ${L.par.prip.cislo} príde o ${hm(prichod(this.h.graf(), L.par.prip))}</div>` : ''}` : ''; }
  koniec(c) { const L = c.ludia; return L && L.par ? `<p>Spokojnosť cestujúcich: <b>${L.sp} %</b>. ${this.h.hracSpr() ? '' : `Sprievodca ${L.par.m} ti ďakuje za jazdu.`}</p>` : ''; }
}
const S0 = (h, p) => h.S.v === 0 && h.S.stopped === p.st;
