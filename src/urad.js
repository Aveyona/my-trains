// Karta areálu Dopravného úradu v Mojom biznise. Areál sám nezarába, majiteľ pracuje ako policajt (src/policia.js). Ceny, odmeny aj pokuty posiela server (includes/urad.php, includes/policia.php).
import { coHtml, cislaHtml, navrat } from './biznis-opis.js';
import { majiteliaHtml } from './majitelia.js';
import { suma } from './misie.js';

/** p = areál, N = stav zo servera, zar = môj zárobok, kupa = tlačidlo kúpy a čo na ňu treba */
export function uradHtml(p, N, esc, zar, kupa) {
  const V = p.v || [], E = (N.prac && N.prac.eur) || {};
  return `${p.ja ? '<p><b>Areál je tvoj, si policajt.</b> Do služby nastúpiš v ponuke Hrať online, položka Policajt.</p>' : ''}${coHtml('Železničná časť Dopravného úradu na Prístavnej ulici v Bratislave. Kto areál vlastní, pracuje na mape ako policajt.', esc)}
    ${cislaHtml([p.ja ? ['Doteraz si zarobil', suma(p.zar)] : ['Cena', suma(p.cena)], ['Kontrola rušňovodiča', suma(E.vodic || 0)], ['Vyriešený konflikt', suma(E.konf || 0)], ['Objasnená nehoda', suma(E.nehoda || 0)], ['Policajné misie', 'päť', '6 000 až 12 000 €'], p.ja && navrat(zar)])}${V.length || !p.ja ? majiteliaHtml(V, esc) : ''}${kupa}
    <p>Policajt cestuje všetkými vlakmi zadarmo, má policajné auto do 350 km/h s majákmi a sirénou, kontroluje rušňovodičov, sprievodcov aj cestujúcich, rieši konflikty a vyšetruje nehody.</p>
    <p>Areál sám nezarába, peniaze prinesie až tvoja práca. Pokutu môžeš dať za čokoľvek od ${suma(E.pmin || 0)} do ${suma(E.pmax || 0)} a ${E.ppod || 0} % z nej je tvojich. Rušňovodičovi môžeš odobrať preukaz a cestujúceho bez lístka odvedieš na policajné oddelenie, za privedenie dostaneš ${suma(E.odd || 0)}. Kto s pokutou nesúhlasí, do ${E.plehota || 24} hodín namieta a rozhodne záznam zo servera. Pri pochybení platíš ty.</p>
    ${p.ja ? '' : `<p>Areál si môže kúpiť viac hráčov, každý za plnú cenu. Pri predaji sa vráti ${N.vykup} % ceny.</p>`}`;
}
