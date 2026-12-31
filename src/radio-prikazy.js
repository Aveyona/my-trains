// Príkazy vysielačky. Každý má kedy(c) = má teraz zmysel, text(c) = čo povie rušňovodič, odp(c) = odpoveď podľa skutočného stavu (radio-stav.js).
// Podľa predpisu ŽSR Z 1: v hovore musí byť jasné, kto rozkaz dáva a kto ho prijíma, dopravné rozkazy sú krátke a prijatý rozkaz sa opakuje.
// Presné vety v predpise verejne nie sú, preto je znenie viet odhad.
export const V = (c) => 'vlak ' + c.vlak;
export const vyp = (c) => (c.kto ? c.kto : 'výpravca ' + c.stanica);
const vel = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const hm = (ms) => new Date(ms).toLocaleTimeString('sk-SK', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Bratislava' });
export const min = (n) => n + (n === 1 ? ' minútu' : n < 5 ? ' minúty' : ' minút');
export const vzd = (d) => (d < 950 ? Math.max(50, Math.round(d / 50) * 50) + ' m' : (d / 1000).toFixed(1).replace('.', ',').replace(',0', '') + ' km');
const volam = (c, t) => `${vel(vyp(c))}, ${V(c)}, ${t}`;
const tu = (c, t) => `${vel(V(c))}, ${t}`;
const CERVENA = 2500, VOLNO_CUV = 60, CUV = 500;
const stoj = (c) => !!(c.nav && c.nav.stav === 'stoj' && c.nav.d < CERVENA);
const predOdchodom = (c) => !!(c.cp && c.cp.tu && !c.cp.povol && !c.cp.hotovo);
const jazda = (c) => c.bezi && !c.havaria && !c.priprava;

/** prečo vlak nemôže ísť; { t: dôvod, min: odhad minút alebo 0 } */
export function dovod(c) {
  if (c.pred && c.pred.vrak) return { t: `pred vami je nehoda, ${vzd(c.pred.d)}`, min: c.hav ? c.hav.min : 0 };
  if (c.cp && c.cp.blok) return { t: `cestu má postavenú ${c.cp.blok}`, min: c.nav ? c.nav.kedy : 0 };
  if (c.nav && c.nav.stav === 'stoj' && c.nav.pre) return { t: `oproti ide ${c.nav.pre}, budete križovať`, min: c.nav.kedy };
  if (predOdchodom(c) && c.cp.caka) return { t: c.cp.caka === 'havária na trati' ? 'na trati je nehoda' : `cestu má ${c.cp.caka}`, min: 0 };
  if (predOdchodom(c) && c.cp.praca) return { t: 'ešte sa nakladá alebo vykladá', min: 0 };
  if (predOdchodom(c)) return c.cp.odchod > c.now ? { t: `odchod máte o ${hm(c.cp.odchod)}`, min: Math.ceil((c.cp.odchod - c.now) / 60000) } : { t: 'práve vám staviam vlakovú cestu', min: 1 };
  if (c.pred && c.pred.d < 5000 && !c.pred.oproti) return { t: `pred vami ${c.pred.v < 1 ? 'stojí' : 'ide'} ${c.pred.cislo}, ${vzd(c.pred.d)}`, min: 0 };
  if (c.hav) return { t: 'na trati je nehoda', min: c.hav.min };
  return { t: 'úsek pred vami ešte nie je voľný', min: 0 };
}

/** n = názov v ponuke, robi = čo hra vykoná po odpovedi, opak = čo rušňovodič zopakuje */
export const PRIKAZY = [
  { id: 'odchod', n: 'Pripravený na odchod', kedy: (c) => jazda(c) && predOdchodom(c), text: (c) => volam(c, `v stanici ${c.stanica} pripravený na odchod.`),
    odp: (c) => { const d = dovod(c); return d.t.startsWith('odchod máte') ? { t: tu(c, `rozumiem. ${vel(d.t)}, vyčkajte na návestidlo.`), opak: 'Rozumiem, čakám na návestidlo.' } : { t: tu(c, `čakajte, ${d.t}.${d.min ? ` Odhadujem ${min(d.min)}.` : ''}`), opak: `Rozumiem, čakám.` }; } },
  { id: 'skor', n: 'Požiadať o skorší odchod', kedy: (c) => jazda(c) && predOdchodom(c) && c.cp.odchod - c.now > 45000 && !c.cp.zav, text: (c) => volam(c, `žiadam o skorší odchod zo stanice ${c.stanica}.`),
    odp: (c) => { const d = dovod(c); return c.cp.ludia || c.cp.gvd ? { t: tu(c, `skôr nie. ${c.cp.ludia ? 'Cestujúci majú v poriadku' : 'V grafikone máte'} odchod o ${hm(c.cp.odchod)}.`) } : !d.t.startsWith('odchod máte') ? { t: tu(c, `teraz nie, ${d.t}.`) } : { t: tu(c, 'trať je voľná, pustím vás skôr. Vyčkajte na návestidlo.'), opak: 'Rozumiem, čakám na návestidlo.', robi: 'skor' }; } },
  { id: 'cervena', n: 'Prečo mám červenú?', kedy: (c) => jazda(c) && stoj(c) && !predOdchodom(c), text: (c) => volam(c, `${c.stoji ? 'stojím' : 'idem'} pred návestidlom Stoj. Prečo a ako dlho?`),
    odp: (c) => { const d = dovod(c); return { t: tu(c, `${d.t}. ${d.min ? `Odhadujem ${min(d.min)}.` : 'Čas zatiaľ neviem.'} Návestidlo bez rozkazu neprechádzajte.`), opak: 'Rozumiem, neprechádzam.' }; } },
  { id: 'vchod', n: 'Vchod do stanice', kedy: (c) => jazda(c) && !c.stoji && !!c.dalsia && c.dalsia.d < 6000 && !c.dalsia.zast, text: (c) => `Výpravca ${c.dalsia.meno}, ${V(c)}, blížim sa k vám, ${vzd(c.dalsia.d)}. Aký mám vchod?`,
    odp: (c) => (stoj(c) ? { t: tu(c, `vchod zatiaľ nemáte, ${dovod(c).t}. Zastavte pred návestidlom.`), opak: 'Rozumiem, zastavím pred návestidlom.' } : { t: tu(c, `vchod máte dovolený${c.kolaj ? ` na ${c.vedlajsia ? 'vedľajšiu' : 'hlavnú'} koľaj` : ''}.${c.cp && c.cp.stoj && c.cp.stoj.meno === c.dalsia.meno ? (c.cp.stoj.zast ? ' Zastavujete.' : ' Prechádzate bez zastavenia.') : ''}`), opak: 'Rozumiem.' }) },
  { id: 'predomnou', n: 'Čo ide predo mnou?', kedy: (c) => jazda(c) && !c.posun, text: (c) => volam(c, 'aká je situácia na trati predo mnou?'),
    odp: (c) => ({ t: tu(c, c.pred ? `${c.pred.vrak ? 'pred vami je nehoda' : (c.pred.oproti ? 'oproti ide ' : 'pred vami ' + (c.pred.v < 1 ? 'stojí ' : 'ide ')) + c.pred.cislo}, ${vzd(c.pred.d)}.${c.pred.vrak || c.pred.oproti ? ' Buďte pripravení zastaviť.' : c.pred.v >= 1 ? ` Rýchlosť ${Math.round(c.pred.v / 5) * 5} km/h.` : ''}` : c.hav ? `v okolí je nehoda, ${vzd(c.hav.d)} od vás.` : 'trať máte podľa mojich údajov voľnú.') }) },
  { id: 'meskanie', n: 'Ohlásiť meškanie', kedy: (c) => jazda(c) && !!c.cp && !c.cp.zav && !c.cp.hotovo && c.cp.meska >= 1, text: (c) => volam(c, `hlásim meškanie ${min(c.cp.meska)}.`),
    odp: (c) => ({ t: tu(c, `rozumiem, meškanie ${min(c.cp.meska)}. ${c.cp.meska >= 10 ? 'Upravím križovania a prípojom dám vedieť.' : c.cp.ludia ? 'Prípojom dám vedieť.' : 'Zapisujem.'}`) }) },
  { id: 'kamene', n: 'Privolať servis trate', kedy: (c) => jazda(c) && !!c.kam, text: (c) => volam(c, `na koľaji pri Letanovciach ležia kamene, ${c.stoji ? 'stojím pred nimi' : 'zastavujem'}. Žiadam servis trate.`),
    odp: (c) => (c.kam.moze ? { t: tu(c, 'rozumiem, posielam servis trate. Zostaňte stáť.'), opak: 'Rozumiem, stojím.', robi: 'kamene' } : c.kam.faza !== 'cesta' ? { t: tu(c, 'servis trate o kameňoch vie. Zostaňte stáť, kým trať neuvoľní.') } : { t: tu(c, `rozumiem. Zastavte pred kameňmi, ležia o ${vzd(c.kam.d)}, a ohláste sa znova.`), opak: 'Rozumiem, zastavím.' }) },
  { id: 'porucha', n: 'Ohlásiť poruchu', kedy: (c) => c.bezi && !c.havaria && !!(c.por || c.zan), text: (c) => volam(c, c.por ? `mám poruchu: ${c.por.toLowerCase()}.` : `mám poruchu vozidla, ${c.stoji ? 'stojím na trati' : 'zastavujem'}.`),
    odp: (c) => (c.por ? { t: tu(c, `rozumiem. ${c.krok ? c.krok + ' a hláste výsledok.' : 'Hláste, keď bude hotovo.'}`), opak: 'Rozumiem, ohlásim sa.' } : c.zan.stav === 'ide' && c.stoji ? { t: tu(c, 'rozumiem, posielam servis. Zostaňte stáť.'), opak: 'Rozumiem, stojím.', robi: 'servis' } : c.zan.stav === 'ide' ? { t: tu(c, 'rozumiem. Zastavte na vhodnom mieste a ohláste sa znova, pošlem servis.'), opak: 'Rozumiem, zastavím.' } : { t: tu(c, c.zan.stav === 'nejde' ? 'servis hlási, že oprava na trati nejde. Môžete žiadať pomocný rušeň.' : 'o poruche vieme, pomoc je na ceste. Zostaňte stáť.') }) },
  { id: 'rusen', n: 'Žiadať pomocný rušeň', kedy: (c) => c.bezi && !c.havaria && c.stoji && !!c.zan && /^(ide|nejde)$/.test(c.zan.stav), text: (c) => volam(c, 'nemôžem pokračovať, žiadam pomocný rušeň.'),
    odp: (c) => ({ t: tu(c, 'pomocný rušeň vás odtiahne do depa a jazda sa skončí. Potvrdzujete?'), pytaj: ['Potvrdiť odtiahnutie', 'Ešte nie', 'Potvrdzujem, stojím a čakám.', 'Zatiaľ nie, skúsim to opraviť.'], robi: 'odtah' }) },
  { id: 'nehoda', n: 'Ohlásiť nehodu na trati', kedy: (c) => jazda(c) && !!((c.pred && c.pred.vrak) || (c.hav && c.hav.d < 2500)), text: (c) => volam(c, `hlásim nehodu na trati pri stanici ${c.stanica}.`),
    odp: (c) => ({ t: tu(c, `rozumiem, záchranári o nej vedia. Zastavte a nepokračujte.${c.hav ? ` Trať má byť voľná o ${min(c.hav.min)}.` : ''}`), opak: 'Rozumiem, stojím.' }) },
  { id: 'zver', n: 'Zver pri trati', kedy: (c) => jazda(c) && !c.vStanici, text: (c) => volam(c, `hlásim zver pri trati pri stanici ${c.stanica}.`),
    odp: (c) => ({ t: tu(c, c.zver ? 'rozumiem. Spomaľte a trúbte, upozorním ostatné vlaky.' : 'rozumiem, upozorním ostatné vlaky v okolí.'), opak: c.zver ? 'Rozumiem, idem opatrne.' : '', robi: 'zver' }) },
  { id: 'prekazka', n: 'Prekážka na trati', kedy: (c) => jazda(c) && !c.vStanici && !(c.pred && c.pred.vrak), text: (c) => volam(c, `hlásim prekážku na trati pri stanici ${c.stanica}.`),
    odp: (c) => ({ t: tu(c, `rozumiem. ${c.stoji ? 'Zostaňte stáť, kým nebude trať voľná.' : 'Zastavte pred ňou, ak to stihnete.'} Upozorním ostatné vlaky.`), opak: c.stoji ? 'Rozumiem, stojím.' : 'Rozumiem, brzdím.', robi: 'prekazka' }) },
  { id: 'cuvanie', n: 'Požiadať o cúvanie', kedy: (c) => jazda(c) && c.stoji && !c.posun && !(c.cp && c.cp.zav), text: (c) => volam(c, 'žiadam o povolenie cúvať.'),
    odp: (c) => { const z = c.za || { d: 0, co: '' }, m = Math.min(CUV, Math.floor((z.d - VOLNO_CUV) / 50) * 50); return m < 50 ? { t: tu(c, `cúvať nemôžete, za vami ${z.co === 'koniec koľaje' ? 'je koniec koľaje' : z.co ? 'stojí alebo ide ' + z.co : 'nie je voľno'}.`), opak: 'Rozumiem, necúvam.' } : { t: tu(c, `cúvanie dovolené, najviac ${m} m, rýchlosťou do 20 km/h. Potom zastavte.`), opak: `Rozumiem, cúvam najviac ${m} m.`, robi: 'cuvanie', m }; } },
  { id: 'posun', n: 'Požiadať o posun', kedy: (c) => jazda(c) && c.plne && c.stoji && !!c.vStanici && !c.cp && !c.posun, text: (c) => volam(c, `žiadam o posun v stanici ${c.stanica}.`),
    odp: (c) => (c.vozne ? { t: tu(c, 'posun dovolím, keď odpojíte svoje vozne.'), opak: 'Rozumiem.' } : { t: tu(c, 'posun dovolený. Riaďte sa pokynmi posunovača.'), opak: 'Rozumiem, posun dovolený.', robi: 'posun' }) },
  { id: 'skuska', n: 'Skúška spojenia', kedy: (c) => c.bezi, text: (c) => volam(c, 'skúška spojenia. Ako ma počujete?'), odp: (c) => ({ t: tu(c, 'počujem vás dobre.') }) },
];
export const ponuka = (c) => PRIKAZY.filter((p) => { try { return p.kedy(c); } catch (e) { return false; } });
