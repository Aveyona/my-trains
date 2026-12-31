// Rozhovory policajta: kontrola človeka (hráč je policajt) a čo na to kontrolovaný hráč. Len texty a voľby, na server nesiaha: o pokutách, sumách aj preukaze rozhoduje server a volá ho src/policia.js.
// Za človeka, ktorého riadi počítač, sa odpovie samo. Skutočnému hráčovi sa vety do úst nevkladajú, policajt vidí len zistenie a hráč odpovie u seba (kontrolovany).
export const suma = (n) => Math.round(n).toLocaleString('sk') + ' €'; // ako v src/misie.js, ten však ťahá modely a v Node sa nedá skúšať

/** dôvody pokuty: [voľba, veta policajta] */
export const DOVODY = {
  rychlo: ['Prekročená rýchlosť', 'Váš vlak prekročil povolenú rýchlosť.'], stoj: ['Návestidlo Stoj', 'Váš vlak prešiel návestidlo Stoj.'], listok: ['Jazda bez lístka', 'Cestujete bez platného lístka.'],
  vyrusovanie: ['Vyrušovanie', 'Vyrušujete ostatných cestujúcich.'], kolaje: ['Pohyb po koľajisku', 'Pohybovali ste sa v koľajisku, kde to nie je dovolené.'], doklad: ['Nepreukázanie sa', 'Nepreukázali ste sa dokladom.'], pasovanie: ['Pašovanie', 'Prevážate tovar, ktorý ste nepriznali.'], iny: ['Iný dôvod', 'Porušili ste predpis.'],
};
const KTORE = { cestujuci: ['listok', 'vyrusovanie', 'kolaje', 'doklad', 'pasovanie', 'iny'], vodic: ['rychlo', 'stoj', 'doklad', 'iny'], sprievodca: ['vyrusovanie', 'doklad', 'iny'], peso: ['kolaje', 'vyrusovanie', 'doklad', 'pasovanie', 'iny'] };
const CO = { cestujuci: ['cestovný lístok', 'Lístok'], vodic: ['preukaz rušňovodiča', 'Preukaz'], sprievodca: ['služobný preukaz', 'Preukaz'], peso: ['doklad', 'Doklad'] };
const POD = { cestujuci: 'kontrola cestujúceho', vodic: 'kontrola rušňovodiča', sprievodca: 'kontrola sprievodcu', peso: 'kontrola na trati' };

/** povahy ľudí, ktorých riadi počítač */
const LUDIA = {
  slusny: { ma: 'Dobrý deň. Nech sa páči, tu je.', nema: 'Dobrý deň. Je mi to nepríjemné, ale nemám ho.', preco: ['Vlak už odchádzal a pri pokladni bol rad. Chcel som ho kúpiť vo vlaku.', 'Pri pokladni bol rad a vlak už odchádzal. Chcela som ho kúpiť vo vlaku.'], doklad: 'Ostal doma v druhej bunde. Môžem vám povedať svoje údaje.', pochvala: 'Ďakujem, aj vám pokojnú službu.', napomen: 'Ďakujem za pochopenie, už sa to nestane.', pokuta: 'Rozumiem, je to moja chyba. Zaplatím.', oddelenie: 'Dobre, pôjdem s vami.', preukaz: 'Chápem. Tu je preukaz.', prisne: 'Prosím vás, netreba kričať.' },
  vystraseny: { ma: 'Polícia? Stalo sa niečo? Tu je, prosím.', nema: 'Ja… asi ho nenájdem. Pred chvíľou bol vo vrecku.', preco: ['Prehľadal som všetky vrecká aj batoh. Asi mi vypadol na nástupišti.', 'Prehľadala som všetky vrecká aj batoh. Asi mi vypadol na nástupišti.'], doklad: 'Ráno ešte bol v taške, určite! Musel mi niekde vypadnúť.', pochvala: 'Uf, ďakujem. Už bolo zle.', napomen: 'Ďakujem, nabudúce si dám väčší pozor.', pokuta: 'Dobre, zaplatím. Hlavne nech to je vybavené.', oddelenie: 'Na oddelenie? Dobre, len si zoberiem batožinu.', preukaz: 'To je pre mňa zlá správa. Nech sa páči.' },
  drzy: { ma: 'Zase kontrola? Tu máte.', nema: 'Nemám. A čo s tým spravíte?', preco: ['Lebo je drahý. A vlak by išiel aj bezo mňa.', 'Lebo je drahý. A vlak by išiel aj bezo mňa.'], doklad: 'Lebo ho so sebou nenosím. Všetci ma tu poznajú.', pochvala: 'No vidíte. Dovidenia.', napomen: 'Hm. Dobre, beriem na vedomie.', pokuta: 'S tým nesúhlasím!', oddelenie: 'To myslíte vážne? No dobre, idem.', preukaz: 'Budem sa sťažovať. Tu ho máte.', prisne: 'Pokojnejšie, prosím. Počujem dobre.' },
};
export const POVAHY = Object.keys(LUDIA);

