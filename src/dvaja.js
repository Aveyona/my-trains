// Misia pre dvoch: rušňovodič a sprievodca v jednom vlaku. Udalosť má kroky po poradí, pri každom je jasné, kto ho robí a čo má robiť teraz.
// Dvojicu a pozvánky rieši src/spolocne.js, poradie krokov a odmenu stráži server (includes/dvaja.php). Kroky v kod sú rovnaké ako tam:
// s = sprievodca, S = sprievodca a vlak pritom stojí, r = rušňovodič, R = rušňovodič a vlak pritom stojí v stanici.

/** kroky: [čo robiť teraz, tlačidlo, spôsob]; {V} = číslo vozňa, {P} = počet ľudí. Spôsob sprievodcu: V = v známom vozni, H = vozeň treba nájsť, P = prejsť viac vozňov, Z = posledný vozeň;
    rušňovodiča: T = tlačidlo, R = zastaviť v stanici, U = dokončiť udalosť vlaku (src/udalosti.js, kľúč ud).
    stan = začne sa len pri státí v stanici, jemne = bez prudkého brzdenia */
export const DVAJA = {
  listok: { n: 'Bez lístka a nechce vystúpiť', kod: 'srRS', L: [['Vo vozni {V} sedí cestujúci bez lístka a nechce vystúpiť. Choď za ním a over to.', 'Nahlásiť rušňovodičovi', 'V'], ['Cestujúci vo vozni {V} nemá lístok a nechce vystúpiť. Privolaj hliadku do najbližšej stanice.', 'Privolať hliadku', 'T'], ['Zastav v najbližšej stanici, hliadka čaká na nástupišti.', '', 'R'], ['Vlak stojí. Vo vozni {V} odovzdaj cestujúceho hliadke.', 'Odovzdať hliadke', 'V']], ok: 'Hliadka si cestujúceho prevzala, môžete ísť ďalej.' },
  zachranna: { n: 'Záchranná brzda', ud: 'zachranna', kod: 'Sr', L: [['Niekto zatiahol záchrannú brzdu. Prejdi vozne a nájdi, v ktorom.', 'Vrátiť brzdu na miesto', 'H'], ['Sprievodca vrátil brzdu na miesto. Potvrď to a pokračuj v jazde.', 'Rozumiem, idem ďalej', 'T']], ok: 'Brzda je na svojom mieste, vlak môže ísť.' },
  lekar: { n: 'Cestujúcemu je zle', ud: 'lekar', kod: 'ssr', jemne: 1, L: [['Cestujúcemu vo vozni {V} je zle. Vo vlaku je lekárka, prejdi vozne a nájdi ju.', 'Poprosiť lekárku o pomoc', 'H'], ['Priveď lekárku do vozňa {V}.', 'Lekárka je pri cestujúcom', 'V'], ['Lekárka je pri cestujúcom. Brzdi jemne a zastav v stanici, kde čaká sanitka.', '', 'U']], ok: 'O cestujúceho je postarané.' },
  dieta: { n: 'Stratené dieťa', ud: 'dieta', kod: 'rssr', L: [['V poslednom vozni sedí chlapec úplne sám. Vyhlás v rozhlase, či ho niekto pozná.', 'Vyhlásiť v rozhlase', 'T'], ['Na hlásenie sa ozvala jeho teta. Prejdi vozne a nájdi ju.', 'Teta je tu, ide so mnou', 'H'], ['Priveď tetu k chlapcovi do posledného vozňa.', 'Chlapec je s tetou', 'Z'], ['Chlapec je s tetou. Zastav v stanici, policajtka dá vedieť mame.', '', 'U']], ok: 'Mama už vie, kde syna vyzdvihne.' },
  dvere: { n: 'Dvere sa nezavreli', stan: 1, kod: 'Sr', L: [['Jedny dvere sa nezavreli. Prejdi vozne, nájdi ich a zaisti.', 'Zaistiť dvere', 'H'], ['Dvere sú zaistené, vlak môže ísť.', 'Rozumiem', 'T']], ok: 'Všetky dvere sú zatvorené.' },
  kufor: { n: 'Opustený kufor', kod: 'ssrRS', L: [['Vo vozni {V} leží kufor a nikto pri ňom nie je. Choď sa naň pozrieť.', 'Kufor je tu', 'V'], ['Pýtaj sa na majiteľa v ďalších vozňoch.', 'Nikto sa neprihlásil', 'P'], ['Kufor vo vozni {V} nemá majiteľa. Nahlás to výpravcovi.', 'Nahlásiť výpravcovi', 'T'], ['Zastav v najbližšej stanici a počkaj, výpravca si kufor prevezme.', '', 'R'], ['Vlak stojí. Odovzdaj kufor z vozňa {V}.', 'Odovzdať kufor', 'V']], ok: 'V kufri bola len lyžiarska výstroj. Majiteľ sa už prihlásil.' },
  presne: { n: 'Prípoj', ud: 'presne', kod: 'srr', L: [['Cestujúci prestupujú na prípoj. Prejdi vozne a spočítaj ich.', 'Nahlásiť počet', 'P'], ['Na prípoj prestupuje {P} ľudí. Požiadaj výpravcu, aby prípoj počkal.', 'Požiadať výpravcu', 'T'], ['Príď do stanice čo najskôr, prípoj na vás čaká.', '', 'U']], ok: 'Prípoj počkal a všetci prestúpili.' },
  svetlo: { n: 'Zhaslo svetlo vo vozni', kod: 'srrs', L: [['Vo vozni {V} zhaslo svetlo. Presaď ľudí do vedľajšieho vozňa.', 'Ľudia sú presadení', 'V'], ['Ľudia sú vo vedľajšom vozni. Vypni napájanie vozňov.', 'Vypnúť napájanie', 'T'], ['Napájanie je vypnuté. Zapni ho znova.', 'Zapnúť napájanie', 'T'], ['Pozri sa do vozňa {V}, či už svieti.', 'Svetlo svieti', 'V']], ok: 'Vo vozni sa znova svieti.' },
  vozik: { n: 'Cestujúci na vozíku', stan: 1, kod: 'SSr', L: [['Pri vozni {V} čaká cestujúci na vozíku. Spusti plošinu.', 'Spustiť plošinu', 'V'], ['Cestujúci je na plošine. Zdvihni ju.', 'Zdvihnúť plošinu', 'V'], ['Cestujúci je vo vlaku a plošina je hore. Môžeš ísť.', 'Rozumiem', 'T']], ok: 'Cestujúci sedí na svojom mieste.' },
  macka: { n: 'Mačka na úteku', kod: 'sssr', jemne: 1, L: [['Z prepravky ušla mačka. Prejdi vozne a nájdi ju.', 'Chytiť mačku', 'H'], ['Mačka ušla inam. Hľadaj ju ďalej.', 'Chytiť mačku', 'H'], ['Zase ti ušla, ale už je unavená. Nájdi ju.', 'Chytiť mačku', 'H'], ['Mačka je v prepravke. Ďakujeme, že si nebrzdil prudko.', 'Rozumiem', 'T']], ok: 'Mačka pradie u svojej majiteľky.' },
};

