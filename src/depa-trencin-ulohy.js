// Úlohy v misiách z dep pri Trenčíne (data/misie-depa-trencin.json): ide len rušeň bez vozňov. S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KUBRA = {
  // Rušeň, ktorý nikto nevidel
  xkub12: ['Vráť výhybku a zahlaď stopy.', ['Vrátiť výhybku', 'Rozhrabať štrk', 'Posypať koľaj lístím', 'Schovať lampáš'], 4, 'Po rušni nie je ani stopy.'],
  xkub13: ['Zasyp olej na koľaji.', ['Podložiť nádobu pod rušeň', 'Nabrať piesok', 'Zasypať olej', 'Posypať koľaj lístím'], 4, 'Olej je zasypaný.'],
  // Torta na rušni
  xkub21: ['Podopri tortu.', ['Podložiť tortu čiapkou', 'Narovnať poschodia', 'Uhladiť krém', 'Zaviazať škatuľu'], 4, 'Torta stojí rovno.'],
  xkub22: ['Nájdi, odkiaľ učeň ujedal.', { n: 6, co: 'kúsok', zle: 'chýba a pod ním je odtlačok prsta', dobre: 'je na svojom mieste', kl: 'Otočiť tortu', ozn: 'Zakryť čerešničkou' }, 1, 'Diera je zakrytá čerešničkou.'],
  xkub23: ['Odovzdaj tortu.', ['Zapáliť sviečky', 'Zazvoniť na električku', 'Podať tortu'], 3, 'Torta je v električke.'],
  xkub24: ['Oprav číslo na torte.', ['Vypýtať od učňa rožok', 'Odkrojiť koniec rožka', 'Vytvarovať deviatku', 'Prilepiť ju krémom'], 4, 'Na torte je znova 1909.'],
  // Ktorý Trenčín?
  xkub31: ['Listuj v starom cestovnom poriadku a nájdi, ktorá stanica sa volala Trenčín.', { n: 6, co: 'strana', zle: 'uvádza Trenčín v Istebníku, to sú dnešné Zlatovce', dobre: 'inšpektorovi nepomôže', kl: 'Otočiť ďalšiu', ozn: 'Ide sa do Zlatoviec' }, 1, 'Inšpektor čaká v Zlatovciach.'],
  xkub32: ['Ukáž inšpektorovi, čo si našiel.', ['Pozdraviť inšpektora', 'Ukázať starú stranu', 'Ukázať nové vydanie', 'Pomôcť mu do rušňa'], 4, 'Inšpektor uznal, že tabuľa má pravdu.'],
  xkub33: ['Poskladaj roztrhanú stranu.', ['Nájsť všetky kúsky', 'Priložiť horný okraj', 'Zlepiť stred', 'Prečítať názov stanice'], 4, 'Trenčín na strane sú dnešné Zlatovce.'],
  // Stanica, ktorá zhorela od iskry: druhý hráč je hasič
  xkub41: ['Choď popri trati a nájdi, kde tráva ešte tleje.', { n: 7, co: 'miesto', zle: 'tleje a dymí sa z neho', dobre: 'je studené', kl: 'Ohmatať ďalšie', ozn: 'Zaliať vodou' }, 1, 'Tráva je zahasená.'],
  xkub42: ['Naber vodu a zalej podvaly.', ['Otvoriť hydrant', 'Naplniť vedrá', 'Zaliať predné podvaly', 'Zaliať zadné podvaly', 'Zavrieť hydrant'], 5, 'Podvaly sú studené.'],
  xkub43: ['Polej drevenú prístavbu skôr, než na ňu sadne iskra.', ['Postaviť rebrík', 'Poliať strechu', 'Poliať steny', 'Zašliapnuť iskru', 'Skontrolovať prah'], 5, 'Prístavba je v bezpečí.'],
  xkub44: ['Zahas horiaci krík.', ['Rozvinúť hadicu', 'Pustiť vodu', 'Zahasiť krík', 'Rozhrabať popol', 'Zaliať popol'], 5, 'Krík nehorí.'],
};
/** druhý hráč je v poslednej misii hasič */
export const HASIC = Object.fromEntries(['xkub41', 'xkub42', 'xkub43', 'xkub44'].map((k) => [k, 'Hasič']));
