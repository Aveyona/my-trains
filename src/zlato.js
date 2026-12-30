// Misie so zlatom z Kremnice (data/misie-zlato.json): úlohy strážcu v misiách pre dvoch a nová ponuka po kúpe podielu alebo po vytvorení dvojice. Server: includes/zlato.php.
import { nastavHlavne } from './misie-moje.js';
import { nastavMisieStanic } from './misie-stanic.js';
import { povolZlato } from './spolocne.js';

/** má hráč v ponuke misie so zlatom pre dvoch? */
export const maZlato = (hlavne) => (hlavne || []).some((m) => /^hzlato[456]$/.test(m.id));
/** nová ponuka zo servera: { hlavne, misieStanic } */
export function zlatoZmena(r) { if (!r || !Array.isArray(r.hlavne)) return; nastavHlavne(r.hlavne); povolZlato(maZlato(r.hlavne)); nastavMisieStanic(r.misieStanic); }
