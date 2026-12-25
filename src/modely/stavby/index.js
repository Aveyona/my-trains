// Preddefinované stavby mimo staníc: elektrárne, priehrady, mosty, hrady… V map editore sú v pravom paneli na karte Stavby.
// Nová stavba = súbor s modelom a položka v zozname. Tvar je rovnaký ako pri staniciach, navyše má druh a dosah (koľko metrov od nej musí byť koľaj, ktorá jej dá výšku).
import { besenova } from './besenova.js';
import { kupalisko } from './kupalisko.js';

export const STAVBY = [besenova, kupalisko];
