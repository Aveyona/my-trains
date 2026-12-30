// Hlas cez vysielačku: kto drží tlačidlo, toho počujú vlaky do 15 km. V okolí hovorí vždy len jeden. Server hlas iba prepošle, nič neukladá ani nezapisuje.
// Lístok na 5 minút podpisuje web (includes/vysielacka.php), kto má zákaz, ho nedostane.
import crypto from 'node:crypto';
export const DOSAH = 15000, NAJ = 31000, TICHO = 2000, RAMCOV = 25, RAMEC = 300;

export class Hlas {
  /** W = množina spojení s w.h.id, w.x, w.y; ide(id) = hráč práve jazdí, dis(id) = riadi premávku */
  constructor(kluc, W, ide, dis = () => false, cas = Date.now) { Object.assign(this, { kluc, W, ide, dis, cas }); this.V = new Map(); }
  listok(t, id) { const m = /^(\d{1,12})\.(\d{10})\.([a-f0-9]{64})$/.exec(String(t || '')); if (!m || this.kluc.length < 31 || +m[1] !== id || +m[2] * 1000 < this.cas()) return 0; const o = crypto.createHmac('sha256', this.kluc).update('hlas.' + m[1] + '.' + m[2]).digest(); return crypto.timingSafeEqual(o, Buffer.from(m[3], 'hex')) ? +m[2] * 1000 : 0; }
  smie(w) { return w.readyState === 1 && w.h && w.h.plati > this.cas() && w.hl && w.hl.id === w.h.id && w.hl.plati > this.cas(); }
  /** výpravca hovorí z miesta, ktoré má na pulte otvorené (stanica alebo vybraný vlak), rušňovodič zo svojho vlaku */
  kde(w) { return (w.hl && w.hl.m && this.dis(w.h.id) && w.hl.m) || w; }
  blizko(p, q) { const a = this.kde(p), b = this.kde(q); return !!(a.x && b.x) && Math.hypot((a.x - b.x) * 73200, (a.y - b.y) * 111200) <= DOSAH; }
  /** vráti true, keď správa patrila hlasu */
  sprava(w, d) {
    if (d.k === 'hlas') { this.skonci(w); const p = d.on ? this.listok(d.t, w.h.id) : 0, m = Array.isArray(d.m) && d.m[0] > 16 && d.m[0] < 23 && d.m[1] > 47 && d.m[1] < 50 ? { x: +d.m[0], y: +d.m[1] } : null; w.hl = p ? { id: w.h.id, plati: p, m, S: new Set((Array.isArray(d.S) ? d.S : []).slice(0, 200).filter(Number.isInteger)) } : null; w.send(p ? '{"k":"hlas","ok":1}' : '{"k":"hlas","ok":0}'); return true; } if (d.k !== 'vys') return false; if (!d.on) { this.skonci(w); return true; }
    this.uprac(); if (!this.smie(w) || !(this.ide(w.h.id) || this.dis(w.h.id))) { w.send('{"k":"obsad","i":0}'); return true; } if (this.V.has(w)) return true; const P = [...this.W].filter((q) => q !== w && this.smie(q) && this.blizko(w, q));
    for (const [v, q] of this.V) if (this.blizko(w, v) || P.some((x) => q.P.has(x))) { w.send(JSON.stringify({ k: 'obsad', i: v.h.id })); return true; } // ani spoločný poslucháč nesmie počuť dvoch naraz
    const L = new Set(P.filter((q) => !q.hl.S.has(w.h.id))), t = this.cas(); this.V.set(w, { P: L, id: w.h.id, od: t, t, s: 0, n: 0 }); const z = JSON.stringify({ k: 'hovori', i: w.h.id, on: 1 }); for (const q of L) q.send(z); w.send('{"k":"vys"}'); return true;
  }
  ramec(w, b) { const q = this.V.get(w), t = this.cas(); if (!q || b.length < 4 || b.length > RAMEC) return; if (t - q.s >= 1000) { q.s = t; q.n = 0; } if (++q.n > RAMCOV) return; if (t - q.od > NAJ || !this.smie(w)) { this.skonci(w); return w.readyState === 1 && w.send('{"k":"obsad","i":0}'); } q.t = t; const o = Buffer.allocUnsafe(4 + b.length); o.writeUInt32LE(q.id, 0); b.copy(o, 4); for (const p of q.P) if (this.smie(p) && p.bufferedAmount < 16000) p.send(o, { compress: false }); }
  skonci(w) { const q = this.V.get(w); if (!q) return; this.V.delete(w); const z = JSON.stringify({ k: 'hovori', i: q.id, on: 0 }); for (const p of q.P) if (p.readyState === 1) p.send(z); }
  uprac() { const t = this.cas(); for (const [w, q] of this.V) if (w.readyState !== 1 || t - q.t > TICHO || t - q.od > NAJ) this.skonci(w); }
}
