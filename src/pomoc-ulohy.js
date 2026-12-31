// Úlohy pomocníka v misiách pre dvoch: čo robí v stanici, na trati a počas jazdy. Bez grafiky, aby sa dali skúšať samostatne. Priebeh rieši src/pomoc.js, druhy pozná aj server (includes/pomoc.php).
// n = názov, t = čo treba urobiť, k = kroky (text tlačidla), ok = hotovo, robi = čo vidí vodič; miesta krokov sú v src/pomocnik-miesta.js pod kľúčom „pom“ + druh.
// jazda = robí sa za jazdy; svet = miesto na trati pred vlakom; kab = v kabíne rušňa: kam sa má postava pozerať (1 vľavo, −1 vpravo, 0 dopredu)
export const ULOHY = {
  // v stanici
  vyh: { n: 'Výhybka', t: 'Prehoď výhybku pred vlakom.', k: ['Odistiť páku', 'Prehodiť páku', 'Skontrolovať jazyky výhybky'], poza: ['praca', 'tlaci', 'hlada'], ok: 'Výhybka je prehodená, vlak môže ísť.', robi: 'Prehadzuje výhybku pred vlakom.' },
  preh: { n: 'Prehliadka vlaku', t: 'Obíď vlak a skontroluj kolesá.', k: Array(4).fill('Skontrolovať koleso'), ok: 'Kolesá sú v poriadku, vlak môže ísť.', robi: 'Kontroluje kolesá vlaku.' },
  zar: { n: 'Príprava na odchod', t: 'Odober zarážky spod kolies a uvoľni ručnú brzdu.', k: ['Zdvihnúť prednú zarážku', 'Zdvihnúť zadnú zarážku', 'Uvoľniť ručnú brzdu'], ok: 'Zarážky sú preč a ručná brzda je uvoľnená.', robi: 'Odoberá zarážky spod kolies.' },
  spr: { n: 'Zavesenie vlaku', t: 'Zaves prvý vozeň k rušňu.', k: ['Zavesiť spriahlo', 'Dotiahnuť spriahlo', 'Spojiť brzdové hadice', 'Otvoriť kohúty'], ok: 'Vozne sú zavesené a vzduch ide do celého vlaku.', robi: 'Zavesuje vozne k rušňu.' },
  brz: { n: 'Skúška brzdy', t: 'Obíď vlak, poklep brzdové klátiky a výsledok ohlás vodičovi.', k: [...Array(4).fill('Poklepať klátik'), 'Ohlásiť vodičovi'], ok: 'Brzda je v poriadku, vlak môže ísť.', robi: 'Robí skúšku brzdy.' },
  nal: { n: 'Kontrola nákladu', t: 'Prejdi popri vozňoch a skontroluj, či je náklad zaistený.', k: ['Skontrolovať dvere', 'Skontrolovať plombu', 'Dotiahnuť popruh', 'Zapísať číslo vozňa'], ok: 'Náklad je zaistený, vlak môže ísť.', robi: 'Kontroluje náklad na vozňoch.' },
  sve: { n: 'Koncové svetlá', t: 'Choď na koniec vlaku a skontroluj červené svetlá.', k: ['Utrieť ľavé svetlo', 'Utrieť pravé svetlo', 'Skontrolovať, či svietia'], ok: 'Obe koncové svetlá svietia.', robi: 'Kontroluje koncové svetlá.' },
  nak: { n: 'Dohľad na náklad', t: 'Dohliadni na prácu pri vozňoch.', k: ['Skontrolovať, či je vozeň pevný', 'Skontrolovať uloženie nákladu', 'Skontrolovať ďalší vozeň', 'Zapísať množstvo'], ok: 'Náklad je uložený rovno a zapísaný.', robi: 'Dohliada na náklad pri vozňoch.' },
  kuf: { n: 'Nástup cestujúcich', t: 'Vystúp a pomôž cestujúcim pri dverách.', k: ['Pomôcť s kočíkom', 'Podať kufor do vozňa', 'Skontrolovať dvere'], poza: ['praca', 'praca', 'hlada'], ok: 'Všetci sú vnútri a dvere sú voľné.', robi: 'Pomáha cestujúcim pri nástupe.' },
  // na trati, keď vlak zastal kvôli prekážke, poruche alebo zásielke
  strom: { n: 'Spadnutý strom', svet: 1, t: 'Pomôž čate odtiahnuť konáre z koľaje.', k: ['Odtiahnuť konár', 'Odtiahnuť konár', 'Odtiahnuť konár', 'Pozrieť, či je koľaj voľná'], ok: 'Konáre sú preč z koľaje.', robi: 'Pomáha čate odtiahnuť strom.' },
  kam: { n: 'Kamene na koľaji', svet: 1, t: 'Pomôž čate odvaliť kamene.', k: ['Potlačiť kameň', 'Potlačiť kameň', 'Potlačiť kameň', 'Pozrieť, či je koľaj voľná'], ok: 'Kamene sú preč z koľaje.', robi: 'Pomáha čate odvaliť kamene.' },
  sneh: { n: 'Sneh na koľaji', svet: 1, t: 'Pomôž čate odhádzať sneh.', k: ['Odhodiť sneh', 'Odhodiť sneh', 'Odhodiť sneh', 'Pozrieť, či je koľaj voľná'], ok: 'Koľaj je odhádzaná.', robi: 'Pomáha čate odhádzať sneh.' },
  aut: { n: 'Priecestie bez závor', svet: 1, t: 'Choď k priecestiu a zastav autá.', k: ['Zastaviť autá zľava', 'Zastaviť autá sprava', 'Dať vodičovi znamenie'], poza: ['mava', 'mava', 'mava'], ok: 'Autá stoja, vlak môže ísť.', robi: 'Zastavuje autá na priecestí.' },
  isk: { n: 'Zaseknutá brzda', t: 'Choď k vozňu, od ktorého leteli iskry.', k: ['Skontrolovať klátik', 'Uvoľniť brzdu', 'Skontrolovať, či koleso chladne'], ok: 'Brzda povolila a koleso chladne.', robi: 'Uvoľňuje zaseknutú brzdu.' },
  dym: { n: 'Dym z rušňa', t: 'Pomôž hasičom pri rušni.', k: ['Otvoriť kryt', 'Odpojiť batériu', 'Skontrolovať, či dym slabne'], ok: 'Rušeň už nedymí.', robi: 'Pomáha hasičom pri rušni.' },
  had: { n: 'Prasknutá hadica', t: 'Vymeň hadicu, z ktorej uniká vzduch.', k: ['Zatvoriť kohút', 'Vymeniť hadicu', 'Otvoriť kohút'], ok: 'Nová hadica drží tlak.', robi: 'Vymieňa prasknutú hadicu.' },
  zas: { n: 'Zásielka', t: 'Prevezmi zásielku a nalož ju.', k: ['Zdvihnúť zásielku', 'Naložiť zásielku', 'Zapísať prevzatie'], ok: 'Zásielka je naložená.', robi: 'Nakladá zásielku.' },
  vyz: { n: 'Zásielka', t: 'Vylož zásielku a odovzdaj ju.', k: ['Zdvihnúť zásielku', 'Vyložiť zásielku', 'Podpísať odovzdanie'], ok: 'Zásielka je odovzdaná.', robi: 'Vykladá zásielku.' },
  col: { n: 'Colná kontrola', t: 'Sprevádzaj colníkov popri vozňoch.', k: ['Otvoriť vozeň', 'Posvietiť do vozňa', 'Zatvoriť vozeň', 'Ukázať zoznam nákladu'], ok: 'Vozne sú skontrolované a zatvorené.', robi: 'Sprevádza colníkov.' },
  // počas jazdy
  okn: { n: 'Pohľad na vlak', jazda: 1, t: 'Z oboch okien rušňa sa pozri, či je vlak v poriadku.', k: ['Pozrieť sa ľavým oknom', 'Pozrieť sa pravým oknom', 'Ohlásiť vodičovi'], kab: [1, -1, 0], ok: 'Vlak je v poriadku, nič sa z neho nedymí.', robi: 'Pozerá z okien, či je vlak v poriadku.' },
  pri: { n: 'Zápis do knihy', jazda: 1, t: 'Prečítaj prístroje a zapíš ich do knihy.', k: ['Prečítať prístroje', 'Pozrieť sa ľavým oknom', 'Zapísať do knihy'], kab: [0, 1, 0], ok: 'Zápis je v knihe.', robi: 'Zapisuje údaje do knihy.' },
  vag: { n: 'Prechod vozňami', jazda: 1, t: 'Prejdi vlakom a skontroluj dvere a kufre v policiach.', k: ['Skontrolovať dvere', 'Skontrolovať kufre v polici', 'Skontrolovať kufre v polici', 'Skontrolovať dvere'], ok: 'Dvere aj kufre sú v poriadku.', robi: 'Prechádza vozňami a kontroluje dvere.' },
};
/** pomocník bez vlastnej práce v príbehu dostane všetko; ostatní len to, čo v ich úlohách ešte nie je */
export const STANICNE = ['zar', 'spr', 'vyh', 'brz', 'nal', 'sve', 'preh'];
export const VLASTNE = { vozmajster: ['vyh'], veterinar: ['vyh'], strazca: ['vyh'], strelec: ['vyh'], tunelar: ['vyh'], vapenkar: ['vyh'], agent: ['vyh'], stopar: ['vyh'], dozorca: ['vyh'] };
/** ktorú prácu prinesie udalosť na trati alebo v stanici (kľúče UDALOSTI zo src/udalosti.js) */
export const Z_UDALOSTI = { strom: 'strom', kamene: 'kam', lavina: 'sneh', priecestie: 'aut', iskry: 'isk', dymrus: 'dym', balik: 'zas', pasovane: 'col' };
/** úloha pre zastávku: tá, ktorá tu má zmysel a robila sa najmenej ráz. o = { prva = prvá stanica, voz = počet vozňov, dlzka = m, vyh = je výhybka?, bolo = { druh: koľkokrát } } */
export function staniceUloha(rola, o) {
  if (rola === 'sprievodca') return (o.bolo.zast || 0) % 2 ? '' : 'kuf'; // v každej druhej stanici, dáva aj súhlas na odchod
  const L = rola === 'pomocnik' ? STANICNE : VLASTNE[rola] || [], M = L.filter((k) => (k === 'vyh' ? o.vyh : k === 'zar' ? o.prva : k === 'spr' ? o.prva && o.voz : k === 'nal' ? o.voz : k === 'sve' ? o.voz && o.dlzka < 230 : true));
  return M.sort((a, b) => (o.bolo[a] || 0) - (o.bolo[b] || 0) || (o.prva ? 0 : L.indexOf(a) - L.indexOf(b)))[o.prva && rola === 'pomocnik' && !(o.bolo.zar || o.bolo.spr) ? Math.min(M.length - 1, (o.los || 0) % 2) : 0] || '';
}
/** práca počas jazdy; osob = vlak, ktorým sa dá prejsť, okna = rušeň má kabínu s miestom pri oknách */
export const jazdnaUloha = (rola, o) => (o.osob ? (['sprievodca', 'usporiadatel', 'tunelar', 'pomocnik'].includes(rola) ? 'vag' : '') : o.okna ? ((o.bolo.okn || 0) > (o.bolo.pri || 0) ? 'pri' : 'okn') : '');
