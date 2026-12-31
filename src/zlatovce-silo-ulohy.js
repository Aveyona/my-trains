// Úlohy vozmajstra v misiách do sila a výrobne krmív v Zlatovciach (data/misie-zlatovce-silo.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const ZLATOVCE = {
  // Agent Chrobák
  xsiz11: ['Čítaj čísla na vozňoch a nájdi to, ktoré sa končí na 50.', { n: 7, co: 'číslo', zle: 'sa končí na 50', dobre: 'v spise nie je', kl: 'Prečítať ďalšie', ozn: 'Označiť vozeň' }, 1, 'Kód zo spisu sedí.'],
  xsiz12: ['Vyber pohár zo zrna a zapečať ho.', ['Otvoriť veko vozňa', 'Prehrabať zrno', 'Vytiahnuť pohár', 'Zapečatiť pohár'], 4, 'Pohár je zapečatený.'],
  xsiz13: ['Priklad ucho k vozňom a nájdi ten, v ktorom niečo bzučí.', { n: 6, co: 'vozeň', zle: 'bzučí', dobre: 'je ticho', kl: 'Počúvať ďalší', ozn: 'Označiť vozeň' }, 1, 'Bzučiaci vozeň sa našiel.'],
  // Nájomník v obilí
  xsiz21: ['Nakukni pod veká a nájdi vozeň, v ktorom býva škrečok.', { n: 6, co: 'vozeň', zle: 'má v zrne chodbičku', dobre: 'má zrno rovné', kl: 'Nakuknúť do ďalšieho', ozn: 'Tu býva' }, 1, 'Škrečok sa našiel.'],
  xsiz22: ['Presťahuj škrečka na medzu.', ['Položiť debničku', 'Nasypať hrsť zrna', 'Počkať, kým vlezie dnu', 'Pustiť ho na medzu'], 4, 'Škrečok je na medzi.'],
  xsiz23: ['Zalep dieru, ktorú prehrýzol škrečok.', ['Nájsť dieru', 'Vyčistiť okraje', 'Prilepiť záplatu'], 3, 'Zrno už neuteká.'],
  // Ani iskra
  xsiz31: ['Pripni na vozne uzemňovacie lanká.', 'Pripnúť lanko', 5, 'Vozne sú uzemnené.'],
  xsiz32: ['Obíď vozne a nájdi brzdu, ktorá hreje.', { n: 6, co: 'brzda', zle: 'hreje', dobre: 'je studená', kl: 'Skontrolovať ďalšiu', ozn: 'Uvoľniť brzdu' }, 1, 'Brzda je uvoľnená.'],
  xsiz33: ['Zmeť prach z podvozka.', ['Vziať mäkkú metlu', 'Zmiesť prach z rámu', 'Očistiť okolie kolies'], 3, 'Podvozok je čistý.'],
};
