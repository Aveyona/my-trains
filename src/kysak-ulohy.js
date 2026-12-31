// Úlohy vozmajstra v misiách okolo výrobne nosníkov v Kysaku (data/misie-kysak.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KYSAK = {
  // Betón nečaká
  xkys11: ['Skontroluj veká na nádobách, cement nesmie navlhnúť.', 'Dotiahnuť veko', 4, 'Veká tesnia, cement ostane suchý.'],
  xkys12: ['Niekde sa práši cement. Pozri ventily a nájdi ten, ktorý netesní.', { n: 6, co: 'ventil', zle: 'netesní, práši sa z neho', dobre: 'je zavretý', kl: 'Pozrieť ďalší', ozn: 'Zavrieť a zaistiť' }, 1, 'Ventil je zavretý.'],
  xkys13: ['Priprav vozne na prečerpanie, v Kysaku potom netreba čakať.', ['Zložiť kryt z prípojky', 'Skontrolovať tesnenie', 'Pripraviť hadicu'], 3, 'Prípojka je pripravená.'],
  xkys14: ['V nádobe klesol tlak. Uvoľni cement, aby sa dal vyfúknuť.', ['Pozrieť tlakomer', 'Poklepať po nádobe', 'Otvoriť vzduch', 'Zavrieť vzduch'], 4, 'Tlak je v poriadku a cement sa sype.'],
  // Štyridsaťdva metrov
  xkys22: ['Obíď nosník a dotiahni reťaze, ktoré ho držia.', 'Dotiahnuť reťaz', 4, 'Reťaze držia.'],
  xkys23: ['Odovzdaj nosník stavbárom.', ['Skontrolovať hrany nosníka', 'Zaistiť vozne zarážkami', 'Podpísať odovzdanie'], 3, 'Nosník prevzali stavbári, nemá ani škrabanec.'],
  xkys24: ['Jedna podložka pod nosníkom sa posunula. Nájdi ju.', { n: 6, co: 'podložka', zle: 'je posunutá', dobre: 'sedí na mieste', kl: 'Pozrieť ďalšiu', ozn: 'Vrátiť ju klinom' }, 1, 'Podložka je na mieste.'],
  // Skúška mosta
  xkys31: ['Nalož meracie prístroje a upevni snímač na rušeň.', ['Naložiť prístroje', 'Upevniť snímač', 'Zapnúť snímač'], 3, 'Snímač je zapnutý.'],
  mosttest: ['Rušeň stojí na moste. Odmeraj, o koľko sa prehol.', ['Pozrieť snímač', 'Odčítať priehyb', 'Zapísať výsledok'], 3, 'Priehyb je zapísaný.'],
  xkys33: ['Zlož snímač a podpíš zápis zo skúšky.', ['Vypnúť snímač', 'Zložiť snímač', 'Podpísať zápis'], 3, 'Zápis je podpísaný.'],
  xkys34: ['Snímač nahlásil slabú batériu. Vymeň ju, aby sa merania nestratili.', ['Otvoriť kryt snímača', 'Vymeniť batériu', 'Zavrieť kryt', 'Uložiť merania'], 4, 'Merania sú uložené.'],
};
