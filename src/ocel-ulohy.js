// Úlohy vozmajstra v misiách okolo oceliarní U. S. Steel Košice (data/misie-ocel.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const OCEL = {
  // Kamenár: vápenec z lomu Včeláre
  xhut11: ['Obíď vozne a skontroluj páky výsypných klapiek.', 'Skontrolovať klapku', 4, 'Klapky sú zavreté, vápenec drží.'],
  xhut12: ['Niekde sa sype kameň. Pozri klapky a nájdi tú, ktorá netesní.', { n: 6, co: 'klapka', zle: 'netesní, sype sa z nej vápenec', dobre: 'je zavretá', kl: 'Pozrieť ďalšiu', ozn: 'Zatvoriť a zaistiť' }, 1, 'Klapka je zavretá a kameň sa nesype.'],
  xhut13: ['Pred závodom ešte raz skontroluj vozne.', ['Skontrolovať prvú klapku', 'Skontrolovať druhú klapku', 'Zapísať čísla vozňov'], 3, 'Vozne sú pripravené na výsyp.'],
  xhut14: ['Kameň sa zasekol v páke. Uvoľni ho.', ['Vybrať kameň', 'Potlačiť páku', 'Zaistiť klapku'], 3, 'Páka sa hýbe a klapka drží.'],
  // Šrot do novej ocele
  xhut21: ['Sieť na šrote sa uvoľnila. Priviaž ju.', ['Natiahnuť sieť', 'Zaháknuť prvý roh', 'Zaháknuť druhý roh', 'Dotiahnuť popruh'], 4, 'Sieť drží.'],
  xhut22: ['Pozri, či nič netrčí cez okraj vozňov.', { n: 6, co: 'vozeň', zle: 'má cez okraj trčiacu tyč', dobre: 'je v poriadku', kl: 'Pozrieť ďalší', ozn: 'Zasunúť tyč pod sieť' }, 1, 'Nič netrčí, vlak môže na váhu.'],
  xhut23: ['Na sieti chýba hák. Nasaď nový.', ['Vziať nový hák', 'Nasadiť hák', 'Zaháknuť sieť'], 3, 'Nový hák drží.'],
  // Prázdne vozne od susedov: kryté vozne na zvitky
  xhut31: ['Pozri plachty zvnútra a nájdi tú, cez ktorú by zatekalo.', { n: 6, co: 'plachta', zle: 'má dieru, svieti cez ňu svetlo', dobre: 'je celá', kl: 'Pozrieť ďalšiu', ozn: 'Vyradiť vozeň kriedou' }, 1, 'Vozeň s dierou má kriedový kríž a nenaloží sa.'],
  xhut32: ['Skontroluj lôžka, v ktorých budú zvitky ležať.', 'Skontrolovať lôžko', 5, 'Lôžka sú čisté a pevné.'],
  xhut33: ['Skladacia plachta sa zasekla. Uvoľni ju.', ['Pozrieť koľajničku', 'Vybrať kamienok', 'Potlačiť plachtu', 'Zaistiť plachtu'], 4, 'Plachta sa znova posúva.'],
  // Zvitky pre Martin
  xhut41: ['Skontroluj, či zvitky v lôžkach pevne sedia.', 'Skontrolovať zvitok', 5, 'Zvitky sedia v lôžkach.'],
  xhut42: ['Nájdi zvitok s voľným ramenom a dotiahni ho.', { n: 6, co: 'zvitok', zle: 'má voľné zaisťovacie rameno', dobre: 'drží pevne', kl: 'Pozrieť ďalší', ozn: 'Dotiahnuť rameno' }, 1, 'Rameno je dotiahnuté, zvitok sa nepohne.'],
  xhut43: ['Zavri a zaisti plachty, aby plech nezmokol.', ['Potlačiť plachtu', 'Zaistiť vpredu', 'Zaistiť vzadu'], 3, 'Plachty sú zavreté, plech ostane suchý.'],
  xhut44: ['Povolila poistka plachty. Vymeň ju.', ['Vybrať starú poistku', 'Nasadiť novú poistku', 'Skúsiť, či drží'], 3, 'Nová poistka drží.'],
  // Ruda od mora: kontajnery s rudou
  xhut51: ['Klop na kolesá a počúvaj. Dobré zvoní, chybné znie duto.', { n: 8, co: 'koleso', zle: 'zaznelo duto', dobre: 'zvoní čisto' }, 1, 'Koleso je označené, do závodu dobehne a tam ho vymenia.'],
  xhut52: ['Posvieť na zámky kontajnerov a skontroluj ich.', 'Posvietiť na zámok', 5, 'Všetky zámky držia.'],
  xhut53: ['Skontroluj koncové svetlá na poslednom vozni.', ['Utrieť prvé svetlo', 'Utrieť druhé svetlo', 'Skontrolovať, či svietia'], 3, 'Obe koncové svetlá svietia.'],
  xhut54: ['Jeden zámok kontajnera sa povolil. Nájdi ho.', { n: 6, co: 'zámok', zle: 'je povolený', dobre: 'drží', kl: 'Posvietiť na ďalší', ozn: 'Zaistiť zámok' }, 1, 'Zámok je zaistený, kontajner sa nepohne.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeOcel = (k) => !!OCEL[k];
