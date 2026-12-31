// Karčiho misie pre dvoch: Karči vedie elektráreň, Domino robí prácu okolo nej. Misie sú v data/misie-karci.json, stav dvojice stráži server (includes/karci.php).
// Počas jazdy Domino pumpuje benzín zo suda do nádržky pri motore: ťah závisí od toho, či ju nenechá vyprázdniť (src/agregat.js). Keď Karči zastaví pri úlohe, Dominovi sa otvorí jeho časť práce a vlak naňho chvíľu počká. Sám hráč je Karči a prácu Domina urobí hra.

import { VETERINAR } from './farmy-ulohy.js';
import { STRAZCA } from './zlato-ulohy.js';
import { STRELEC, CIELE } from './strelec-ulohy.js';
import { USPORIADATEL } from './fanusikovia-ulohy.js';
import { HANDLOVA, handlovaMeno } from './handlova-ulohy.js';
import { POSTUPY } from './postup-texty.js';
import { OCEL, jeOcel } from './ocel-ulohy.js';
import { MENAREN, jeMenaren } from './menaren-ulohy.js';
import { MONDI, jeDrevo } from './mondi-ulohy.js';
import { KRMIVA } from './krmiva-ulohy.js';
import { SILO } from './silo-ulohy.js';
import { ZLATOVCE } from './zlatovce-silo-ulohy.js';
import { TURANY, jeTurany } from './turany-ulohy.js';
import { SVIT, jeSvit } from './svit-ulohy.js';
import { CUKROVAR, jeCukrovar } from './cukrovar-ulohy.js';
import { POSTRK, postrkText } from './cukrovar-misie.js';
import { KNA, jeKna } from './kosice-ulohy.js';
import { LADCE, LAMPAS, ZNAMENIA, jeLadce, splnil } from './ladce-ulohy.js';
import { PILA, jePila } from './pila-ulohy.js';
import { KYSAK } from './kysak-ulohy.js';
import { KOSTOLANY, jeKostolany } from './kostolany-ulohy.js';
import { KROMPACHY, jeKrompachy } from './krompachy-ulohy.js';
import { MAGNEZIT } from './magnezitka-ulohy.js';
import { TRNAVA, jeTrnava, jeZeriav } from './trnava-ulohy.js';
import { RAMPOVA, jeRampova } from './rampova-ulohy.js';
import { ZIL, jeZil } from './zilina-ulohy.js';
import { VODIC, navadza, nastavDvojicu } from './zilina.js';
import { NMESTO, jeNm } from './nove-mesto-ulohy.js';
import { VODIC_NM, hlasiPrevys, nastavDvojicuNm } from './nove-mesto.js';
import { SROT, jeSrot, Vaha } from './srot-ulohy.js';
import { SLAD, jeSlad, hraSladu, objednavkaText } from './slad-ulohy.js';
import { HRICOV, jeHricov } from './hricov-ulohy.js';
import { TEPLAREN, jeTeplaren } from './teplaren-ulohy.js';
import { VODIC_TEPLAREN } from './teplaren.js';
import { STROJARNE, jeStrojarne } from './strojarne-ulohy.js';
import { TAU, jeTau } from './automobilka-ulohy.js';
import { radar } from './automobilka.js';
import { PREKLAD, jePreklad } from './prekladisko-ulohy.js';
import { SKLAD, HVIZD, jeSklad } from './sklad-ulohy.js';
import { KUBRA, HASIC } from './depa-trencin-ulohy.js';
import { LIEH, jeLieh } from './liehovar-ulohy.js';
import { PUCHOV, jePuchov, HLAS, STOJ, VOLNO, prekazka } from './puchov-ulohy.js';
import { DEVINSKA, jeDevinska, DIELY, KOL, LINKA, VYKLAD, poradie, zasoby } from './devinska-ulohy.js';
import { SUCANY, jeSucany } from './sucany-ulohy.js';
import { TSK, jeTsk, hodinyVodic, hodinyDruhy } from './tsk-ulohy.js';
import { TRAFO, jeTrafo, jeZdvih } from './trafo-ulohy.js';
import { zdvihac } from './trafo.js';
import { LEOPOLDOV, VAZNICA, jeLeopoldov, LEO_VODIC } from './leopoldov-ulohy.js';
import { VARIN, jeVarin, popisKusu } from './varin-ulohy.js';
import { VARIN_ROLE } from './varin.js';
import { OPRAVOVNE, jeOpravovne } from './opravovne-ulohy.js';
import { VKOSTOLANY, jeVko } from './vkostolany-ulohy.js';
import { PEZINOK, jePezinok, listkyUlohy, listkyVodic, listkyPredavac } from './pezinok-ulohy.js';
import { ZAPAD, jeZapad } from './trnava-zapad-ulohy.js';
import { nastavZapad, zapadPanel } from './trnava-zapad.js';
import { PIESTANY, jePiestany } from './piestany-ulohy.js';
import { RACA, jeRaca } from './raca-ulohy.js';
import { triediVodic, triediDruhy } from './raca.js';
import { HNOJIVA, HNOJ_VOZ, jeHnojiva } from './hnojiva-ulohy.js';
import { DYNAMITKA, jeDynamitka, Hrnce, KABLE, KABEL, HALY, hala, zapojenie } from './dynamitka-ulohy.js';
import { ZACHRANA, ZACHRANA_REMESLO, ZACHRANA_SVETLO, misiaId } from './zachrana-ulohy.js';

