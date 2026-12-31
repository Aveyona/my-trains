// Úlohy vozmajstra v misiách z areálu Magnezitky v Ťahanovciach (data/misie-magnezitka.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const MAGNEZIT = {
  // Biely prach
  xmag11: ['Pokrop sutinu vo vozňoch.', ['Pripojiť hadicu', 'Pokropiť predné vozne', 'Pokropiť zadné vozne', 'Zavrieť vodu'], 4, 'Sutina je pokropená.'],
  xmag12: ['Skontroluj plachty na vozňoch.', 'Skontrolovať plachtu', 5, 'Plachty držia.'],
  xmag13: ['Nájdi vozeň s uvoľnenou plachtou.', { n: 6, co: 'plachta', zle: 'trepoce vo vetre', dobre: 'drží', kl: 'Pozrieť ďalšiu', ozn: 'Priviazať plachtu' }, 1, 'Plachta je priviazaná.'],
  // Kameň, ktorý šumí
  xmag21: ['Kvapkaj ocot na kameň a nájdi vozeň, v ktorom šumí.', { n: 7, co: 'kameň', zle: 'šumí, je to vápenec', dobre: 'nešumí, je to magnezit', kl: 'Kvapnúť na ďalší', ozn: 'Zapísať číslo vozňa' }, 1, 'Vozeň s vápencom je nájdený.'],
  xmag22: ['Označ vozeň s vápencom.', ['Nájsť číslo vozňa', 'Nakresliť kriedový kríž', 'Zapísať vozeň do zoznamu'], 3, 'Vozeň je označený.'],
  xmag23: ['Vezmi vzorky z ďalších vozňov.', 'Odobrať vzorku', 4, 'Vzorky sú v poriadku.'],
  xmag24: ['Pripevni na vozeň lístok.', ['Utrieť rozmazanú kriedu', 'Napísať lístok', 'Pripevniť lístok drôtom'], 3, 'Lístok drží.'],
  // Hore na úvrať
  xmag31: ['Priprav ručnú výhybku na prvú úvrať.', ['Odomknúť závoru', 'Prehodiť závažie', 'Skontrolovať jazyky výhybky', 'Zaistiť zámkom'], 4, 'Výhybka je prehodená.'],
  xmag32: ['Zastav autá na ceste.', ['Pozrieť sa vľavo', 'Pozrieť sa vpravo', 'Zastaviť autá zástavkou', 'Zamávať rušňovodičovi'], 4, 'Cesta je voľná pre vlak.'],
  xmag33: ['Navádzaj vlak vysielačkou.', ['Skontrolovať koľaj pri hale', 'Ohlásiť voľnú cestu', 'Ohlásiť vzdialenosť k hale'], 3, 'Rušňovodič vie, kam má ísť.'],
  xmag34: ['Uvoľni zaseknutú výhybku.', ['Vybrať kamienky', 'Namazať výmenu', 'Prehodiť závažie', 'Zaistiť zámkom'], 4, 'Výhybka sa pohla.'],
};
