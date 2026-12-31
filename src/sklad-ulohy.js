// Úlohy v misiách skladu dreva v Považskej Bystrici (data/misie-sklad-pb.json). Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js, hľadanie falošných ciach pred odchodom je v src/sklad-misia.js.
/** povely píšťalou: [čo sa hvízda, čo znamená, dĺžky tónov v s]. Znenie je z nemeckých predpisov (Zp 2 až Zp 4), že platilo aj u nás, je úsudok */
export const HVIZD = { 1: ['Jeden krátky', 'Pritiahnuť brzdy zľahka', [0.22]], 2: ['Tri krátke', 'Utiahnuť brzdy naplno', [0.2, 0.2, 0.2]], 3: ['Dva dlhšie', 'Povoliť brzdy', [0.75, 0.75]] };
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; hvizd = povely, ktoré dáva vodič: [čo sa deje, ktorý povel treba] */
export const SKLAD = {
  // Lopta zo Žiliny
  xpbs21: ['Chyť loptu, kým neodskáče do Púchova.', ['Skočiť po lopte', 'Vyloviť ju spod vozňa', 'Bežať za ňou popri vlaku', 'Priviazať ju špagátom'], 4, 'Lopta je priviazaná.'],
  xpbs22: ['Jedno brvno na bránku kravu nevydrží. Nájdi ho skôr než krava.', { n: 6, co: 'brvno', zle: 'zapraskalo, to by krava zlomila', dobre: 'drží', kl: 'Oprieť sa o ďalšie', ozn: 'Vyradiť brvno' }, 1, 'Na bránku ostali len pevné brvná.'],
  xpbs23: ['Nájdi loptu v uhlí.', ['Odhrnúť uhlie', 'Vytiahnuť čiernu guľu', 'Zistiť, že je to uhlie', 'Vytiahnuť druhú čiernu guľu', 'Umyť loptu'], 5, 'Lopta je na svete.'],
  // Hvizd pre brzdára: vodič hvízda, brzdár brzdí
  xpbs31: ['Čakaj na hvizd a urob, čo znamená.', { hvizd: [['Vlak stojí, brzdy len vyskúšajte.', 1], ['Zľahka to držalo. Teraz naplno.', 2], ['Brzdy držia, vlak má byť znova voľný.', 3]] }, 3, 'Povely sedia.'],
  xpbs32: ['Čakaj na hvizd a urob, čo znamená.', { hvizd: [['Vozne sa pomaly pohli dozadu, treba ich udržať.', 2], ['Stoja. Povoľte ich, nech sa dá popotiahnuť.', 3], ['K zarážadlu pôjdete opatrne, brzdy nech len trochu držia.', 1]] }, 3, 'Brzdy sú pripravené.'],
  xpbs33: ['Čakaj na hvizd a urob, čo znamená.', { hvizd: [['Klátiky sú mokré, nech sa len zľahka dotknú kolies.', 1], ['Voda je dole. Povoľte, nech sa klátiky nezohrejú.', 3], ['Posledná skúška, brzdite naplno.', 2]] }, 3, 'Brzdy sú suché.'],
};
/** úlohy, ktoré sám hráč urobí tlačidlami; povely píšťalou potrebujú dvoch */
export const jeSklad = (k) => !!SKLAD[k] && !SKLAD[k][1].hvizd;
