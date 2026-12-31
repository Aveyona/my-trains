import { rozdelSmery } from './navest-strana.js';
// Odhadnuté návestidlá: stanice, ktoré v mape nemajú žiadne hlavné návestidlo, ho dostanú podľa výhybiek a koľají. Súbor assets/navestidla-odhad.json vyrába tools/navestidla-odhad.mjs.
// Skutočná poloha patrí do assets/siet (sg); po novej výrobe stanica z odhadu sama vypadne. V hre majú príznak odhad ako siedmy údaj záznamu.
const VERZIA = 4; // zvýšiť pri každej novej výrobe súboru
let P = null;
/** načíta súbor raz pre celú hru; keď chýba, hra ide ďalej bez odhadov */
export const nacitajOdhad = (base, ver = '') => P || (P = fetch(base.replace(/siet\/$/, '') + 'navestidla-odhad.json' + (ver ? ver + '&' : '?') + 'o=' + VERZIA).then((r) => (r.ok ? r.json() : null)).catch(() => null));
/** pridá odhady k návestidlám časti mapy d (d.g = číslo prvej hrany), námedzníky a označníky k značkám a príznak bez svetiel (x[7]) k priecestiam */
export function doplnOdhad(d, o) {
  if (!o || !o.sg) return d; for (let i = 0; i < d.e.length; i++) { const e = d.g + i; for (const q of o.sg[e] || []) d.sg.push([e, ...q, 1]); for (const q of (o.zn || {})[e] || []) (d.zn || (d.zn = [])).push([e, ...q]); }
  rozdelSmery(d.sg, o.cisS || (o.cisS = new Set(o.cis || [])));
  for (const q of d.sg) { const u = (o.pos || {})[q[0] + ',' + q[1]]; if (u) { q[1] = u[0]; q[7] = u[1]; } } // poloha z mapy vyšla na ceste alebo v dome
  for (const x of d.x) if (((o.bez || {})[x[0]] || []).includes(x[1])) x[7] = 1; return d;
}
