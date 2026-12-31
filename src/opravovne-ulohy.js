// Úlohy druhého hráča v misiách Železničných opravovní vo Vrútkach (data/misie-opravovne.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const OPRAVOVNE = {
  // Falošné čísla
  xvru11: ['Niekde pri podvozkoch je skrytý vysielač. Meraj, kde je signál najsilnejší.', { n: 6, co: 'podvozok', zle: 'má silný signál', dobre: 'má slabý signál', kl: 'Zmerať ďalší podvozok', ozn: 'Tu to je, označiť' }, 1, 'Signál vychádza z tohto podvozka.'],
  xvru12: ['Nájdi krabičku pod vozňom a nechaj ju tam. Nech si špión myslí, že o nej nevieme.', ['Posvietiť pod vozeň', 'Zotrieť blato z krabičky', 'Opísať si jej číslo', 'Zakryť ju znova blatom'], 4, 'Číslo máš a krabička vysiela ďalej.'],
  xvru13: ['Niekto otváral skrinky pod vozňami. Nájdi tú s porušenou plombou.', { n: 6, co: 'skrinka', zle: 'má zlomenú plombu', dobre: 'má celú plombu', kl: 'Pozrieť ďalšiu skrinku', ozn: 'Táto to je, označiť' }, 1, 'V tejto skrinke bol niekto cudzí.'],
  // Majster zaspal
  xvru21: ['Majster spí na lôžku číslo sedem. Postaraj sa, aby spal ďalej.', ['Podložiť mu vankúš', 'Vypnúť budík', 'Zavesiť na dvere ceduľu Nerušiť', 'Odísť po špičkách'], 4, 'Majster sa obrátil na druhý bok a chrápe.'],
  xvru22: ['Jedno koleso škrípe a majster sa pri tom mračí. Nájdi ho.', { n: 6, co: 'koleso', zle: 'škrípe ako stará brána', dobre: 'je ticho', kl: 'Počúvať ďalšie', ozn: 'Potichu namazať' }, 1, 'Koleso už neškrípe, z vozňa počuť len chrápanie.'],
  // Električka na vozni
  xvru31: ['Skontroluj reťaze, ktorými je električka priviazaná.', 'Dotiahnuť reťaz', 6, 'Reťaze držia.'],
  xvru32: ['Pozri kliny pod kolesami električky. Jeden povolil.', { n: 6, co: 'klin', zle: 'sa hýbe', dobre: 'sedí pevne', kl: 'Skúsiť ďalší klin', ozn: 'Zatĺcť späť' }, 1, 'Všetky kliny sedia.'],
  xvru33: ['Plachta na zberači sa uvoľnila a pláva vo vetre.', ['Stiahnuť plachtu', 'Uviazať lano', 'Skontrolovať uzol'], 3, 'Zberač je zakrytý.'],
  // Skúšobná jazda 1960
  xvru41: ['Obíď rušeň a chrbtom ruky skús ložiská. Jedno sa hreje.', { n: 6, co: 'ložisko', zle: 'je horúce', dobre: 'je vlažné', kl: 'Skúsiť ďalšie', ozn: 'Doplniť olej' }, 1, 'Ložisko má olej a chladne.'],
  xvru42: ['Domaž spojnice, po oprave treba oleja viac.', ['Otvoriť olejničku', 'Doliať olej', 'Utrieť spojnicu handrou', 'Zavrieť olejničku'], 4, 'Spojnice sú namazané.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeOpravovne = (k) => !!OPRAVOVNE[k];
/** vozne idú bez cestujúcich: skúšobný vlak a lôžkové vozne z opravy; v spoločnej súprave podniku vozne do opravy */
export const bezLudi = (vl, co) => vl === 'hvru1' || vl === 'hvru2' || co === 'vozne do opravy';
