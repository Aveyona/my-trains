// Stanice, výhybne a zastávky, v ktorých podľa cestovného poriadku nestojí žiadny vlak s cestujúcimi (napríklad Výhybňa Paludza alebo stanice na zrušených tratiach).
// Osobný vlak nimi len prejde, nečakajú tam cestujúci, nie sú tam hlásenia ani misie s cestujúcimi. Križovanie, zastavenie na návestidlo a nákladné vlaky tu fungujú ďalej.
// Zoznam vyrába tools/bez-osobnej.mjs z grafikonu, na serveri ho číta mytn_bez_osobnej() v includes/stanice.php.
import NAZVY from '../assets/bez-osobnej.json' with { type: 'json' };
const S = new Set(NAZVY);
/** s = stanica s názvom alebo názov */
export const bezOsobnej = (s) => !!s && S.has(typeof s === 'string' ? s : s.name);
