// Úlohy vozmajstra v misiách pre sklad hnojív v Trenčianskych Bohuslaviciach (data/misie-hnojiva.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
const HADICA = (i, n) => [`Zapoj hadicu k ${i} cisterne.`, ['Odkryť ventil', 'Nasadiť hadicu', 'Otvoriť ventil', 'Zavrieť ventil a odpojiť hadicu'], 4, n];
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const HNOJIVA = {
  // Cesta mamutieho hrotu
  xboh11: ['Potichu prehľadaj vozne s obilím a nájdi kamenný hrot.', { n: 6, co: 'vozeň', zle: 'má v zrne balíček a v ňom kamenný hrot', dobre: ['má len obilie', 'má len obilie a jednu prekvapenú myš', 'má v zrne obyčajný kameň z poľa', 'má len obilie, plomba je celá'], kl: 'Posvietiť do ďalšieho', ozn: 'Vybrať hrot zo zrna' }, 1, 'Hrot je v bezpečí. Má asi 28-tisíc rokov.'],
  xboh12: ['Vlož do vozňa kópiu, nech pašerák nič nezbadá.', ['Zabaliť kópiu do tej istej látky', 'Vložiť balíček do zrna', 'Uhladiť zrno rukou', 'Zavrieť vozeň ako predtým'], 4, 'Kópia leží presne tam, kde bol pravý hrot.'],
  xboh13: ['Nenápadne over, či je kópia ešte na mieste.', ['Tváriť sa, že kontroluješ brzdy', 'Posvietiť do vozňa', 'Zavrieť vozeň'], 3, 'Kópia je na mieste. Pašerák pri nej ešte nebol.'],
  // Žofka má sestru
  xboh21: ['Priviaž tekvicu, aby sa po vozni nekotúľala.', 'Dotiahnuť popruh', 4, 'Tekvica drží. Záhradník jej ešte zaželal šťastnú cestu.'],
  xboh22: ['Zisti, prečo je tekvica taká ťažká.', ['Poklopať na tekvicu', 'Nájsť vyrezaný kúsok kôry', 'Otvoriť ho ako vrchnák', 'Vybrať vrece hnojiva', 'Vybrať druhé vrece hnojiva'], 5, 'V tekvici boli dve vrecia hnojiva. Záhradník vraj čítal, že tekvicu treba poriadne prihnojiť.'],
  // Desať pod nulou
  xboh31: ['Mrzne. Odmeraj hnojivo v cisternách a prikry ventily.', ['Zmerať teplotu v prvej cisterne', 'Prikryť ventil prvej cisterny', 'Prikryť ventil druhej cisterny', 'Prikryť ventil tretej cisterny'], 4, 'Ventily sú prikryté a hnojivo je zatiaľ tekuté.'],
  bohhad1: HADICA('prvej', 'Prvá cisterna je prečerpaná.'), bohhad2: HADICA('druhej', 'Druhá cisterna je prečerpaná.'), bohhad3: HADICA('tretej', 'Aj tretia cisterna je prečerpaná.'),
};
/** práca, ktorú sám hráč urobí tlačidlami; Desať pod nulou je len pre dvoch */
export const jeHnojiva = (k) => !!HNOJIVA[k] && !/^(xboh3|bohhad)/.test(k);
/** úlohy, pre ktoré má druhý hráč rolu vozmajstra */
export const HNOJ_VOZ = /^(xboh|bohhad)/;
