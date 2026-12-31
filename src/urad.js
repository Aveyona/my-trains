// Karta areálu Dopravného úradu v Mojom biznise. Areál sám nezarába, majiteľ pracuje ako policajt (src/policia.js). Ceny, odmeny aj pokuty posiela server (includes/urad.php, includes/policia.php).
import { coHtml, cislaHtml, navrat } from './biznis-opis.js';
import { majiteliaHtml } from './majitelia.js';
import { suma } from './misie.js';

/** p = areál, N = stav zo servera, zar = môj zárobok, kupa = tlačidlo kúpy a čo na ňu treba */
export function uradHtml(p, N, esc, zar, kupa) {
  const V = p.v || [], E = (N.prac && N.prac.eur) || {}, h = (N.prac && N.prac.h) || 6;
  return `${p.ja ? '<p><b>Areál je tvoj, si policajt.</b> Do služby nastúpiš v ponuke Hrať online, položka Policajt.</p>' : ''}${coHtml('Železničná časť Dopravného úradu na Prístavnej ulici v Bratislave. Kto areál vlastní, pracuje na mape ako policajt.', esc)}
    ${cislaHtml([p.ja ? ['Doteraz si zarobil', suma(p.zar)] : ['Cena', suma(p.cena)], ['Kontrola rušňovodiča', suma(E.vodic || 0)], ['Vyriešený konflikt', suma(E.konf || 0)], ['Objasnená nehoda', suma(E.nehoda || 0)], ['Policajné misie', 'päť', '6 000 až 12 000 €'], p.ja && navrat(zar)])}${V.length || !p.ja ? majiteliaHtml(V, esc) : ''}${kupa}
    <p>Policajt cestuje všetkými vlakmi zadarmo, má policajné auto do 350 km/h s majákmi, kontroluje rušňovodičov, sprievodcov aj cestujúcich, rieši konflikty a vyšetruje nehody.</p>
    <p>Areál sám nezarába, peniaze prinesie až tvoja práca. Pokutu môžeš dať len za priestupok, ktorý je v zázname vlaku: ${suma(E.pokr || 0)} za rýchlosť, ${suma(E.poks || 0)} za prejdené Stoj. Ten istý hráč ju dostane najviac raz za ${h} hodín a ty z nej nemáš nič, za kontrolu dostaneš vždy rovnako.</p>
    ${p.ja ? '' : `<p>Areál si môže kúpiť viac hráčov, každý za plnú cenu. Pri predaji sa vráti ${N.vykup} % ceny.</p>`}`;
}
