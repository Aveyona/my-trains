// Úlohy vozmajstra v misiách Traťových dielní Rampová v Košiciach (data/misie-rampova.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami, kým vlak stojí. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js, priebeh pri moste a stožiaroch v src/rampova.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const RAMPOVA = {
  // Žeriav nad Hornádom
  xram11: ['Skontroluj reťaze, ktoré držia diely mosta.', 'Dotiahnuť reťaz', 4, 'Diely mosta sú pripútané.'],
  xram12: ['Rameno žeriava sa nesmie za jazdy otočiť. Zaisti ho.', ['Sklopiť rameno', 'Zasunúť čap', 'Zavesiť hák'], 3, 'Rameno je zaistené.'],
  mostdiel1: ['Žeriav je na kraji. Polož prvý diel mosta.', ['Zavesiť diel na hák', 'Otočiť rameno nad rieku', 'Spustiť diel na oporu'], 3, 'Prvý diel leží na opore.'],
  mostdiel2: ['Polož druhý diel mosta.', ['Zavesiť diel na hák', 'Otočiť rameno nad rieku', 'Spustiť diel na pilier'], 3, 'Druhý diel leží na pilieri.'],
  mostdiel3: ['Polož posledný diel a spoj koľaj.', ['Zavesiť diel na hák', 'Otočiť rameno nad rieku', 'Spustiť diel na oporu', 'Zoskrutkovať koľajnice'], 4, 'Most je spojený a koľaj zoskrutkovaná.'],
  // Do prvého vlaku
  xram21: ['Skontroluj kladivá podbíjačky, či nie sú zlomené.', { n: 6, co: 'kladivo', zle: 'je prasknuté', dobre: 'je v poriadku', kl: 'Pozrieť ďalšie', ozn: 'Vymeniť kladivo' }, 1, 'Kladivo je vymenené.'],
  xram22: ['V tme treba vidieť na štrk. Rozsvieť reflektory.', ['Utrieť reflektor', 'Zapojiť kábel', 'Rozsvietiť'], 3, 'Reflektory svietia.'],
  xram23: ['Čata pôjde za strojom peši. Priprav jej náradie.', ['Podať vidly na štrk', 'Podať vodováhu', 'Rozdať lampy'], 3, 'Čata má všetko.'],
  // Tri stožiare
  xram31: ['Stožiare sú dlhé. Skontroluj, či ich držia popruhy.', 'Dotiahnuť popruh', 4, 'Stožiare držia.'],
  xram32: ['Vyber skrutky k pätkám stožiarov.', ['Otvoriť debnu', 'Spočítať skrutky', 'Naložiť debnu'], 3, 'Skrutky sú vo vozni.'],
  stoz1: ['Vietor zlomil prvý stožiar. Vymeň ho.', ['Odpojiť zlomený stožiar', 'Zdvihnúť nový stožiar', 'Dotiahnuť skrutky v pätke'], 3, 'Prvý stožiar stojí.'],
  stoz2: ['Vymeň druhý stožiar.', ['Odpojiť zlomený stožiar', 'Zdvihnúť nový stožiar', 'Dotiahnuť skrutky v pätke'], 3, 'Druhý stožiar stojí.'],
  stoz3: ['Vymeň posledný stožiar a natiahni drôt.', ['Odpojiť zlomený stožiar', 'Zdvihnúť nový stožiar', 'Dotiahnuť skrutky v pätke', 'Natiahnuť drôt'], 4, 'Posledný stožiar stojí a drôt je napnutý.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeRampova = (k) => !!RAMPOVA[k];
