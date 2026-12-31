// Úlohy vozmajstra v misiách do huty Kovohuty v Krompachoch (data/misie-krompachy.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KROMPACHY = {
  // Zvon v šrote
  xkro11: ['Porovnaj váhu vozňov s papiermi. Zvon je v tom, ktorý je ťažší.', { n: 6, co: 'vozeň', zle: 'je o 300 kg ťažší, než píšu papiere', dobre: 'váži presne podľa papierov', kl: 'Odvážiť ďalší', ozn: 'Tu je zvon' }, 1, 'Zvon je nájdený.'],
  xkro12: ['Vylož zvon z vozňa skôr, než šrot pôjde do pece.', ['Odhrnúť staré káble', 'Obviazať zvon popruhom', 'Zložiť zvon na rampu'], 3, 'Zvon stojí bezpečne na rampe.'],
  xkro13: ['Poklepkaj na steny vozňov. Kde je zvon, tam to zazvoní.', { n: 6, co: 'vozeň', zle: 'odpovedal tichým cinknutím', dobre: 'len tupo buchol', kl: 'Poklepať na ďalší', ozn: 'Tu je zvon' }, 1, 'Zvon je nájdený.'],
  // Studená pec
  xkro21: ['Mokrý koks primrzol ku klapkám. Uvoľni ich.', 'Oklepať klapku', 5, 'Klapky sa hýbu.'],
  xkro22: ['K peci pôjdu vozne prvé. Priprav na ich čelo lampu.', ['Utrieť lampu', 'Zapnúť lampu', 'Zakývať rušňovodičovi'], 3, 'Čelo vozňov je vidno.'],
  // Deväť vozňov
  xkro31: ['Skontroluj reťaze, ktorými je tank pripútaný.', 'Dotiahnuť reťaz', 4, 'Tank sa nepohne.'],
  xkro32: ['Jeden zväzok koľajníc sa posunul. Nájdi ho.', { n: 6, co: 'zväzok', zle: 'je posunutý', dobre: 'leží rovno', kl: 'Pozrieť ďalší', ozn: 'Zaistiť popruhom' }, 1, 'Koľajnice sú zaistené.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeKrompachy = (k) => !!KROMPACHY[k];
