// Úlohy vozmajstra v misii Vozeň, ktorý klope (data/misie-kosice-nakladna.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KNA = {
  xkna11: ['Poklep kolesá kladivom. Zdravé zvoní, zlé klope.', { n: 8, co: 'koleso', zle: 'klope nahlucho', dobre: 'zvoní čisto', kl: 'Poklepať ďalšie', ozn: 'Označiť kriedou' }, 1, 'Klopúci vozeň je označený.'],
  xkna12: ['Ložisko hreje. Dolej doň olej.', ['Otvoriť viečko ložiska', 'Doliať olej', 'Zavrieť viečko'], 3, 'V ložisku je dosť oleja.'],
  xkna13: ['Jedno koleso má obrúsenú plôšku. Nájdi ho podľa zvuku.', { n: 8, co: 'koleso', zle: 'má plochú stopu', dobre: 'je okrúhle', kl: 'Poklepať ďalšie', ozn: 'Označiť kriedou' }, 1, 'Obrúsené koleso je označené.'],
  xkna14: ['Z ložiska vytiekol olej. Vyčisti ho a naplň.', ['Otvoriť viečko ložiska', 'Vytrieť handrou', 'Naliať olej', 'Zavrieť viečko'], 4, 'Ložisko je čisté a plné.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeKna = (k) => !!KNA[k];
/** pred opravovňou v Košiciach treba posledný vozeň odstaviť, až potom sa misia skončí; volá src/online.js, hotovo = pokračovanie */
export function odstavVozen(h, hotovo) {
  const K = ['Zatiahnuť ručnú brzdu na poslednom vozni', 'Zavesiť tabuľku Do opravy', 'Odvesiť vozeň od vlaku']; let i = 0;
  const kresli = () => h.volby.ukaz('kna', { nadpis: 'Odstav zlý vozeň', pod: 'Opravovňa vozňov Košice', text: 'Klopúci vozeň je posledný. Zaisti ho a nechaj ho tu pre dielňu.', volby: [{ t: K[i], main: 1, f: () => { if (++i < K.length) return kresli(); h.volby.ukaz('kna', null); h.odves(); hotovo(); } }] }); kresli();
}
