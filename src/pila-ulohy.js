// Úlohy vozmajstra v misiách pre pílu v Liptovskom Hrádku (data/misie-pila.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const PILA = {
  // Vlak dreva z Nemecka
  xpil11: ['Dotiahni popruhy na dreve.', 'Dotiahnuť popruh', 5, 'Popruhy držia.'],
  xpil12: ['Obíď vlak a pozri, či z vozňov netrčí kmeň.', { n: 6, co: 'hromada', zle: 'má trčiaci kmeň', dobre: 'je v poriadku', kl: 'Pozrieť ďalšiu', ozn: 'Zarovnať kmeň' }, 1, 'Nič netrčí.'],
  xpil13: ['Nájdi vozeň s posunutými kmeňmi.', { n: 6, co: 'hromada', zle: 'má posunuté kmene', dobre: 'je zarovnaná', kl: 'Pozrieť ďalšiu', ozn: 'Zarovnať a zaistiť' }, 1, 'Kmene sú zarovnané.'],
  // Štiepky pre Mondi
  xpil21: ['Prichyť siete nad štiepkami.', ['Natiahnuť sieť', 'Zaháknuť sieť vľavo', 'Zaháknuť sieť vpravo'], 3, 'Siete držia.'],
  xpil22: ['Odober vzorku štiepok.', ['Vziať lopatku', 'Nabrať štiepky', 'Zmerať vlhkosť', 'Zavrieť vrecko'], 4, 'Vzorka je odobratá.'],
  xpil23: ['Utesni dvere vozňa.', ['Zmiesť štiepky z prahu', 'Dovrieť dvere', 'Zaistiť závoru'], 3, 'Dvere sú tesné.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jePila = (k) => !!PILA[k];
