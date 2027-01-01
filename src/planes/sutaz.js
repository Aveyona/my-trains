// Súťaž o najdlhší dolet z Veľkého Choča (server includes/planes-sutaz.php). Pilot sa prihlási na štarte, dolet meria server.
// Dve kategórie podľa počasia, každá má vlastný rebríček. Panel na štarte si text a tlačidlá pýta cez MYTN_HRA.sutaz(id).
import { dlzka } from './lety.js';
/** kategória => názov; predvoľba počasia => kategória */
export const KAT = { zive: 'Živé počasie', leto: 'Leto s termikou' }, Z_POCASIA = { zive: 'zive', termika: 'leto' };

export class Sutaz {
  /** h = { data() = CFG.hrac.sutaz alebo null, zmen(údaje zo servera), posli(url, telo), toast, esc, pocasie() = id zvolenej predvoľby } */
  constructor(h) { this.h = h; this.viac = 0; this.ide = 0; }
  /** kategória podľa počasia, v ktorom hráč práve je; '' = v tomto počasí sa nesúťaží */
  kat() { return Z_POCASIA[this.h.pocasie()] || ''; }
  /** prihlásený do kategórie, ktorá sa práve dá letieť */
  prihlaseny() { const D = this.h.data(), k = this.kat(); return !!(D && k && D.reg === k); }
  /** čo sa pridá k hláseniu vzletu a konca letu */
  plus() { return this.prihlaseny() ? { sut: this.kat() } : {}; }
  async posli(telo) { const D = this.h.data(); if (!D || this.ide) return; this.ide = 1; try { this.h.zmen(await this.h.posli(D.url, telo)); return true; } catch (e) { this.h.toast('Súťaž: ' + this.h.esc(e.message || 'server neodpovedal'), 'bad'); } finally { this.ide = 0; } }
  async prihlas() { const k = this.kat(); if (k && await this.posli({ akcia: 'prihlas', kat: k })) this.h.toast(`Si prihlásený do súťaže o dolet, kategória ${KAT[k]}. Ráta sa tvoj najbližší let z Veľkého Choča.`, 'ok'); }
  async odhlas() { if (await this.posli({ akcia: 'odhlas' })) this.h.toast('Zo súťaže si odhlásený, najbližší let sa neráta.'); }
  riadky(k, n) { const D = this.h.data(), L = ((D && D.reb && D.reb[k]) || []).filter((r, i) => i < n || r.ja); return L.length ? L.map((r) => `${r.por}. ${r.ja ? '<b>' : ''}${this.h.esc(r.meno)}${r.ja ? '</b>' : ''} ${dlzka(r.m)}`).join(', ') : 'zatiaľ nikto'; }
  /** doplnok panela na štarte: { text, volby }; mimo Veľkého Choča a bez prihlásenia prázdny */
  panel(id) {
    const D = this.h.data(); if (id !== 'velky' || !D) return { text: '', volby: [] }; const k = this.kat(), R = { t: this.viac ? 'Skryť rebríček' : 'Rebríček súťaže', f: () => { this.viac = !this.viac; } };
    const reb = this.viac ? Object.keys(KAT).map((q) => `<br><b>${KAT[q]}:</b> ${this.riadky(q, 10)}.`).join('') : k ? ` Vedie: ${this.riadky(k, 1)}.` : '';
    if (!k) return { text: `<br><b>Súťaž o dolet:</b> lieta sa len v živom počasí alebo v počasí Leto s termikou. Počasie si vyberieš v menu pred štartom.${reb}`, volby: [R] };
    if (this.prihlaseny()) return { text: `<br><b>Súťaž o dolet:</b> si prihlásený, kategória ${KAT[k]}. Ráta sa priama vzdialenosť od vrcholu po miesto, kde riadne pristaneš.${reb}`, volby: [{ t: 'Odhlásiť zo súťaže', f: () => this.odhlas() }, R] };
    return { text: `<br><b>Súťaž o dolet:</b> kto doletí z vrcholu najďalej. Teraz sa letí kategória ${KAT[k]}.${reb}`, volby: [{ t: 'Prihlásiť sa do súťaže', f: () => this.prihlas() }, R] };
  }
  /** odpoveď servera po súťažnom lete */
  zapis(s) {
    this.h.zmen(s); const K = KAT[s.kat] || '', ja = ((s.reb && s.reb[s.kat]) || []).find((r) => r.ja);
    setTimeout(() => this.h.toast(s.plati ? `Súťaž o dolet, ${K}: ${dlzka(s.m)}.${s.rekord ? ' Je to tvoj najdlhší dolet!' : ''}${ja ? ` V rebríčku si ${ja.por}. s ${dlzka(ja.m)}.` : ''}` : `Súťažný let neplatí: ${this.h.esc(s.dovod)} Na ďalší pokus sa prihlás znova na štarte.`, s.plati ? 'ok' : 'bad'), 9000);
  }
}
