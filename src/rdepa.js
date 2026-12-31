// Karta skutočného rušňového depa v Mojom biznise. Depo nezarába, majiteľ z neho začína voľnú jazdu. Kúpu robí server (includes/rdepa.php), štart z haly src/vyjazd.js.
import { coHtml, cislaHtml } from './biznis-opis.js';
import { majiteliaHtml } from './majitelia.js';
import { suma } from './misie.js';
import { misiePodniku } from './podnik-misie.js';

const pocet = (n, a, b, c) => `${n} ${n === 1 ? a : n < 5 ? b : c}`;
export const halyT = (p) => `${pocet(p.hal, 'hala', 'haly', 'hál')}, ${pocet(p.kol, 'koľaj', 'koľaje', 'koľají')}`;
const ROZCHOD = { 1000: 'Koľaje majú rozchod 1 000 mm, vyjdeš z neho len s tatranskou elektrickou jednotkou.', 760: 'Koľaje majú rozchod 760 mm, vyjdeš z neho len s vlastným vozidlom na túto koľaj, napríklad s Elektrárňou na koľajniciach. Tú kúpiš v Depe alebo ju dostaneš za misie v Čiernom Balogu.' };

/** p = depo, N = stav zo servera, kupa = tlačidlo kúpy a čo na ňu treba; vráti [názov, popis, tlačidlá] */
export function rdepoHtml(p, N, esc, kupa) {
  const V = p.v || [], co = coHtml(`${p.lr ? `Rušňové depo v lese pri vlečke zo stanice ${p.st}. Je len pre rušne, vozne sa v ňom nedržia.` : `Skutočné rušňové depo v stanici ${p.st}.`} Kupuješ ho celé, so všetkými halami.${p.id === 'strba-oz' ? ' Vedie z neho ozubnica na Štrbské Pleso, vyjdeš z neho len s ozubnicovou jednotkou.' : ROZCHOD[p.rz] ? ' ' + ROZCHOD[p.rz] : ''}`, esc) + misiePodniku(p.misie, p.ja, esc);
  const cis = cislaHtml([p.ja ? ['Zaplatil si', suma(p.plat)] : ['Cena', suma(p.cena)], ['Haly', String(p.hal), `spolu ${p.m2.toLocaleString('sk')} m²`], ['Koľaje v halách', String(p.kol)], ['Zisk', '0 €', 'depo nezarába']]), maj = V.length || !p.ja ? majiteliaHtml(V, esc) : '';
  const naco = N.zamok ? '<p>Kto depo má, môže z jeho haly začať voľnú jazdu. Ostatní začínajú v stanici.</p>' : '<p>Voľnú jazdu z haly teraz môže začať každý hráč.</p>', ako = p.lr ? '<p>Vyjdeš z neho len s rušňom, bez vozňov. Hra ťa dovedie po vlečke až na hlavnú trať.</p><p>Tie isté misie patria k všetkým trom depám pri Trenčíne, stačí mať jedno z nich.</p>' : '<p>Do haly sa zmestí len rušeň. Vozne ťa počkajú na voľnej koľaji v stanici a hra ťa k nim dovedie krok za krokom. Misie sa začínajú tam, kde doteraz, depo na ne netreba.</p>';
  if (p.ja) return [p.n, `<p><b>Depo je tvoje.</b></p>${co}${cis}${maj}`, `<button type="button" class="main" data-a="bzdepa" data-v="${esc(p.d || p.st)}">Začať jazdu z depa</button>${ako}<button type="button" data-a="bpredaj">Predať depo za ${suma(p.vykup)}</button>`];
  return [p.n, co + cis + maj, `${kupa}${naco}${ako}<p>To isté depo si môže kúpiť viac hráčov, každý zaplatí plnú cenu. Pri predaji sa vráti ${N.vykup} % ceny.</p>`];
}
