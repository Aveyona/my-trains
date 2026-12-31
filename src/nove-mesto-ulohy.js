// Úlohy vozmajstra v misiách výhybkárne a obilného sila v Novom Meste nad Váhom (data/misie-vyhybkaren.json, data/misie-nove-mesto-silo.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const NMESTO = {
  // Voda siaha k stanici
  nvoda1: ['Odmeraj vodu pri prvej značke.', ['Zapichnúť tyč do vody', 'Odčítať výšku vody', 'Skúsiť, či štrk drží'], 3, 'Voda je odmeraná, štrk drží.'],
  nvoda2: ['Odmeraj vodu pri druhej značke.', ['Zapichnúť tyč do vody', 'Odčítať výšku vody', 'Odtlačiť plávajúci konár'], 3, 'Voda je odmeraná a koľaj je voľná.'],
  nvoda3: ['Odmeraj vodu pri poslednej značke.', ['Zapichnúť tyč do vody', 'Odčítať výšku vody', 'Zamávať rušňovodičovi'], 3, 'Posledné meranie je hotové.'],
  xsnm11: ['Zisti, ktorý vozeň nabral vodu.', { n: 6, co: 'vozeň', zle: 'je mokrý, kvapká z neho', dobre: 'je suchý', kl: 'Pozrieť ďalší', ozn: 'Prikryť vrecia plachtou' }, 1, 'Obilie je pod plachtou.'],
  // Vlak ako návnada
  xsnm21: ['Uprav plachty, nech seno vyzerá ako delá.', ['Podoprieť plachtu žrďou', 'Vytvarovať hlaveň zo sena', 'Napísať na bok Pozor, tajné'], 3, 'Aj generál by uveril.'],
  xsnm22: ['Z jedného vozňa trčí seno. Nájdi ho a schovaj.', { n: 5, co: 'plachta', zle: 'je odkrytá a trčí seno', dobre: 'je zapnutá', kl: 'Pozrieť ďalšiu', ozn: 'Zapnúť plachtu' }, 1, 'Seno je zase tajné.'],
  nnavnada: ['Zapáľ mokré seno, nech je veľa dymu.', ['Vytiahnuť snop sena', 'Poliať ho vodou', 'Zapáliť ho v plechovom sude'], 3, 'Dymí sa na celú stanicu.'],
  // Vlak, ktorý klíči
  xsnm31: ['Otvor poklopy a prehrab jačmeň.', ['Otvoriť poklop', 'Ponoriť ruku do zrna', 'Prehrabať jačmeň lopatou', 'Zavrieť poklop'], 4, 'Jačmeň dýcha.'],
  xsnm32: ['Zmeraj vlhkosť vo vozňoch a nájdi najmokrejší.', { n: 6, co: 'vozeň', zle: 'má vlhkosť 21 %, klíči', dobre: 'má 14 %', kl: 'Zmerať ďalší', ozn: 'Vysušiť ventilátorom' }, 1, 'Ventilátor beží, klíčky ustúpili.'],
  xsnm33: ['Zo strechy vozňa rastie tráva. Ostrihaj ju.', ['Vyliezť po rebríku', 'Ostrihať klíčky nožnicami', 'Hodiť trávu koze pri plote'], 3, 'Vozeň je ostrihaný a koza spokojná.'],
  // Výhybka pre rýchlu trať
  xvyh11: ['Dotiahni reťaze, ktoré držia výhybky.', 'Dotiahnuť reťaz', 5, 'Výhybky sa ani nepohnú.'],
  xvyh12: ['Zmeraj, ktorá výhybka sa posunula cez okraj.', { n: 6, co: 'výhybka', zle: 'trčí o desať centimetrov viac', dobre: 'je na značke', kl: 'Zmerať ďalšiu', ozn: 'Pritiahnuť na značku' }, 1, 'Všetky výhybky sú na značkách.'],
  xvyh13: ['Označ okraj nákladu pre vlaky oproti.', ['Pripevniť červený terč', 'Zapnúť výstražné svetlo', 'Odfotiť a nahlásiť šírku'], 3, 'Okraj nákladu je dobre vidno.'],
  // Tri rôzne pravdy
  xvyh21: ['Vymeň skutočné výkresy za kresby zajaca.', ['Otvoriť puzdro na výkresy', 'Vložiť kresby zajaca', 'Zapečatiť puzdro'], 3, 'Špión bude mať doma veľmi pekného zajaca.'],
  xvyh22: ['Nájdi pod vozňami skrytý fotoaparát.', { n: 6, co: 'vozeň', zle: 'má pod rámom niečo lesklé', dobre: 'je čistý', kl: 'Pozrieť pod ďalší', ozn: 'Vybrať fotoaparát' }, 1, 'Fotoaparát je v rukách vyšetrovateľa.'],
  // Pena na trati
  xvyh31: ['Nájdi roztrhnuté vrece s práškom.', { n: 6, co: 'vrece', zle: 'sa sype a vonia', dobre: 'je celé', kl: 'Pozrieť ďalšie', ozn: 'Zalepiť vrece' }, 1, 'Vrece je zalepené.'],
  xvyh32: ['Umy z vozňov penu.', ['Vziať vedro s čistou vodou', 'Opláchnuť dvere', 'Utrieť číslo vozňa', 'Odohnať deti s bublifukom'], 4, 'Vozne sa blyštia.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeNm = (k) => !!NMESTO[k];
