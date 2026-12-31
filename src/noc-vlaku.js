// Noc vo vlaku: prítmie vo vozňoch, zhasnutie v oddiele, spánok s budením pred stanicou a tiché chrápanie spiacich.
// Kým hráč spí, obraz je tmavý a kreslí sa len raz za sekundu, takže počítač aj batéria oddychujú. Vlak ide ďalej v skutočnom čase.
import { Vlak } from './vlak.js';

const PRED = 120; // koľko sekúnd pred stanicou hráča zobudia
/** noc vo vozňoch: 22:00 až 5:00 */
export const nocVoVlaku = (hod) => hod >= 22 || hod < 5;
const min = (n) => n + (n === 1 ? ' minútu' : n < 5 ? ' minúty' : ' minút');

export class NocVlaku {
  /** h = { S, ui, snd, volby, vagon, miesto = MiestoVozen, listok(), meno(st), hod(), esc, toast } */
  constructor(h) { this.h = h; this.t = 0; this.spi = null; this.zhas = false; this.tCh = 4; this.jeNoc = false; this.kr = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-spanok'; h.ui.prepend(E); }
  /** smie tu hráč zaspať? len ako cestujúci, vlastný vlak musí niekto viesť */
  smie(s) { const v = this.h.S.vezie; return !!(s && s.ws && !s.von && (s.w || (v && v.rola === 'cestujuci'))); }
  /** kam ho treba zobudiť: stanica z lístka, inak najbližšia */
  ciel() { const L = this.h.listok(), P = L && L.on && L.P; return P && P.faza === 'cesta' ? P.st : -1; }
  tlacidla(s) { const o = []; if (this.smie(s) && (s.lezi || this.jeNoc)) o.push({ t: 'Zaspať', f: () => this.zaspi() }); if (this.jeNoc && s.lezi) o.push({ t: this.zhas ? 'Rozsvietiť' : 'Zhasnúť', f: () => { this.zhas = !this.zhas; } }); return o; }
  blizko(c) { const st = this.ciel(); return !!c && (st < 0 || c.st === st) && (c.vStanici ? st >= 0 : c.s < PRED); }
  zaspi() {
    const { h } = this, s = h.miesto.stav(); if (!this.smie(s)) return; const c = h.vagon.h.ciel(s.w); if (this.blizko(c)) return h.toast('Teraz sa neoplatí zaspať, stanica je už blízko.');
    this.spi = { od: Date.now(), lezi: s.lezi }; if (h.vagon.rozhovory) h.vagon.rozhovory.koniec(); const v = h.snd.vol; h.snd.set(v * 0.3); h.snd.vol = v; this.el.classList.add('on'); this.t = 1;
  }
  zobud(t) { const q = this.spi; if (!q) return; this.spi = null; const { h } = this; h.snd.set(h.snd.vol); this.el.classList.remove('on'); h.volby.ukaz('spanok', null); h.miesto.t = 1; const m = Math.round((Date.now() - q.od) / 60000); h.toast((t || 'Zobudil si sa.') + (m ? ` Spal si ${min(m)}.` : ''), t ? 'ok' : ''); }
  /** v spánku stačí jedna snímka za sekundu; prvú pol druhej sekundy sa ešte zatvárajú oči */
  bezSnimky() { if (!this.spi) return false; const t = performance.now(); if (Date.now() - this.spi.od < 1500 || t - this.kr > 1000) { this.kr = t; return false; } return true; }
  chrap(vol) {
    const { snd } = this.h, c = snd.c; if (!c || !(vol > 0.003)) return; const t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), a = c.createGain(), o = c.createOscillator(), og = c.createGain();
    s.buffer = snd.buf; s.loop = true; f.type = 'bandpass'; f.frequency.setValueAtTime(190, t); f.frequency.linearRampToValueAtTime(320, t + 1.1); f.Q.value = 1.6; o.type = 'sawtooth'; o.frequency.value = 24 + Math.random() * 8; og.gain.value = 0.5; a.gain.value = 0.5; o.connect(og); og.connect(a.gain); // hrdlo sa chveje
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.7); g.gain.linearRampToValueAtTime(0.0001, t + 1.25); g.gain.linearRampToValueAtTime(vol * 0.25, t + 1.9); g.gain.linearRampToValueAtTime(0.0001, t + 2.8); s.connect(f); f.connect(a); a.connect(g); g.connect(snd.g.jazda); s.start(t, Math.random()); o.start(t); s.stop(t + 2.9); o.stop(t + 2.9);
  }
  /** najbližší spiaci sediaci: vzdialenosť v metroch */
  spiaci() { const V = this.h.vagon, K = V.K; let m = 9; if (!K || !V.W || !V.M || !V.lu) return m; for (const k of V.sediaci()) { const q = V.lu.sedia[k], d = Math.hypot(q.x - K.x, q.z - K.z); if (d < m && k % 3 === 0 && V.spi(k)) m = d; } return m; } // chrápe len každý tretí
  krok(dt) {
    const { h } = this, s = h.miesto.stav(), dnu = !!(s && s.car && !s.von); this.jeNoc = nocVoVlaku(h.hod()); if (!s || !s.lezi) this.zhas = false;
    const p = !dnu || !this.jeNoc ? 1 : this.zhas || this.spi ? 0.1 : 0.45; Vlak.prit = dnu || Math.abs(Vlak.prit - 1) < 0.02 ? Vlak.prit + (p - Vlak.prit) * Math.min(1, dt * 2.5) : 1;
    if ((this.tCh -= dt) < 0) { this.tCh = 4.2 + Math.random() * 0.8; if (dnu && this.jeNoc) { const d = this.spiaci(); if (d < 7) this.chrap(0.6 / (1 + d * 0.6)); } }
    if ((this.t += dt) < 0.3) return; this.t = 0; const q = this.spi; if (!q) return; if (!this.smie(s) || s.lezi !== q.lezi || h.S.havaria) return this.zobud();
    const c = h.vagon.h.ciel(s.w), st = this.ciel(), e = h.esc, n = c && e(c.nazov); if (this.blizko(c)) { const kto = h.hracSpr() ? 'Budík v telefóne' : 'Sprievodca'; return this.zobud(c.vStanici ? `<b>${kto}:</b> Vstávajte, sme v stanici ${n}.` : `<b>${kto}:</b> Vstávajte, o chvíľu sme v stanici ${n}.`); }
    h.volby.ukaz('spanok', { nadpis: 'Spíš', text: `<b>Teraz:</b> Oddychuj, ${st >= 0 ? `${h.hracSpr() ? 'budík' : 'sprievodca'} ťa zobudí pred stanicou ${e(h.meno(st))}` : c ? `${h.hracSpr() ? 'budík' : 'sprievodca'} ťa zobudí pred stanicou ${n}` : 'zobudíš sa sám'}.`, volby: [{ t: 'Zobudiť sa', main: 1, f: () => this.zobud() }] });
  }
}
