// Úlohy vozmajstra v misiách pre cukrovar v Trenčianskej Teplej (data/misie-cukrovar.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const CUKROVAR = {
  // Posledná repa
  xcuk11: ['Priprav postrk na konci vlaku.', ['Pristaviť druhý rušeň', 'Spojiť brzdové hadice', 'Skúsiť húkačku'], 3, 'Postrk je pripravený.'],
  xcuk12: ['Odpoj postrk od vlaku.', ['Rozpojiť brzdové hadice', 'Rozsvietiť koncové svetlo', 'Zamávať postrku'], 3, 'Postrk je odpojený.'],
  xcuk13: ['Doplň piesok a priprav postrk.', ['Nasypať piesok', 'Pristaviť druhý rušeň', 'Spojiť brzdové hadice'], 3, 'Piesok aj postrk sú pripravené.'],
  // Sviečky, ktoré sladia
  xcuk21: ['Skúšaj vosk z debien a nájdi tú, z ktorej chutí sladko.', { n: 6, co: 'debna', zle: 'má sviečky, ktoré chutia sladko', dobre: 'má v sebe len cukor v kockách', kl: 'Otvoriť ďalšiu', ozn: 'Označiť kriedou' }, 1, 'Debna je označená.'],
  xcuk22: ['Porovnaj vosk z dvoch debien.', ['Roztopiť vosk z prvej debny', 'Roztopiť vosk z druhej debny', 'Ochutnať oba', 'Označiť sladkú debnu'], 4, 'Sladká debna je označená.'],
  // Diviaky z Diviakov
  xcuk31: ['Počúvaj pri vozňoch a nájdi ten, v ktorom niečo chrúme.', { n: 8, co: 'vozeň', zle: 'chrúme a trčí z neho rypák', dobre: 'je ticho', kl: 'Počúvať ďalší', ozn: 'Zapísať číslo vozňa' }, 1, 'Diviaky sú nájdené.'],
  xcuk32: ['Uprac vozeň po diviakoch.', ['Zmiesť ohryzky', 'Spočítať chýbajúcu repu', 'Zapísať škodu', 'Zavrieť bočnicu'], 4, 'Vozeň je uprataný.'],
  xcuk33: ['Vylákaj kanca z vozňa.', ['Oprieť dosku o vozeň', 'Položiť jablko na dosku', 'Ustúpiť a počkať', 'Zavrieť bočnicu'], 4, 'Kanec je vonku.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeCukrovar = (k) => !!CUKROVAR[k];