/** úlohy Domina podľa bočnej misie: [čo robiť teraz, tlačidlo, koľkokrát, hotovo] */
export const DOMINO = {
  ...ZACHRANA,
  ...OCEL,
  ...MENAREN, ...KRMIVA, ...SILO, ...ZLATOVCE,
  ...MONDI,
  ...SVIT,
  ...PILA, ...KYSAK, ...KOSTOLANY,
  ...KROMPACHY, ...MAGNEZIT, ...TRNAVA, ...RAMPOVA,
  ...KNA,
  ...ZIL, ...KUBRA,
  ...NMESTO,
  ...SROT, ...SLAD,
  ...LADCE, ...HNOJIVA,
  ...HRICOV, ...TEPLAREN,
  ...STROJARNE,
  ...VKOSTOLANY,
  ...TAU,
  ...PIESTANY,
  ...PREKLAD,
  ...SKLAD,
  ...VARIN,
  ...LIEH,
  ...TSK,
  ...PUCHOV, ...DEVINSKA,
  ...TURANY, ...SUCANY, ...PEZINOK, ...RACA, ...TRAFO, ...LEOPOLDOV,
  ...OPRAVOVNE,
  ...CUKROVAR,
  ...ZAPAD,
  ...DYNAMITKA,
  xkar11: ['Nalož kanistre s benzínom zo skladu.', 'Naložiť kanister', 6, 'Benzín je naložený.'],
  xkar12: ['Naštartuj agregát kľukou.', ['Otvoriť kohút benzínu', 'Nasadiť kľuku', 'Zatočiť kľukou', 'Zatočiť kľukou', 'Zapnúť generátor'], 5, 'Generátor sa točí.'],
  xkar13: ['Zapoj kábel do stanice a zapni svetlo.', ['Zapojiť kábel', 'Zapnúť svetlo'], 2, 'Stanica svieti.'],
  xkar14: ['Vypusti vodu z filtra a vyčisti ho.', ['Zavrieť kohút benzínu', 'Vypustiť vodu z filtra', 'Vyčistiť filter', 'Otvoriť kohút benzínu'], 4, 'Motor zase ide hladko.'],
  xkar15: ['Vymeň vyhorenú poistku.', ['Vybrať starú poistku', 'Vložiť novú poistku', 'Zapnúť istič'], 3, 'Poistka drží.'],
  xkar21: ['Skontroluj po zastavení všetky štyri kolesá.', 'Skontrolovať koleso', 4, 'Kolesá sú v poriadku.'],
  xkar22: ['Obíď elektráreň a pozri, či sú všetky kolesá na koľajniciach.', 'Skontrolovať koleso', 4, 'Všetky kolesá sú na koľaji.'],
  xkar23: ['Odmeraj vodu v pohári a zapíš výsledok.', ['Odmerať vodu', 'Zapísať výsledok'], 2, 'Skúška je zapísaná.'],
  xkar24: ['Očisti kolesá od lístia.', 'Očistiť koleso', 4, 'Kolesá sú čisté.'],
  xkar25: ['Vystúp s baterkou a ukáž chlapom nové brzdy.', ['Posvietiť na cestu', 'Zamávať baterkou', 'Ukázať brzdu na kolese', 'Rozlúčiť sa'], 4, 'Chlapi videli brzdy, môžeme ísť.'],
  xkar31: ['Vystúp a hľadaj kyticu pri trati.', ['Pozrieť pod kríky', 'Pozrieť do priekopy', 'Zdvihnúť kyticu'], 3, 'Kytica je na svete.'],
  xkar32: ['Daj klinčekom vodu.', ['Naliať vodu do pohára', 'Vložiť klinčeky'], 2, 'Klinčeky majú vodu.'],
  xkar33: ['Vystúp a odovzdaj Zlatke kyticu.', ['Uhladiť si vlasy', 'Odovzdať kyticu'], 2, 'Zlatka má kyticu.'],
  xkar34: ['Vyber nové klinčeky a poďakuj.', ['Vybrať klinček', 'Vybrať klinček', 'Vybrať klinček', 'Poďakovať'], 4, 'Nová kytica je hotová.'],
  xkar41: ['Pomôž hosťom nastúpiť.', ['Pomôcť babke', 'Pomôcť krstnému', 'Podať tortu'], 3, 'Hostia sú vnútri.'],
  xkar42: ['Pumpuj benzín, kým nie je nádržka plná.', 'Pumpovať benzín', 6, 'Generátor ide naplno.'],
  xkar43: ['Natiahni kábel k hostincu a zapni svetlo.', ['Rozvinúť kábel', 'Zapojiť do hostinca', 'Zapnúť svetlo'], 3, 'Hostinec svieti.'],
  xkar44: ['Pomôž harmonikárovi nastúpiť a osuš harmoniku.', ['Podať ruku', 'Osušiť harmoniku'], 2, 'Harmonikár je vnútri.'],
  // Lazníčky idú sadiť: Domino pumpuje benzín a dáva na ne pozor
  xlaz11: ['Nalož prepravky so sadenicami.', 'Naložiť prepravku', 4, 'Sadenice sú naložené.'],
  xlaz12: ['Otvor Aviu a doveď lazníčky k vlaku, žiadna nesmie stáť pri koľaji.', ['Otvoriť zadné dvere Avie', 'Pomôcť ženám po schodíku', 'Pomôcť im do vlaku', 'Spočítať, či sú tri'], 4, 'Všetky tri sedia.'],
  xlaz13: ['Skontroluj miesto a až potom pusti lazníčky von.', ['Zapískať na diviaka', 'Pozrieť, či je pri lese pokoj', 'Pomôcť im vystúpiť', 'Podať sadenice', 'Spočítať, či sú tri'], 5, 'Lazníčky sú v bezpečí a sadia.'],
  xlaz14: ['Polej suché sadenice a nalož ich.', ['Nabrať vodu', 'Poliať sadenice', 'Naložiť prepravku', 'Naložiť prepravku'], 4, 'Sadenice majú vodu.'],
  xlaz15: ['Otvor Aviu a doveď lazníčky v daždi k vlaku.', ['Otvoriť zadné dvere Avie', 'Podať plachtu proti dažďu', 'Pomôcť im do vlaku', 'Spočítať, či sú tri'], 4, 'Všetky tri sedia v suchu.'],
  xlaz21: ['Privolaj tretiu lazníčku a pomôž jej nastúpiť.', ['Zapískať do lesa', 'Zavolať na ňu', 'Odviesť ju od koľaje', 'Spočítať, či sú tri'], 4, 'Sú všetky tri.'],
  xlaz22: ['Nájdi motyky a nalož ich.', ['Pozrieť za stanicu', 'Naložiť motyky', 'Zrátať motyky'], 3, 'Motyky sú vnútri.'],
  xlaz23: ['Počkaj, kým vlak stojí, a pomôž lazníčkam vystúpiť.', ['Pozrieť, či je nástupište voľné', 'Pomôcť im vystúpiť', 'Podať košík s hubami', 'Spočítať, či sú tri'], 4, 'Všetky tri sú doma.'],
  xele11: ['Nalož bubon s drôtom a kanister, potom pomôž lazníčkam do vlaku.', ['Prikotúľať bubon k vlaku', 'Upevniť bubon na plošine', 'Naložiť kanister', 'Pomôcť im do vlaku', 'Spočítať, či sú tri'], 5, 'Drôt aj benzín sú naložené a všetky tri sedia.'],
  xele15: ['Nájdi žiarovky, nalož ich aj s bubnom a pomôž lazníčkam do vlaku.', ['Nájsť škatuľu so žiarovkami', 'Naložiť škatuľu', 'Upevniť bubon na plošine', 'Pomôcť im do vlaku', 'Spočítať, či sú tri'], 5, 'Nič nechýba a všetky tri sedia.'],
  xele13: ['Podaj lazníčke drôt a zapoj svetlo.', ['Stiahnuť drôt z bubna', 'Podať drôt lazníčke', 'Zapojiť prvú žiarovku', 'Zapojiť ďalšie žiarovky', 'Zapojiť rádio', 'Podať drôt Karčimu'], 6, 'Všetko svieti a hrá.'],
  xele14: ['Podaj lazníčke drôt a zapoj svetlo.', ['Stiahnuť drôt z bubna', 'Podať drôt lazníčke', 'Zapojiť prvú žiarovku', 'Zapojiť ďalšie žiarovky', 'Zapojiť zvonček', 'Podať drôt Karčimu'], 6, 'Všetko svieti a zvoní.'],
  xlaz24: ['Utri kolesá a posyp koľaj.', ['Utrieť predné kolesá', 'Utrieť zadné kolesá', 'Posypať koľaj'], 3, 'Kolesá držia.'],
  // opravárske misie v Liptovskom Mikuláši: prácu robí vozmajster; { n, zle, dobre } = hľadanie kladivkom, chybný kus je zakaždým iný
  xmik41: ['Klop na kolesá a počúvaj. Dobré zvoní, prasknuté znie duto.', { n: 6, co: 'koleso', zle: 'zaznelo duto a krátko', dobre: 'zvoní čisto' }, 1, 'Prasknuté koleso je označené.'],
  xmik42: ['Kľakni ku klátikom a klop na ne.', { n: 6, co: 'klátik', zle: 'hrká, je voľný', dobre: 'drží', klatik: 1 }, 1, 'Voľný klátik je označený.'],
  xmik43: ['Hľadaj poslednú chybu, znie najtichšie.', { n: 8, co: 'pružina', zle: 'zaznela inak než ostatné', dobre: 'je v poriadku' }, 1, 'Tretia chyba je označená.'],
  xmik44: ['V hluku klop na kolesá, kým nenájdeš chybné.', { n: 8, co: 'koleso', zle: 'zaznelo duto', dobre: 'zvoní čisto' }, 1, 'Chybné koleso má na sebe kriedu.'],
  xmik45: ['Nájdi skrutku, ktorá chrčí.', { n: 6, co: 'skrutka', zle: 'chrčí, je povolená', dobre: 'drží pevne' }, 1, 'Skrutka je dotiahnutá.'],
  xmik51: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený, vlak znova brzdí.'],
  xmik52: ['Urob skúšku brzdy: skontroluj, či klátiky dosadli.', 'Poklepať klátik', 5, 'Všetky klátiky dosadli.'],
  xmik53: ['Zaisti vlak zarážkami.', ['Vziať zarážky', 'Položiť zarážku dopredu', 'Položiť zarážku dozadu', 'Skúsiť, či drží'], 4, 'Vlak je zaistený.'],
  xmik54: ['Vymeň prasknutú hadicu.', ['Zatvoriť kohúty', 'Odpojiť starú hadicu', 'Pripojiť novú hadicu', 'Otvoriť kohúty'], 4, 'Nová hadica drží tlak.'],
  xmik55: ['Rozohrej zamrznutý kohút.', ['Priložiť ohrievač', 'Poklepať na ľad', 'Otočiť kohút'], 3, 'Kohút sa točí.'],
  xmik61: ['Meraj ložiská teplomerom a nájdi horúce.', { n: 8, co: 'ložisko', zle: 'má 90 °C', dobre: 'má len 30 °C', ozn: 'Domazať a označiť', kl: 'Zmerať ďalšie' }, 1, 'Horúce ložisko chladne.'],
  xmik62: ['Zmeraj ložisko po jazde.', ['Zmerať teplotu', 'Zapísať teplotu'], 2, 'Teplota klesla.'],
  xmik63: ['Zmeraj ložisko naposledy.', ['Zmerať teplotu', 'Zavrieť kryt', 'Zapísať do knihy'], 3, 'Ložisko je studené.'],
  xmik64: ['Zisti, ktoré ložisko je naozaj horúce.', { n: 8, co: 'ložisko', zle: 'má 90 °C', dobre: 'má len 30 °C', ozn: 'Domazať a označiť', kl: 'Zmerať ďalšie' }, 1, 'Pravdu mal druhý snímač.'],
  xmik65: ['Doplň mazivo.', ['Vziať kanvu', 'Naliať mazivo', 'Zavrieť kryt'], 3, 'Mazivo je doplnené.'],
  // Zvolen, po stopách pancierových vlakov: Oprava za pár hodín
  xzvo51: ['Klop na kolesá a počúvaj. Dobré zvoní, prasknuté znie duto.', { n: 8, co: 'koleso', zle: 'zaznelo duto', dobre: 'zvoní čisto' }, 1, 'Chybné koleso je označené.'],
  xzvo52: ['Poklep klátiky, či po oprave dosadli.', 'Poklepať klátik', 5, 'Všetky klátiky dosadli.'],
  xzvo53: ['Dotiahni skrutky a zapíš opravy.', ['Dotiahnuť prvú skrutku', 'Dotiahnuť druhú skrutku', 'Zapísať opravy'], 3, 'Opravy sú zapísané.'],
  xzvo54: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený.'],
  // Čadca, Svetlá na Kysuciach: Tridsať promile
  xcad41: ['Doplň piesok do pieskovačov.', ['Otvoriť zásobník', 'Vziať vedro s pieskom', 'Nasypať piesok', 'Zavrieť zásobník'], 4, 'Pieskovače sú plné.'],
  xcad42: ['Klop na klátiky a nájdi ten, ktorý nedolieha.', { n: 8, co: 'klátik', zle: 'hrká, nedolieha', dobre: 'dolieha', klatik: 1 }, 1, 'Všetky klátiky doliehajú.'],
  xcad43: ['Vysyp piesok na mokré koľajnice.', ['Odhrnúť lístie', 'Posypať ľavú koľajnicu', 'Posypať pravú koľajnicu'], 3, 'Koľajnice sú suché.'],
  xcad44: ['Uvoľni primrznutý piesok.', ['Otvoriť zásobník', 'Rozbiť hrudy', 'Prefúknuť rúrku'], 3, 'Piesok sa sype.'],
  xcad45: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený.'],
  xzvo55: ['Upevni povolený plech.', ['Pritlačiť plech', 'Nasadiť skrutky', 'Dotiahnuť skrutky'], 3, 'Plech drží.'],
  // Čierna nad Tisou, Suchý prístav: Nočná zmena na hranici
  xcie51: ['Posvieť na dvere vozňov a nájdi tie, ktoré búchajú.', { n: 8, co: 'dvere', zle: 'sú voľné a búchajú', dobre: 'sú zavreté', kl: 'Posvietiť ďalej', ozn: 'Zavrieť a zaistiť' }, 1, 'Dvere sú zaistené.'],
  xcie52: ['Vymeň hadicu, z ktorej uniká vzduch.', ['Zatvoriť kohúty', 'Odpojiť starú hadicu', 'Pripojiť novú hadicu', 'Otvoriť kohúty'], 4, 'Nová hadica drží tlak.'],
  xcie53: ['Meraj ložiská teplomerom a nájdi teplé.', { n: 8, co: 'ložisko', zle: 'má 80 °C', dobre: 'má len 25 °C', ozn: 'Domazať a označiť', kl: 'Zmerať ďalšie' }, 1, 'Ložisko je namazané a chladne.'],
  xcie54: ['Oprav koncové svetlo na poslednom vozni.', ['Prejsť na koniec vlaku', 'Otvoriť kryt', 'Vymeniť žiarovku', 'Zavrieť kryt'], 4, 'Obe koncové svetlá svietia.'],
  xcie55: ['Klop na klátiky a nájdi voľný.', { n: 8, co: 'klátik', zle: 'hrká, je voľný', dobre: 'drží', klatik: 1 }, 1, 'Klátik je upevnený.'],
};
/** pomocníci, ktorí robia prácu pri zastávkach: [nadpis, kto na nich čaká] */
export const PRACA_ROLE = { domino: ['Domino', 'Karči'], vozmajster: ['Vozmajster', 'Vlak'], veterinar: ['Veterinár', 'Vlak'], strazca: ['Strážca zlata', 'Vlak'], strelec: ['Strelec', 'Vlak'], usporiadatel: ['Usporiadateľ', 'Vlak'], tunelar: ['Pomocník', 'Vlak'], vapenkar: ['Vápenkár', 'Vlak'], agent: ['Tajný agent', 'Vlak'], stopar: ['Stopár', 'Rušeň'], dozorca: ['Dozorca', 'Vlak'] };
/** čím je Domino pri úlohe: strojníkom, elektrikárom alebo pomocníkom */
const REMESLO = { xkar11: 'Strojník', xkar12: 'Strojník', xkar14: 'Strojník', xkar42: 'Strojník', xkar13: 'Elektrikár', xkar15: 'Elektrikár', xkar43: 'Elektrikár', xele13: 'Elektrikár', xele14: 'Elektrikár', ...ZACHRANA_REMESLO, ...HASIC };
const PRIKLADA = 6500; // ms medzi dvoma prečerpaniami, kým sa stav benzínu vráti od vodiča
/** úlohy podľa role, vozmajster má svoje medzi Dominovými */
const ULOHY = (rola) => (rola === 'veterinar' ? VETERINAR : rola === 'strazca' ? STRAZCA : rola === 'strelec' ? STRELEC : rola === 'usporiadatel' ? USPORIADATEL : rola === 'tunelar' ? HANDLOVA : rola === 'dozorca' ? VAZNICA : DOMINO);
/** po týchto úlohách ide elektrina: dynamo sa roztočí a pri svadbe sa rozsvieti hostinec */
const SVETLO = { xkar13: 0, xkar43: 1, ...ZACHRANA_SVETLO };
const CAKA = 90, CAKA_PES = 180, CAKA_STR = 180, CAKA_USP = 240; // s, po ktorých prácu za Domina dokončí Fero; mieriť a strieľať trvá dlhšie, plný vlak čaká na hlásenie usporiadateľa

