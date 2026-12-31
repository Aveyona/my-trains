// Hra otvorená v menu, pri výbere misie alebo na karte v pozadí: prinesie hráčovi pozvánky a zoznam hráčov bez vlaku. Počas jazdy a na mape to robí online.sync. Že je hra otvorená, vie server z ohlásení v includes/oznamy.php. Server: mytn_som_rest v includes/spolocne.php.
const KAZDYCH = 20000, POZADIE = 60000; // ms

/** pozvánka sa v menu ukáže ako karta, vysielačku tam nevidno */
export const jePozvanka = (m) => /^(spol|vez|her|pd)pozvi$/.test(m.typ);

export class Pritomny {
  /** h = { url, posli(url, telo), online() → Online, spol() → Spolocne, menu() = hráč práve nejazdí, karta(správa) = ukáže pozvánku } */
  constructor(h) { this.h = h; this.od = -1; this.t = -1e9; this.vid = new Set(); this.casovac = setInterval(() => this.krok(), 3000); this.krok(); }
  async krok() {
    const now = performance.now(), on = this.h.online(); if (this.bezi || !on || now - this.t < (document.hidden ? POZADIE : KAZDYCH) || (on.tOk && now - on.tOk < KAZDYCH)) return; this.bezi = 1; this.t = now;
    try { const r = await this.h.posli(this.h.url, { od: this.od }); this.od = r.od; if (r.spol !== undefined) this.h.spol().stav(r.spol); on.bv = r.bv || []; for (const m of r.spravy) on.sprava(m); } catch { /* skúsi sa znova */ } this.bezi = 0;
  }
  /** true = pozvánku ukázala karta; tú istú správu môže doniesť aj online.sync, preto len raz */
  sprava(m) { if (!jePozvanka(m) && !/^(spol|pd)(ano|nie|koniec)$/.test(m.typ)) return false; if (this.vid.has(m.id)) return true; this.vid.add(m.id); if (!jePozvanka(m) || !this.h.menu()) return false; this.h.karta(m); return true; }
}
