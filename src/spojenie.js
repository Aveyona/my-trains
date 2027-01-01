// Živé spojenie so serverom premávky (server/premavka): časy vlakov rovnaké pre všetkých hráčov a história trate.
// Keď server neodpovedá alebo má iný cestovný poriadok, hra počíta vlaky sama (src/grafikon.js).
export class Spojenie {
  /** cfg = { ws, hash }, h = { graf(), udalost(u), stav() } */
  constructor(cfg, h) { this.cfg = cfg; this.h = h; this.hist = []; this.ok = false; this.cak = 2000; this.t = 0; this.posun = 0; this.prihl = false; this.listok = ''; this.plati = 0; this.pripoj(); setInterval(() => this.strez(), 5000); }
  pripoj() {
    if (this.w || document.hidden && this.t) return; let w; try { w = new WebSocket(this.cfg.ws); } catch (e) { return; } this.w = w; w.binaryType = 'arraybuffer'; this.t = performance.now();
    w.onopen = () => this.prihlas(); w.onmessage = (e) => { this.t = performance.now(); if (typeof e.data !== 'string') { if (this.hlas) this.hlas.ramec(e.data); return; } let d; try { d = JSON.parse(e.data); } catch (x) { return; } this.sprava(d); }; w.onclose = () => { if (this.w !== w) return; this.w = null; this.ok = this.prihl = false; this.kedy = performance.now() + this.cak; this.v2 = false; this.cak = Math.min(60000, this.cak * 1.8); }; w.onerror = () => {};
  }
  /** vlastné vlaky výpravcov po pripojení: zoznam zo servera nahradí celý doterajší */
  vlastne(G, d) { for (const id of [...G.vlastne.keys()]) if (!d.vl || !d.vl[id]) G.vlastny(id, null); for (const [id, q] of Object.entries(d.vl || {})) G.vlastny(+id, q); }
  strez() { if (this.w && performance.now() - this.t > 20000) { const w = this.w; this.w = null; this.ok = this.prihl = false; this.kedy = 0; try { w.close(); } catch (e) { /* už je zavreté */ } } if (!this.w && performance.now() > (this.kedy || 0)) this.pripoj(); }
  // živé polohy hráčov: lístok vydá web pri synchronizácii (online.sync)
  chceListok() { return !!this.w && performance.now() > this.plati - 180000; }
  novyListok(t) { if (!t) { this.plati = performance.now() + 600000; return; } this.listok = t; this.plati = performance.now() + 900000; this.prihlas(); }
  prihlas() { if (this.listok && performance.now() < this.plati) this.posli({ k: 'prihlas', t: this.listok }); }
  posli(d) { const w = this.w; if (!w || w.readyState !== 1 || w.bufferedAmount > 60000) return false; w.send(JSON.stringify(d)); return true; }
  sprava(d) {
    if (d.t && (d.k === 'tik' || d.k === 'cele' || d.k === 'zmena')) { const r = d.t - Date.now(); this.R = [...(this.R || []).slice(-9), r]; this.posun = Math.max(...this.R); } // rozdiel hodín oproti serveru; správa mešká, preto platí najväčší z posledných
    if (d.k === 'hlas' || d.k === 'vys' || d.k === 'obsad' || d.k === 'hovori') return this.hlas && this.hlas.sprava(d); if (d.k === 'hraci') return this.h.hraci(d.H); if (d.k === 'obj' || d.k === 'body' || d.k === 'v') { this.v2 = true; /* server 1.16 a novší: šetrné rozdávanie (server/premavka/SYNCHRONIZACIA.md) */ if (d.k === 'obj' && this.h.obj) this.h.obj(d); else if (d.k === 'body' && this.h.body) this.h.body(d.B); return; } if (d.k === 'obnov') return this.h.obnov(); if (d.k === 'cesta' || d.k === 'drzi' || d.k === 'vyh' || d.k === 'vyhnie' || d.k === 'stanica' || d.k === 'vyprav' || d.k === 'obch') return this.h.kolajisko(d); if (d.k === 'prihlaseny') { this.prihl = true; this.cele = 1; this.mP = undefined; /* verziu a otvorenú mapu ohlási src/online.js */ return; } if (d.k === 'listok') { this.prihl = false; this.listok = ''; this.plati = 0; return; } if (d.k === 'cele?') { this.cele = 1; return; }
    const G = this.h.graf(); if (d.k === 'cele') { this.cak = 2000; this.hist = d.hist || []; this.ok = d.hash === this.cfg.hash; this.posledne = d; if (G && this.ok) { this.vlastne(G, d); G.prijmi(d.V, true); this.dane = 1; } else this.dane = 0; return; } if (d.k === 'udalost') { this.hist.push(d.u); if (this.hist.length > 300) this.hist.shift(); this.h.udalost(d.u); return; } if (!this.ok || !G) return;
    if (!this.dane) { if (this.posledne) { this.vlastne(G, this.posledne); G.prijmi(this.posledne.V, true); this.dane = 1; } } if (d.k === 'vlastne') { for (const [id, q] of Object.entries(d.V)) G.vlastny(+id, q); if (this.h.kolajisko) this.h.kolajisko(d); } else if (d.k === 'zmena') G.prijmi(d.V); else if (d.k === 'tik' && G.srv) G.srvT = Date.now();
  }
}
