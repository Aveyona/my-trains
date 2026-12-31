// Úlohy vozmajstra v misiách z cementárne v Ladciach (data/misie-ladce.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const LADCE = {
  // Cement pre Oravskú priehradu
  xlad11: ['Obíď cisterny a dotiahni na nich veká.', 'Dotiahnuť veko', 5, 'Veká držia.'],
  xlad12: ['Zmeraj kolesá a nájdi horúce.', { n: 8, co: 'koleso', zle: 'má 140 °C', dobre: 'má len 40 °C', ozn: 'Povoliť brzdu', kl: 'Zmerať ďalšie' }, 1, 'Brzda je povolená, koleso chladne.'],
  xlad13: ['V potrubí cisterny tvrdne cement. Prefúkni ho.', ['Pripojiť hadicu', 'Poklepať na potrubie', 'Pustiť vzduch', 'Zavrieť ventil'], 4, 'Potrubie je čisté.'],
  // Falošný výpravca
  xlad21: ['Prezri plomby a nájdi prestrihnutú.', { n: 6, co: 'plomba', zle: 'je prestrihnutá', dobre: 'je celá', ozn: 'Vymeniť plombu', kl: 'Pozrieť ďalšiu' }, 1, 'Cisterna má novú plombu.'],
  xlad22: ['Porovnaj čísla na plombách s papiermi.', ['Prečítať číslo na plombe', 'Nájsť číslo v papieroch', 'Opraviť a podpísať'], 3, 'Čísla sedia.'],
  // Najstarší cestujúci
  xlad31: ['Zabaľ amonita, aby sa netriasol.', ['Zložiť prikrývku', 'Uložiť amonita', 'Podložiť ho kabátom'], 3, 'Amonit leží v mäkkom.'],
  xlad32: ['Predstav sprievodcovi najstaršieho cestujúceho.', ['Odbaliť prikrývku', 'Ukázať amonita'], 2, 'Sprievodca premýšľa.'],
  xlad33: ['Amonit sa niekam skotúľal. Nájdi ho.', { n: 5, co: 'miesto', zle: 'je kamenné a má závity', dobre: 'je prázdne', ozn: 'Zdvihnúť amonita', kl: 'Pozrieť inam' }, 1, 'Amonit je späť u profesora.'],
  // Reč lampáša
  xlad41: ['Priprav lampáš, v areáli bude namiesto vysielačky.', ['Naliať olej', 'Zapáliť knôt', 'Zakývať rušňovodičovi'], 3, 'Rušňovodič lampáš vidí.'],
  xlad42: ['Lampáš v hmle slabo svieti. Vyčisti ho.', ['Utrieť sklo', 'Doplniť olej', 'Vytiahnuť knôt vyššie'], 3, 'Lampáš svieti jasne.'],
  ladlamp: ['Ukazuj rušňovodičovi cestu lampášom.', 'Znamenie', 5, 'Cesta k hadiciam je voľná.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? Lampáš dáva sám hráčovi znamenia hra (src/ladce.js) */
export const jeLadce = (k) => k !== 'ladlamp' && !!LADCE[k];

/** znamenia lampášom: [ako sa hýbe, čo znamená]. Zjednodušené pre hru. */
export const ZNAMENIA = { chod: ['hore a dole', 'Choď'], pomaly: ['zo strany na stranu', 'Pomaly'], stoj: ['v kruhu', 'Stoj'] };
/** čo druhý hráč pri vozňoch vidí a aké znamenie má dať; v = kedy ho vlak splnil (m/s), s = najmenej sekúnd do ďalšieho */
export const LAMPAS = [
  ['Koľaj pred vozňami je voľná.', 'chod', 16], ['Cez koľaj ide vozík s vrecami!', 'stoj', 7], ['Vozík je preč, koľaj je znova voľná.', 'chod', 14], ['Pred vozňami je výhybka, treba ísť opatrne.', 'pomaly', 9], ['Výhybkár ešte prekladá výhybku!', 'stoj', 2],
];
/** splnil vlak znamenie? v = rýchlosť v m/s */
export const splnil = (z, v) => (z === 'stoj' ? v < 0.05 : v > 0.2);
