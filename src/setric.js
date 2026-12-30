// Samočinné zníženie kvality grafiky. Úspora v main.js (usporit) uberá len to, čo sa dá meniť po snímkach; keď ani s ňou hra
// nejde plynulo, zníži sa celý stupeň: PC Ultra, PC, Tablet a slabší PC, Mobil. Platí do obnovenia stránky, uložená voľba hráča sa nemení.
const DOLE = 18, ZLE = 8; // pod DOLE FPS o stupeň nižšie, pod ZLE FPS hneď na najnižší (každé zníženie stavia krajinu znova, nerobiť ho trikrát)
const OKNO = 8000, POKOJ = 12000, NIZSI = { ultra: 'full', full: 'mid', high: 'mid', mid: 'low' };

export class Setric {
  /** h: stupen() = platný stupeň, zniz(novy, fps) = prestaviť a oznámiť, koniec(fps) = nízke FPS aj na najnižšom stupni */
  constructor(h) { this.h = h; this.zap = true; this.povedal = false; this.zacni(performance.now()); }
  /** meria sa odznova, najprv chvíľa pokoja: po štarte, prenose na iné miesto alebo prestavbe sa krajina ešte načítava */
  zacni(t) { this.zac = t; this.od = t + POKOJ; this.last = 0; this.D = []; this.sum = 0; }
  /** hráč si kvalitu zvolil sám: do obnovenia stránky mu ju už hra nemení */
  vypni() { this.zap = false; }
  /** každá vykreslená snímka; t = performance.now() (vlastné hodiny: čas v main.js posúva aj dobiehanie na pozadí), hra = ide jazda a okno je v popredí,
   *  stavia = krajina sa po načítaní ešte dostavuje do diaľky: také spomalenie prejde samo, najviac 45 s sa neráta */
  snimka(t, hra, stavia = false) {
    if (!this.zap) return; if (!hra) { if (this.last || this.od < t + POKOJ - 1000) this.zacni(t); return; }
    if (stavia && t - this.zac < 45000) { this.od = Math.max(this.od, t + 3000); this.last = 0; this.D = []; this.sum = 0; return; }
    if (t < this.od) return; const d = this.last ? t - this.last : 0; this.last = t; if (!d) return;
    this.D.push(d); this.sum += d; while (this.D.length > 5 && this.sum - this.D[0] >= OKNO) this.sum -= this.D.shift(); if (this.sum < OKNO || this.D.length < 5) return;
    // stredná snímka, nie priemer: jedno dlhé zaseknutie kvalitu nezníži
    const S = [...this.D].sort((a, b) => a - b), fps = 1000 / S[S.length >> 1]; if (fps >= DOLE) return;
    const q = this.h.stupen(), n = fps < ZLE && q !== 'low' ? 'low' : NIZSI[q]; this.zacni(t);
    if (n) this.h.zniz(n, fps); else if (fps < ZLE && !this.povedal) { this.povedal = true; this.h.koniec(fps); }
  }
}
