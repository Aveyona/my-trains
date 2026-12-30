// Odhadnuté návestidlá: stanice, ktoré v mape nemajú žiadne hlavné návestidlo, ho dostanú podľa výhybiek a koľají. Súbor assets/navestidla-odhad.json vyrába tools/navestidla-odhad.mjs.
// Skutočná poloha patrí do assets/siet (sg); po novej výrobe stanica z odhadu sama vypadne. V hre majú príznak odhad ako siedmy údaj záznamu.
const VERZIA = 1; // zvýšiť pri každej novej výrobe súboru
let P = null;
/** načíta súbor raz pre celú hru; keď chýba, hra ide ďalej bez odhadov */
export const nacitajOdhad = (base, ver = '') => P || (P = fetch(base.replace(/siet\/$/, '') + 'navestidla-odhad.json' + (ver ? ver + '&' : '?') + 'o=' + VERZIA).then((r) => (r.ok ? r.json() : null)).catch(() => null));
/** pridá odhady k návestidlám časti mapy d (d.g = číslo prvej hrany) */
export function doplnOdhad(d, o) { if (o && o.sg) for (let i = 0; i < d.e.length; i++) for (const q of o.sg[d.g + i] || []) d.sg.push([d.g + i, ...q, 1]); return d; }