/** po otázke na dôvod: kľúč dôvodu a vlastný text, null = späť */
async function dovod(R, o, navrh) {
  const K = KTORE[o.kto] || KTORE.peso, L = [...K].sort((a, b) => (b === navrh) - (a === navrh)), i = await R.pytaj('Aký je dôvod?', [...L.map((k) => ({ t: DOVODY[k][0], main: k === navrh, ticho: 1 })), { t: 'Späť', ticho: 1 }], { opis: 1 }); if (i === L.length) return null;
  if (L[i] !== 'iny' || !o.napis) return [L[i], '']; const t = String(await o.napis() || '').replace(/\s+/g, ' ').trim().slice(0, 60); return t ? ['iny', t] : null;
}

/**
 * Hráč je policajt. o = { kto: 'cestujuci' | 'vodic' | 'sprievodca' | 'peso', meno, hrac: 1 = skutočný hráč, zena, povaha: 'slusny' | 'vystraseny' | 'drzy', ma: 1 = lístok alebo preukaz je v poriadku,
 *   pr: { co: 'rychlo' | 'stoj', nad } = priestupok zo záznamu vlaku, zistenie = veta zo servera, smie: { napomen, pokuta: [sumy v €], preukaz, oddelenie }, napis() → Promise<text> vlastného dôvodu }
 * Vráti { co: 'ok' | 'napomen' | 'pokuta' | 'preukaz' | 'oddelenie', dovod, text, eur } alebo null, keď kontrola skončila bez rozhodnutia.
 */
export function policajt(rec, o) {
  const C = CO[o.kto] || CO.peso, N = o.hrac ? null : LUDIA[o.povaha] || LUDIA.slusny, smie = o.smie || {}, vina = o.pr ? o.pr.co : o.ma ? '' : o.kto === 'cestujuci' ? 'listok' : 'doklad', von = { t: 'Ukončiť kontrolu', ticho: 1 };
  return rec.zacni({ meno: o.meno, pod: POD[o.kto] || POD.peso }, async (R) => {
    const ziadost = [`Dobrý deň, polícia. Ukážte mi, prosím, ${C[0]}.`, `Polícia. ${C[1]}, a hneď!`], a = await R.pytaj('Ako kontrolu začneš?', [{ t: ziadost[0], main: 1 }, ziadost[1], von], { opis: 1 }); if (a === 2) return null;
    let veta, opis = 0, pozn = ''; const zaznam = o.pr ? `Záznam vlaku: ${DOVODY[o.pr.co][0].toLowerCase()}${o.pr.co === 'rychlo' && o.pr.nad ? ` o ${o.pr.nad} km/h` : ''}.` : '';
    if (N) { veta = `${a === 1 && N.prisne ? N.prisne + ' ' : ''}${o.ma ? N.ma : N.nema}`; pozn = zaznam; } else { opis = 1; veta = o.zistenie || `${C[1]} ${o.ma ? 'je v poriadku' : 'chýba alebo neplatí'}.${zaznam ? ' ' + zaznam : ''}`; }
    let pytal = !N || !vina; for (;;) {
      const V = [], daj = (co, t, main) => V.push({ co, t, main, ticho: !N }); if (!vina) daj('ok', 'Všetko je v poriadku, šťastnú cestu.', 1); if (!pytal) daj('preco', o.pr ? 'Ako sa to stalo?' : `Prečo nemáte ${C[0]}?`, 1);
      if (smie.napomen && (vina || o.hrac)) daj('napomen', 'Tentoraz vás len napomeniem.', pytal && vina); if (smie.pokuta && smie.pokuta.length) V.push({ co: 'pokuta', t: 'Dať pokutu', ticho: 1 }); if (smie.oddelenie && (vina || o.hrac)) V.push({ co: 'oddelenie', t: 'Odviesť na oddelenie', ticho: 1 }); if (smie.preukaz && o.kto === 'vodic') V.push({ co: 'preukaz', t: 'Odobrať preukaz', ticho: 1 });
      const co = [...V, von][await R.pytaj(veta, [...V, von], { opis, pozn })].co; if (!co) return null; opis = o.hrac ? 1 : 0;
      if (co === 'preco') { pytal = true; veta = o.pr ? (o.povaha === 'drzy' ? 'Meškali sme. To mám stáť v poli?' : 'Bola to chvíľa nepozornosti. Mrzí ma to.') : o.kto === 'cestujuci' ? N.preco[o.zena ? 1 : 0] : N.doklad; continue; }
      let D = ['', ''], eur = 0; if (co !== 'ok' && co !== 'napomen') { D = await dovod(R, o, vina); if (!D) { veta = N ? 'Tak ako ste sa rozhodli?' : 'Ako rozhodneš?'; continue; } } else D = [co === 'napomen' ? vina || 'iny' : '', ''];
      const vysl = () => ({ co, dovod: D[0], text: D[1], eur });
      if (co === 'pokuta') { const S = smie.pokuta, i = S.length > 1 ? await R.pytaj('Aká vysoká bude pokuta?', [...S.map((x) => ({ t: suma(x), ticho: 1 })), { t: 'Späť', ticho: 1 }], { opis: 1 }) : 0; if (i === S.length) { veta = N ? 'Tak ako ste sa rozhodli?' : 'Ako rozhodneš?'; continue; } eur = S[i]; }
      if (!N) return vysl(); const nevinny = co !== 'ok' && !vina; if (co !== 'ok' && co !== 'napomen') R.povedal(`${D[1] ? `Dôvod: ${D[1]}.` : DOVODY[D[0]][1]} ${co === 'pokuta' ? `Pokuta je ${suma(eur)}.` : co === 'oddelenie' ? 'Pôjdete so mnou na oddelenie.' : 'Odoberám vám preukaz.'}`);
      if (co === 'pokuta' && (nevinny || o.povaha === 'drzy')) {
        const i = await R.pytaj(nevinny ? (/listok|doklad/.test(D[0]) ? `Prečo? Veď ${C[0]} mám v poriadku! Budem namietať.` : 'To nie je pravda! Budem namietať.') : N.pokuta, [{ t: 'Na pokute trvám. Namietať môžete.', main: vina }, ...(smie.napomen ? [{ t: 'Dobre, ostane pri napomenutí.', main: nevinny }] : [])]); if (i) return { co: 'napomen', dovod: D[0], text: D[1], eur: 0 };
        await R.pytaj(nevinny ? 'Tak to si ešte vysvetlíme.' : 'No dobre, zaplatím. Ale nepáči sa mi to.', [{ t: 'Dovidenia.', main: 1 }]); return vysl();
      }
      await R.pytaj(co === 'ok' ? N.pochvala : N[co], [{ t: co === 'oddelenie' ? 'Poďme.' : 'Dovidenia.', main: 1 }]); return vysl();
    }
  });
}

