// Špina, ktorá sa na čelné sklo nalepí za jazdy, a ostrekovač, ktorý ju spolu so stieračmi zmyje. Krv, blato a praskliny po zrážke sú v src/poskodenie.js, vzhľad skla v src/stierace.js.
import { maOstrek } from './modely/rusne/ostrek.js';
import { typ } from './moje.js';

/** km jazdy, za ktoré sa sklo zašpiní naplno; v lete hmyz, v zime mokré blato. Je to odhad pre hru, v skutočnosti to trvá dlhšie. */
const KM = { jar: 70, leto: 45, jesen: 60, zima: 50 }, MAXS = 0.85, min = Math.min, max = Math.max;

export class Ostrekovac {
  /** h = { S, store, toast, snd, id() → kód vozidla, stier() → sklo kabíny, pocasie, tunel(), kabina() → hráč sedí v kabíne, klaves() → názov klávesu, sleduj() } */
  constructor(h) { this.h = h; this.L = h.store.get('sklo', {}) || {}; this.i = null; this.g = this.z = 0; this.tU = 0; this.stoj = 0; }
  /** má práve riadené vozidlo ostrekovač? */
  get ma() { return maOstrek(typ(String(this.h.id()))); }
  /** úkon hráča: tlačidlo na pulte, kláves alebo prst */
  strek() {
    const { S, toast, snd } = this.h, w = this.h.stier(); if (!S.run || S.sleduj || !w) return false;
    if (!this.ma) { snd.click(0.2, 'tlac'); toast('Toto vozidlo ostrekovač skla nemá. Sklo ti umyjú, keď zastavíš v stanici.'); return false; }
    if (w.ost > 1.5) return false; snd.click(0.3, 'tlac'); if (this.h.kabina()) { if (snd.ostrek) snd.ostrek(); else snd.puff(0.05, 0.9); } w.ostrek(); return true;
  }
  uloz() { this.tU = 0; if (this.i === null) return; if (this.g + this.z < 0.02) delete this.L[this.i]; else this.L[this.i] = [+this.g.toFixed(3), +this.z.toFixed(3)]; this.h.store.set('sklo', this.L); }
  /** umytie v depe */
  umy(id = this.i) { delete this.L[id]; if (id === this.i) this.g = this.z = 0; this.h.store.set('sklo', this.L); }
  krok(dt) {
    const { S } = this.h, w = this.h.stier(); if (!w) return; const id = String(this.h.id()); if (id !== this.i) { this.uloz(); this.i = id; [this.g, this.z] = this.L[id] || [0, 0]; }
    const u = w.u; if (!S.run || S.sleduj) { u.uG.value = u.uW.value = 0; return; }
    const v = Math.abs(S.v), a = this.h.tunel() ? {} : this.h.pocasie.a || {}, dazd = min(1, (a.dazd || 0) * 1.5), rez = w.ost > 0 ? (w.ost < w.zac ? 2 : 0) : S.stier || 0, vlh = min(1, max(w.mokro || 0, w.zas || 0) * 1.6);
    // g = celé sklo, z = len miesto, ktoré stierajú stierače; pri jazde pribúda na oboch
    const pr = v * dt / 1000 / (KM[this.h.pocasie.rok()] || 60) * (0.5 + min(1.2, v / 28)) * (1 - dazd * 0.8); this.g = min(MAXS, this.g + pr); this.z = min(MAXS, this.z + pr);
    this.g = max(0, this.g - dazd * dt / 240); // silný dážď sklo pomaly opláchne aj bez stieračov
    if (rez) { const naj = vlh > 0.12 ? 0 : 0.3 * this.g; if (this.z > naj) this.z = max(naj, this.z - dt * (w.ost > 0 ? 0.42 : vlh > 0.12 ? 0.05 * rez : 0.008 * rez)); } // nasucho stierač špinu len rozmaže
    // v stanici sklo utrie rušňovodič alebo pracovník, preto sa dá vyčistiť v každom vozidle
    if (S.stopped >= 0 && v < 0.05) { this.stoj += dt; if (this.stoj > 12 && this.g + this.z > 0) { const bolo = max(this.g, this.z); this.g = max(0, this.g - dt / 9); this.z = max(0, this.z - dt / 9); if (bolo > 0.3 && !this.umyl) { this.umyl = 1; this.h.toast('V stanici ti práve umývajú čelné sklo.'); } } } else { this.stoj = 0; this.umyl = 0; }
    if (this.z > 0.42 && !this.rada && v > 3 && this.h.kabina()) { this.rada = 1; this.h.toast(this.ma ? 'Čelné sklo je zašpinené. Ostriekaš ho klávesom <b>' + this.h.klaves() + '</b> alebo tlačidlom OSTREK na pulte.' : 'Čelné sklo je zašpinené. Umyjú ti ho, keď zastavíš v stanici.'); } else if (this.z < 0.1) this.rada = 0;
    u.uG.value = this.g; u.uW.value = this.z; if ((this.tU += dt) > 12) this.uloz();
  }
}
