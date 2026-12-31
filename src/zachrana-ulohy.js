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
  xzach25: ['Vypusti vodu z nafty, dolej čistú a pusti dojačky.', ['Vypustiť vodu', 'Doliať čistú naftu', 'Zapojiť do maštale', 'Pustiť dojačky'], 4, 'Dojačky idú, kravy stíchli.'],
  // 3 Závory bez prúdu
  xzach31: ['Nalož zástavky a nabité baterky.', ['Naložiť zástavky', 'Naložiť baterku', 'Naložiť baterku'], 3, 'Výbava je naložená.'],
  zavprud: ['Zastav autá z oboch strán a daj znamenie vlaku.', ['Vystúpiť so zástavkou', 'Zastaviť autá zľava', 'Zastaviť autá sprava', 'Dať znamenie vlaku'], 4, 'Autá stoja, vlak môže prejsť.'],
  xzach32: ['Dobi závory z dynama a vyskúšaj ich.', ['Pripojiť kábel', 'Dobiť baterku', 'Skúsiť závory'], 3, 'Závory zase chodia.'],
  xzach33: ['Vezmi poistky a zástavku.', ['Vziať poistky', 'Vziať zástavku'], 2, 'Poistky aj zástavka sú vo vlaku.'],
  xzach34: ['Vymeň vyhorenú poistku v závorách.', ['Vybrať starú poistku', 'Vložiť novú poistku', 'Zapnúť istič', 'Skúsiť závory'], 4, 'Závory zase chodia.'],
  // 4 Zamrznuté výhybky v Štrbe
  xzach41: ['Nalož zimnú naftu a dolej ju do suda.', ['Naložiť kanister', 'Naložiť kanister', 'Doliať zimnú naftu', 'Doliať zimnú naftu'], 4, 'Motor je pripravený na stúpanie.'],
  xzach42: ['Očisti kolesá a brzdy od snehu.', 'Očistiť koleso', 4, 'Brzdy zase berú.'],
  xzach43: ['Odhádž sneh z výhybky a pusti ohrev.', ['Odhádzať sneh', 'Odhádzať sneh', 'Zapojiť kábel', 'Zapnúť ohrev'], 4, 'Výhybky sa rozmrazili.'],
  xzach44: ['Rozohrej hadicu, v ktorej zhustla nafta.', ['Priložiť horúcu handru', 'Poklepať na hadicu', 'Pustiť naftu'], 3, 'Nafta tečie do motora.'],
  xzach45: ['Rozdaj čatu horúci čaj a vezmi lopaty.', ['Naliať čaj', 'Podať čaj', 'Vziať lopaty'], 3, 'Čata je zohriata a lopaty sú vo vlaku.'],
};
/** čím je Domino pri úlohe; ostatné robí ako Domino */
export const ZACHRANA_REMESLO = { xzach25: 'Strojník', xzach41: 'Strojník', ...Object.fromEntries(['11', '12', '13', '14', '15', '21', '22', '23', '32', '34', '43'].map((k) => ['xzach' + k, 'Elektrikár'])) };
/** po týchto úlohách sa na elektrárni rozsvieti: v každej misii pri prvom zapojení */
export const ZACHRANA_SVETLO = Object.fromEntries(['11', '14', '21', '25', '32', '34', '43'].map((k) => ['xzach' + k, 0]));
/** kam Domino pri kroku ide a čo robí (src/domino.js, PRACA); zavprud chýba, na priecestí ho kreslí src/trat-ulohy.js */
export const zachranaPraca = ({ KOLESA, NOS, PANEL }) => {
  const KABEL = [[1.8, 3, 'praca', 2], [2.6, 1, 'klaci', 3]], SPINAC = [2.6, 1, 'praca', 2], HADICA = [1.5, -1.2, 'klaci', 2];
  return {
    xzach11: [...KABEL, SPINAC], xzach12: [PANEL, PANEL, PANEL], xzach13: [...KABEL, SPINAC], xzach14: [[2.6, 1, 'klaci', 3], SPINAC, SPINAC, SPINAC], xzach15: [PANEL, PANEL],
    xzach21: [...KABEL, SPINAC], xzach22: [[2.6, 1, 'klaci', 3], SPINAC], xzach23: [...KABEL, [2.6, 1, 'hlada', 2]], xzach24: [[2.6, 1, 'klaci', 3], [2.4, 5, 'mava', 3], [2.4, 5, 'praca', 2]], xzach25: [[0.55, 3.35, 'praca', 2], NOS, ...KABEL],
    xzach31: [NOS, NOS, NOS], xzach32: [...KABEL, [2.4, 2, 'hlada', 3]], xzach33: [[1.9, 4, 'tlaci', 2], [1.9, 4, 'tlaci', 2]], xzach34: [SPINAC, SPINAC, SPINAC, [2.4, 2, 'hlada', 3]],
    xzach41: [NOS, NOS, [0.55, 3.35, 'praca', 2], [0.55, 3.35, 'praca', 2]], xzach42: KOLESA, xzach43: [[2.4, -2, 'klaci', 3], [2.4, -1, 'klaci', 3], [2.6, 1, 'klaci', 3], SPINAC], xzach44: [HADICA, HADICA, HADICA], xzach45: [[1.9, 4, 'praca', 2], [1.9, 4.2, 'tlaci', 2], [1.9, 4, 'tlaci', 2]],
  };
};
const O = (hore, dole, ciapka, vlasy, plet) => ({ hore, dole, ciapka, vlasy, plet, topanky: 0x1c1a19, uniforma: 0, civil: 1 });
const GAZDA = O(0x4a6a3c, 0x3a3228, 0x5a4a30, 0x8a8580, 0xdca683), TECHNIK = O(0xd8661e, 0x26324a, 0xe0c020, 0x3a281a, 0xe3b08c), CATA = O(0xd8661e, 0x2a2f36, 0x23262e, 0x2a1c14, 0xe0ae8a);
/** kto na zastávke čaká (src/domino.js, LUDIA) */
export const ZACHRANA_LUDIA = { xzach11: [0, O(0x54606a, 0x2f3b4c, 0, 0x6a6660, 0xe8b896), O(0x7a3b4e, 0x26262c, 0x3a4a6a, 0x4a3020, 0xe3b08c)], xzach21: [0, GAZDA], xzach22: [0, GAZDA], xzach23: [0, GAZDA], xzach24: [0, GAZDA], xzach25: [0, GAZDA], xzach33: [0, TECHNIK], xzach43: [0, TECHNIK], xzach45: [0, CATA, TECHNIK] };
/** vzhľad vozidiel do misie vl; v misiách záchrannej elektrárne ide elektráreň vždy po bežných koľajach (vSkine v src/moje.js) */
export const skinyMisie = (vl, sk) => (/^hzach/.test(vl || '') ? { ...sk, sir: 1 } : sk);
/** misia elektrárne: číslo pre druhého hráča (posiela sa so stavom nafty) a naspäť jej id kvôli postupu */
export const misiaCislo = (vl) => { const m = /^h(karci|zach)(\d)$/.exec(vl || ''); return m ? (m[1] === 'zach' ? 10 : 0) + +m[2] : 0; };
export const misiaId = (n) => { const q = n % 40, j = q % 10; return (q > 10 && j < 5 ? 'hzach' : 'hkarci') + j; }; // pri misiách 5 a 6 sú desiatky počet lazníčok, štyridsiatky hovoria, kde Domino pracuje
