// Úlohy strelca vo vojenských misiách s pancierovým vlakom. Samostatne, aby src/karci.js neťahal zvyšok hry.
/** úlohy strelca: [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; kreslí ich src/karci.js. Úlohy, ktoré sú aj v CIELE, sa robia skutočnou streľbou (src/strelba.js), tlačidlá sú pri nich len náhrada, keď vlak kanón nemá alebo už odišiel. */
export const STRELEC = {
  xbun11: ['Traf prvý terč.', ['Nabiť cvičný náboj', 'Zamieriť na stred', 'Vystreliť'], 3, 'Terč má dieru presne v strede.'],
  xbun12: ['Traf dva terče za sebou.', ['Nabiť', 'Zamieriť na bližší terč', 'Vystreliť', 'Znova nabiť', 'Zamieriť na vzdialený terč', 'Vystreliť'], 6, 'Oba terče sú dole.'],
  xbun13: ['Dokonči cvičenie, ostali dva malé terče.', ['Nabiť', 'Vystreliť na ľavý terč', 'Znova nabiť', 'Vystreliť na pravý terč'], 4, 'Všetkých päť terčov je dole.'],
  xbun14: ['Počkaj, kým sa terč vo vetre postaví rovno.', { n: 6, co: 'pohľad', zle: 'terč stojí rovno', dobre: 'terč sa ešte kýve', kl: 'Počkať', ozn: 'Vystreliť' }, 1, 'Trafené aj vo vetre.'],
  xbun21: ['Nájdi na balvane prasklinu a traf ju.', { n: 6, co: 'miesto', zle: 'je tu prasklina', dobre: 'je tu pevný kameň', kl: 'Zamieriť inam', ozn: 'Vystreliť' }, 1, 'Balvan je na kusy.'],
  xbun22: ['Zhoď uvoľnený kameň zo svahu.', ['Pozrieť, či pod svahom nikto nie je', 'Nabiť', 'Zamieriť pod kameň', 'Vystreliť'], 4, 'Kameň je dole.'],
  xbun23: ['Rozbi skalu na koľaji, treba tri rany.', ['Nabiť', 'Prvá rana', 'Nabiť', 'Druhá rana', 'Nabiť', 'Tretia rana'], 6, 'Skala je preč.'],
  xbun24: ['Odprac kmeň z priekopy.', ['Nabiť', 'Zamieriť na kmeň', 'Vystreliť'], 3, 'Priekopa je čistá.'],
  xbun31: ['Nájdi vozeň ďalekohľadom.', { n: 7, co: 'koľaj', zle: 'tu ide prázdny vozeň', dobre: 'je prázdna', kl: 'Pozrieť ďalej', ozn: 'To je on' }, 1, 'Vozeň je na dohľad.'],
  xbun32: ['Spomaľ vozeň, mier na podvozok.', ['Nabiť', 'Zamieriť pred vozeň', 'Vystreliť na podvozok'], 3, 'Vozeň spomalil.'],
  xbun33: ['Zastav vozeň skôr, ako prejde stanicou.', ['Nabiť', 'Vystreliť na prednú nápravu', 'Znova nabiť', 'Vystreliť na zadnú nápravu'], 4, 'Vozeň stojí.'],
  xbun34: ['Zisti, ktorý vozeň je ten pravý.', { n: 6, co: 'znak', zle: 'má kolesá na koľajniciach', dobre: 'patrí maringotke', kl: 'Pozrieť lepšie', ozn: 'Označiť pravý vozeň' }, 1, 'Stopa je správna.'],
  xbun41: ['Zhoď ľad visiaci nad koľajou.', ['Nabiť', 'Zamieriť na korene ľadu', 'Vystreliť'], 3, 'Ľad je dole.'],
  xbun42: ['Lám ľad kúsok po kúsku.', 'Vystreliť do ľadu', 4, 'Cesta je o kus dlhšia.'],
  xbun43: ['Zbúraj stenu, začni naspodku.', ['Nabiť', 'Rana naspodok', 'Nabiť', 'Rana doprostred', 'Nabiť', 'Rana navrch'], 6, 'Stena je dole.'],
  xbun44: ['Rozohrej kanón a vyskúšaj ho na ľade.', ['Priložiť ohrievač', 'Otočiť vežou', 'Nabiť', 'Vystreliť do ľadu'], 4, 'Kanón sa zase hýbe.'],
  xbun51: ['Nájdi v diaľke svetlá vlaku.', { n: 8, co: 'svetlo', zle: 'sa hýbe po koľaji', dobre: 'je len pouličná lampa', kl: 'Pozrieť na ďalšie', ozn: 'To je vlak' }, 1, 'Vlak je na dohľad.'],
  xbun52: ['Traf anténu na streche lokomotívy.', ['Nabiť', 'Zamieriť na strechu', 'Vystreliť na anténu'], 3, 'Anténa je preč.'],
  xbun53: ['Zastav lokomotívu, vozne nechaj celé.', ['Nabiť', 'Zamieriť na lokomotívu', 'Prvá rana', 'Znova nabiť', 'Druhá rana'], 5, 'Lokomotíva stojí.'],
  xbun54: ['Počkaj, kým sa v hmle ukážu svetlá.', { n: 7, co: 'pohľad', zle: 'svetlá sú vidno', dobre: 'je len hmla', kl: 'Počkať', ozn: 'Vystreliť' }, 1, 'Trafené v pravej chvíli.'],
  xbun61: ['Zhoď terče, šetri náboje.', ['Nabiť', 'Prvý terč', 'Znova nabiť', 'Druhý terč'], 4, 'Terče sú dole.'],
  xbun62: ['Nájdi v zátarase slabé miesto.', { n: 8, co: 'miesto', zle: 'je tu len ľad', dobre: 'je tu kameň', kl: 'Zamieriť inam', ozn: 'Vystreliť' }, 1, 'Zátaras je na kusy.'],
  xbun63: ['Dokonči cvičenie na vyradenom rušni.', ['Pozrieť, či je rušeň prázdny', 'Nabiť', 'Prvá rana', 'Znova nabiť', 'Posledná rana'], 5, 'Cvičenie je splnené.'],
  xbun64: ['Máš jediný pokus, zamier poriadne.', ['Nabiť', 'Zamieriť', 'Zadržať dych', 'Vystreliť'], 4, 'Trafené na prvý raz.'],
};
/** na čo sa pri úlohe strieľa (hľadanie vozňa a svetiel tu nie je): [druh cieľa pre kanon.ciel(), koľko cieľov, koľko zásahov každý vydrží] */
export const CIELE = {
  xbun11: ['terc', 1, 1], xbun12: ['terc', 2, 1], xbun13: ['terc', 2, 1], xbun14: ['terc', 1, 1], xbun21: ['skala', 1, 2], xbun22: ['skala', 1, 1], xbun23: ['skala', 1, 3], xbun24: ['skala', 1, 1],
  xbun32: ['vozen', 1, 1], xbun33: ['vozen', 1, 2], xbun41: ['lad', 1, 1], xbun42: ['lad', 2, 2], xbun43: ['lad', 3, 1], xbun44: ['lad', 1, 1],
  xbun52: ['rusen', 1, 1], xbun53: ['rusen', 1, 2], xbun54: ['rusen', 1, 1], xbun61: ['terc', 2, 1], xbun62: ['lad', 1, 3], xbun63: ['rusen', 1, 2], xbun64: ['terc', 1, 1],
};
