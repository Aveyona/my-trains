// Úlohy vozmajstra v misiách z areálu Drevina Turany (data/misie-turany.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const TURANY = {
  // Výkres do múzea
  xtur11: ['Zabaľ výkres, aby nenavlhol.', ['Rozprestrieť suchý papier', 'Zarolovať výkres', 'Previazať špagátom'], 3, 'Výkres je v suchu.'],
  xtur12: ['Ukáž výpravcovi, čo vezieš.', ['Rozvinúť výkres', 'Ukázať rok 1940', 'Povedať, že ide do múzea'], 3, 'Výpravca ti želá šťastnú cestu.'],
  // Stosedemnáste dvere
  xtur21: ['Spočítaj dvere vo vozňoch.', 'Spočítať ďalšiu kopu', 6, 'Dverí je naozaj 117.'],
  xtur22: ['Nájdi dvere, na ktorých je štítok s menom.', { n: 6, co: 'kopa dverí', zle: 'má jedny dvere so štítkom', dobre: 'je bez štítku', kl: 'Pozrieť ďalšiu kopu', ozn: 'Prečítať štítok' }, 1, 'Dvere sú pre pani vrátničku.'],
  xtur23: ['Z vozňa sa ozýva klopanie. Zisti, kto je tam.', ['Zaklopať naspäť', 'Opýtať sa, kto je tam', 'Dovrieť kľučku na dverách'], 3, 'Klopať prestali, boli to len dvere.'],
  xtur24: ['Zmeraj posledné dvere.', ['Zmerať výšku', 'Zmerať šírku', 'Zapísať, že to nie je okno'], 3, 'Sú to naozaj dvere.'],
  // Dym nad Drevinou
  xtur31: ['Polej tlejúce piliny a zmeraj teplotu.', ['Otvoriť klapku', 'Natiahnuť hadicu', 'Poliať piliny', 'Poliať piliny', 'Zmerať teplotu'], 5, 'Teplota klesla na 60 stupňov.'],
  xtur32: ['Nájdi miesto, kde piliny tlejú.', { n: 6, co: 'miesto', zle: 'je horúce', dobre: 'je chladné', kl: 'Zmerať ďalšie miesto', ozn: 'Zaliať vodou' }, 1, 'Teplota klesla na 60 stupňov.'],
  xtur33: ['Polej piliny v oboch vozňoch.', ['Natiahnuť hadicu', 'Poliať prvý vozeň', 'Prejsť s hadicou k druhému', 'Poliať druhý vozeň'], 4, 'Teplota klesla na 60 stupňov.'],
  // Signál z komína
  xtur41: ['Pomôž Milanovi skontrolovať lano.', ['Prezrieť lano', 'Skontrolovať karabíny', 'Dotiahnuť postroj'], 3, 'Lano aj postroj držia.'],
  xtur42: ['Zapoj vysielač a vyskúšaj ho.', ['Zapojiť anténu', 'Zapojiť napájanie', 'Zapnúť vysielač'], 3, 'Vysielač svieti nazeleno.'],
  xtur43: ['Rozmotaj lano, je v ňom zaviazaná aj desiata.', 'Rozviazať uzol', 5, 'Lano je voľné a desiata zachránená.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeTurany = (k) => !!TURANY[k];
