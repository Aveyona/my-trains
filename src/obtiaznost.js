import { opotrebenie } from './moje.js';
import { najhorsiaCast, riziko } from './stav.js';

// Obtiažnosť misie. Hráč ju vyberie pred jazdou, server si ju pri prijatí uloží a sám násobí odmenu (includes/misie-editor.php, MYTN_OBTIAZNOST).
// Násobky prídu v nastavení misie.obt; kým výber správca nezapne, je tam null a misie idú ako doteraz.
export const OBTIAZNOSTI = {
  lahka: { n: 'Ľahká', t: 'Na trati nie sú prekážky, chodci ani autá, zver ujde sama. Rušeň je pripravený na jazdu.' },
  normalna: { n: 'Normálna', t: 'Na trati môžu byť prekážky, chodci, autá a zver. Rušeň je pripravený na jazdu.' },
  narocna: { n: 'Náročná', t: 'Rušeň spúšťaš kľúčom, potvrdzuješ bdelosť (kde ju vozidlo má) a opotrebovaný vlak sa môže pokaziť.' },
};
/** obtiažnosť misie, ktorá práve beží, alebo '' */
export const obtiaznost = (cp) => (cp && cp.misia && !cp.misia.koniec && cp.misia.ob) || '';
/** ľahká misia: na trati nie sú chodci, uviaznuté autá, čata ani udalosti s prekážkou */
export const bezPrekazok = (cp) => obtiaznost(cp) === 'lahka';
/** odchod sa kvôli spúšťaniu posunie najviac o toľko sekúnd, rovnako na serveri (MYTN_START_MS) */
export const START_NAJ = 600;
/** chyby a prekážky, ktoré v ľahkej misii nenastanú (data/misie-zaklad.json, src/trat-ulohy.js) */
export const PREKAZKY = ['xsrnka', 'xsneh01', 'strom', 'priecestie', 'vyluka', 'zachranna', 'clovek', 'lavina', 'kamene'];

/** metódy pre Online: zvolená obtiažnosť a odmena, ktorú za ňu pripíše server */
export const OBT = {
  obtNas() { const m = this.h.misieCfg && this.h.misieCfg(); return (m && m.obt) || null; },
  /** kľúč zvolenej obtiažnosti, prázdny = výber je vypnutý */
  obt() { const N = this.obtNas(), k = this.h.store.get('obtiaznost', 'normalna'); return N ? (N[k] ? k : 'normalna') : ''; },
  /** do požiadavky na prijatie misie */
  obtApi() { const k = this.obt(); return k ? { obt: k } : {}; },
  /** „náročná, odmena 5×“ do vlakového príkazu */
  obtText() { const k = this.obt(); return k ? `${OBTIAZNOSTI[k].n.toLowerCase()}, odmena ${String(this.obtNas()[k]).replace('.', ',')}×` : ''; },
  eurObt(eur) { const k = this.obt(); return k ? Math.round(eur * this.obtNas()[k]) : eur; },
  /** náročná: stav najhoršej časti vlaku a ako často sa niečo pokazí; K = kódy vlaku, prvý je rušeň */
  rizikoHtml(K) {
    if (this.obt() !== 'narocna') return ''; const c = najhorsiaCast(K.filter(Boolean), opotrebenie); if (!c) return ''; const r = riziko(c.p);
    return `<small>${r ? `Porucha hrozí asi v 1 z ${Math.max(2, Math.round(1 / r))} jázd. Najhoršie: ${c.n.toLowerCase()}${c.rusen ? ' rušňa' : ' vozňa'}, opotrebenie ${Math.round(c.p)} %` : 'Vlak je v dobrom stave, porucha nehrozí'}</small>`;
  },
  /** prepínač nad zoznamom misií */
  obtVyber(T, znova) {
    const N = this.obtNas(), k = this.obt(); if (!N) return; const D = document.createElement('div'), x = (n) => String(n).replace('.', ',') + '×', J = T.closest('.jo'), zmen = (n) => { this.h.store.set('obtiaznost', n); znova(); };
    if (J) { const O = J.querySelector('[data-o="obt"]'); O.innerHTML = `<div class="obt" role="group" aria-label="Obtiažnosť">${Object.entries(OBTIAZNOSTI).map(([i, o]) => `<button type="button" data-ob="${i}" aria-pressed="${i === k}">${o.n}<small>${x(N[i])} €</small></button>`).join('')}</div><p>${OBTIAZNOSTI[k].t}</p>`; O.querySelectorAll('[data-ob]').forEach((b) => { b.onclick = () => zmen(b.dataset.ob); }); return; }
    D.innerHTML = `<label>Obtiažnosť <select data-obt>${Object.entries(OBTIAZNOSTI).map(([i, o]) => `<option value="${i}"${i === k ? ' selected' : ''}>${o.n}, ${x(N[i])} €</option>`).join('')}</select></label><p>${OBTIAZNOSTI[k].t}</p>`;
    T.prepend(D); D.querySelector('select').onchange = (e) => zmen(e.target.value);
  },
};
