// Zjednodušené modely strojov My Planes: jedno miesto, ktoré povie, či sa majú stroje stavať jednoducho (zvonku aj v kabíne).
// Na telefóne a tablete vždy; na PC a PC Ultra podľa prepínača „Zjednodušené modely“ v nastaveniach grafiky.
const DOTYK = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
/** čítanie prepínača z nastavení grafiky; kým ho hra nedodá, je vypnutý. Nastaví sa cez prepinacModelov(fn). */
let citaj = () => false;
export const prepinacModelov = (fn) => { if (typeof fn === 'function') citaj = fn; };
/** true = stavať pôvodné jednoduché modely a kabíny */
export function zjednoduseneModely() { try { return DOTYK || !!citaj(); } catch (e) { return DOTYK; } }
/** úroveň siete pre modely strojov: 0 plná, 0.5 zjednodušená */
export const lodModelov = () => (zjednoduseneModely() ? 0.5 : 0);
