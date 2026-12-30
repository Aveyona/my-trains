// Misie so zlatom z Kremnice (data/misie-zlato.json): úlohy strážcu v misiách pre dvoch a nová ponuka po kúpe podielu alebo po vytvorení dvojice. Server: includes/zlato.php.
import { nastavHlavne } from './misie-moje.js';
import { nastavMisieStanic } from './misie-stanic.js';
import { povolZlato } from './spolocne.js';

/** má hráč v ponuke misie so zlatom pre dvoch? */
export const maZlato = (hlavne) => (hlavne || []).some((m) => /^(hzlato[4567]|hcban3)$/.test(m.id));
/** nová ponuka zo servera: { hlavne, misieStanic } */
export function zlatoZmena(r) { if (!r || !Array.isArray(r.hlavne)) return; nastavHlavne(r.hlavne); povolZlato(maZlato(r.hlavne)); nastavMisieStanic(r.misieStanic); }

export const NOC = [[0.12, 'Mincovňa', 'Tu mincovňa. Raznica je zahriata a čaká už len na vás. Koľko vozíkov veziete? Dvanásť? Výborne, tak to máme aj v papieroch.'], [0.45, 'Výpravca', 'Zlatý vlak má dnes prednosť, ostatné počkajú. Šťastnú cestu a tichú noc.'], [0.85, 'Predák Ondrej', 'V bani je ticho, voda si chodbu vzala. Vezte to opatrne, viac toho už nebude.']];
/** Nočný vlak z príbehu Trinásty vozík: na oblohe je noc a ku koncu trasy svitá, cestou sa ozve mincovňa, výpravca a predák. Pokyny môže doplniť server (bmnoc).
    h = { jazda() = rozbehnutá misia online, radio(kto, text), api(telo), volby, esc, profil(p) } */
export class NocnyVlak {
  constructor(h) { this.h = h; this.t = 0; this.id = 0; this.ts = 0; this.R = []; }
  get cp() { const c = this.h.jazda(); return c && c.misia && c.misia.vl === 'hzlato7' ? c : null; }
  cast() { const c = this.cp, b = c && c.body && c.body.at(-1); return b && b.d > 0 ? Math.max(0, Math.min(1, (c.odo || 0) / b.d)) : 0; }
  hodina() { return this.cp ? Math.round((1 + 6.5 * this.cast()) * 5) / 5 : null; }
  krok(dt) {
    if ((this.t += dt) < 2) return; this.t = 0; const c = this.cp; if (!c) { if (this.id) { this.id = 0; this.R = []; this.ukaz(null); } return; }
    const k = this.cast(); if (this.id !== c.misia.id) { this.id = c.misia.id; this.k = ''; this.i = NOC.filter((q) => q[0] < k - 0.03).length; } const q = NOC[this.i]; if (q && k >= q[0]) { this.i++; this.R.push([q[1], q[2]]); }
    if (this.R.length) { const [a, b] = this.R.shift(); this.h.radio(a, b); this.t = -4; } if ((this.ts -= 2) <= 0) { this.ts = 6; this.spoj(); }
  }
  async spoj(v = '') { if (this.vola) return; this.vola = 1; try { const r = await this.h.api({ akcia: 'bmnoc', ...(v ? { v } : {}) }); if (!this.cp) return; if (v && r.profil) this.h.profil(r.profil); this.ukaz(r.ukaz); } catch (e) { /* bez spojenia sa ozve neskôr */ } finally { this.vola = 0; } }
  /** { k, sp: [[kto, text]], t, v: [[tlačidlo, id]] } alebo null */
  ukaz(q) { const e = this.h.esc, k = q ? q.k : ''; if (k === this.k) return; this.k = k; if (q && q.sp) this.R.push(...q.sp); this.h.volby.ukaz('bana', q && q.t ? { nadpis: 'Nočný vlak', text: `<b>Teraz:</b> ${e(q.t)}`, volby: (q.v || []).map(([t, id]) => ({ t: e(t), main: 1, f: () => this.spoj(id) })) } : null); }
}
