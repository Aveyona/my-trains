// Druhy oblakov pre editor počasia My Planes: prvých desať základných druhov zo spoločného zoznamu src/oblaky-druhy.js (čísla 0 až 9, ktoré si editor ukladá).
// Ďalšie druhy (rozpadnutá kopa, veľká kopa, šošovkovitý oblak, hmla v údolí) skladá hra sama z počasia, v editore sa nekladú.
import { OBLAKY_DRUHY as VSETKY, UROVNE, druhOblaku, mnozstvo, vObvyklejVyske } from '../oblaky-druhy.js';
export const POCET_DRUHOV = 10, OBLAKY_DRUHY = VSETKY.filter((d) => d.q < POCET_DRUHOV);
export { UROVNE, druhOblaku, mnozstvo, vObvyklejVyske };
