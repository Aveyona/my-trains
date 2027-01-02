// Misie centrálnej banky (data/misie-centrala.json): náklad pribúda po vozňoch. Na začiatku sú plné len prvé vozne, ďalšie sa naplnia po splnenej úlohe v stanici.
// Plný vozeň je ťažší, vlak preto brzdí na dlhšej dráhe (src/brzda.js). Odomknutie a odmeny rieši server (includes/centrala-misie.php).
import { Vlak } from './vlak.js';

/** misia: [koľko vozňov je plných na začiatku, koľko pribudne, po ktorých úlohách (poradie od 0)] */
const NAKLAD = { hcban2: [2, 2, [0, 1, 2]], hcban3: [3, 0, []] /* skrátená jazda z Rače: všetky tri zásielky sú už naložené */ };
/** koľko vozňov má byť plných, null = misia náklad nemení */
export function plnych(vl, K) { const q = NAKLAD[vl]; return q ? q[0] + q[1] * q[2].filter((i) => K && K.L[i] && K.L[i].s === 'ok').length : null; }

export class CentralaMisie {
  /** h = { jazda() = rozbehnutá misia online, vlak } */
  constructor(h) { this.h = h; this.t = 0; }
  krok(dt) {
    if ((this.t += dt) < 1) return; this.t = 0; const c = this.h.jazda(), m = c && c.misia, n = m && !m.koniec ? plnych(m.vl, m.kroky) : null; if (n === null) return;
    let zm = 0; this.h.vlak.voz.forEach((w, i) => { const k = i < n ? 1 : 0; if (w.nal !== undefined && Math.abs(w.nal - k) > 0.01) { Vlak.nalozVoz(w, k); zm = 1; } }); if (zm) this.h.vlak.odvaz();
  }
}
