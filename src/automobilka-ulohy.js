// Práca pri vlaku v misiách z automobilky pri Trnave (data/misie-automobilka.json). Kreslí ju src/karci.js, miesta sú v src/pomocnik-miesta.js.
import { fotka, naFotke } from './automobilka.js';
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; obr = obrázok v paneli, hz = ktorý kus je pravý, pokus = koľký omyl je posledný, ticho = zvuk nič neprezradí */
export const TAU = {
  xtau12: ['Spočítaj vozne na fotke. Fotoaparát je na vozni hneď za nimi. Prvý vozeň je ten pri rušni.', { n: 7, co: 'vozeň od rušňa', zle: 'má autá pod plachtou', dobre: 'má autá pod plachtou', kl: 'Ísť k ďalšiemu vozňu', ozn: 'Ukázať na tento vozeň', obr: fotka, hz: () => naFotke(), pokus: 2, ticho: 1, omyl: 'Na tomto vozni nič nie je. Druhý omyl si už nemôžeš dovoliť.', neskoro: 'Ukázal si na dva nesprávne vozne. Fotoaparát medzitým niekto zložil a zmizol.' }, 1, 'Fotoaparát je na svetle. Bol v spätnom zrkadle utajeného auta.'],
  xtau31: ['Obíď vozne a dotiahni popruhy na autách.', 'Dotiahnuť popruh', 5, 'Autá držia, môže prísť aj vietor.'],
  xtau32: ['Jeden popruh povolil. Nájdi ho.', { n: 6, co: 'popruh', zle: 'je voľný', dobre: 'drží', kl: 'Skúsiť ďalší', ozn: 'Dotiahnuť' }, 1, 'Popruh drží.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeTau = (k) => !!TAU[k];
