// Preddefinované stavby mimo staníc: elektrárne, priehrady, mosty, hrady… V map editore sú v pravom paneli na karte Stavby.
// Nová stavba = súbor s modelom a položka v zozname. Tvar je rovnaký ako pri staniciach, navyše má druh a dosah (koľko metrov od nej musí byť koľaj, ktorá jej dá výšku).
// Stavba ďaleko od koľaje má namiesto dosahu nm (výška v metroch nad morom); dominanta = z koľkých metrov ju ešte vidno.
import { besenova } from './besenova.js';
import { kupalisko } from './kupalisko.js';
import { komin204, komin120, kotolne } from './mondi.js';
import { piliny } from './piliny.js';
import { kominTexicom } from './texicom.js';
import { ulozisko } from './ulozisko.js';

export const STAVBY = [besenova, kupalisko, ulozisko, komin204, komin120, kotolne, piliny, kominTexicom];
