// Obtiažnosť misie. Hráč ju vyberie pred jazdou, server si ju pri prijatí uloží a sám násobí odmenu (includes/misie-editor.php, MYTN_OBTIAZNOST).
// Násobky prídu v nastavení misie.obt; kým výber správca nezapne, je tam null a misie idú ako doteraz.
export const OBTIAZNOSTI = {
  lahka: { n: 'Ľahká', t: 'Bez prekážok na trati, rušeň je pripravený na jazdu.' },
  normalna: { n: 'Normálna', t: 'Na trati môžu byť chodci, autá a zver. Rušeň je pripravený na jazdu.' },
  narocna: { n: 'Náročná', t: 'Rušeň spúšťaš kľúčom, potvrdzuješ bdelosť a opotrebovaný vlak sa môže pokaziť.' },
};
/** ľahká misia: na trati nie sú chodci, uviaznuté autá, zver, čata ani udalosti s prekážkou */
export const bezPrekazok = (cp) => !!(cp && cp.misia && cp.misia.ob === 'lahka');
/** udalosti s prekážkou na trati (data/misie-zaklad.json) */
export const PREKAZKY = ['xsrnka', 'xsneh01'];

/** metódy pre Online: zvolená obtiažnosť a odmena, ktorú za ňu pripíše server */
export const OBT = {
  obtNas() { const m = this.h.misieCfg && this.h.misieCfg(); return (m && m.obt) || null; },
  /** kľúč zvolenej obtiažnosti, prázdny = výber je vypnutý */
  obt() { const N = this.obtNas(), k = this.h.store.get('obtiaznost', 'normalna'); return N ? (N[k] ? k : 'normalna') : ''; },
  /** do požiadavky na prijatie misie */
  obtApi() { const k = this.obt(); return k ? { obt: k } : {}; },
  eurObt(eur) { const k = this.obt(); return k ? Math.round(eur * this.obtNas()[k]) : eur; },
  /** prepínač nad zoznamom misií */
  obtVyber(T, znova) {
    const N = this.obtNas(), k = this.obt(); if (!N) return; const D = document.createElement('div'), x = (n) => String(n).replace('.', ',') + '×';
    D.innerHTML = `<label>Obtiažnosť <select data-obt>${Object.entries(OBTIAZNOSTI).map(([i, o]) => `<option value="${i}"${i === k ? ' selected' : ''}>${o.n}, odmena v € ${x(N[i])}</option>`).join('')}</select></label><p>${OBTIAZNOSTI[k].t}</p>`;
    T.prepend(D); D.querySelector('select').onchange = (e) => { this.h.store.set('obtiaznost', e.target.value); znova(); };
  },
};
