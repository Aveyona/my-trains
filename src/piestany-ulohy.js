// Úlohy vozmajstra v misiách zo skladu dreva Piešťany (data/misie-piestany.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** trámy pod sochu v misii Dvadsaťdva ton ticha: dáva ich src/piestany.js až po zdvihu žeriava, na serveri MYTN_PIESTANY_TRAMY v includes/piestany.php */
export const TRAMY = ['xpie34', 'xpie35', 'xpie36'];
const TRAM = (k) => [`Žeriav nadvihol sochu a vozeň sa nakláňa. Podlož ${k} trám.`, ['Podložiť trám', 'Doraziť ho kladivom', 'Zakývať žeriavnikovi'], 3, `${k[0].toUpperCase() + k.slice(1)} trám drží.`];
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const PIESTANY = {
  // Kmeň, ktorý nesedí
  xpie11: ['Plátno nesmie v kabíne navlhnúť ani sa zlomiť.', ['Zabaliť ho do suchého papiera', 'Vložiť do rúry na výkresy', 'Schovať za skrinku s náradím'], 3, 'Obraz je v suchu a nikto ho nevidí.'],
  xpie12: ['Kupec sa vypytuje na kmeň s číslom, ktorý chýba. Zmeň mu stopu.', ['Prepísať číslo kriedou', 'Zakryť čelo kmeňa kôrou', 'Pokrčiť plecami'], 3, 'Kupec si myslí, že kmeň ide iným vlakom.'],
  // Bahno nepočká
  xpie21: ['Vedúca skladu hlási, že jej chýba skladník. Pozri sudy.', { n: 6, co: 'sud', zle: 'si pohmkáva ľudovku', dobre: 'je ticho', kl: 'Zakývať ďalším', ozn: 'Vyprevadiť skladníka' }, 1, 'Skladník ide domov vlakom na druhú stranu. Chrbát má ako nový.'],
  xpie22: ['Bahno chladne. Prikry sudy dekami.', 'Prikryť sud dekou', 4, 'Sudy sú zakuklené, teplo ostane vnútri.'],
  xpie23: ['Jedno veko nadskakuje ako na hrnci.', ['Zľahka ho pootvoriť', 'Vypustiť paru', 'Zavrieť veko a sadnúť si naň'], 3, 'Veko sedí. Vozmajster tiež.'],
  // Dvadsaťdva ton ticha
  xpie31: ['Socha pri rozjazde zastonala. Nájdi miesto, kde sa železo hýbe.', { n: 5, co: 'klin', zle: 'sa kýve', dobre: 'je pevný', kl: 'Ohmatať ďalší', ozn: 'Dotĺcť klin' }, 1, 'Klin drží a socha mlčí.'],
  xpie32: ['Na sochu sadá dážď a hrdza farbí vozeň.', ['Rozvinúť plachtu', 'Prehodiť ju cez sochu', 'Priviazať rohy'], 3, 'Socha je v suchu.'],
  xpie33: ['Ľudia na nástupišti sa pýtajú, čo vezieš. Ukáž im to.', ['Odhrnúť roh plachty', 'Nechať ich pozrieť sa', 'Zakryť sochu'], 3, 'Pamätníci sochu spoznali.'],
  xpie34: TRAM('prvý'), xpie35: TRAM('druhý'), xpie36: TRAM('tretí'),
  // Cez obrysnicu
  xpie41: ['Medzi kmeňmi sa vezie veverička.', ['Pozrieť medzi kmene', 'Vylákať ju orechom', 'Zaniesť ju k stromom'], 3, 'Veverička je na strome a orech si nechala.'],
  xpie42: ['Kôra sa sype na brzdy. Nájdi zanesený vozeň.', { n: 3, co: 'vozeň', zle: 'má kôru na brzdách', dobre: 'je čistý', kl: 'Pozrieť ďalší', ozn: 'Vymiesť kôru' }, 1, 'Brzdy sú čisté.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? trámy vedie src/piestany.js */
export const jePiestany = (k) => !!PIESTANY[k] && !TRAMY.includes(k);