export class Dvaja {
  /** h = { S, spol, udal, volby, vagon, vlak, online(), toast, esc, snd, ohlas(text), cp() = misia vodiča, bezUd(k) = udalosť k v tejto obtiažnosti nie je } */
  constructor(h) { this.h = h; this.t = 0; this.tT = -1e9; this.dal = 90 + Math.random() * 90; this.v = 0; }
  get d() { const d = this.h.spol.d; return d && d.rola === 'sprievodca' ? d : null; }
  get ud() { const d = this.d; return d && d.ud && DVAJA[d.ud.k] ? d.ud : null; }
  /** čísla vozňov, v ktorých sú sedadlá */
  vozne() { return this.h.vlak.voz.map((v, i) => (v.seats && v.seats.length ? i + 1 : 0)).filter(Boolean); }
  /** vozeň kroku i */
  kam(u, i) { const L = this.vozne(), sp = DVAJA[u.k].L[i][2]; if (!L.length) return 0; return sp === 'Z' ? L[L.length - 1] : sp === 'H' ? L[(u.seed + 1 + i) % L.length] : L[u.seed % L.length]; }
  text(u, i) { const L = this.vozne(); return DVAJA[u.k].L[i][0].replace('{V}', L.length ? L[u.seed % L.length] : 1).replace('{P}', 4 + u.seed % 9); }
  moj(u) { return (DVAJA[u.k].kod[u.i].toLowerCase() === 'r') === !!this.d.vediem; }
  async posli(b) { if (this.ide) return; this.ide = 1; const u = this.ud; try { await this.h.spol.volaj({ ...b, ...(u ? { id: u.id } : {}) }); } finally { this.ide = 0; } this.zmena(); }
  hotovo(u) { const [, tl, sp] = DVAJA[u.k].L[u.i]; if (sp === 'T' && u.k === 'dieta') this.h.ohlas('V poslednom vozni čaká malý chlapec. Kto ho pozná, nech príde za ním.'); else if (tl) this.h.snd.beep(990, 0.12); return this.posli({ akcia: 'dvkrok', i: u.i }); }
  /** nová udalosť, ďalší krok alebo koniec udalosti */
  zmena() {
    const u = this.ud, p = this.p, h = this.h, k = u ? u.id + ':' + u.i : ''; if ((p ? p.id + ':' + p.i : '') === k) return; this.p = u && { ...u, hot: this.d.hot }; this.pres = new Set(); this.vzdal = 0;
    if (!u) { if (this.d) { h.snd.beep(990, 0.25); h.toast(this.d.hot > p.hot ? `<b>${DVAJA[p.k].n}:</b> ${DVAJA[p.k].ok}` : `<b>${DVAJA[p.k].n}:</b> udalosť sa skončila bez vyriešenia.`, this.d.hot > p.hot ? 'ok' : 'bad'); } return; }
    if (!p || p.id !== u.id) { h.snd.beep(1040, 0.18); h.toast(`<b>${DVAJA[u.k].n}</b><br>Riešite to spolu.`); } if (this.moj(u)) h.snd.radio(0.6); /* text je v paneli, vysielačka by ho na mobile zakryla */
  }
  /** smie vlak ísť? pri krokoch S vlak stojí a čaká na sprievodcu */
  get stoj() { const u = this.ud; return !!u && DVAJA[u.k].kod[u.i] === 'S'; }
  /** čo má teraz robiť sprievodca, pre jeho panel: { teraz, volby } alebo null */
  sprievodca() {
    const u = this.ud; if (!u || this.d.vediem) return null; const D = DVAJA[u.k]; if (!this.moj(u)) return { n: D.n, teraz: 'Udalosť teraz rieši rušňovodič, ty pokračuj v práci.', volby: [] };
    const [, tl, sp] = D.L[u.i], V = this.h.vlak, L = this.vozne(), cis = this.kam(u, u.i), tu = V.car, f = () => this.hotovo(u); let teraz = this.text(u, u.i), ok;
    if (sp === 'P') { if (tu) this.pres.add(tu); const n = Math.min(3, L.length || 1), m = Math.min(n, this.pres.size); teraz += ` Vozne: ${m} z ${n}.`; ok = m >= n || !L.length; } else { ok = !L.length || tu === cis; teraz += ok ? '' : ` Teraz si ${tu ? 'vo vozni ' + tu : 'mimo vozňov'}.`; }
    if (D.kod[u.i] === 'S' && Math.abs(this.h.S.v) > 0.1) { ok = false; teraz = 'Počkaj, kým vlak zastaví. ' + teraz; } return { n: D.n, moj: 1, teraz, volby: ok ? [{ t: tl, main: 1, f }] : [] };
  }
  /** sprievodca dá serveru vedieť, že je vo vlaku a koľko lístkov má */
  listky(n) { this.n = n; if (n % 5 === 0) this.tu(); }
  tu() { const d = this.d; if (!d || d.vediem || this.h.S.sleduj !== d.s) return; this.tT = performance.now(); this.h.spol.volaj({ akcia: 'dvlis', n: this.n || 0 }); }
  /** vodič: panel, stráženie a začiatok udalosti */
  krok(dt) {
    if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; const { S, volby, udal } = this.h, d = this.d; this.zmena(); if (d && !d.vediem && S.sleduj === d.s && !(performance.now() - this.tT < 30000)) this.tu(); if (!d || !d.vediem || !S.run || S.sleduj) { if (volby.je('udalost')) volby.ukaz('udalost', null); return; }
    const u = this.ud, v = Math.abs(S.v), bv = this.v; this.v = v; if (!u) { if (volby.je('udalost')) volby.ukaz('udalost', null); return this.zacni(d, v, T); }
    const D = DVAJA[u.k], [, tl, sp] = D.L[u.i], moj = this.moj(u); if (this.stoj && v > 0.6 && !u.zle && this.stalo) { u.zle = 1; this.h.toast('Sprievodca ešte neskončil, <b>zastav</b>!', 'bad'); this.posli({ akcia: 'dvchyba' }); } this.stalo = this.stoj && (this.stalo || v < 0.1);
    if (D.jemne && v > 2 && !u.zle && (S.emerg || (bv - v) / T > 1.15)) { u.zle = 1; this.h.toast('Brzdil si príliš prudko, odmena za túto udalosť bude nižšia.', 'bad'); this.posli({ akcia: 'dvchyba' }); }
    if (moj && sp === 'R' && v < 0.05 && S.stopped >= 0) this.hotovo(u); if (moj && sp === 'U' && !udal.bezi) { if (udal.vys && udal.vys.trieda === 'zle' && !u.zle) { u.zle = 1; this.posli({ akcia: 'dvchyba' }).then(() => this.hotovo(u)); } else this.hotovo(u); }
    volby.ukaz('udalost', { nadpis: D.n, pod: 'so sprievodcom', text: `<b>Teraz:</b> ${moj ? this.text(u, u.i) : this.stoj ? (v > 0.1 ? 'Zastav a počkaj na sprievodcu.' : 'Stoj a počkaj na hlásenie sprievodcu.') : 'Rieši to sprievodca, pokračuj v jazde' + (D.jemne ? ' a nebrzdi prudko.' : '.')}`, volby: moj && tl ? [{ t: tl, main: 1, f: () => this.hotovo(u) }] : [] });
  }
  zacni(d, v, T) {
    const { S, udal, vlak } = this.h, cp = this.h.cp(); if (!cp || cp.hotovo || this.ide || d.hist.length >= 2 || !d.tu) return;
    if (udal.bezi) { const k = Object.keys(DVAJA).find((q) => DVAJA[q].ud === (udal.u.k === 'infarkt' ? 'lekar' : udal.u.k)); if (k && !d.hist.includes(k) && udal.u.faza !== 'ponuka' && this.skus !== udal.u) { this.skus = udal.u; this.posli({ akcia: 'dvudal', typ: k }); } return; }
    if ((this.caka = (this.caka || 0) + T) < this.dal) return; const stan = S.stopped >= 0 && v < 0.05, idem = v > 6, L = Object.keys(DVAJA).filter((k) => { const D = DVAJA[k]; return !d.hist.includes(k) && (D.stan ? stan : idem) && !(D.ud && this.h.bezUd(D.ud)); }); if (!L.length || !(vlak.voz.length || vlak.vezie)) return;
    const k = L[Math.random() * L.length | 0]; if (DVAJA[k].ud && !udal.vyvolaj(DVAJA[k].ud)) { this.caka = this.dal - 12; return; } if (DVAJA[k].ud && udal.u && udal.u.faza === 'ponuka') udal.volba(0); this.skus = udal.u; this.caka = 0; this.dal = 200 + Math.random() * 200; this.posli({ akcia: 'dvudal', typ: k });
  }
}
