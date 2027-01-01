// Grafikon v hre: čas berie zo spoločných hodín hry (src/hodiny.js, čas servera), nie z hodín počítača, aby všetci hráči videli vlaky z poriadku na tom istom mieste.
// src/grafikon.js sa nemení, lebo je zabalený aj v programe servera premávky; ten má vlastné hodiny.
import { Grafikon } from './grafikon.js';
import { teraz } from './hodiny.js';
export class GrafikonHra extends Grafikon {
  dnes(now = teraz()) { return super.dnes(now); }
  riad(now = teraz()) { return super.riad(now); }
  krok(now = teraz()) { return super.krok(now); }
  poloha(T, now = teraz()) { return super.poloha(T, now); }
}
