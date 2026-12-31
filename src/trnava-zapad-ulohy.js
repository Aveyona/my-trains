// Úlohy pri vozňoch v misiách zo strojární (data/misie-trnava-stroje.json) a zo sklárne vlákien (data/misie-trnava-sklo.json) na západe Trnavy. S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const ZAPAD = {
  // Bielizeň na šnúre
  xkov11: ['V bubne jednej práčky niečo šuchoce. Nájdi ju.', { n: 8, co: 'práčka', zle: 'šuchoce, akoby v nej bol papier', dobre: 'je ticho', kl: 'Zatočiť ďalším bubnom', ozn: 'Označiť práčku' }, 1, 'Práčka je označená. Bubon sa otvorí až v cieli.'],
  // Dorobíš doma
  xkov21: ['Vyskúšaj dodávky, či vôbec naštartujú.', ['Naštartovať prvú', 'Naštartovať druhú', 'Naštartovať tretiu', 'Utrieť si ruky a zapísať'], 4, 'Naštartovali tri, ostatné majú poznámku: dorobíš doma.'],
  xkov22: ['Dodávke padajú dvere. Zachráň, čo sa dá.', ['Zdvihnúť dvere z vozňa', 'Zavesiť dvere na pánty', 'Priviazať ich špagátom', 'Zavrieť ich veľmi potichu'], 4, 'Dvere držia. Zatiaľ.'],
  // Drôt za rušňom
  xkov31: ['Kotúče drôtu sa cestou uvoľnili. Zaisti ich.', ['Podložiť kotúč klinom', 'Dotiahnuť popruh', 'Skontrolovať koniec drôtu'], 3, 'Kotúče sa už nepohnú.'],
  xkov33: ['Klincovačka je pripravená. Spusti ju.', ['Založiť koniec drôtu', 'Podložiť debnu', 'Zapnúť klincovačku', 'Utiecť pred klincami'], 4, 'Debna je plná klincov a podlaha tiež.'],
  // Špión, ktorého svrbí
  xskl11: ['Medzi posunovačmi je jeden navyše. Nájdi toho, kto sa škrabe.', { n: 6, co: 'posunovač', zle: 'sa škrabe na krku a na rukávoch má lesklý prach', dobre: 'pokojne pije čaj', kl: 'Pozrieť na ďalšieho', ozn: 'Zapamätať si ho' }, 1, 'Je to on. Skôr než prídeš bližšie, zmizne medzi vozňami.'],
  xskl12: ['Prezliekol sa. Pozor, jedného len poštípal komár.', { n: 7, co: 'človek', zle: 'sa škrabe oboma rukami a rukávy sa mu lesknú', dobre: 'stojí pokojne', kl: 'Pozrieť na ďalšieho', ozn: 'Podať mu mydlo' }, 1, 'Mydlo si vzal, poďakoval a znova zmizol. Teraz vieme, ako vyzerá.'],
  // Milión guľôčok
  xskl21: ['Vozeň tečie ako presýpacie hodiny. Nájdi dieru.', { n: 7, co: 'miesto', zle: 'cinká a sype sa z neho', dobre: 'je suché a tiché', kl: 'Posvietiť na ďalšie', ozn: 'Upchať dieru čiapkou' }, 1, 'Čiapka drží. Hlava trochu mrzne.'],
  xskl22: ['Čiapka nestačila. Upchaj diery tým, čo je po ruke.', ['Vopchať rukavicu', 'Pridať noviny', 'Použiť rožok výpravcu', 'Pridať aj jeho rezeň'], 4, 'Diery sú upchaté. Výpravca sa pýta, kde má obed.'],
  // Mráz 1979
  xskl31: ['Káble cestou zamrzli do klbka. Priprav ich.', ['Oklepať ľad', 'Rozmotať káble', 'Zabaliť konektory do deky'], 3, 'Káble sú pripravené.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeZapad = (k) => !!ZAPAD[k];