/** úlohy samotného rušňovodiča, server ich druhému hráčovi neráta (mytn_karci_ulohy v includes/karci.php) */
const BEZ_PRACE = new Set(['meranie', 'setrit', 'svpriec', 'ctpostrk', 'ctlampa', 'ctdiviak', 'ctdisp', 'nosnik', 'kosvyk', 'krpomaly', 'podbitie', 'lozisko', 'ladvyp1', 'ladvyp2', 'hrvaha', 'hrhladko', 'dnvkluc', 'dnvfoto', 'pstpocet', 'pstsvetlo', 'pstzel1', 'pstzel2', 'pstlist', 'pstrych1', 'pstrych2', 'dvojca', 'nenapad', 'kacky', 'potichu', 'drotvoz', 'tichy', 'pena', 'tskvlna1', 'tskvlna2', 'tsktien1', 'tsktien2', 'tsksneh1', 'tsksneh2', 'vrucisla', 'vruspanok', 'vrupomaly', 'vruskuska', 'vrubrzda', 'vkom1', 'vkom2', 'vkom3', 'vkon1', 'vkon2', 'vkon3', 'kovbiel', 'kovkruh', 'kovdiely', 'kovtrub', 'kovdrot', 'sklopis', 'sklklz', 'skltok', 'turteplo', 'bohticho', 'kotula', 'mraz', 'zrkadlo', 'zvaha1', 'zvaha2', 'zvyh1', 'zvyh2', 'zvyh3', 'zsklad', 'tafoto', 'tanavi1', 'tanavi2', 'takrup', 'tarampa', 'tavyh1', 'tavyh2', 'nprevys', 'npravdy', 'nfot1', 'nfot2', 'nfot3', 'npena', 'nklici', 'racpsy', 'racklob', 'raclit1', 'leoatr', 'leohes', 'leokm1', 'leokm2', 'vazspev', 'vazkm', 'vazkm2', 'tepvaha', 'tepkvas', 'tepmost', 'tepznac']); /* rovnaký zoznam ako mytn_karci_ulohy v includes/karci.php, inak sa druhému hráčovi posunie poradie úloh; stráži to tools/skusky/karci.mjs */
/** text úlohy, ktorú si vedie vlastná trieda (váha, banány); posl = čo sa stalo naposledy, vtedy sa úvodná veta neopakuje */
const textVaz = (V, t) => `<b>Teraz:</b> ${V.posl && (!V.nadpis || V.text.startsWith(V.posl)) ? '' : (V.posl || t) + ' '}${V.text}`;
const VIETOR = 'xbun14'; // terč, ktorý sa kýve

