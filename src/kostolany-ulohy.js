// Úlohy vozmajstra v misiách zo starej stanice Kostoľany nad Hornádom (data/misie-kostolany.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KOSTOLANY = {
  // Vozne na lane
  xkos11: ['Skontroluj výsypné klapky, aby sa dolomit cestou nesypal.', 'Zaistiť klapku', 5, 'Klapky sú zaistené.'],
  xkos12: ['Prach z rampy zakryl svetlo na konci vlaku.', ['Vziať handru', 'Utrieť svetlo', 'Zakývať rušňovodičovi'], 3, 'Koniec vlaku je vidno.'],
  // Šrot cez Telgárt
  xkos21: ['Jeden zo štyroch vozňov má uvoľnenú sieť. Nájdi ho.', { n: 4, co: 'vozeň', zle: 'má uvoľnenú sieť', dobre: 'má sieť napnutú', kl: 'Pozrieť ďalší', ozn: 'Dotiahnuť sieť' }, 1, 'Sieť je napnutá.'],
  xkos22: ['Čaká nás dlhé klesanie. Skontroluj náklad a brzdy.', ['Pozrieť, či sa šrot neposunul', 'Ohmatať brzdové klátiky', 'Prestaviť brzdy na ložené vozne', 'Ohlásiť, že vlak brzdí'], 4, 'Náklad aj brzdy sú v poriadku.'],
  xkos23: ['Cez okraj vozňa trčí plech.', ['Nasadiť rukavice', 'Zatlačiť plech dnu', 'Priviazať sieť'], 3, 'Plech je pod sieťou.'],
  // Výkoľajka v hmle
  xkos31: ['V hmle treba vlak lepšie vidieť. Priprav svetlá.', ['Zapnúť svetlo na prvom vozni', 'Zapnúť svetlo na poslednom vozni', 'Zakývať rušňovodičovi'], 3, 'Svetlá svietia.'],
  xkos32: ['Jedna brzdová hadica syčí. Nájdi, pri ktorom vozni.', { n: 5, co: 'vozeň', zle: 'syčí pri hadici', dobre: 'je tichý', kl: 'Počúvať ďalší', ozn: 'Dotiahnuť spojku' }, 1, 'Hadica tesní.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeKostolany = (k) => !!KOSTOLANY[k];
