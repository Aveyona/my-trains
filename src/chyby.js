// Chyby a prekážky počas jazdy: spadnutý strom, ručne riadené priecestie, pomalá jazda, záchranná brzda a podobne. Nie sú to bočné misie:
// jednoducho nastanú, neponúkajú sa, nedajú sa odmietnuť a karta ukazuje postup krok za krokom. Poruchy vlaku (src/poruchy.js) majú rovnakú kartu.
import { PREKAZKY } from './obtiaznost.js';

/** k = kľúč, q = záznam v UDALOSTI alebo z editora; pole chyba rozhoduje, inak sa to pozná podľa úlohy na trati, záchrannej brzdy a zoznamu prekážok */
export const jeChyba = (k, q) => (q.chyba !== undefined && q.chyba !== null ? !!q.chyba : !!(q.scena || q.kde === 'brzda' || PREKAZKY.includes(k)));
/** po koľkých sekundách státia a do akej vzdialenosti v metroch začne čata sama, aj keď vlak nestojí na správnom mieste; po koľkých sa bez odpovede vyberie rýchle riešenie; po koľkých metroch bez zastavenia chyba skončí */
export const CATA_SAMA = 60, CATA_DO = 700, ODPOVED = 60, PRESIEL = 5000;

const POKRACUJ = 'Pokračuj v jazde', KROKY = {
  strom: ['Zastav najviac 180 m pred stromom', 'Stoj, kým čata strom rozpíli a odtiahne', POKRACUJ],
  lavina: ['Zastav najviac 180 m pred lavínou', 'Stoj, kým čata odhádže sneh', POKRACUJ],
  kamene: ['Zastav najviac 180 m pred kameňmi', 'Stoj, kým čata kamene odvalí', POKRACUJ],
  uzovka: ['Zastav najviac 180 m pred čatou', 'Stoj, kým čata opraví trolej', POKRACUJ],
  clovek: ['Zatrúb a zastav aspoň 40 m pred človekom', 'Stoj, kým odíde z koľaje', POKRACUJ],
  medved: ['Zatrúb a zastav aspoň 40 m pred medveďom', 'Stoj, kým odíde do lesa', POKRACUJ],
  utek: ['Choď pomaly a zastav 10 až 60 m pred rušňom', 'Stoj, kým posunovač skontroluje brzdu', POKRACUJ],
  priecestie: ['Zastav pred priecestím', 'Počkaj, kým pracovník zastaví autá', 'Zahúkaj a prejdi najviac 20 km/h'],
  vyluka: ['Spomaľ na 30 km/h k návesti Z', 'Drž 30 km/h, kým úsek neprejde celý vlak', 'Zrýchli'],
};
/** postup pre prebiehajúcu chybu u: { L: kroky, i: ktorý je na rade } */
export function postup(u) {
  if (u.sc) { const s = u.sc, L = (KROKY[s.k] || KROKY.strom).map((t) => (s.kto ? t.replace('pracovník', s.kto) : t)); return { L, i: s.k === 'vyluka' ? +(s.d <= 0) : { cesta: 0, volno: 2 }[s.faza] ?? 1 }; }
  return { L: [u.st >= 0 ? `Zastav ${u.kam}` : u.q.kde === 'trat' ? 'Zastav na trati mimo stanice' : u.q.kde === 'brzda' ? 'Vlak zastavuje sám' : 'Zastav čo najskôr', u.q.stoji.replace(/\.$/, '') + ', stoj', POKRACUJ], i: +(u.faza === 'stoji') };
}
/** kroky ako zoznam, hotové sú odškrtnuté a ten, ktorý je na rade, zvýraznený; e = ochrana textu */
export const postupHtml = ({ L, i }, e) => `<ol>${L.map((t, j) => `<li class="${j < i ? 'ok' : j === i ? 'teraz' : ''}">${e(t)}</li>`).join('')}</ol>`;
