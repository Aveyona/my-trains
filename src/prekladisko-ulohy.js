// Úlohy vozmajstra v misiách z kontajnerového prekladiska v Žiline (data/misie-prekladisko.json). S druhým hráčom ich robí jeho postava, prvé dve misie prejde aj sám hráč tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const PREKLAD = {
  // Dvojča
  xkon11: ['Obíď kontajnery ako pri bežnej kontrole a nájdi vymenenú plombu.', { n: 8, co: 'plomba', zle: 'má iné číslo ako v papieroch', dobre: 'sedí s papiermi', kl: 'Pozrieť ďalšiu', ozn: 'Zapísať číslo' }, 1, 'Číslo plomby je zapísané.'],
  xkon12: ['Zaisti kontajner, ktorý sa kýve.', ['Zatlačiť kontajner na čap', 'Otočiť zámok', 'Zakývať rušňovodičovi'], 3, 'Kontajner drží.'],
  // 28 800 kačičiek
  xkon21: ['Dvere kontajnera nedržia. Zaviaž ich, kým nevypadne viac kačičiek.', ['Nahádzať kačičky späť', 'Pritlačiť dvere', 'Obtočiť povraz', 'Utiahnuť uzol'], 4, 'Dvere držia na povraze.'],
  xkon22: ['Nájdi kontajner, ktorý píska.', { n: 6, co: 'kontajner', zle: 'píska, keď doň ťukneš', dobre: 'je ticho', kl: 'Zaklopať na ďalší', ozn: 'Zaviazať dvere' }, 1, 'Sú v ňom kačičky, dvere držia na povraze.'],
  // Autá v krabiciach
  xkon31: ['Ulož prekladačom posledný kontajner.', ['Zachytiť kontajner', 'Zdvihnúť ho nad vozeň', 'Spustiť ho na čapy', 'Zamknúť štyri zámky'], 4, 'Kontajner je uložený a zamknutý.'],
  xkon32: ['Obíď obe časti vlaku a nájdi zámok, ktorý nie je zamknutý.', { n: 9, co: 'vozeň', zle: 'má otvorený zámok', dobre: 'má zámky zamknuté', kl: 'Skontrolovať ďalší', ozn: 'Zamknúť zámok' }, 1, 'Všetky zámky sú zamknuté.'],
  xkon33: ['Kontajner nesedí na čapoch. Preložíš ho prekladačom.', ['Odomknúť zámky', 'Nadvihnúť kontajner', 'Vyrovnať ho a spustiť', 'Zamknúť štyri zámky'], 4, 'Kontajner sedí rovno.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jePreklad = (k) => !!PREKLAD[k];
