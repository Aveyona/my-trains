// Úlohy vozmajstra v misiách okolo papierne a teplárne v Žiline (data/misie-zilina.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const ZIL = {
  // Ľahké debny
  xzil11: ['Jedna debna hrkoce. Zatras každou a nájdi ju.', { n: 6, co: 'debna', zle: 'hrkoce ako plechovka', dobre: 'je ticho', kl: 'Zatriasť ďalšou', ozn: 'Vypchať handrami' }, 1, 'Debna je ticho.'],
  xzil12: ['Na debne praskla doska. Zakry ju.', ['Zatlačiť šrot dnu', 'Pribiť novú dosku', 'Zotrieť hrdzu z debny'], 3, 'Debna je ako nová.'],
  // Strategická surovina
  xzil21: ['Obíď vozne a skontroluj, či sú dvere zavreté.', 'Skontrolovať dvere', 5, 'Všetky dvere držia.'],
  xzil22: ['Z vozňa trčí rozmotaný papier. Uprac ho.', ['Namotať papier na kotúč', 'Podať kotúč do vozňa', 'Zavrieť dvere'], 3, 'Po papieri niet ani stopy.'],
  // Tisíc ton do rána
  xzil31: ['Obíď vozne a skontroluj klapky.', 'Skontrolovať klapku', 5, 'Klapky sú v poriadku.'],
  xzil33: ['Z jednej klapky sa sype uhlie. Nájdi ju.', { n: 6, co: 'klapka', zle: 'sype, je voľná', dobre: 'je zavretá', kl: 'Skúsiť ďalšiu', ozn: 'Zavrieť a zaistiť' }, 1, 'Klapka je zaistená.'],
  xzil32: ['Otvor klapky na vozňoch, uhlie sa vysype pod prístrešok.', 'Otvoriť klapku', 6, 'Vozne sú prázdne.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeZil = (k) => !!ZIL[k];
