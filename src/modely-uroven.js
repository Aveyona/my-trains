// Nové podrobné modely (úroveň 2) alebo pôvodné jednoduchšie: jedno miesto pre vonkajšok vozidiel, kabíny aj vnútro vozňov v oboch hrách.
// Nové modely platia na stupni PC a PC Ultra, kým si hráč v nastaveniach grafiky nezapne „Zjednodušené modely“ (kľúč jednModely).
// Na stupni Mobil sú vždy pôvodné. Stav nastavuje hra v quality() (src/main.js), ostatní ho len čítajú:
//   import { noveModely, priZmeneModelov } from './modely-uroven.js';
//   if (noveModely()) ...                      // pri stavaní modelu
//   priZmeneModelov((nove, tiene) => { ... }); // hráč prepol nastavenie alebo stupeň, model treba vymeniť bez načítania stránky
const STAV = { nove: false, tiene: false }, POCUVA = new Set();
/** kľúč voľby v úložisku nastavení grafiky (1 = zjednodušené) */
export const KLUC_MODELY = 'jednModely';
/** true = stavať nové podrobné modely */
export const noveModely = () => STAV.nove;
/** true = nové modely smú používať aj náročné veci (tiene a odlesky vo vnútri), len PC Ultra */
export const narocneModely = () => STAV.nove && STAV.tiene;
/** f(nove, narocne) sa zavolá pri každej zmene; vráti funkciu na odhlásenie */
export const priZmeneModelov = (f) => { POCUVA.add(f); return () => POCUVA.delete(f); };
/** volá len hra: stupen = 'low' | 'full' | 'ultra', zjedn = voľba hráča, narocne = prepínač Ultra */
export function nastavModely(stupen, zjedn, narocne = true) { const n = stupen !== 'low' && !zjedn, t = n && stupen === 'ultra' && !!narocne; if (n === STAV.nove && t === STAV.tiene) return; STAV.nove = n; STAV.tiene = t; for (const f of POCUVA) f(n, t); }
