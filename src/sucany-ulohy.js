// Úlohy v misiách z betonárskeho závodu Prefa Sučany (data/misie-sucany.json). Kohút v rúre: s druhým hráčom ich robí jeho postava, sám hráč tlačidlami pri zastavení. Dva pásy ponad trať je vždy pre dvoch. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const SUCANY = {
  // Kohút v rúre
  xsuc21: ['Prilož ucho k rúram a nájdi tú, v ktorej sedí kohút.', { n: 7, co: 'rúra', zle: 'zašušťala a niečo v nej kvoklo', dobre: 'je tichá, len v nej duje', kl: 'Počúvať ďalšiu rúru', ozn: 'Označiť kriedou' }, 1, 'Kohút sedí v tejto rúre.'],
  xsuc22: ['Vylákaj kohúta zrnom z rúry.', ['Nasypať kukuricu pred rúru', 'Potichu odstúpiť', 'Chytiť kohúta do kabáta', 'Dať ho do debničky'], 4, 'Kohút je v debničke a tvári sa urazene.'],
  xsuc23: ['Kohút prešiel do inej rúry. Posvieť do nich a nájdi ho.', { n: 6, co: 'rúra', zle: 'na teba žmurkla dvoma očami', dobre: 'je prázdna', kl: 'Posvietiť do ďalšej', ozn: 'Chytiť kohúta' }, 1, 'Kohút je v debničke, stálo to len dve pierka.'],
  // Dva pásy ponad trať
  supas1: ['Posvieť hore na pásy a nájdi, odkiaľ padajú kamene.', { n: 6, co: 'úsek pása', zle: 'má roztrhnutú gumu a sype sa z neho', dobre: 'je celý', kl: 'Posvietiť ďalej', ozn: 'Zastaviť pás' }, 1, 'Pás stojí, kamene už nepadajú.'],
  supas2: ['Zastav vlak červeným svetlom a vyčisti koľaj.', ['Zamávať červenou baterkou', 'Odhádzať veľké kamene', 'Zmiesť štrk z koľajníc', 'Zmerať, či je koľaj voľná', 'Zasvietiť bielym svetlom'], 5, 'Koľaj je čistá, vlak môže ísť.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeSucany = (k) => /^xsuc/.test(k) && !!SUCANY[k];
