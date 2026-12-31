// Úlohy vozmajstra v misiách pre liehovar v Trenčíne-Zlatovciach (data/misie-lieh.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const LIEH = {
  // Trinásť cisterien
  xlie11: ['Obíď cisterny a dotiahni ventily, cestou sa mohli povoliť.', 'Dotiahnuť ventil', 5, 'Ventily držia, nič nekvapká.'],
  xlie12: ['Niekde kvapká. Potichu obíď cisterny a nájdi ventil, ktorý tečie.', { n: 6, co: 'ventil', zle: 'kvapká', dobre: 'je suchý', kl: 'Pozrieť ďalší', ozn: 'Zavrieť a obaliť handrou' }, 1, 'Ventil je zavretý a ticho.'],
  // Vlak nám kysne
  xlie21: ['Ochlaď cisternu, aby droždie prestalo pracovať.', ['Natiahnuť hadicu', 'Poliať cisternu vodou', 'Zmerať teplotu', 'Zavrieť veko'], 4, 'Melasa je studená a droždie zaspalo.'],
  xlie22: ['Pekár čaká s vedrom. Naber mu penu z cisterny.', ['Podať vedro', 'Nabrať penu', 'Vrátiť plné vedro'], 3, 'Pekár má kvások na celý týždeň.'],
  // Medený kotol
  kotol1: ['Otoč kotol rúrou preč od stĺpov.', ['Povoliť reťaze', 'Zatočiť kľukou', 'Zatočiť ešte raz', 'Dotiahnuť reťaze'], 4, 'Rúra je otočená, vlak prejde.'],
  kotol2: ['Otoč kotol rúrou na druhú stranu.', ['Povoliť reťaze', 'Zatočiť kľukou', 'Zatočiť ešte raz', 'Dotiahnuť reťaze'], 4, 'Rúra je otočená, vlak prejde.'],
  xlie31: ['Dotiahni reťaze, ktoré držia kotol.', 'Dotiahnuť reťaz', 4, 'Kotol sedí ako prikovaný.'],
  xlie32: ['Z kotla sa ozýva klopkanie. Zisti, čo to je.', ['Priložiť ucho', 'Otvoriť dvierka', 'Vybrať zabudnutú varechu', 'Zavrieť dvierka'], 4, 'Bola to len stará varecha, už je ticho.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeLieh = (k) => !!LIEH[k];
