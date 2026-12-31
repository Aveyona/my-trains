// Úlohy vozmajstra v misiách Teplárne Košice (data/misie-teplaren.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const TEPLAREN = {
  // Čo do uhlia nepatrí
  xtep11: ['Opíš hmotnosti z tabuliek na vozňoch.', 'Opísať číslo', 5, 'Čísla sú opísané.'],
  xtep12: ['Na jednej mreži zásobníka leží železo. Nájdi ju.', { n: 8, co: 'mreža', zle: 'má v mreži zakliesnené železo', dobre: 'je čistá', kl: 'Posvietiť na ďalšiu', ozn: 'Označiť železo' }, 1, 'Železo sa našlo.'],
  xtep13: ['Dostaň koľajnicu z mreže.', ['Odhrnúť uhlie', 'Uviazať koľajnicu', 'Dať znamenie žeriavu', 'Skontrolovať mrežu'], 4, 'Mreža je čistá.'],
  // Z teplárne do mlyna
  xtep21: ['Spočítaj výletníkov podľa zoznamu.', ['Spočítať predné sedadlá', 'Spočítať zadné sedadlá', 'Spočítať ľudí vonku', 'Porovnať so zoznamom'], 4, 'Je ich dvadsaťtri.'],
  xtep22: ['Jeden výletník chýba. Nájdi ho.', { n: 6, co: 'miesto', zle: 'skrýva človeka s foťákom', dobre: 'je prázdne', kl: 'Pozrieť ďalšie', ozn: 'Zavolať ho do vlaku' }, 1, 'Výletník je späť.'],
  // Motor pre mesto
  xtep31: ['Dotiahni reťaze, ktoré držia motor.', 'Dotiahnuť reťaz', 6, 'Reťaze držia.'],
  xtep32: ['Odovzdaj motor montážnikom.', ['Odopnúť reťaze', 'Pozbierať podložky', 'Podpísať odovzdanie'], 3, 'Motor je odovzdaný.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeTeplaren = (k) => !!TEPLAREN[k];
