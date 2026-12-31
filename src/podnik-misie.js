// Misie, ktoré odomkne kúpa podniku alebo depa, na jeho karte v Mojom biznise. Zoznam dáva server (includes/misie-majetok.php): { n názov, hraci, eur: [od, do] }.
import { suma } from './misie.js';

const odmena = (e) => (!e || !e[1] ? '' : e[0] === e[1] ? suma(e[0]) : `${suma(e[0])} až ${suma(e[1])}`);
/** M = misie miesta, ja = hráč ho vlastní; '' = žiadne misie nemá */
export const misiePodniku = (M, ja, esc) => (M && M.length ? `<div class="bo-ms"><h4>${ja ? 'Tvoje misie' : 'Kúpa odomkne misie'}</h4><ul>${M.map((m) => `<li><b>${esc(m.n)}</b><span>${[m.hraci > 1 ? 'pre dvoch hráčov' : '', odmena(m.eur)].filter(Boolean).join(', ')}</span></li>`).join('')}</ul><p>${ja ? 'Nájdeš ich v ponuke Hrať online, Príbehy staníc. ' : ''}Každú môžeš splniť raz za deň, po polnoci pôjde znova.</p></div>` : '');
