// Úlohy vozmajstra v misiách do továrne Chemosvit vo Svite (data/misie-svit.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const SVIT = {
  // Biele zrnká
  xsvi11: ['Obíď vozne a dotiahni veká na nádobách.', 'Dotiahnuť veko', 5, 'Veká sú zatvorené.'],
  xsvi12: ['Z jednej nádoby syčí vzduch. Nájdi, z ktorej.', { n: 6, co: 'nádoba', zle: 'syčí pri ventile', dobre: 'je tichá', kl: 'Počúvať ďalšiu', ozn: 'Zatvoriť ventil' }, 1, 'Ventil je zatvorený.'],
  xsvi13: ['Na lávke vozňa sú rozsypané zrnká, šmýka sa na nich.', ['Vziať metlu', 'Zmiesť zrnká do vreca', 'Zaviazať vrece'], 3, 'Lávka je čistá.'],
  // Vlečka, ktorou nechodia vlaky
  xsvi21: ['Na vlečke bude tma. Skontroluj svetlo na konci vlaku.', ['Utrieť svetlo', 'Zapnúť svetlo', 'Zakývať rušňovodičovi'], 3, 'Koniec vlaku je vidno.'],
  xsvi22: ['Vozne dlho stáli. Pozri, či sú brzdy odistené.', 'Povoliť ručnú brzdu', 4, 'Brzdy sú povolené.'],
  // Fólie na hranicu
  xsvi31: ['Skontroluj kliny pri kotúčoch fólie.', 'Zatlačiť klin', 5, 'Kotúče držia.'],
  xsvi32: ['Jedny dvere nie sú dovreté. Nájdi ich.', { n: 6, co: 'dvere', zle: 'nie sú dovreté', dobre: 'sú zatvorené', kl: 'Skúsiť ďalšie', ozn: 'Zavrieť a zaistiť' }, 1, 'Dvere sú zaistené.'],
  xsvi33: ['Kotúč sa pohol. Zaisti ho popruhom.', ['Podložiť klin', 'Prehodiť popruh', 'Dotiahnuť račňu'], 3, 'Kotúč je zaistený.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeSvit = (k) => !!SVIT[k];
