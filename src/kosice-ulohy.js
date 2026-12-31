// Úlohy vozmajstra v misiách košickej nákladnej stanice (data/misie-kosice-nakladna.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
import { Debny, Navadzanie, Obrysnica } from './kosice-hry.js';
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KNA = {
  xkna11: ['Poklep kolesá kladivom. Zdravé zvoní, zlé klope.', { n: 8, co: 'koleso', zle: 'klope nahlucho', dobre: 'zvoní čisto', kl: 'Poklepať ďalšie', ozn: 'Označiť kriedou' }, 1, 'Klopúci vozeň je označený.'],
  xkna12: ['Ložisko hreje. Dolej doň olej.', ['Otvoriť viečko ložiska', 'Doliať olej', 'Zavrieť viečko'], 3, 'V ložisku je dosť oleja.'],
  xkna13: ['Jedno koleso má obrúsenú plôšku. Nájdi ho podľa zvuku.', { n: 8, co: 'koleso', zle: 'má plochú stopu', dobre: 'je okrúhle', kl: 'Poklepať ďalšie', ozn: 'Označiť kriedou' }, 1, 'Obrúsené koleso je označené.'],
  xkna14: ['Z ložiska vytiekol olej. Vyčisti ho a naplň.', ['Otvoriť viečko ložiska', 'Vytrieť handrou', 'Naliať olej', 'Zavrieť viečko'], 4, 'Ložisko je čisté a plné.'],
  // Kulisy do Prešova
  xkna21: ['Nalož debny tak, aby sa v Prešove dali vyložiť po poradí.', { hra: () => new Debny() }, 1, 'Debny sú vo vozni v správnom poradí.'],
  xkna22: ['Zrkadlo stojí na povrazoch. Zaisti ho.', ['Podložiť zrkadlo vankúšmi z kresiel', 'Priviazať ho k stene vozňa', 'Potiahnuť za povraz, či drží'], 3, 'Zrkadlo drží.'],
  // Veteráni na rampe
  xkna31: ['Naveď autá po rampe na vozeň a pripútaj ich.', { hra: () => new Navadzanie() }, 1, 'Všetky tri autá stoja na vozni a sú pripútané.'],
  xkna32: ['Premeraj autá pod obrysnicou.', { hra: () => new Obrysnica() }, 1, 'Všetky autá sa pod rám zmestia, môže sa ísť.'],
  xkna33: ['Jeden popruh sa cestou povolil. Nájdi ho.', { n: 6, co: 'popruh', zle: 'je voľný', dobre: 'je napnutý', kl: 'Skúsiť ďalší', ozn: 'Dotiahnuť popruh' }, 1, 'Popruh je dotiahnutý.'],
};
/** úlohy, ktoré prídu ešte pred odchodom, kým sa vlak nakladá */
export const PRED_KNA = ['xkna21', 'xkna31', 'xkna32'];
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeKna = (k) => !!KNA[k];
/** pred opravovňou v Košiciach treba posledný vozeň odstaviť, až potom sa misia skončí; volá src/online.js, hotovo = pokračovanie */
export function odstavVozen(h, hotovo) {
  const K = ['Zatiahnuť ručnú brzdu na poslednom vozni', 'Zavesiť tabuľku Do opravy', 'Odvesiť vozeň od vlaku']; let i = 0;
  const kresli = () => h.volby.ukaz('kna', { nadpis: 'Odstav zlý vozeň', pod: 'Opravovňa vozňov Košice', text: 'Klopúci vozeň je posledný. Zaisti ho a nechaj ho tu pre dielňu.', volby: [{ t: K[i], main: 1, f: () => { if (++i < K.length) return kresli(); h.volby.ukaz('kna', null); h.odves(); hotovo(); } }] }); kresli();
}
