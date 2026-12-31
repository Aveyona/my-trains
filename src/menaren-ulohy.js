// Úlohy pri vlaku v misiách okolo meniarne Kráľova Lehota (data/misie-menaren.json). S druhým hráčom ich robí vozmajster vlastnou postavou, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const MENAREN = {
  // Transformátor pre Lehotu
  xmen11: ['Skontroluj závesy, na ktorých visí transformátor.', 'Dotiahnuť záves', 4, 'Závesy sú dotiahnuté.'],
  xmen12: ['Jeden poistný čap je voľný. Nájdi ho.', { n: 6, co: 'čap', zle: 'cinká a dá sa pohnúť rukou', dobre: 'drží pevne', kl: 'Skúsiť ďalší', ozn: 'Zaistiť čap' }, 1, 'Čap je zaistený.'],
  xmen13: ['Presuň transformátor z vozňa do kobky. Poradie je dôležité.', ['Zaistiť vozeň klinmi', 'Položiť koľajničky ku kobke', 'Uvoľniť závesy', 'Zdvihnúť transformátor zdvihákmi', 'Pomaly ho presunúť do kobky'], 5, 'Transformátor stojí v kobke.'],
  xmen14: ['Z transformátora kvapká olej. Zastav ho.', ['Posvietiť pod nádobu', 'Dotiahnuť ventil', 'Utrieť bok vozňa'], 3, 'Olej už netečie.'],
  // Meniareň na kolesách
  xmen21: ['Skontroluj popruhy, ktoré držia transformátor a usmerňovač.', 'Dotiahnuť popruh', 4, 'Popruhy držia.'],
  xmen22: ['Vzadu sa hýbe debna s izolátormi. Nájdi ju.', { n: 6, co: 'debna', zle: 'sa pri dotyku pohla', dobre: 'stojí pevne', kl: 'Skúsiť ďalšiu', ozn: 'Zaistiť debnu klinom' }, 1, 'Debna je zaistená a izolátory sú celé.'],
  xmen23: ['Zapoj pojazdnú meniareň. Poradie je dôležité, prúd sa pustí až nakoniec.', ['Uzemniť vozeň', 'Pripojiť prívodný kábel', 'Pripojiť kábel k troleji', 'Skontrolovať napätie', 'Pustiť prúd'], 5, 'V troleji je znova 3 000 voltov.'],
  xmen24: ['Spod transformátora vypadol klin. Vráť ho na miesto.', ['Zdvihnúť klin', 'Vložiť ho pod transformátor', 'Zatĺcť ho kladivom'], 3, 'Klin je na mieste.'],
  // Rýchlik bez prúdu
  xmen31: ['Batéria vo vozňoch slabne. Vypni, čo netreba.', ['Vypnúť vetranie', 'Vypnúť svetlá v chodbe', 'Zapnúť núdzové svetlo'], 3, 'Núdzové svetlo svieti a batéria vydrží.'],
  xmen32: ['Na druhom vozni ostal po búrke konár. Odstráň ho.', ['Zachytiť konár hákom', 'Stiahnuť konár', 'Odniesť ho od koľaje'], 3, 'Konár je preč.'],
  xmen33: ['Priprav vozne na elektrický rušeň.', ['Zaistiť vozne ručnou brzdou', 'Rozpojiť brzdové hadice', 'Odvesiť naftový rušeň'], 3, 'Vozne čakajú na elektrický rušeň.'],
  // Šetri prúdom
  xmen41: ['Vlak s pritiahnutou brzdou by bral viac prúdu. Nájdi ju.', { n: 6, co: 'brzda', zle: 'je horúca, klátiky sa trú o koleso', dobre: 'je voľná', kl: 'Skontrolovať ďalšiu', ozn: 'Povoliť brzdu' }, 1, 'Brzda je voľná a vlak ide ľahšie.'],
  xmen42: ['Skontroluj páky klapiek, aby sa štrk nesypal.', 'Zaistiť páku', 4, 'Klapky sú zavreté.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeMenaren = (k) => !!MENAREN[k];
