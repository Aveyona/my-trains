// Úlohy vozmajstra v misiách do terminálu a do Prefy pri Hornom Hričove (data/misie-hricov.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const HRICOV = {
  // Váha neklame
  xhri11: ['Obíď cisterny a pozri, či sú plomby celé.', 'Skontrolovať plombu', 5, 'Všetky plomby sú celé.'],
  xhri12: ['Na jednej cisterne je niečo navyše. Nájdi to.', { n: 6, co: 'cisterna', zle: 'má pod sebou krabičku s anténou', dobre: 'je v poriadku', kl: 'Posvietiť pod ďalšiu', ozn: 'Označiť prístroj' }, 1, 'Prístroj sa našiel.'],
  // Stopy v betóne
  xhri21: ['Na stúpačke rušňa sú biele stopy. Prezri ich.', ['Pozrieť stopu', 'Odmerať stopu', 'Zapísať, čo zmizlo'], 3, 'Boli to labky.'],
  xhri22: ['Stopy vedú po vozňoch. Skontroluj veká.', 'Dotiahnuť veko', 4, 'Veká sú zatvorené.'],
  xhri23: ['Choď po stopách labiek od haly k rušňu.', ['Pozrieť stopu pri druhom vozni', 'Pozrieť stopu pri prvom vozni', 'Pozrieť do kabíny'], 3, 'V kabíne spí pes.'],
  // Kvapka za kvapkou
  xhri31: ['Spod jednej cisterny kvapká. Nájdi ventil.', { n: 6, co: 'cisterna', zle: 'kvapká z ventilu', dobre: 'je suchá', kl: 'Posvietiť pod ďalšiu', ozn: 'Podložiť nádobu' }, 1, 'Nádoba je pod ventilom.'],
  xhri32: ['Nádoba je skoro plná, vymeň ju.', ['Zavrieť plnú nádobu', 'Odložiť ju bokom', 'Podložiť prázdnu nádobu'], 3, 'Prázdna nádoba je na mieste.'],
  xhri33: ['Odovzdaj nádobu a zaslep ventil.', ['Vyprázdniť nádobu', 'Dotiahnuť ventil', 'Nasadiť záslepku'], 3, 'Ventil je zaslepený.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeHricov = (k) => !!HRICOV[k];
