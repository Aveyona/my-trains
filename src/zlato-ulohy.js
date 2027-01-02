// Úlohy strážcu v misiách so zlatom. Samostatne, aby src/karci.js neťahal zvyšok hry.
/** úlohy strážcu: [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; kreslí ich src/karci.js */
export const STRAZCA = {
  xzla41: ['Obíď vlak s baterkou a posvieť na plomby.', ['Zapnúť baterku', 'Posvietiť na prvý vozeň', 'Posvietiť na druhý vozeň', 'Posvietiť na tretí vozeň'], 4, 'Plomby sú celé.'],
  xzla42: ['Nájdi plombu s uvoľneným drôtom.', { n: 6, co: 'plomba', zle: 'má uvoľnený drôt', dobre: 'drží', kl: 'Posvietiť na ďalšiu plombu', ozn: 'Utiahnuť drôt' }, 1, 'Drôt je utiahnutý.'],
  xzla43: ['Zapíš čísla plomb.', ['Prečítať prvé číslo', 'Prečítať druhé číslo', 'Prečítať tretie číslo', 'Podpísať zápis'], 4, 'Čísla plomb sú zapísané.'],
  xzla51: ['Porovnaj váhu vozňov s nákladným listom a nájdi rozdiel.', { n: 6, co: 'debna', zle: 'váži o 12 kg menej než v liste', dobre: 'sedí s listom', kl: 'Odvážiť ďalšiu debnu', ozn: 'Zapísať rozdiel' }, 1, 'Rozdiel je zapísaný.'],
  xzla52: ['Prepočítaj prúty v nákladnom liste a nájdi chybu.', { n: 8, co: 'riadok', zle: 'je v liste dvakrát', dobre: 'je v poriadku', kl: 'Prečítať ďalší riadok', ozn: 'Preškrtnúť riadok' }, 1, 'Nákladný list je opravený.'],
  xzla53: ['Odváž vozne druhýkrát.', ['Odčítať prvý vozeň', 'Odčítať druhý vozeň', 'Odčítať tretí vozeň', 'Potvrdiť váhu'], 4, 'Váha sedí s listom.'],
  xzla61: ['Ohlás dispečingu polohu vlaku.', ['Zapnúť vysielačku', 'Povedať heslo', 'Ohlásiť stanicu'], 3, 'Dispečing hlásenie potvrdil.'],
  xzla62: ['Nájdi kanál, na ktorom je dispečing.', { n: 8, co: 'kanál', zle: 'je čistý, počuť dispečing', dobre: 'len šumí', kl: 'Prepnúť kanál', ozn: 'Ozvať sa' }, 1, 'Spojenie je späť.'],
  xzla71: ['Skontroluj plomby na všetkých vozňoch.', ['Posvietiť na prvý vozeň', 'Posvietiť na druhý vozeň', 'Posvietiť na posledný vozeň', 'Ohlásiť mincovni'], 4, 'Všetky plomby sú celé.'],
  xcba31: ['Prevezmi zlato z Kremnice a odváž ho.', ['Skontrolovať pečať', 'Položiť prvú debnu na váhu', 'Položiť druhú debnu na váhu', 'Zapísať váhu'], 4, 'Zlato z Kremnice je v zápise.'],
  xcba32: ['Prepočítaj prúty a nájdi chybu v zápise.', { n: 8, co: 'prút', zle: 'má v zápise prehodené číslice', dobre: 'sedí so zápisom', kl: 'Prečítať ďalší prút', ozn: 'Opraviť číslo' }, 1, 'Zápis je opravený.'],
  xcba33: ['Prevezmi zlato z Pezinka a sčítaj všetky tri váhy.', ['Odvážiť debny z Pezinka', 'Pripočítať Hodrušu', 'Pripočítať Kremnicu', 'Podpísať súčet'], 4, 'Súčet troch váh je podpísaný.'],
  xzla63: ['Priprav trezorový vozeň na odovzdanie.', ['Skontrolovať plombu', 'Odomknúť prvý zámok', 'Odomknúť druhý zámok', 'Ohlásiť dispečingu'], 4, 'Trezorový vozeň je pripravený.'],
};
