// Úlohy vozmajstra v misiách opravovne vozňov v Trnave (data/misie-trnava.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; ine = druhý odlišný kus, ktorý nie je ten hľadaný: { t = ako zaznel, zle = čo povie hra, keď ho hráč označí }, zvuk = poklep hľadaného a iného kusu (src/kladivko.js) */
export const TRNAVA = {
  // Dutý zvuk
  xtrn11: ['Klop kladivkom na kolesá a počúvaj. Zdravé zvoní, prasknuté drnčí, hľadané miesto znie duto.', { n: 8, co: 'koleso', zle: 'znie duto, niečo je v ňom', dobre: 'zvoní čisto', ine: { t: 'drnčí, je prasknuté', zle: 'Toto koleso je prasknuté, to opravia v dielni. Hľadaj miesto, ktoré znie duto.' }, zvuk: ['duto', 'drnci'], ozn: 'Tu je správa' }, 1, 'Zvinutý papierik je von. Je na ňom samé číslo.'],
  xtrn12: ['Vymeň správu za recept na bábovku a skrýšu zavri.', ['Odpísať správu', 'Napísať recept na bábovku', 'Vložiť recept do skrýše', 'Zotrieť odtlačky'], 4, 'Tri vajcia, hrnček mlieka a nikto nič nevie.'],
  xtrn13: ['Klop na brzdové klátiky. Za jedným je skrýša.', { n: 8, co: 'klátik', zle: 'znie duto, niečo je za ním', dobre: 'drží', ine: { t: 'drnčí, je uvoľnený', zle: 'Tento klátik je len uvoľnený, dotiahnu ho v dielni. Hľadaj ten, ktorý znie duto.' }, zvuk: ['duto', 'klatikV'], klatik: 1, ozn: 'Tu je správa' }, 1, 'Zvinutý papierik je von. Je na ňom samé číslo.'],
  // Šatňa na kolesách
  xtrn21: ['Pomôž obrane do šatne. V kopačkách sa po schodíkoch lezie zle.', ['Podať ruku prvému', 'Podať ruku druhému', 'Zdvihnúť stratenú kopačku', 'Spočítať, či sú štyria'], 4, 'Obrana je v šatni.'],
  xtrn22: ['Zober zálohu aj s taškami.', ['Naložiť tašky s dresmi', 'Pomôcť zálohe nastúpiť', 'Zavrieť dvere šatne'], 3, 'Záloha je v šatni.'],
  xtrn23: ['Útočníci majú v rukách malinovky. Dostaň ich do šatne.', ['Zapískať na útočníkov', 'Podržať malinovky', 'Pomôcť útoku nastúpiť', 'Spočítať, či ich je jedenásť'], 4, 'Je ich jedenásť, môžeme hrať.'],
  xtrn24: ['Lopta sa zakotúľala niekam pod vlak. Nájdi, pri ktorom vozni je.', { n: 5, co: 'vozeň', zle: 'skrýva loptu pri kolese', dobre: 'má pod sebou len štrk', kl: 'Pozrieť pod ďalší', ozn: 'Vytiahnuť loptu' }, 1, 'Lopta je na svete a drží vzduch.'],
  // Vozeň vo vzduchu, robí žeriavnik; vodičovu časť vedie src/trnava.js
  trzdvih: ['Zaves vozeň na žeriav a zdvihni ho.', ['Zavesiť hák vpredu vľavo', 'Zavesiť hák vpredu vpravo', 'Zavesiť hák vzadu vľavo', 'Zavesiť hák vzadu vpravo', 'Zdvihnúť vozeň'], 5, 'Vozeň visí vo vzduchu.'],
  trpodv: ['Staré podvozky sú vonku. Vymeň ich za nové.', ['Odkotúľať staré podvozky', 'Pripraviť nové podvozky', 'Namazať čapy'], 3, 'Nové podvozky sú na koľaji.'],
  trspust: ['Podvozky sú pod vozňom. Spusti ho na ne.', ['Spustiť o kúsok', 'Skontrolovať čapy', 'Spustiť vozeň', 'Odopnúť háky'], 4, 'Vozeň sedí na nových podvozkoch.'],
  // Kapela drží takt
  xtrn41: ['Noty lietajú po nástupišti. Pozbieraj ich a zorad.', ['Zdvihnúť stranu jeden', 'Zdvihnúť stranu dva', 'Utrieť stranu tri', 'Podať noty kapelníkovi'], 4, 'Noty sú kompletné.'],
  xtrn42: ['Trombónu sa zasekol posuvný diel.', ['Kvapnúť olej', 'Potiahnuť posuvný diel', 'Vyskúšať tón'], 3, 'Trombón zase hrá.'],
};
/** je to úloha opravovne? */
export const jeTrnava = (k) => !!TRNAVA[k];
/** úlohy žeriavnika, pri ktorých vlak stojí v hale podľa src/trnava.js */
export const jeZeriav = (k) => /^tr(zdvih|podv|spust)$/.test(k);
