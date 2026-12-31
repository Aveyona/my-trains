// Úlohy vozmajstra v misiách zo strojárskeho areálu v Považskej Bystrici (data/misie-strojarne.json). V misii Babetta ich sám hráč spraví tlačidlami, Milión kilometrov je pre dvoch. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const STROJARNE = {
  // Babetta chce väčšie kolesá
  xpst21: ['Na rampe čakajú väčšie kolesá. Nalož ich k mopedom.', 'Naložiť debnu s kolesami', 5, 'Väčšie kolesá sú vo vozni.'],
  xpst22: ['Jeden moped má iné kolesá než ostatné. Nájdi ho.', { n: 7, co: 'moped', zle: 'má malé kolesá', dobre: 'má veľké kolesá', kl: 'Pozrieť ďalší', ozn: 'Vymeniť kolesá' }, 1, 'Všetky mopedy majú rovnaké kolesá.'],
  // Milión kilometrov
  xpst31: ['Zmeraj ložiská, kým sú ešte studené, a zapíš ich.', ['Priložiť teplomer vľavo', 'Priložiť teplomer vpravo', 'Zapísať teploty'], 3, 'Východiskové teploty sú zapísané.'],
  xpst32: ['Zmeraj ložiská po jazde. Jedno sa hreje viac než ostatné, nájdi ho.', { n: 8, co: 'ložisko', zle: 'má 85 °C', dobre: 'má 40 °C', kl: 'Zmerať ďalšie', ozn: 'Označiť kriedou' }, 1, 'Teplé ložisko je označené. Poraďte sa, čo ďalej.'],
  xpst33: ['Olej na jednom kryte je čerstvý. Nájdi, ktorý presakuje.', { n: 8, co: 'kryt', zle: 'je mokrý od oleja', dobre: 'je suchý', kl: 'Pozrieť ďalší', ozn: 'Dotiahnuť kryt' }, 1, 'Kryt je dotiahnutý.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeStrojarne = (k) => !!STROJARNE[k];