/**
 * Hráča kontroluje iný hráč, policajt. o = { meno = policajt, co: 'pokuta' | 'preukaz' | 'oddelenie', dovod, text, eur, cas = koľko sekúnd sa čaká na odpoveď (0 = bez obmedzenia), namietat = námietka je možná, dokedy = text, napríklad „24 hodín“ }
 * Vráti { co: 'zaplatim' | 'namietam' | 'idem' | 'nejdem' }; bez odpovede pri oddelení nejdem, inak null. Čas beží v hre, nie v rozhovore: src/policia.js volá krok(dt) vráteného objektu.
 */
export function kontrolovany(rec, o) {
  const D = DOVODY[o.dovod] || DOVODY.iny, odd = o.co === 'oddelenie', preco = o.text ? `${o.text.replace(/[.!?\s]+$/, '')}.` : D[1], nam = o.namietat !== 0, vys = odd ? 'Pôjdete so mnou na policajné oddelenie.' : o.co === 'preukaz' ? 'Odoberám vám preukaz rušňovodiča.' : `Dostávate pokutu ${suma(o.eur)}.`;
  let t = o.cas || 0, vyprsal = 0;
  const slub = rec.zacni({ meno: `Policajt ${o.meno}`, pod: t ? `odpovedz do ${Math.round(t)} sekúnd` : '' }, async (R) => {
    let veta = `Dobrý deň, polícia. ${preco} ${vys}`, pytal = 0; for (;;) {
      const V = []; if (odd) V.push({ co: 'idem', t: 'Dobre, idem s vami.', main: 1 }); else V.push({ co: 'zaplatim', t: o.co === 'preukaz' ? 'Beriem na vedomie.' : 'Rozumiem, zaplatím.', main: 1 }); if (!pytal) V.push({ co: 'co', t: odd ? 'Čo bude na oddelení?' : nam ? 'Čo ak nesúhlasím?' : 'Môžem s tým niečo robiť?' }); if (odd) V.push({ co: 'nejdem', t: 'Nikam nejdem.' }); else if (nam) V.push({ co: 'namietam', t: 'Nesúhlasím, namietam.' });
      const co = V[await R.pytaj(veta, V)].co; if (co !== 'co') return { co }; pytal = 1;
      veta = odd ? 'Spíšeme, čo sa stalo, a rozhodne sa, čo ďalej. Ak odmietnete ísť, zapíšem to.' : nam ? `Môžete podať námietku${o.dokedy ? `, máte na to ${o.dokedy}` : ''}. Moje rozhodnutie potom niekto preverí.` : 'Rozhodnutie už platí a námietka sa proti nemu podať nedá.';
    }
  }).then((r) => r || (odd && vyprsal ? { co: 'nejdem' } : null)), moj = rec.cislo;
  return { slub, /** odpočet; po vypršaní rozhovor zavrie */ krok(dt) { if (t > 0 && moj === rec.cislo && (t -= dt) <= 0) { vyprsal = 1; rec.zavri(); } } };
}
