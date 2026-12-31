// Úlohy vozmajstra v misiách s drevom do papierne Mondi (data/misie-mondi.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const MONDI = {
  // Nočná zmena v papierni
  xmon11: ['Posvieť na klanice a skontroluj, či držia.', 'Posvietiť na klanicu', 4, 'Klanice držia.'],
  xmon12: ['Choď na koniec vlaku a skontroluj svetlo.', ['Utrieť svetlo', 'Zapnúť svetlo', 'Zakývať rušňovodičovi'], 3, 'Svetlo na konci vlaku svieti.'],
  xmon13: ['Zmeť kôru z okraja vozňa.', ['Vziať metlu', 'Zmiesť kôru z vozňa', 'Odhrnúť kôru od koľajnice'], 3, 'Kôra je preč.'],
  // Drevo z Vrútok
  xmon21: ['Popruh na dreve povolil. Dotiahni ho.', ['Prehodiť popruh cez drevo', 'Zaháknuť popruh', 'Dotiahnuť račňu'], 3, 'Popruh drží drevo.'],
  xmon22: ['Obíď vozne a nájdi kmene, ktoré sa posunuli.', { n: 6, co: 'hromada', zle: 'má posunuté kmene', dobre: 'je zarovnaná', kl: 'Pozrieť ďalšiu', ozn: 'Zarovnať a zaistiť' }, 1, 'Kmene sú zarovnané.'],
  xmon23: ['Jedna klanica sa ohla. Zaisti ju.', ['Pozrieť klanicu', 'Obtočiť reťaz', 'Napnúť reťaz', 'Zaistiť hák'], 4, 'Klanica je zaistená reťazou.'],
  // Z lesnej železnice do papierne
  xmon31: ['Po prekládke skontroluj popruhy.', 'Dotiahnuť popruh', 5, 'Popruhy sú dotiahnuté.'],
  xmon32: ['Pozri, či z vozňov netrčí kmeň.', { n: 6, co: 'hromada', zle: 'má trčiaci kmeň', dobre: 'je v poriadku', kl: 'Pozrieť ďalšiu', ozn: 'Zarovnať kmeň' }, 1, 'Nič netrčí.'],
  xmon33: ['Popruh po prekládke povolil. Daj nový.', ['Zložiť starý popruh', 'Prehodiť nový popruh', 'Dotiahnuť račňu'], 3, 'Nový popruh drží.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeDrevo = (k) => !!MONDI[k];
