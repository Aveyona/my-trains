// Misie so zlatom z Kremnice (data/misie-zlato.json): úlohy strážcu v misiách pre dvoch a nová ponuka po kúpe podielu alebo po vytvorení dvojice. Server: includes/zlato.php.
import { nastavHlavne } from './misie-moje.js';
import { nastavMisieStanic } from './misie-stanic.js';
import { povolZlato } from './spolocne.js';

/** má hráč v ponuke misie so zlatom pre dvoch? */
export const maZlato = (hlavne) => (hlavne || []).some((m) => /^hzlato[4567]$/.test(m.id));
/** nová ponuka zo servera: { hlavne, misieStanic } */
export function zlatoZmena(r) { if (!r || !Array.isArray(r.hlavne)) return; nastavHlavne(r.hlavne); povolZlato(maZlato(r.hlavne)); nastavMisieStanic(r.misieStanic); }

const NOC = [[0.12, 'Mincovňa', 'Tu mincovňa. Raznica je zahriata a čaká už len na vás. Koľko vozíkov veziete? Dvanásť? Výborne, tak to máme aj v papieroch.'], [0.45, 'Výpravca', 'Zlatý vlak má dnes prednosť, ostatné počkajú. Šťastnú cestu a tichú noc.'], [0.85, 'Predák Ondrej', 'V bani je ticho, voda si chodbu vzala. Vezte to opatrne, viac toho už nebude.']];
/** Nočný vlak z príbehu Trinásty vozík: na oblohe je noc a ku koncu trasy svitá, cestou sa ozve mincovňa, výpravca a predák. h = { misia() = jazda online, radio(kto, text) } */
export class NocnyVlak {
  constructor(h) { this.h = h; this.t = 0; this.id = 0; }
  get cp() { const c = this.h.jazda(); return c && c.misia && c.misia.vl === 'hzlato7' ? c : null; }
  cast() { const c = this.cp, b = c && c.body && c.body.at(-1); return b && b.d > 0 ? Math.max(0, Math.min(1, (c.odo || 0) / b.d)) : 0; }
  hodina() { return this.cp ? Math.round((1 + 6.5 * this.cast()) * 5) / 5 : null; }
  krok(dt) { if ((this.t += dt) < 2) return; this.t = 0; const c = this.cp; if (!c) return; const k = this.cast(); if (this.id !== c.misia.id) { this.id = c.misia.id; this.i = NOC.filter((q) => q[0] < k - 0.03).length; } const q = NOC[this.i]; if (q && k >= q[0]) { this.i++; this.h.radio(q[1], q[2]); } }
}
