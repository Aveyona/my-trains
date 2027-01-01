// Zápis letov na server (includes/planes-lety.php). Engine volá MYTN_HRA.let('start', u) pri vzlete a MYTN_HRA.let('koniec', u) po lete, opis je v docs/engine.md.
/** odznaky pilota: kľúč zo servera => názov a za čo je */
export const ODZNAKY = { prvy: ['Prvý let', 'Prvé riadne pristátie'], desat: ['Desať pristátí', '10 riadnych pristátí'], sto: ['Skúsený pilot', '100 riadnych pristátí'], hodina: ['Prvá hodina', 'Spolu hodina vo vzduchu'], desath: ['Desať hodín', 'Spolu 10 hodín vo vzduchu'], vytrval: ['Vytrvalec', 'Pol hodiny v jednom lete'], dolet: ['Diaľkový let', '20 km v jednom lete'], vyska: ['Nad oblakmi', '2 000 m nad morom'], miesta: ['Všetky štarty', 'Choč, Lisková, Košice aj Poprad'] };
/** sekundy ako 45 s, 12 min alebo 3 h 5 min */
export const cas = (s) => { const m = Math.floor(s / 60); return s < 60 ? `${Math.round(s)} s` : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };
export const dlzka = (m) => (m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(m < 1e5 ? 1 : 0).replace('.', ',') + ' km');

export class Lety {
  /** h = { url, plus() = čo sa k vzletu a koncu pridá navyše (súťaž), posli(url, telo), toast, zapis(odpoveď) po zapísanom lete, po = o koľko ms sa oznámi, aby bolo vidno aj hlášku o pristátí } */
  constructor(h) { this.h = h; this.z = null; }
  let(co, u) { if (co === 'start') this.start(u); else if (co === 'koniec') return this.koniec(u); }
  start(u) { this.z = this.h.posli(this.h.url, { akcia: 'start', stroj: u.stroj, lo: u.lo, la: u.la, nm: Math.round(u.nm), ...(this.h.plus ? this.h.plus() : {}) }).then((r) => r.k, (e) => { console.error('Vzlet', e); return 0; }); }
  async koniec(u) {
    const z = this.z, { h } = this, pov = (t, c) => setTimeout(() => h.toast(t, c), h.po ?? 4000); this.z = null; if (!z) return; const k = await z; if (!k) return pov('Let sa nezapísal, server neodpovedal pri vzlete.', 'bad');
    try {
      const r = await h.posli(h.url, { akcia: 'koniec', k, lo: u.lo, la: u.la, m: Math.round(u.m), nm: Math.round(u.max), s: Math.round(u.s), pristal: u.pristal ? 1 : 0, naraz: u.naraz ? 1 : 0, ...(u.sk ? { sk: u.sk.join(',') } : {}), ...(h.plus ? h.plus() : {}) }); if (!r.let) return; h.zapis(r); const N = r.nove.map((q) => (ODZNAKY[q] || [q])[0]);
      pov(`Let je zapísaný: ${cas(r.let.s)}, ${dlzka(r.let.m)}, +${r.let.xp} skúseností pilota.${r.vyssie ? ` Máš úroveň ${r.pilot.uroven}!` : ''}${N.length ? ` Nový odznak: ${N.join(', ')}.` : ''}${(r.popl || []).length ? ` Poplatky letiska: ${r.popl.map(([t, e]) => `${String(t).replace(/[&<>]/g, '')} ${e} €`).join(', ')}. S akciami letiska ich neplatíš.` : ''}`, 'ok');
    } catch (e) { pov('Let sa nezapísal: ' + String(e.message).replace(/[&<>]/g, ''), 'bad'); }
  }
}
