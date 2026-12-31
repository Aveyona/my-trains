// Úlohy pri vlaku v leopoldovských misiách. LEOPOLDOV (data/misie-leopoldov.json) robí vozmajster alebo sám hráč tlačidlami, VAZNICA (data/misie-vaznica.json) len druhý hráč, ktorý je dozorca. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
// Postavy sú vymyslené. Vnútro ani stráženie skutočnej väznice sa v hre nezobrazuje.
const sedi = ['sú v ňom traja a hrajú karty', 'je prázdny a dvere držia', 'sú v ňom štyria a hádajú sa o okno', 'sú v ňom štyria a spia'];
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const LEOPOLDOV = {
  // Neviditeľný atrament
  xleo11: ['Prejdi cisterny a nájdi tú, ktorá vonia citrónom.', { n: 6, co: 'cisterna', zle: 'vonia citrónom, niekto pri nej písal', dobre: ['vonia ako liehovar', 'vonia ako liehovar, len viac', 'nevonia, zato kvapká z nej rosa', 'je studená a čistá'], kl: 'Privoňať k ďalšej', ozn: 'Pozrieť pri ventile', chyba: 'Tu nikto nepísal, hľadaj ďalej.' }, 1, 'Pri ventile je polovica citróna. Listy treba zohriať, písmo sa ukáže teplom.'],
  // Vlak dlhý 192 kilometrov
  xleo21: ['Prezri zeminu, do výstavy patrí len tá z bašty.', ['Prekopnúť kopu', 'Vytiahnuť trpaslíka', 'Prikryť zeminu plachtou'], 3, 'Zemina je čistá, trpaslík cestuje s tebou v kabíne.'],
  xleo22: ['V zemine je zasypaná lopata. Nájdi ju.', { n: 6, co: 'vpich', zle: 'cinkol o železo', dobre: ['šiel hladko', 'narazil len na kameň', 'šiel ako do masla'], kl: 'Pichnúť ďalej', ozn: 'Vyhrabať, čo tam je' }, 1, 'Je to lopata s menom majiteľa na rúčke.'],
  // Leopoldovský jarmok
  xleo31: ['Vymeň jablká. Hodinár si potrpí na niečo, čo sa dá zjesť aj zajtra.', { n: 6, co: 'jarmočník', zle: 'núka veľký medovník, vydrží do jari', dobre: ['núka zmrzlinu', 'núka včerajšiu polievku', 'núka dúhu v pohári, vraj len dnes', 'núka jablká za jablká'], kl: 'Spýtať sa ďalšieho', ozn: 'Vymeniť jablká', chyba: 'Toto by si hodinár nevzal, pýtaj sa ďalej.' }, 1, 'Máš medovník veľký ako koleso.'],
  xleo32: ['Vyber hodiny, na ktorých kukučka kuká správne.', { n: 6, co: 'hodiny', zle: 'odkukali presne dvanásť', dobre: ['odkukali štyrikrát a zakašľali', 'nekukajú, kukučka je vraj na dovolenke', 'zakikiríkali', 'idú naopak'], kl: 'Skúsiť ďalšie', ozn: 'Zobrať tieto', chyba: 'Tieto by richtár nechcel, skús ďalšie.' }, 1, 'Hodiny idú a kukučka vie počítať.'],
  xleo33: ['Vymeň jablká za kohúta a kohúta za medovník.', ['Podať jablká', 'Chytiť kohúta', 'Presvedčiť ho, nech nekričí stoj', 'Vymeniť ho za medovník'], 4, 'Kohút má nový domov a ty medovník.'],
  xleo34: ['Nájdi hrniec, ktorý nie je deravý.', { n: 6, co: 'hrniec', zle: 'drží vodu do poslednej kvapky', dobre: ['kvapká na topánky', 'má dieru vraj na paru', 'nemá dno', 'pustil vodu do rukáva'], kl: 'Naliať vodu do ďalšieho', ozn: 'Zobrať tento', chyba: 'Tento je deravý, skús ďalší.' }, 1, 'Hrniec je celý a hodinár spokojný.'],
};
export const VAZNICA = {
  // Dvanásť na palube
  xvaz11: ['Napočítal si jedenásť. Obíď vozne, cez okná pozri oddiely a nájdi dvanásteho.', { n: 6, co: 'oddiel', zle: 'má plnú hornú policu a tá chrápe', dobre: sedi, kl: 'Pozrieť ďalší oddiel', ozn: 'Zobudiť ho a zapísať', chyba: 'Tu nikto nechýba ani neprebýva, hľadaj ďalej.' }, 1, 'Dvanásty spal na polici na batožinu. Počet sedí.'],
  xvaz12: ['Napočítal si trinásť. Zisti, kto do vlaku nepatrí.', { n: 7, co: 'muž', zle: 'má kliešte na lístky a tvári sa urazene', dobre: ['sa hlási správnym číslom', 'je v zozname', 'je v zozname a chce vedieť, čo bude na obed', 'je v zozname, len sa mu nechce vstať'], kl: 'Skontrolovať ďalšieho', ozn: 'Spýtať sa ho, kto je', chyba: 'Tento je v zozname, pokračuj.' }, 1, 'Je to revízor. Zapísal si ho ako návštevu a počet sedí.'],
  xvaz13: ['Prejdi dvere a nájdi tie, ktoré hrkajú.', { n: 8, co: 'dvere', zle: 'hrkajú, je na nich lyžica zavesená na špagáte', dobre: 'držia a nehrkajú', kl: 'Skúsiť ďalšie dvere', ozn: 'Odviazať lyžicu' }, 1, 'Dvere držia, dvanásť väzňov sedí a lyžica je zapísaná.'],
  // Zbor má vystúpenie
  xvaz21: ['Usaď zbor podľa hlasov.', ['Tenory k oknu', 'Barytóny do stredu', 'Basy na koniec vozňa', 'Povedať: Ticho, prosím'], 4, 'Všetci sedia a prvý hlas je len jeden.'],
  xvaz22: ['Zbor skúša refrén. Daj znamenie, kedy stíšiť.', ['Zdvihnúť ruku', 'Ukázať tichšie', 'Ukázať ešte tichšie', 'Pochváliť zbor'], 4, 'Refrén bolo počuť len po rušeň.'],
  xvaz23: ['Vypočuj spevákov a nájdi, odkiaľ ide falošný tón.', { n: 7, co: 'hlas', zle: 'je falošný a fúka z neho studený vzduch', dobre: ['je čistý ako studnička', 'je hlboký, až sa chvejú okná', 'spieva správne, len inú pieseň', 'je čistý'], kl: 'Vypočuť ďalší', ozn: 'Pozrieť sa bližšie', chyba: 'Tento spieva dobre, počúvaj ďalej.' }, 1, 'Falošne spieva ventilátor. Vypol si ho.'],
  // Voda stúpa
  xvaz31: ['Rozdaj trinásť lopát a zapíš ich.', ['Rozdať prvých päť lopát', 'Rozdať ďalších päť', 'Rozdať posledné tri', 'Zapísať trinásť lopát'], 4, 'Trinásť lopát je vonku a trinásť je v zozname.'],
  xvaz32: ['Dohliadni na hrádzu a potom spočítaj lopaty.', ['Ukázať, kam klásť vrecia', 'Podať posledné vrece', 'Pozbierať lopaty', 'Spočítať lopaty: trinásť'], 4, 'Lopaty sedia do poslednej, môže sa ísť.'],
  xvaz33: ['Lopát je štrnásť a doviezli ste trinásť. Nájdi tú cudziu.', { n: 7, co: 'lopata', zle: 'má červenú rúčku a na nej nápis Hasiči', dobre: ['je naša, má číslo na rúčke', 'je naša, len celá od blata', 'je naša'], kl: 'Pozrieť ďalšiu lopatu', ozn: 'Vrátiť ju hasičom', chyba: 'Táto je v zozname, hľadaj ďalej.' }, 1, 'Cudzia lopata je späť u hasičov a trinásť našich sedí.'],
  // Šach cez dva vozne
  xvaz41: ['Nájdi ťah, ktorý sa v šachu urobiť nedá.', { n: 6, co: 'ťah:', zle: '', dobre: '', veta: (i, z) => (i === z ? 'kôň z b1 na b4' : ['pešiak z e2 na e4', 'strelec z c1 na f4', 'veža z a1 na d1', 'dáma z d1 na h5', 'kôň z g1 na f3', 'pešiak z d2 na d3'][i % 6]), kl: 'Vypočuť ďalší ťah', ozn: 'Zapísať tento', chyba: 'Tento ťah je v šachu v poriadku, počúvaj ďalej.' }, 1, 'Kôň rovno neskáče. Zapísal si políčka toho ťahu.'],
  xvaz42: ['Zlož šifru z ťahov oboch vozňov.', ['Zapísať ťahy z prvého vozňa', 'Zapísať ťahy z druhého vozňa', 'Škrtnúť písmená', 'Prečítať, čo ostalo'], 4, 'Ostali len čísla. Je to kilometer na trati.'],
  xvaz43: ['Nájdi ťah, ktorý sa v šachu urobiť nedá.', { n: 6, co: 'ťah:', zle: '', dobre: '', veta: (i, z) => (i === z ? 'veža z a1 na c3' : ['pešiak z f2 na f4', 'dáma z h5 na f7', 'strelec z f1 na c4', 'veža z h1 na h8', 'kôň z b1 na c3', 'kráľ z e1 na e2'][i % 6]), kl: 'Vypočuť ďalší ťah', ozn: 'Zapísať tento', chyba: 'Tento ťah je v šachu v poriadku, počúvaj ďalej.' }, 1, 'Veža šikmo nechodí. Zapísal si políčka toho ťahu.'],
};
export const jeLeopoldov = (k) => !!LEOPOLDOV[k];
/** úlohy samotného rušňovodiča, src/leopoldov.js; rovnaké sú v MYTN_LEO_VODIC (includes/leopoldov.php) */
export const LEO_VODIC = ['leoatr', 'leohes', 'leokm1', 'leokm2', 'vazspev', 'vazkm', 'vazkm2'];
/** misie s väzňami: len pre dvoch a na čas, v minútach; rovnaké sú v MYTN_VAZ_CAS (includes/leopoldov.php) */
export const VAZ_CAS = { hvaz1: 30, hvaz2: 35, hvaz3: 25, hvaz4: 37 };
