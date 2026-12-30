// Aké svetlá má ktorý rad: obyčajná žiarovka (teplá, slabšia), halogén (biely s nádychom do žlta) alebo LED (studená biela, najsilnejšia).
// Rozmiestnenie a počet svetiel sú v modeloch rušňov. Čo je odhad, je napísané v odovzdanie/depo-a-rusne.md.
/** f = farba svetla, l = farba skla svietidla (nad 1 presvieti), s = sila lúča oproti halogénu */
export const DRUHY = {
  ziarovka: { f: 0xffd9a0, l: [1.5, 1.2, 0.78], s: 0.62 },
  halogen: { f: 0xfff0d4, l: [1.55, 1.42, 1.15], s: 1 },
  led: { f: 0xe9f1ff, l: [1.5, 1.62, 1.8], s: 1.2 },
};
const ZIAR = '110 130 131 140 181 183 210 230 240 721 735 742 749 751 752 770 771 781 710 720 731 810 811 830 850 69muv 69muvr elektraren drezina', LED = '381 383 7426 193 1932 1933 1934 1935 561 660 661 8131 8611';
const T = new Map([...ZIAR.split(' ').map((k) => [k, 'ziarovka']), ...LED.split(' ').map((k) => [k, 'led'])]);
/** druh svetiel podľa radu, aj pre vlastné vozidlo (350q1a) */
export const druhSvetiel = (id) => T.get(String(id ?? '').split('q')[0].toLowerCase()) || 'halogen';
