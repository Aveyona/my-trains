// Nočná zmena vo Vrútkach: miesta v súradniciach stanice (x popri koľaji na východ, z od koľají k mestu). Len údaje bez grafiky, aby ich vedeli čítať aj skúšky.
// Kľúč ani drezina sa v hre nikde neukazujú, hráč dostane len slovný popis. Popis preto musí sedieť s miestom: polohu stien stráži tools/skusky/drezina-hra.mjs.

/** začiatok pred stanicou od mesta (ku každému kľúču najviac asi 30 s behu, pravidlo pre všetky misie), hodina na oblohe */
export const ZAC = [35, 40], HODINA = 1;
/** kde môže visieť kľúč: p = miesto pred stenou, n = smer od steny, kde = popis pre hráča (bez metrov a smerov) */
export const KLUCE = [
  { p: [-26.5, 6.5], n: [-1, 0], kde: 'na kratšej stene nízkej prístavby, ktorá stojí pred hlavnou budovou ako prvá' },
  { p: [-15, 12.2], n: [0, 1], kde: 'na dlhej stene nízkej prístavby, na tej strane, ktorá je od mesta' },
  { p: [5, 7.4], n: [0, 1], kde: 'v tmavom výklenku medzi nízkou prístavbou a hlavnou budovou' },
  { p: [21, 13.7], n: [0, 1], kde: 'na stene hlavnej budovy od mesta, ešte pred jej prvým výbežkom' },
  { p: [50.6, 17.4], n: [0, 1], kde: 'na stene nízkej prístavby, ktorá je prilepená na hlavnú budovu od mesta, medzi jej výbežkami' },
  { p: [109, 14.6], n: [1, 0], kde: 'za rohom nízkej prístavby pri vzdialenejšom výbežku hlavnej budovy, na strane od mesta' },
  { p: [112, 13.7], n: [0, 1], kde: 'na stene hlavnej budovy od mesta, až na jej vzdialenejšom konci' },
  { p: [133, 17.5], n: [-1, 0], kde: 'v uličke medzi hlavnou budovou a skladom, na stene skladu' },
  { p: [142, 23.8], n: [0, 1], kde: 'na zadnej stene skladu, ktorý stojí za hlavnou budovou. Zadná stena je od mesta' },
  { p: [172, 11.4], n: [0, -1], kde: 'na stene skladu za hlavnou budovou, na tej strane, ktorá je ku koľajam' },
];
/** kde asi stojí drezina */
export const KDE_DREZINA = 'na slepej koľaji za vzdialenejším koncom stanice, pri sklade';
/** trasy hliadky [x, z, koľko sekúnd stojí, kam sa pritom díva]; koľko strážnikov chodí, určuje obtiažnosť, berú sa od začiatku */
export const TRASY = [
  [[146, 7, 4, 'z'], [174, 4, 5, 'v'], [160, 9, 2, 's']],
  [[24, 21, 4, 'z'], [62, 23, 3, 's'], [44, 23, 2, 'j']],
  [[112, -8, 4, 'v'], [30, -8, 5, 'z']],
  [[96, 20, 4, 'v'], [126, 18, 4, 'j'], [104, 23, 2, 'z']],
  [[-34, 16, 4, 'z'], [-4, 16, 4, 'v']],
  [[131, 20, 3, 'j'], [131, 2, 5, 's']],
  [[142, 27, 4, 'z'], [182, 27, 4, 'v']],
  [[188, 12, 4, 's'], [190, -9, 4, 'z']],
  [[-44, -4, 5, 'z'], [-6, -8, 4, 'v']],
  [[70, 24, 3, 'z'], [92, 27, 3, 'v']],
  [[170, -13, 4, 'z'], [140, -13, 4, 'v']],
  [[-62, 18, 4, 'v'], [-46, 26, 3, 'z']],
];
/** debny a podvaly, za ktoré sa dá schovať: x, z, dĺžka popri koľaji, šírka, výška, druh */
export const KRYTY = [[-34, 12.5, 3.2, 1.3, 1.7, 0], [-14, 17, 2.6, 1.2, 1.6, 1], [40, 20.5, 2.6, 1.2, 1.6, 1], [84, 21, 3.2, 1.3, 1.7, 0], [133.5, 9.8, 2.6, 1.3, 1.7, 1], [141, 2, 3.2, 1.2, 1.7, 0], [158, 7.5, 3.2, 1.3, 1.7, 0], [164, -1.2, 2.4, 1.1, 1.5, 1], [6, 20, 3.2, 1.3, 1.7, 0], [64, 25.5, 2.6, 1.2, 1.6, 1], [110, 21, 2.6, 1.2, 1.6, 1], [181, 3, 3.2, 1.3, 1.7, 0], [-52, 15, 2.6, 1.2, 1.6, 1]];
export const SMER = { z: [-1, 0], v: [1, 0], j: [0, 1], s: [0, -1] };
/** kde stojí drezina a koľajisko úteku: UZOL = výhybka, za ktorou sa delia trate, CEZ = kade k nej, VETVY = trate za ňou.
    Výhybka je skutočná, na východnom konci stanice 318 m od dreziny: rovno ide koľaj na Kraľovany, do odbočky cez koľajisko koľaj na Martin. Prvá podoba misie mala výhybku až po 1 040 m, majiteľovi to bolo ďaleko */
export const DREZINA = [151, -5], CEZ = [[469, -5]];
export const VETVY = [{ n: 'Martin', cez: [[489, -3.8], [650, 22.6], [1033, 19.5], [1133, 18.1], [1530, 308.7]] }, { n: 'Kraľovany', cez: [[772, -5.5], [1190, 23], [1234, 28], [1288, 35]] }];
