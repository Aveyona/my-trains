// Živé spojenie so serverom premávky (server/premavka): časy vlakov rovnaké pre všetkých hráčov a história trate.
// Keď server neodpovedá alebo má iný cestovný poriadok, hra počíta vlaky sama (src/grafikon.js).
export class Spojenie {
  /** cfg = { ws, hash }, h = { graf(), udalost(u), stav() } */
  constructor(cfg, h) { this.cfg = cfg; this.h = h; this.hist = []; this.ok = false; this.cak = 2000; this.t = 0; this.posun = 0; this.pripoj(); setInterval(() => this.strez(), 5000); }
  pripoj() {
    if (this.w || document.hidden && this.t) return; let w; try { w = new WebSocket(this.cfg.ws); } catch (e) { return; } this.w = w; this.t = performance.now();
    w.onmessage = (e) => { this.t = performance.now(); let d; try { d = JSON.parse(e.data); } catch (x) { return; } this.sprava(d); }; w.onclose = () => { if (this.w !== w) return; this.w = null; this.ok = false; this.kedy = performance.now() + this.cak; this.cak = Math.min(60000, this.cak * 1.8); }; w.onerror = () => {};
  }
  strez() { if (this.w && performance.now() - this.t > 20000) { const w = this.w; this.w = null; this.ok = false; this.kedy = 0; try { w.close(); } catch (e) { /* už je zavreté */ } } if (!this.w && performance.now() > (this.kedy || 0)) this.pripoj(); }
  sprava(d) {
    const G = this.h.graf(); if (d.k === 'cele') { this.cak = 2000; this.hist = d.hist || []; this.ok = d.hash === this.cfg.hash; this.posledne = d; if (G && this.ok) { G.prijmi(d.V, true); this.dane = 1; } else this.dane = 0; return; } if (d.k === 'udalost') { this.hist.push(d.u); if (this.hist.length > 300) this.hist.shift(); this.h.udalost(d.u); return; } if (!this.ok || !G) return;
    if (!this.dane) { if (this.posledne) { G.prijmi(this.posledne.V, true); this.dane = 1; } } if (d.k === 'zmena') G.prijmi(d.V); else if (d.k === 'tik' && G.srv) G.srvT = Date.now();
  }
}