export class Karci {
  /** h = { S, spol, udal, volby, snd, toast, esc, misia() = rozbehnutá misia, prud(ano), hostinec(ano), touch, klaves() = kláves činnosti pešo, farma() → FarmaMisia, fan() → Fanusikovia, agr = { AGR, pumpuj } (src/agregat.js), mim() = vedie hráč mimoriadny vlak elektrárne?, strelba = Strelba (streľba strelca, bez nej má strelec tlačidlá) } */
  constructor(h) { this.h = h; this.t = 0; this.n = 0; this.k = ''; nastavDvojicu(h.spol); nastavZapad(h.spol); nastavDvojicuNm(h.spol); }
  get d() { const d = this.h.spol.d; return d && PRACA_ROLE[d.rola] ? d : null; }
  async posli(b) { if (this.ide) return; this.ide = 1; try { await this.h.spol.volaj(b); } finally { this.ide = 0; } }
  /** úloha misie, pri ktorej Karči práve stojí a Domino ju ešte neurobil: jej poradie alebo -1 */
  teraz() {
    const d = this.d; if (d && VARIN_ROLE.includes(d.rola)) return d.vediem && this.h.varin ? this.h.varin().teraz(d) : -1; const { udal } = this.h, u = udal.u, K = udal.h.kroky(), F = d && (d.rola === 'veterinar' ? this.h.farma() : d.rola === 'usporiadatel' ? this.h.fan() : null); if (F && d.vediem && F.predVet) return d.kar & 1 || !this.h.spol.druhy() ? -1 : 0; // veterinár a usporiadateľ majú prvú úlohu už pred odchodom
    if (!d || !d.vediem || !u || (u.faza !== 'stoji' && !(u.sc && u.sc.stoji && !u.sc.vys)) || !u.kr || !ULOHY(d.rola)[u.k] || (HNOJ_VOZ.test(u.k) || /^x(mik|zvo|cie|cad|hut|krm|spv|siz|men|mon|svi|pil|cuk|kys|kos|kro|mag|var4|trn|ram|kna|zil|vyh|snm|byt|sla|lad|hri|pst|pie|kon|kov|skl|tep|pbs[23]|tau|kub|lie|puc|tur|suc|tsk|trf|vru|vko|pez3|rac|dnv|dyn|leo)|^nmtkon|^kotol\d$|^vkot|^mosttest$|^tr(zdvih|podv|spust)$|^mostdiel|^stoz|^nvoda|^nnavnada$|^ladlamp|^supas/.test(u.k)) !== (d.rola === 'vozmajster') || !K || !this.h.spol.druhy()) return -1; const n = K.L.filter((q) => !VODIC.has(q.k) && !VODIC_TEPLAREN.has(q.k)).filter((q) => !BEZ_PRACE.has(q.k) && !VODIC_NM.has(q.k)).indexOf(u.kr), /* server ráta len úlohy pomocníka */ i = n < 0 ? -1 : n + (F ? F.posunUloh : 0); return i >= 0 && !(d.kar >> i & 1) ? i : -1;
  }
  /** úloha na čas (ložisko v šrote): sám hráč má cas sekúnd, druhý hráč pešo dvojnásobok */
  naCas(k) { const q = DOMINO[k] && DOMINO[k][1]; return (q && q.cas) || 0; }
  nestihloSa(k) { this.h.udal.neuspech(DOMINO[k][1].neskoro); }
  limit() { const u = this.h.udal.u, c = u ? this.naCas(u.k) : 0; if (c) return 2 * c; if (u && TSK[u.k] && TSK[u.k][1].hodiny) return 240; /* čaká sa na celú minútu */ if (u && DOMINO[u.k] && (DOMINO[u.k][1].vaha || DOMINO[u.k][1].hra || listkyUlohy(u.k))) return CAKA_USP; if (u && /^xele1[34]$/.test(u.k)) return CAKA_USP; /* držanie napätia trvá dlhšie */ if (VARIN_ROLE.includes(this.d.rola)) return this.h.varin().limit(this.d, CAKA_PES); return { domino: CAKA, strelec: CAKA_STR, usporiadatel: CAKA_USP }[this.d.rola] || CAKA_PES; }
  /** má vlak ešte počkať na Domina? */
  caka() { return (this.teraz() >= 0 && this.cas < this.limit()) || (!!this.samUloha() && this.samT < (jeSrot(this.samUloha()) || DOMINO[this.samUloha()][1].hra || jeSlad(this.samUloha()) || jeDynamitka(this.samUloha()) ? CAKA_USP : CAKA_PES)); }
  /** misie s oceľou a s drevom do papierne idú aj bez druhého hráča: práca pri vlaku, ktorú vodič robí sám tlačidlami, kým vlak stojí; '' = žiadna */
  samUloha() {
    const d = this.d, u = this.h.udal.u; if (!u || !u.kr || this.samH === u || (d && d.vediem && d.rola === 'vozmajster' && this.h.spol.druhy())) return '';
    const k = u.k, naTrati = !!(u.sc && u.sc.stoji && !u.sc.vys) && (!!KYSAK[k] || jeLieh(k) || jeRampova(k) || jeNm(k) || jeDynamitka(k)); if (u.faza !== 'stoji' && !naTrati) return ''; // práca pri vlaku sa ukáže, len keď vlak stojí
    return jeOcel(k) || jeMenaren(k) || jeDrevo(k) || !!KRMIVA[k] || !!SILO[k] || !!ZLATOVCE[k] || jeSvit(k) || jeSlad(k) || jeTurany(k) || jePila(k) || jeCukrovar(k) || jeSklad(k) || !!KYSAK[k] || jeKostolany(k) || jeKrompachy(k) || !!MAGNEZIT[k] || jeOpravovne(k) || jeTrnava(u.k) || jeHricov(k) || !!KUBRA[k] || jeSucany(k) || jeRaca(k) || jeTrafo(k)
      || jeTsk(k) || jeRampova(k) || jeKna(k) || jeZil(k) || jeSrot(k) || jeLadce(k) || (jeStrojarne(k) && !/^xpst3/.test(k)) /* Milión kilometrov je len pre dvoch */ || jePreklad(k) || jeTau(u.k) || jeLieh(k) || jeHnojiva(k) || jePuchov(k) || (jeDynamitka(k) && u.sc && u.sc.stoji && !u.sc.vys) || jeVko(k) || jeDevinska(k) || jePiestany(k) || jeLeopoldov(k) || jeVarin(k) || jePezinok(k) || (jeZapad(k) && !/^x(kov|skl)3/.test(k)) /* Drôt za rušňom a Mráz 1979 sú len pre dvoch */ || jeNm(k) || jeTeplaren(k) ? k : '';
  }
  sam(key, T) {
    const [t, tl, n, ok] = DOMINO[key], u = this.h.udal.u, { volby, snd, toast } = this.h, hl = tl && tl.n ? tl : null, cas = this.naCas(key); if (this.samU !== u) { this.samU = u; this.vaz = typeof tl.hra === 'function' ? tl.hra() : tl.vaha ? new Vaha(tl) : tl.hra ? (typeof tl.hra === 'function' ? tl.hra() : hraSladu(tl, 1 + Math.floor(Math.random() * 99999), 1)) : tl.hrnce !== undefined ? new Hrnce(tl.hrnce) : null; this.samT = this.n = 0; this.k = ''; this.hi = -1; this.omyl = 0; if (hl) this.hladane(hl); } this.samT += T; if (cas && this.samT > cas) { this.samH = u; volby.ukaz('karci', null); return this.nestihloSa(key); }
    const f = () => { if (this.samU !== u || this.samH === u) return; this.n++; snd.beep(880, 0.06); if (this.n >= n) { this.samH = u; snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } this.t = 1; this.krok(0); };
    if (this.vaz) return void volby.ukaz('karci', { nadpis: this.vaz.nadpis || (tl.vaha ? 'Bager a váha' : 'Nádoby a pokrievky'), pod: this.vaz.pod ?? `${this.vaz.i} z ${this.vaz.celkom || tl.vaha ? tl.vaha.length : 4}`, text: textVaz(this.vaz, t), volby: this.vaz.volby(() => { this.t = 1; this.krok(0); }, f, (x) => { this.samH = u; volby.ukaz('karci', null); this.h.udal.neuspech(x); }) });
    volby.ukaz('karci', { nadpis: 'Práca pri vlaku', pod: cas ? `ostáva ${Math.max(0, Math.ceil(cas - this.samT))} s` : hl ? '' : `${this.n} z ${n}`, text: `${hl && hl.obr ? hl.obr() : ''}<b>Teraz:</b> ${hl && this.hi >= 0 ? `${this.kus(hl)}.` : t}`, volby: hl ? this.hladaj(hl, f) : [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] });
  }
  /** vodič: koľké znamenie lampášom dal druhý hráč */
  lampas() { const d = this.d, i = this.teraz(); return d && i >= 0 && d.karp && d.karp[0] === i ? d.karp[1] : 0; }
  /** druhý hráč dáva znamenia lampášom, kým vodič tlačí vozne (src/ladce.js): ďalšie príde, až keď vlak splnil predošlé. Zlé znamenie sa neodošle */
  lampasuj(d, i, D, T) {
    const { volby, snd, toast, spol, S } = this.h, v = Math.abs(S.v), n = this.n, z = n ? LAMPAS[n - 1] : null; if (this.lamU !== this.k) { this.lamU = this.k; this.lamT = this.lamO = 0; this.lamS = 1; } this.lamT += T; this.lamO += T;
    if (n && (!d.karp || d.karp[0] !== i || d.karp[1] < n) && this.lamO > 2.5) { this.lamO = 0; spol.volaj({ akcia: 'karkrok', i, n }); } if (z && !this.lamS && splnil(z[1], v)) this.lamS = 1;
    const cak = z && !((this.lamS && this.lamT > z[2]) || this.lamT > 45), hl = PRACA_ROLE[d.rola][0]; // po 45 s sa ide ďalej, aj keď vodič nereaguje
    if (n >= LAMPAS.length) { if (!cak && !this.ide) this.posli({ akcia: 'karkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${D[3]}</b>`); } }); volby.ukaz('karci', { nadpis: hl, pod: `${n} z ${n}`, text: this.lamS ? D[3] : 'Drž znamenie Stoj, kým vlak nezastaví.', volby: [] }); return; }
    if (cak) { const [ako, co] = ZNAMENIA[z[1]]; volby.ukaz('karci', { nadpis: hl, pod: `${n} z ${LAMPAS.length}`, text: `<b>Teraz:</b> Kývaš lampášom ${ako}: ${co}. ${this.lamS ? 'Vodič rozumie. Sleduj koľaj pred vozňami.' : 'Počkaj, kým to vodič zbadá.'}`, volby: [] }); return; }
    const q = LAMPAS[n]; volby.ukaz('karci', { nadpis: hl, pod: `${n} z ${LAMPAS.length}`, text: `<b>Teraz:</b> ${q[0]} Aké znamenie dáš vodičovi?`, volby: Object.entries(ZNAMENIA).map(([k, [ako, co]]) => ({ t: `${co}: ${ako}`, f: () => { if (k !== q[1]) { snd.beep(300, 0.2); toast('Pozri sa na koľaj ešte raz, toto znamenie by vodiča pomýlilo.', 'bad'); return; } this.n++; this.lamT = 0; this.lamO = 9; this.lamS = 0; snd.beep(880, 0.06); this.t = 1; this.krok(0); } })) });
  }
  /** Tridsať pivovarov: vodič počuje objednávku, vrecia vidí len druhý hráč. Obom vyjde z čísla karz tá istá (src/slad-ulohy.js) */
  vreciaVodic(d, i) {
    const u = this.h.udal.u, q = i >= 0 && u && DOMINO[u.k] && DOMINO[u.k][1]; if (!q || q.hra !== 'vrecia' || !d.karz || !(d.karc > i)) return false; if (this.vrK !== u.k + d.karz) { this.vrK = u.k + d.karz; this.h.snd.radio(0.6); }
    this.h.volby.ukaz('karci', { nadpis: 'Objednávka', pod: '', text: `${objednavkaText(hraSladu(q, d.karz).O)} <b>Teraz:</b> povedz to hráčovi ${this.h.esc(d.meno)}, vrecia vidí len on.`, volby: [] }); return true;
  }
  /** Smradľavý sused: po preradení ide vozeň so syrom aj v skutočnom vlaku na konci */
  syr() { const m = this.h.misia && this.h.misia(); if (!m || m.vl !== 'hsla2' || this.syrM === m.id || !m.kroky || !m.kroky.L.some((q) => q.k === 'xsla21' && q.s === 'ok')) return; this.syrM = m.id; if (this.h.syrNaKoniec) this.h.syrNaKoniec(); }
  /** vodič: vlak odišiel od úlohy, ktorú druhý hráč nestihol. Server ju uzavrie bez zásluhy, aby pri ďalšej zastávke nerobil starú */
  nestihol(d) { const i = this.nes; if (i === undefined || i < 0) return; if (d.kar >> i & 1) { this.nes = -1; return; } if (Math.abs(this.h.S.v) > 1) this.posli({ akcia: 'karstoj', i, bez: 1 }); }
  /** čo hráč na práve skúšanom kuse zistil */
  co(hl) { return popisKusu(hl, this.hi, this.hz); }
  /** ktorý kus sa hľadá; pri pozri = 1 treba len obísť všetky, označiť sa dá až pri poslednom */
  hladane(hl) { this.hz = hl.hz ? hl.hz() : hl.pozri ? hl.n - 1 : hl.skry ? Math.floor(Math.random() * hl.n) : 1 + Math.floor(Math.random() * (hl.n - 1)); if (hl.zacni) hl.zacni(); }
  /** druhý odlišný kus (prasknuté koleso), ktorý nie je ten hľadaný; -1 = nie je */
  iny(q) { return q.ine ? (this.hz + 3) % q.n : -1; }
  zly(q) { if (this.hi === this.iny(q)) this.h.toast(q.ine.zle, '', 7000); else { this.h.snd.beep(300, 0.2); if (q.pokus && ++this.omyl >= q.pokus) { this.samH = this.h.udal.u; this.h.volby.ukaz('karci', null); this.nestihloSa(this.h.udal.u.k); return true; } this.h.toast(q.omyl || q.chyba || 'Tento kus je v poriadku, hľadaj ďalej.', 'bad'); } return false; }
  /** veta o kuse, pri ktorom práve stojí */
  kus(hl) { return `${this.hi + 1}. ${hl.co} ${this.hi === this.iny(hl) ? hl.ine.t : hl.veta ? hl.veta(this.hi, this.hz) : this.co(hl)}`; }
  /** hľadanie chybného kusu: ďalší poklep alebo označenie toho, ktorý zaznel naposledy */
  hladaj(q, f) {
    const zn = () => { this.t = 1; this.krok(0); }, tuk = () => { this.hi = (this.hi + 1) % q.n; const z = q.zvuk && (this.hi === this.hz ? q.zvuk[0] : this.hi === this.iny(q) ? q.zvuk[1] : ''); if (this.h.tuk && z) this.h.tuk(z); else if (this.h.tuk && !q.kl) this.h.tuk(q.klatik ? 'klatik' : 'koleso', q.klatik ? this.hi !== this.hz : this.hi === this.hz); else this.h.snd.beep(this.hi === this.hz && !q.ticho && !q.skry ? 1200 : 700, 0.08); zn(); };
    const ozn = () => { if (this.hi === this.hz) return f(); if (this.zly(q)) return; this.hi = (this.hi + 1) % q.n; zn(); };
    return [{ t: q.kl || (q.ozn ? 'Pozrieť ďalší' : 'Poklepať na ďalší kus'), main: 1, f: tuk }, ...(this.hi >= 0 && (!q.pozri || this.hi === this.hz) ? [{ t: q.ozn || 'Označiť kriedou', f: ozn }] : [])];
  }
  /** vodič tlačí vozne v Púchove (src/puchov.js): druhému hráčovi otvorí hlásenie metrov a jeho správy odovzdá ďalej */
  hlasVodic(d) {
    const u = this.h.udal.u, K = this.h.udal.h.kroky(), je = !!(d.vediem && d.rola === 'vozmajster' && this.h.spol.druhy()); HLAS.meno = je ? d.meno : ''; HLAS.s = je ? d.s : 0; if (!je || !u || (u.k !== 'puhlas' && !jeZdvih(u.k)) || !u.kr || !K) return;
    const i = K.L.indexOf(u.kr), p = d.karp || [-1, 0]; if (!(d.karc > i)) this.posli({ akcia: 'karstoj', i }); HLAS.n = p[0] === i ? p[1] : 0;
  }
  /** druhý hráč stojí na prvom vozni a hlási vodičovi metre, vozík na koľaji a voľnú cestu */
  hlasnik(d, i) {
    const { volby, S, snd } = this.h, m = this.h.metre ? this.h.metre() : 0, k = 'puhlas' + d.s, H = this.hrac(d); if (this.hlk !== k) { this.hlk = k; this.hln = this.hlf = 0; this.tHl = -1e9; } if (H) H.akcia = null;
    const posli = (n) => () => { if (this.ide) return; snd.beep(880, 0.06); this.tHl = performance.now(); if (n === STOJ) this.hlf = 1; else if (n === VOLNO) this.hlf = 2; else this.hln++; this.posli({ akcia: 'karkrok', i, n: n || 1 + (this.hln - 1) % 9 }); this.t = 1; this.krok(0); };
    if (m < 70 && this.hln + (this.hlf || 0) > 0) { if (!this.ide) this.posli({ akcia: 'karkrok', i }); volby.ukaz('karci', { nadpis: 'Prvý vozeň', text: 'Vozne sú medzi halami, dobrá práca.', volby: [] }); return; }
    const voz = !this.hlf && m < prekazka(d.s) + 12, stoji = Math.abs(S.v) < 0.05, dlho = performance.now() - this.tHl > 9000, M = Math.max(5, Math.round(m / 5) * 5);
    const [t, V] = voz ? ['Cez koľaj ide vysokozdvižný vozík! Zavolaj vodičovi Stoj.', [{ t: 'Stoj!', main: 1, f: posli(STOJ) }]] : this.hlf === 1 ? [stoji ? 'Vlak stojí. Keď vozík odíde, povedz vodičovi, že je voľno.' : 'Vodič brzdí, drž sa.', stoji ? [{ t: 'Voľno, tlač ďalej', main: 1, f: posli(VOLNO) }] : []] : [`Stojíš na prvom vozni, vodič ťa počúva. K vykládke je ${M} m.${dlho ? ' Nahlás mu to.' : ''}`, [{ t: `Nahlásiť ${M} m`, main: 1, f: posli(0) }]];
    volby.ukaz('karci', { nadpis: 'Prvý vozeň', pod: `${M} m`, text: `<b>Teraz:</b> ${t}`, volby: V });
  }
  /** vodič pristavuje vozne k linke automobilky (src/devinska.js): druhému hráčovi otvorí panel zásob a jeho pokyny odovzdá ďalej */
  linkaVodic(d) {
    const u = this.h.udal.u, K = this.h.udal.h.kroky(), je = !!(d.vediem && d.rola === 'vozmajster' && this.h.spol.druhy()); LINKA.meno = je ? d.meno : ''; LINKA.s = je ? d.s : 0; if (!je || !u || u.k !== 'dnvlinka' || !u.kr || !K) return;
    const i = K.L.indexOf(u.kr), p = d.karp || [-1, 0]; if (!(d.karc > i)) this.posli({ akcia: 'karstoj', i }); LINKA.n = p[0] === i ? p[1] : 0;
  }
  /** druhý hráč stojí pri linke: vidí zásoby dielov a hovorí vodičovi, čo pristaviť k rampe */
  linkar(d, i, T) {
    const { volby, S, snd, toast } = this.h, k = 'dnvlinka' + d.s, H = this.hrac(d), R = this.h.rampa ? this.h.rampa() : []; if (this.lnk !== k) { this.lnk = k; this.lkK = this.lkT = this.lkP = 0; this.lkO = new Set(); } if (H) H.akcia = null;
    if (this.lkK >= KOL) { if (!this.ide) this.posli({ akcia: 'karkrok', i }); volby.ukaz('karci', { nadpis: 'Pri linke', text: 'Zásoby sú plné a linka ide ďalej. Dobrá práca.', volby: [] }); return; }
    const t = poradie(d.s)[this.lkK], D = DIELY[t], j = R.findIndex((m, x) => m < 6 && x % 3 === t && !this.lkO.has(x)), tu = j >= 0 && Math.abs(S.v) < 0.05; this.lkT = tu ? this.lkT + T : 0; if (tu && this.lkT > VYKLAD) { this.lkO.add(j); this.lkK++; this.lkT = this.lkP = 0; snd.beep(990, 0.2); }
    const daj = (x) => () => { if (this.ide) return; if (x !== t) { snd.beep(300, 0.2); toast('Tých je ešte dosť. Pozri sa, čoho je najmenej.', 'bad'); return; } this.lkP = 1; snd.beep(880, 0.06); this.posli({ akcia: 'karkrok', i, n: this.lkK * 3 + t + 1 }); this.t = 1; this.krok(0); }, Z = zasoby(d.s, this.lkK).map((n, x) => `${DIELY[x][0]} ${n}`).join(', ');
    volby.ukaz('karci', { nadpis: 'Pri linke', pod: `${this.lkK} z ${KOL}`, text: tu ? `Z ${j + 1}. vozňa vykladajú ${D[0]}. Zásoba sa dopĺňa.` : `Pri linke ostáva kusov: ${Z}.<br><b>Teraz:</b> ${this.lkP ? `Vodič vie, že treba ${D[0]}. Počkaj, kým vozeň pristaví.` : 'Povedz vodičovi, čo dôjde ako prvé.'}`, volby: tu || this.lkP ? [] : DIELY.map((q, x) => ({ t: `Pristaviť ${q[0]}`, f: daj(x) })) });
  }
  /** Prvé žiarovky (src/dynamitka.js), vodič: vidí, ktorá hala svieti, a jej názov pošle k dynamu. Posledné hlásenie sa posiela, kým ho server nemá; true = panel je jeho */
  kablVodic(d) {
    const u = this.h.udal.u, K = this.h.udal.h.kroky(), R = this.h.udal.h.radioM, je = !!(d && d.vediem && d.rola === 'vozmajster' && this.h.spol.druhy()); KABLE.meno = je ? d.meno : ''; if (!je) { this.kbP = null; return false; } KABLE.s = d.s;
    if (this.kbP) { const h = d.karh || []; if (h[0] === this.kbP.i && h[1] === this.kbP.n) this.kbP = null; else this.posli({ akcia: 'karstoj', ...this.kbP }); }
    if (!u || u.k !== 'dynkable' || !u.kr || !K || !u.sc || u.sc.vys) return false; const i = K.L.indexOf(u.kr), p = d.karp || [-1, 0]; if (!(d.karc > i)) this.posli({ akcia: 'karstoj', i }); KABLE.n = p[0] === i ? p[1] : 0; const sv = R.svieti(u.sc) >= 0;
    const daj = (h) => { if (R.hlasHalu(h)) this.kbP = { i, n: u.sc.kolo, hvizd: h + 1 }; else this.h.toast('Pozri sa okolo vlaku ešte raz, názov je na tabuli pri žiarovkách.', 'bad'); this.t = 1; };
    this.h.volby.ukaz('karci', { nadpis: 'Hlásenie k dynamu', pod: `${u.sc.kolo} z 3`, text: `<b>Teraz:</b> ${sv ? 'Ktorá hala svieti?' : 'Počkaj, kým druhý hráč pripojí ďalší kábel.'}`, volby: sv ? HALY.map((t, h) => ({ t, f: () => daj(h) })) : [] }); return true;
  }
  /** druhý hráč pri dyname: káble nemajú popis, vyberie jeden a od vodiča sa dozvie, čo svieti */
  kabluj(d, i) {
    const { volby, snd } = this.h, k = 'dynkable' + d.s, H = this.hrac(d), zn = () => { this.t = 1; this.krok(0); }; if (!this.kb || this.kb.k !== k || !(d.karp && d.karp[0] === i)) if (!this.kb || this.kb.k !== k || this.kb.S.length) this.kb = { k, S: [], c: -1 }; if (H) H.akcia = null;
    const b = this.kb, kolo = b.S.length + 1, h = d.karh || [], sv = b.c >= 0 && h[0] === i && h[1] === kolo ? h[2] - 1 : -1; let t, V = [];
    if (kolo > 3) { this.posli({ akcia: 'karkrok', i }); t = 'Všetky tri káble majú štítok, závod svieti.'; }
    else if (b.c < 0) { t = `Tri káble a ani jeden nemá popis. Pripoj ${b.S.length ? 'ďalší' : 'jeden'} a počkaj, čo vodič uvidí.`; V = KABEL.map((n, c) => ({ t: n, c, main: 1, f: () => { if (this.ide) return; b.c = c; snd.beep(880, 0.06); this.posli({ akcia: 'karkrok', i, n: zapojenie(kolo, c) }); zn(); } })).filter((q) => !b.S.some((s) => s[0] === q.c)); }
    else if (sv < 0) { t = `${KABEL[b.c]} je pripojený. Vodič popojde vlakom a povie ti, ktorá hala svieti.`; if (!this.ide && !(d.karp && d.karp[0] === i && d.karp[1] === zapojenie(kolo, b.c))) this.posli({ akcia: 'karkrok', i, n: zapojenie(kolo, b.c) }); }
    else { t = `Vodič hlási: svieti <b>${HALY[sv]}</b>. Daj na kábel štítok.`; V = [{ t: `Štítok ${HALY[sv]}`, main: 1, f: () => { b.S.push([b.c, sv]); b.c = -1; snd.beep(990, 0.12); zn(); } }]; }
    volby.ukaz('karci', { nadpis: 'Pri dyname', pod: `${Math.min(3, b.S.length)} z 3`, text: `<b>Teraz:</b> ${t}${b.S.length ? '<br>' + b.S.map(([c, q]) => `${KABEL[c]}: ${HALY[q]}`).join('<br>') : ''}`, volby: V });
  }
  // ---------------------------------------------------------------- povely píšťalou (Hvizd pre brzdára): vodič hvízda, brzdár podľa toho brzdí
  /** zahvízda povel; tóny sú dlhé podľa predpisu */
  hvizdni(h) { const { snd } = this.h; if (!snd.horn) return; let t = 0; for (const d of HVIZD[h][2]) { setTimeout(() => snd.horn(true, 'p'), t * 1000); setTimeout(() => snd.horn(false), (t + d) * 1000); t += d + 0.3; } }
  /** vodič: vyberie povel podľa toho, čo sa s vlakom deje; true = panel je jeho */
  hvizdVodic(d, i) {
    const k = i >= 0 && this.h.udal.u ? this.h.udal.u.k : '', q = SKLAD[k] && SKLAD[k][1].hvizd; if (!q || !(d.karc > i)) return false; const n = (d.karp || [])[0] === i ? d.karp[1] : 0, [co, treba] = q[Math.min(n, q.length - 1)], H = d.karh || [], caka = H[0] === i && H[1] === n;
    const daj = (h) => { if (this.ide) return; if (h !== treba) { this.h.snd.beep(300, 0.2); this.h.toast(`${HVIZD[h][0]} znamená <b>${HVIZD[h][1].toLowerCase()}</b>. To teraz netreba.`, 'bad'); return; } this.hvizdni(h); this.posli({ akcia: 'karstoj', i, n, hvizd: h }); this.t = 1; };
    this.h.volby.ukaz('karci', { nadpis: 'Povel brzdárovi', pod: `${n} z ${q.length}`, text: `<b>Teraz:</b> ${caka ? 'Počkaj, kým brzdár povel splní.' : `${co} Zahvízdaj správny povel.`}`, volby: caka ? [{ t: 'Zopakovať hvizd', f: () => this.hvizdni(treba) }] : [1, 2, 3].map((h) => ({ t: `${HVIZD[h][0]}: ${HVIZD[h][1].toLowerCase()}`, f: () => daj(h) })) }); return true;
  }
  /** brzdár: počuje hvizd a pri brzde vyberie, čo znamená */
  hvizdBrzdar(d, i, D, f, H) {
    const n = D[2], K = d.karh || [], h = K[0] === i && K[1] === this.n ? K[2] : 0, kl = `${i}.${this.n}.${h}`; if (h && this.hvK !== kl) { this.hvK = kl; this.hvizdni(h); } const c = H && H.ciel(this.k.slice(0, -1), this.n, n, 'Utiahnuť brzdu'), k = c && H.kam(c), V = [], zn = () => { this.t = 1; this.krok(0); };
    const rob = (q) => { if (q !== h) { this.h.snd.beep(300, 0.2); this.h.toast(`Počul si: <b>${HVIZD[h][0].toLowerCase()}</b>. Pozri do zoznamu povelov a skús to znova.`, 'bad'); return; } if (H) H.rob(c, f); else f(); zn(); }; let t = D[0]; if (H) { H.akcia = null; H.ukaz(k); }
    if (H && H.praca) t = 'Točíš kľukou brzdy…'; else if (H && !k.tu) { t = `${k.cez ? k.cez + ' ' : ''}${k.pomoc ? '' : this.kde({ ...k, cez: '' }, 'Brzda')}`; if (k.pomoc) { V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); H.akcia = k.pomoc.f; } V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); } else if (h) { t = `Počuješ: <b>${HVIZD[h][0].toLowerCase()}</b>. Čo treba urobiť?`; for (const q of [1, 2, 3]) V.push({ t: HVIZD[q][1], f: () => rob(q) }); V.push({ t: 'Vypočuť znova', f: () => this.hvizdni(h) }); } else t = 'Stoj pri brzde a počúvaj, rušňovodič ti zahvízda povel.';
    this.h.volby.ukaz('karci', { nadpis: 'Brzdár', pod: `${this.n} z ${n}`, text: `<b>Teraz:</b> ${t}<br>${[1, 2, 3].map((q) => `${HVIZD[q][0]}: ${HVIZD[q][1].toLowerCase()}`).join('<br>')}`, volby: V });
  }
  bezCielov() { const s = this.h.strelba; if (s && s.C) s.zrus(); this.vi = -1; }
  /** vodič vidí tie isté ciele; keď strelec svoju prácu splní, rozbijú sa aj uňho */
  vodicCiele(d, i) {
    const s = this.h.strelba; if (!s || d.rola !== 'strelec') return; if (s.C && this.vi >= 0 && d.kar >> this.vi & 1) s.rozbi(); this.bezCielov();
    const c = i >= 0 && CIELE[this.h.udal.u.k]; if (c && s.zbran() && s.postav(c, { vietor: this.h.udal.u.k === VIETOR })) this.vi = i;
  }
  /** strelec: ciele, cvičné náboje a kanón. false = úloha sa robí tlačidlami (hľadanie, vlak bez kanóna, vlak už odišiel) */
  strielaj(d, key, k, D, T) {
    const s = this.h.strelba, c = CIELE[key], { volby, snd, toast } = this.h; if (d.rola !== 'strelec' || !s || !c || this.tla) return false; let i = 0; while (d.kar >> i & 1) i++;
    const ukaz = (text, v = []) => volby.ukaz('karci', { nadpis: PRACA_ROLE.strelec[0], pod: '', text: `<b>Teraz:</b> ${text}`, volby: v });
    if (this.trafil === k) { if (!this.ide && !(this.h.spol.d.kar >> i & 1)) this.posli({ akcia: 'karkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { this.trafil = ''; snd.beep(990, 0.25); toast(`<b>${D[3]}</b>`); } }); ukaz(D[3]); return true; } // pri výpadku siete sa hlásenie pošle znova
    if (!s.C) { // cudzí vlak sa po nástupe chvíľu stavia a po zastavení ešte dobieha
      this.cak += T; if (!s.zbran() || this.cak < 2.5) { if (this.cak > 12) { this.tla = 1; return false; } ukaz('Vlak zastavuje, priprav sa ku kanónu.'); return true; }
      if (!s.postav(c, { vietor: key === VIETOR, hotovo: () => { this.trafil = k; this.t = 1; } })) { this.tla = 1; return false; } if (!this.hrac(d)) s.sadni();
    }
    if (s.daleko()) { this.tla = 1; s.zrus(); return false; }
    const kan = s.h.kanon(), n = s.ostava(); const H = this.hrac(d), sad = () => { s.sadni(); this.t = 1; this.krok(0); }; if (H && !kan.on) { // ku kanónu príde vlastnou postavou
      const i = H.vlak.voz.findIndex((w) => w.G === s.zbran().v.G) + 1, k = H.kam({ ...H.bok(i, 0), dnu: 0 }), V = [], hl = k.tu ? { t: 'Sadnúť ku kanónu', main: 1, f: sad } : k.pomoc && { t: k.pomoc.t, main: 1, f: k.pomoc.f }; if (hl) V.push(hl); H.akcia = hl ? hl.f : null; H.ukaz(k); this.chodi = k.tu ? 0 : (this.chodi || 0) + T; if (this.chodi > 25 || H.zasek > 3) V.push({ t: 'Presunúť ma na miesto', f: () => H.presun({ ...H.bok(i, 0), dnu: 0 }) });
      ukaz(`${D[0]} ${k.cez ? k.cez + ' ' : ''}${hl ? (this.h.touch ? '' : `Stlač <b>${this.h.klaves()}</b>.`) : `Ku kanónu ideš za žltou šípkou, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.`}`, V); return true;
    }
    ukaz(`${D[0]} ${s.n > 1 ? `Ostáva ${n} z ${s.n}. ` : ''}Máš cvičné náboje, zo zásoby vlaku sa neberú.`, kan.on ? [] : [{ t: 'Ku kanónu', main: 1, f: () => s.sadni() }]); return true;
  }
  /** vodič: druhý hráč je vo vlaku a pumpuje benzín. Každé jeho prečerpanie (počítadlo zo servera) sa urobí aj v skutočnej nádržke */
  kuricVodic(d) {
    const K = this.h.agr; if (!K) return; const P = K.AGR, je = !!(d && d.vediem && d.rola === 'domino' && d.vovlaku && this.h.mim()); if (P.druhy !== +je) { P.druhy = +je; if (je) this.h.toast(`${this.h.esc(d.meno)} pumpuje benzín k motoru. Ťah teraz závisí aj od toho, či nádržka nevyschne.`); }
    if (!d || !d.vediem || d.rola !== 'domino') { this.kur = undefined; this.pol = 0; return; } const n = d.kur || 0; if (this.kur === undefined) this.kur = n; if (n > this.kur) this.pol = Math.min(2, (this.pol || 0) + n - this.kur); this.kur = n;
    if (this.pol && !(P.pump > 0)) { const t = K.pumpuj(); if (t) this.pol = 0; else { this.pol--; this.h.toast('Domino prečerpal benzín do nádržky.'); } }
  }
  /** vlastná postava druhého hráča v elektrárni (src/domino-hrac.js), alebo null, keď ju neovláda */
  hrac(d) { if (d.rola !== 'domino') { const P = this.h.pomocnik && this.h.pomocnik(); return P && P.zap && P.rola === d.rola ? P : null; } const D = d.rola === 'domino' && this.h.domino && this.h.domino(), H = D && D.s && D.s.ja && D.hrac; return H && H.zap && D.d ? H : null; }
  /** kam má druhý hráč ísť */
  kde(k, co) { return `${k.cez ? k.cez + ' ' : ''}${co}: žltá šípka, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.`; }
  /** druhý hráč medzi zastávkami: stráži nádržku pri motore a pumpuje benzín zo suda. Jej stav posiela vodič s polohou vlaku. false = nevezie sa alebo misia nebeží */
  kuric(d) {
    const { volby, S, snd, spol, agr } = this.h, q = d.rola === 'domino' && S.sleduj === d.s && spol.druhy(), k = q && q.d && q.d.kot; if (!k || !k[3]) return false; const [nadrz, teplota, sud] = k, zien = k[3] % 10 > 4 ? Math.floor(k[3] / 10) % 4 : 0, now = performance.now(), ide = now - (this.tP || -1e9) < PRIKLADA;
    if (agr) Object.assign(agr.AGR, { nadrz: nadrz / 100, teplota, sud: sud / 100 }); if (nadrz < 30 && !this.slabo) snd.radio(0.6); this.slabo = nadrz < 30;
    const text = ide ? 'Benzín tečie do nádržky.' : sud < 1 ? 'Sud je prázdny. Doplní sa, keď vlak zastaví v stanici.' : nadrz > 88 ? 'Nádržka je plná. Chvíľu počkaj, ďalší benzín by pretiekol.' : nadrz < 30 ? 'Benzín dochádza, hneď pumpuj!' : nadrz < 60 ? 'Benzínu ubúda, prečerpaj ho zo suda.' : 'Benzínu je dosť. Keď klesne pod 60 %, pumpuj.';
    const H = this.hrac(d), smie = !ide && sud >= 1 && nadrz <= 88; if (H) H.kuri = smie && nadrz < 60 ? 1 : 0; const kam = H && smie ? H.kam({ x: -0.27, z: -1.05, dnu: 1 }) : null, V = [], daj = () => { if (this.ide || performance.now() - (this.tP || -1e9) < PRIKLADA) return; this.tP = performance.now(); snd.hit(0.12, 180); this.posli({ akcia: 'kurpriloz' }); this.t = 1; this.krok(0); }, priloz = H ? () => { H.kuri = 1; H.rob('', 0, daj); this.t = 1; this.krok(0); } : daj; if (smie && (!H || (kam.tu && !H.praca))) V.push({ t: 'Pumpovať benzín', main: 1, f: priloz }); if (H) H.akcia = V.length ? priloz : null;
    const P = POSTUPY[misiaId(k[3])]; V.push({ t: this.pst ? 'Skryť postup' : 'Môj postup', f: () => { this.pst = !this.pst; this.t = 1; this.krok(0); } });
    volby.ukaz('karci', { nadpis: 'Strojník', pod: `nádržka ${nadrz} %, sud ${sud} %, motor ${teplota} °C${zien ? `, lazníčky ${zien}` : ''}`, text: `<b>Teraz:</b> ${text}${kam && !kam.tu && nadrz < 60 ? ` ${kam.cez ? kam.cez + ' ' : ''}Pumpa je ${Math.max(1, Math.round(kam.d))} m ${kam.slovo}.` : ''}${this.pst && P ? '<br>' + P.k2.map((t, i) => `${i + 1}. ${t}`).join('<br>') : ''}`, volby: V }); return true;
  }
  /** vodič: druhý hráč vedie postrk na konci vlaku, každé jeho pridanie zosilní tlak (src/cukrovar-misie.js) */
  postrkVodic(d) {
    const je = !!(d && d.vediem && d.rola === 'vozmajster' && d.vovlaku && d.kur !== undefined); POSTRK.druhy = je ? d.meno : ''; if (!je) { this.pos = undefined; return; }
    if (this.pos !== undefined && d.kur > this.pos) POSTRK.prid += Math.min(2, d.kur - this.pos); this.pos = d.kur;
  }
  /** druhý hráč v kopci: tlačí zozadu a má sa držať rovnakého stupňa ako vodič, ten posiela oba stupne s polohou vlaku. false = kopec teraz nie je */
  postrk(d) {
    const { S, volby, spol, snd } = this.h, q = d.rola === 'vozmajster' && d.kur !== undefined && S.sleduj === d.s && spol.druhy(), k = q && q.d && q.d.kot; if (!k || k[3] || !k[0]) return false; const P = k[1] / 10, V = k[2] / 10, now = performance.now(), caka = now - (this.tP || -1e9) < 4200;
    const [text, smie] = postrkText(k[0], P, V), daj = () => { if (this.ide || performance.now() - (this.tP || -1e9) < 4200) return; this.tP = performance.now(); snd.hit(0.12, 140); this.posli({ akcia: 'kurpriloz' }); this.t = 1; this.krok(0); }, H = this.hrac(d); if (H) H.akcia = smie && !caka ? daj : null;
    volby.ukaz('karci', { nadpis: 'Postrk', pod: `ty ${Math.round(P)}. stupeň, vodič ${Math.round(V)}. stupeň`, text: `<b>Teraz:</b> ${caka ? 'Motor zaberá.' : text}`, volby: smie && !caka ? [{ t: 'Pridať ťah', main: 1, f: daj }] : [] }); return true;
  }
  /** svetlá podľa misie: na začiatku je tma, po poslednej úlohe sa rozsvieti a svieti ďalej */
  svetla() {
    const m = this.h.misia && this.h.misia(); if (!m || !/^h(karci[1-4]|zach\d)$/.test(m.vl || '')) return; if (this.ms !== m.id) { this.ms = m.id; this.sv = 0; this.h.prud(0); if (m.vl === 'hkarci4') this.h.hostinec(false); }
    const q = !this.sv && m.kroky && m.kroky.L.find((x) => x.k in SVETLO && x.s === 'ok'); if (q) { this.sv = 1; this.h.prud(1); if (SVETLO[q.k]) this.h.hostinec(true); }
  }
  /** pomocník pri bežnom vlaku príde k práci vlastnou postavou (src/pomocnik-hrac.js); pri hľadaní chyby obchádza kusy po jednom a chybný označí */
  pesi(H, key, D, hl, f, T) {
    const [t, tl, n] = D, d = this.d, m = hl ? hl.n : n, i = hl ? (this.hi + 1) % hl.n : this.n, bez = hl ? hl.kl || (hl.ozn ? 'Pozrieť ďalší' : 'Poklepať na ďalší kus') : Array.isArray(tl) ? tl[i] : tl, c = H.ciel(key, i, m, hl ? `${hl.co} ${bez}` : bez), k = H.kam(c), robi = !!H.praca, zn = () => { this.t = 1; this.krok(0); }, ide = Math.abs(this.h.S.v) > 0.05 && !c.dnu; // za jazdy sa von nedá
    const E = this.h.touch ? '' : ` Stlač <b>${this.h.klaves()}</b>.`, V = [], urob = () => { H.rob(c, hl ? () => this.hladaj(hl, f)[0].f() : f); zn(); }, tuB = hl && this.hi >= 0 && (!hl.pozri || this.hi === this.hz) && !robi && H.kam(H.ciel(key, this.hi, m, bez)).tu;
    this.chodi = k.tu || robi || ide ? 0 : (this.chodi || 0) + T; H.ukaz(k); if (!robi) { if (k.tu) V.push({ t: bez, main: 1, f: urob }); else if (k.pomoc) V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); if (tuB) V.push({ t: hl.ozn || 'Označiť kriedou', main: (this.hi === this.hz || this.hi === this.iny(hl)) && !(hl.skry && !hl.pozri), f: () => { if (this.hi === this.hz) return f(); this.zly(hl); } }); if ((this.chodi > 25 || H.zasek > 3) && !k.tu && !ide) V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); } { const q = V.find((x) => x.main); H.akcia = q ? q.f : null; }
    const posl = hl && this.hi >= 0 ? ` ${this.kus(hl)}.` : '', cesta = ide ? ' Von pôjdeš, keď vlak zastaví.' : k.d ? ` ${hl ? `Ďalš${/[aá]$/.test(hl.co) ? 'ia' : /[oe]$/.test(hl.co) ? 'ie' : 'í'} ${hl.co}` : bez}: žltá šípka, ${Math.max(1, Math.round(k.d))} m ${k.slovo}.` : '';
    this.h.volby.ukaz('karci', { nadpis: d.rola === 'tunelar' ? handlovaMeno(key) : REMESLO[key] || PRACA_ROLE[d.rola][0], pod: this.naCas(key) ? `ostáva ${Math.max(0, Math.ceil(2 * this.naCas(key) - this.tU))} s` : hl ? '' : `${this.n} z ${n}`, text: `<b>Teraz:</b> ${robi ? `${bez}…` : `${posl ? posl.trim() : t}${k.cez && !ide ? ' ' + k.cez : ''}${k.tu || k.pomoc || (tuB && this.hi === this.hz && !(hl.skry && !hl.pozri)) ? E : cesta}`}`, volby: V });
  }
  krok(dt) {
    if (this.h.strelba) this.h.strelba.krok(dt); if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; this.svetla(); this.syr(); const d = this.d; this.kuricVodic(d); this.postrkVodic(d); const { volby, snd, toast, spol } = this.h; if (triediVodic(this, d, T)) return; { const sam = this.samUloha(); if (sam) return this.sam(sam, T); } if (!d) { if (volby.je('karci')) volby.ukaz('karci', null); this.k = ''; this.bezCielov(); return; }
    this.hlasVodic(d); this.linkaVodic(d); if (this.kablVodic(d)) return; if (d.vediem) { const i = this.teraz(), k = i < 0 ? '' : (this.h.udal.u ? this.h.udal.u.k : '') + i; if (k !== this.k) { if (this.k && this.cas >= (this.lim || CAKA_PES)) this.nes = +this.k.slice(-1); this.k = k; this.cas = 0; this.vodicCiele(d, i); } if (i < 0) this.nestihol(d); else this.nes = -1; if (i >= 0) { this.cas += T; this.lim = this.limit(); const kc = this.h.udal.u ? this.h.udal.u.k : ''; if (kc && this.naCas(kc) && this.cas > this.lim) { this.nes = i; return this.nestihloSa(kc); } if (!(d.karc > i)) this.posli({ akcia: 'karstoj', i, ...(d.rola === 'stopar' ? { stopy: this.h.varin().h.posun().stav() } : {}) }); } if (this.hvizdVodic(d, i) || listkyVodic(this, d, i) || hodinyVodic(this, d, i)) return; if (this.vreciaVodic(d, i)) return; if (volby.je('karci')) volby.ukaz('karci', null); return; }
    { const H = this.hrac(d); if (H) { H.akcia = null; H.kuri = 0; } } let i = 0; while (d.kar >> i & 1) i++; const key = i < d.karc ? d.kark[i] : '', D = ULOHY(d.rola)[key], k = D ? key + i : ''; if (k !== this.k) { const o = this.k ? +this.k.slice(-1) : -1; if (o >= 0 && d.kar >> o & 1 && (d.karx || 0) > (this.kx || 0)) toast('Vlak už musel ísť ďalej, túto úlohu dokončila hra. Priprav sa na ďalšiu.', '', 8000); this.kx = d.karx || 0; this.k = k; this.n = 0; this.chodi = 0; this.tla = 0; this.cak = 0; this.vaz = D && typeof D[1].hra === 'function' ? D[1].hra() : D && D[1].vaha ? new Vaha(D[1]) : D && D[1].hra ? (typeof D[1].hra === 'function' ? D[1].hra() : hraSladu(D[1], d.karz)) : null; this.tU = 0; this.bezCielov(); if (D) snd.radio(0.6); }
    if (key === 'ladlamp') return this.lampasuj(d, i, D, T);
    if (key === 'puhlas') return this.hlasnik(d, i); if (jeZdvih(key)) return zdvihac(this, d, i, key, T);
    if (D && D[1] && D[1].hodiny) return hodinyDruhy(this, d, i, D, T);
    if (key === 'racfarby') return triediDruhy(this, d, i, D); if (key === 'dnvlinka') return this.linkar(d, i, T);
    if (key === 'dynkable') return this.kabluj(d, i);
    if (D && this.strielaj(d, key, k, D, T)) return;
    if (!D) { if (!hlasiPrevys(this, d) && !navadza(this, d) && !zapadPanel(this, d) && !radar(this, d) && !this.kuric(d) && !this.postrk(d) && volby.je('karci')) volby.ukaz('karci', null); return; }
    const [t, tl, n, ok] = D, [nad, kto] = PRACA_ROLE[d.rola], hl = tl && tl.n ? tl : null; if (hl && this.hk !== k) { this.hk = k; this.hladane(hl); this.hi = -1; } const f = () => { if (this.ide || this.k !== k || this.n >= n) return; this.n++; snd.beep(880, 0.06); if ((d.rola === 'domino' || (tl && (tl.hvizd || tl.listky))) && this.n < n) spol.volaj({ akcia: 'karkrok', i, n: this.n }); /* vodič vidí, kde Domino práve pracuje */ if (this.n >= n) this.posli({ akcia: 'karkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } else this.n = 0; }); this.t = 1; this.krok(0); };
    if (this.vaz && this.n < n) return void volby.ukaz('karci', { nadpis: this.vaz.nadpis || 'Bager a váha', pod: this.vaz.pod ?? `${this.vaz.i} z ${this.vaz.celkom || tl.vaha.length}`, text: textVaz(this.vaz, t), volby: this.vaz.volby(() => { this.t = 1; this.krok(0); }, f) });
    if (/^xele1[34]$/.test(key) && this.n < n) { const P = d.karh || [], o = this.poK === k ? this.po : 0; if (P[0] === i && P[1] > o) { // vodičovi vyletela poistka (src/elektrina.js)
      return void volby.ukaz('karci', { nadpis: 'Elektrikár', pod: '', text: '<b>Teraz:</b> Napätie bolo priveľké a vyletela poistka. Vymeň ju, potom pokračuj.', volby: [{ t: 'Vymeniť poistku', main: 1, f: () => { this.poK = k; this.po = P[1]; snd.beep(880, 0.06); spol.volaj({ akcia: 'karkrok', i, n: (P[1] % 2 ? 8 : 14) + Math.min(5, this.n) }); this.t = 1; this.krok(0); } }] }); } }
    this.tU = (this.tU || 0) + T; const H = this.hrac(d); if (tl && tl.hvizd && this.n < n) return void this.hvizdBrzdar(d, i, D, f, H); if (tl && tl.listky && this.n < n) return void listkyPredavac(this, d, i, D, f, H); if (H && d.rola !== 'domino') { if (this.n < n) this.pesi(H, key, D, hl, f, T); else volby.ukaz('karci', { nadpis: d.rola === 'tunelar' ? handlovaMeno(key) : nad, text: ok, volby: [] }); return; }
    if (H && this.n < n) { // Domino je druhý hráč, k práci musí prísť vlastnou postavou a urobí ju na mieste
      const c = H.ciel(key, this.n), kam = H.kam(c), robi = !!H.praca, bez = c.zdvih ? (key.startsWith('xlaz') ? 'Zdvihnúť prepravku' : /^xkar11|^xzach41|^xzach25/.test(key) ? 'Zdvihnúť kanister' : 'Zdvihnúť náklad') : Array.isArray(tl) ? tl[this.n] : tl, urob = () => { H.rob(key, this.n, f); this.t = 1; this.krok(0); }; const ide = Math.abs(this.h.S.v) > 0.05 && !c.dnu; /* za jazdy sa von nedá */ this.chodi = kam.tu || robi || ide ? 0 : (this.chodi || 0) + T; H.akcia = kam.tu && !robi ? urob : null;
      return void volby.ukaz('karci', { nadpis: REMESLO[key] || nad, pod: `${this.n} z ${n}`, text: `<b>Teraz:</b> ${robi ? `${bez}…` : kam.tu ? `${t}${this.h.touch ? '' : ` Stlač <b>${this.h.klaves()}</b>.`}` : `${t} ${this.kde(kam, bez)}`}`, volby: robi ? [] : kam.tu ? [{ t: bez, main: 1, f: urob }] : this.chodi > 25 ? [{ t: 'Presunúť ma na miesto', f: () => { H.presun(key, this.n); this.t = 1; } }] : [] });
    }
    volby.ukaz('karci', { nadpis: d.rola === 'tunelar' ? handlovaMeno(key) : REMESLO[key] || nad, pod: hl ? '' : `${Math.min(this.n, n)} z ${n}`, text: `<b>Teraz:</b> ${t} ${hl && this.hi >= 0 ? `${this.kus(hl)}.` : `${kto} stojí a čaká na teba.`}`, volby: this.n < n && hl ? this.hladaj(hl, f) : this.n < n ? [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] : [] });
  }
}
/** sú otvorené opravárske misie pre dvoch? */
export const maOpravar = (misie) => !!(misie && (misie.hlavne || []).some((m) => /^(hmik[456]|hzvo5|hcie5|hcad4|hhut[1-5]|hmen[1-4]|hmon[1-3]|hkrm[1-3]|hspv[1-3]|hsiz[1-3]|hsvi[1-3]|hpil[12]|hcuk[1-3]|hkys[1-3]|hkos[1-3]|hkro[1-3]|hmag[1-3]|htrn[1-3]|hram[1-3]|hkna[1-3]|hzil[1-3]|hnm[vs][1-3]|hbyt[1-3]|hsla[1-3]|hlad[1-4]|hhri[1-3]|htep[1-3]|hpst[23]|hpie[1-4]|hkon[1-3]|hpbs[23]|htau3|hkub[1-4]|hlie[1-3]|hboh[1-3]|hpuc[1-4]|hdnv[1-4]|htur[1-4]|hsuc[23]|htsk[124]|htrf3|hvar4|hvru[1-4]|hvko[12]|hpez3|hkov[1-3]|hskl[1-3]|hrac[1-3]|hdyn4|hnmt3|hleo[1-3])$/.test(m.id)));
/** má hráč Karčiho misie v ponuke? (server ich posiela až po kúpe podielu) */
export const maKarciho = (misie) => !!(misie && (misie.hlavne || []).some((m) => /^h(karci|zach)\d$/.test(m.id)));
