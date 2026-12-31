// Hra otvorená v menu, pri výbere misie alebo na karte v pozadí: prinesie hráčovi pozvánky a zoznam hráčov bez vlaku. Počas jazdy a na mape to robí online.sync. Že je hra otvorená, vie server z ohlásení v includes/oznamy.php. Server: mytn_som_rest v includes/spolocne.php.
const KAZDYCH = 10000, POZADIE = 60000, SYNC = 20000, VZDAJ = 25000, PLATI = 870000; // ms; pozvánka platí na serveri 15 minút

/** pozvánka sa v menu ukáže ako karta, vysielačku tam nevidno */
export const jePozvanka = (m) => /^(spol|vez|her|pd)pozvi$/.test(m.typ);

/** sľub, ktorý sa po ms milisekundách vzdá; dopyt bez odpovede by inak zastavil všetky ďalšie */
const doCasu = (p, ms) => { let t; return Promise.race([p, new Promise((_, n) => { t = setTimeout(() => n(new Error('bez odpovede')), ms); })]).finally(() => clearTimeout(t)); };

export class Pritomny {
  /** h = { url, posli(url, telo), online() → Online, spol() → Spolocne, menu() = hráč práve nejazdí, volno() = kartu bude vidno (nič sa nenačítava), plati(id) = sľub, že pozvánka ešte platí, karta(správa) = ukáže pozvánku } */
  constructor(h) { this.h = h; this.od = -1; this.t = -1e9; this.vid = new Set(); this.cakaju = []; this.casovac = setInterval(() => this.krok(), 3000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { this.t = -1e9; this.krok(); } }); this.krok(); }
  async krok() {
    this.ukaz(); const now = performance.now(), on = this.h.online(); if (this.bezi || !on || now - this.t < (document.hidden ? POZADIE : KAZDYCH)) return;
    const sync = on.tOk && now - on.tOk < SYNC; if (!sync) this.poSync = 0; else if (this.poSync) return; /* online.sync začína od najnovšej správy, preto sa po jeho spustení ešte raz pozrie na staršie */
    this.bezi = 1; this.t = now;
    try { const r = await doCasu(this.h.posli(this.h.url, { od: this.od }), VZDAJ); this.od = r.od; if (sync) this.poSync = 1; for (const m of r.spravy) try { on.sprava(m); } catch (e) { console.error(e); } if (r.spol !== undefined) this.h.spol().stav(r.spol); on.bv = r.bv || []; } catch { /* skúsi sa znova */ } this.bezi = 0;
  }
  /** true = pozvánku ukáže karta; tú istú správu môže doniesť aj online.sync, preto len raz */
  sprava(m) {
    if (!jePozvanka(m) && !/^(spol|pd)(ano|nie|koniec)$/.test(m.typ)) return false; if (this.vid.has(m.id)) return true; this.vid.add(m.id); if (!jePozvanka(m)) return false;
    const jazda = !this.h.menu(); if (!jazda || m.typ !== 'pdpozvi') this.cakaju.push({ m, jazda, t: performance.now() }); if (jazda) return false; this.ukaz(); return true;
  }
  /** Ukáže pozvánku, ktorá čaká. Tú, čo prišla vysielačkou počas jazdy a hráč na ňu neodpovedal, ukáže po návrate do menu. */
  async ukaz() {
    if (this.ukazuje || !this.cakaju.length || !this.h.menu() || !this.h.volno()) return; this.ukazuje = 1; const c = this.cakaju.shift();
    try { if (performance.now() - c.t < PLATI && (!c.jazda || await doCasu(this.h.plati(c.m.id), VZDAJ).then(() => 1, () => 0))) { if (this.h.menu() && this.h.volno()) this.h.karta(c.m); else this.cakaju.unshift(c); } } catch (e) { console.error(e); } this.ukazuje = 0;
  }
}
