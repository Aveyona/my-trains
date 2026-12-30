// Misie so zlatom z Kremnice (data/misie-zlato.json): úlohy strážcu v misiách pre dvoch a nová ponuka po kúpe podielu alebo po vytvorení dvojice. Server: includes/zlato.php.
import { nastavHlavne } from './misie-moje.js';
import { nastavMisieStanic } from './misie-stanic.js';
import { povolZlato } from './spolocne.js';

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
  xzla63: ['Priprav trezorový vozeň na odovzdanie.', ['Skontrolovať plombu', 'Odomknúť prvý zámok', 'Odomknúť druhý zámok', 'Ohlásiť dispečingu'], 4, 'Trezorový vozeň je pripravený.'],
};
/** má hráč v ponuke misie so zlatom pre dvoch? */
export const maZlato = (hlavne) => (hlavne || []).some((m) => /^hzlato[456]$/.test(m.id));
/** nová ponuka zo servera: { hlavne, misieStanic } */
export function zlatoZmena(r) { if (!r || !Array.isArray(r.hlavne)) return; nastavHlavne(r.hlavne); povolZlato(maZlato(r.hlavne)); nastavMisieStanic(r.misieStanic); }
