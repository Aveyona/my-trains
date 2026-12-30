// Misie Záchranná elektráreň: čo robí Domino pri jednotlivých úlohách. Tvar je rovnaký ako DOMINO v src/karci.js: [teraz, tlačidlo alebo tlačidlá po krokoch, počet krokov, hotovo].
export const ZACHRANA = {
  // 1 Tma v Brezne
  xzach11: ['Zapoj lampy na nástupišti na dynamo.', ['Rozvinúť kábel', 'Zapojiť lampy', 'Zapnúť svetlo'], 3, 'Nástupište svieti.'],
  xzach12: ['Dobi batériu pre čakáreň.', ['Pripojiť batériu', 'Prepnúť dynamo na nabíjanie', 'Odpojiť nabitú batériu'], 3, 'Čakáreň má svetlo do rána.'],
  xzach13: ['Zapoj kábel do stanice a zapni svetlo.', ['Rozvinúť kábel', 'Zapojiť do stanice', 'Zapnúť svetlo'], 3, 'Polomka svieti.'],
  xzach14: ['Vysuš skrinku a vymeň poistky.', ['Vysušiť skrinku', 'Vybrať starú poistku', 'Vložiť novú poistku', 'Zapnúť istič'], 4, 'Poistky držia, svetlo ide.'],
  xzach15: ['Dobi batériu staničného telefónu.', ['Pripojiť batériu', 'Skúsiť, či telefón zvoní'], 2, 'Telefón zvoní.'],
  // 2 Kravy nepočkajú
  xzach21: ['Natiahni kábel k maštali a pusti dojačky.', ['Rozvinúť kábel', 'Zapojiť do maštale', 'Pustiť dojačky'], 3, 'Dojačky idú, kravy stíchli.'],
  xzach22: ['Rozbehni čerpadlo pri napájadle.', ['Pripojiť čerpadlo', 'Zapnúť čerpadlo'], 2, 'Voda tečie, kravy pijú.'],
  xzach23: ['Zapoj chladenie mlieka.', ['Rozvinúť kábel', 'Zapojiť chladenie', 'Skontrolovať teplotu'], 3, 'Mlieko sa chladí.'],
  xzach24: ['Zapoj ohradník a odveď teliatko domov.', ['Zapojiť ohradník', 'Privolať teliatko', 'Zavrieť bránku'], 3, 'Teliatko je doma.'],
  xzach25: ['Vyhoď mokré polená, prilož suché a pusti dojačky.', ['Vyhodiť mokré', 'Priložiť suché', 'Zapojiť do maštale', 'Pustiť dojačky'], 4, 'Dojačky idú, kravy stíchli.'],
  // 3 Závory bez prúdu
  xzach31: ['Nalož zástavky a nabité baterky.', ['Naložiť zástavky', 'Naložiť baterku', 'Naložiť baterku'], 3, 'Výbava je naložená.'],
  zavprud: ['Zastav autá z oboch strán a daj znamenie vlaku.', ['Vystúpiť so zástavkou', 'Zastaviť autá zľava', 'Zastaviť autá sprava', 'Dať znamenie vlaku'], 4, 'Autá stoja, vlak môže prejsť.'],
  xzach32: ['Dobi závory z dynama a vyskúšaj ich.', ['Pripojiť kábel', 'Dobiť baterku', 'Skúsiť závory'], 3, 'Závory zase chodia.'],
  xzach33: ['Vezmi poistky a zástavku.', ['Vziať poistky', 'Vziať zástavku'], 2, 'Poistky aj zástavka sú vo vlaku.'],
  xzach34: ['Vymeň vyhorenú poistku v závorách.', ['Vybrať starú poistku', 'Vložiť novú poistku', 'Zapnúť istič', 'Skúsiť závory'], 4, 'Závory zase chodia.'],
  // 4 Zamrznuté výhybky v Štrbe
  xzach41: ['Nalož suché drevo a prikúr.', ['Naložiť poleno', 'Naložiť poleno', 'Priložiť do kotla', 'Priložiť do kotla'], 4, 'Kotol je pripravený na stúpanie.'],
  xzach42: ['Očisti kolesá a brzdy od snehu.', 'Očistiť koleso', 4, 'Brzdy zase berú.'],
  xzach43: ['Odhádž sneh z výhybky a pusti ohrev.', ['Odhádzať sneh', 'Odhádzať sneh', 'Zapojiť kábel', 'Zapnúť ohrev'], 4, 'Výhybky sa rozmrazili.'],
  xzach44: ['Rozohrej hadicu od nádrže.', ['Priložiť horúcu handru', 'Poklepať na ľad', 'Pustiť vodu'], 3, 'Voda tečie do kotla.'],
  xzach45: ['Rozdaj čatu horúci čaj a vezmi lopaty.', ['Naliať čaj', 'Podať čaj', 'Vziať lopaty'], 3, 'Čata je zohriata a lopaty sú vo vlaku.'],
};
/** čím je Domino pri úlohe; ostatné robí ako Domino */
export const ZACHRANA_REMESLO = { xzach25: 'Kurič', xzach41: 'Kurič', ...Object.fromEntries(['11', '12', '13', '14', '15', '21', '22', '23', '32', '34', '43'].map((k) => ['xzach' + k, 'Elektrikár'])) };
/** po týchto úlohách sa na elektrárni rozsvieti: v každej misii pri prvom zapojení */
export const ZACHRANA_SVETLO = Object.fromEntries(['11', '14', '21', '25', '32', '34', '43'].map((k) => ['xzach' + k, 0]));
/** vzhľad vozidiel do misie vl; v misiách záchrannej elektrárne ide elektráreň vždy po bežných koľajach (vSkine v src/moje.js) */
export const skinyMisie = (vl, sk) => (/^hzach/.test(vl || '') ? { ...sk, sir: 1 } : sk);
/** misia elektrárne s kuričom: číslo pre druhého hráča (stav kotla) a naspäť jej id kvôli postupu */
export const misiaCislo = (vl) => { const m = /^h(karci|zach)(\d)$/.exec(vl || ''); return m ? (m[1] === 'zach' ? 10 : 0) + +m[2] : 0; };
export const misiaId = (n) => (n > 10 ? 'hzach' + (n - 10) : 'hkarci' + n);
