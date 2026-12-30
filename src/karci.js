// Pomocník vo vlaku vodiča: Domino v Karčiho misiách a veterinár v misiách fariem (úlohy veterinára sú v src/farmy-misia.js).
// Karčiho misie pre dvoch: Karči vedie elektráreň, Domino robí prácu okolo nej. Misie sú v data/misie-karci.json, stav dvojice stráži server (includes/karci.php).
// Keď Karči zastaví pri úlohe, Dominovi sa otvorí jeho časť práce a vlak naňho chvíľu počká. Sám hráč je Karči a prácu Domina urobí hra.

import { VETERINAR } from './farmy-ulohy.js';

/** úlohy Domina podľa bočnej misie: [čo robiť teraz, tlačidlo, koľkokrát, hotovo] */
export const DOMINO = {
  xkar11: ['Nalož suché polená zo skladu.', 'Naložiť poleno', 6, 'Drevo je naložené.'],
  xkar12: ['Prikladaj do kotla, kým sa generátor neroztočí.', 'Priložiť do kotla', 5, 'Generátor sa točí.'],
  xkar13: ['Zapoj kábel do stanice a zapni svetlo.', ['Zapojiť kábel', 'Zapnúť svetlo'], 2, 'Stanica svieti.'],
  xkar14: ['Vyhoď mokré polená a prilož suché.', ['Vyhodiť mokré', 'Vyhodiť mokré', 'Priložiť suché', 'Priložiť suché'], 4, 'Kotol zase hreje.'],
  xkar15: ['Vymeň vyhorenú poistku.', ['Vybrať starú poistku', 'Vložiť novú poistku', 'Zapnúť istič'], 3, 'Poistka drží.'],
  xkar21: ['Skontroluj po zastavení všetky štyri kolesá.', 'Skontrolovať koleso', 4, 'Kolesá sú v poriadku.'],
  xkar22: ['Obíď elektráreň a pozri, či sú všetky kolesá na koľajniciach.', 'Skontrolovať koleso', 4, 'Všetky kolesá sú na koľaji.'],
  xkar23: ['Odmeraj vodu v pohári a zapíš výsledok.', ['Odmerať vodu', 'Zapísať výsledok'], 2, 'Skúška je zapísaná.'],
  xkar24: ['Očisti kolesá od lístia.', 'Očistiť koleso', 4, 'Kolesá sú čisté.'],
  xkar31: ['Vystúp a hľadaj kyticu pri trati.', ['Pozrieť pod kríky', 'Pozrieť do priekopy', 'Zdvihnúť kyticu'], 3, 'Kytica je na svete.'],
  xkar32: ['Daj klinčekom vodu.', ['Naliať vodu do pohára', 'Vložiť klinčeky'], 2, 'Klinčeky majú vodu.'],
  xkar33: ['Vystúp a odovzdaj Zlatke kyticu.', ['Uhladiť si vlasy', 'Odovzdať kyticu'], 2, 'Zlatka má kyticu.'],
  xkar34: ['Vyber nové klinčeky a poďakuj.', ['Vybrať klinček', 'Vybrať klinček', 'Vybrať klinček', 'Poďakovať'], 4, 'Nová kytica je hotová.'],
  xkar41: ['Pomôž hosťom nastúpiť.', ['Pomôcť babke', 'Pomôcť krstnému', 'Podať tortu'], 3, 'Hostia sú vnútri.'],
  xkar42: ['Prikladaj do kotla, kým generátor nejde naplno.', 'Priložiť do kotla', 6, 'Generátor ide naplno.'],
  xkar43: ['Natiahni kábel k hostincu a zapni svetlo.', ['Rozvinúť kábel', 'Zapojiť do hostinca', 'Zapnúť svetlo'], 3, 'Hostinec svieti.'],
  xkar44: ['Pomôž harmonikárovi nastúpiť a osuš harmoniku.', ['Podať ruku', 'Osušiť harmoniku'], 2, 'Harmonikár je vnútri.'],
};
const CAKA = 60; // s, po ktorých prácu za Domina dokončí Fero
const ROLA = { domino: { D: DOMINO, n: 'Domino', caka: 'Karči stojí a čaká na teba.' }, veterinar: { D: VETERINAR, n: 'Veterinár', caka: 'Vlak stojí a čaká na teba.' } };

export class Karci {
  /** h = { S, spol, udal, volby, snd, toast, farma() → FarmaMisia } */
  constructor(h) { this.h = h; this.t = 0; this.n = 0; this.k = ''; }
  get d() { const d = this.h.spol.d; return d && ROLA[d.rola] ? d : null; }
  async posli(b) { if (this.ide) return; this.ide = 1; try { await this.h.spol.volaj(b); } finally { this.ide = 0; } }
  /** úloha misie, pri ktorej vlak práve stojí a pomocník ju ešte neurobil: jej poradie alebo -1; veterinár môže mať aj úlohu pred odchodom, tá je prvá */
  teraz() { const d = this.d, { udal } = this.h, u = udal.u, K = udal.h.kroky(), vet = d && d.rola === 'veterinar', F = vet && this.h.farma(); if (vet && d.vediem && F.predVet) return d.kar & 1 || !this.h.spol.druhy() ? -1 : 0; if (!d || !d.vediem || !u || u.faza !== 'stoji' || !u.kr || !ROLA[d.rola].D[u.k] || !K || !this.h.spol.druhy()) return -1; const n = K.L.indexOf(u.kr), i = n < 0 ? -1 : n + (vet ? F.posunUloh : 0); return i >= 0 && !(d.kar >> i & 1) ? i : -1; }
  /** má vlak ešte počkať na Domina? */
  caka() { return this.teraz() >= 0 && this.cas < CAKA; }
  krok(dt) {
    if ((this.t += dt) < 0.4) return; const T = this.t; this.t = 0; const d = this.d, { volby, snd, toast, spol } = this.h; if (!d) { if (volby.je('karci')) volby.ukaz('karci', null); this.k = ''; return; }
    if (d.vediem) { const i = this.teraz(), k = i < 0 ? '' : i + (this.h.udal.u ? this.h.udal.u.k : ''); if (k !== this.k) { this.k = k; this.cas = 0; } if (i >= 0) { this.cas += T; if (!(d.karc > i)) this.posli({ akcia: 'karstoj', i }); } if (volby.je('karci')) volby.ukaz('karci', null); return; }
    let i = 0; while (d.kar >> i & 1) i++; const key = i < d.karc ? d.kark[i] : '', R = ROLA[d.rola], D = R.D[key], k = D ? key + i : ''; if (k !== this.k) { this.k = k; this.n = 0; if (D) snd.radio(0.6); }
    if (!D) { if (volby.je('karci')) volby.ukaz('karci', null); return; }
    const [t, tl, n, ok] = D, f = () => { if (this.ide || this.k !== k || this.n >= n) return; this.n++; snd.beep(880, 0.06); if (this.n >= n) this.posli({ akcia: 'karkrok', i }).then(() => { const e = this.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${ok}</b>`); } else this.n = 0; }); this.t = 1; this.krok(0); };
    volby.ukaz('karci', { nadpis: R.n, pod: `${Math.min(this.n, n)} z ${n}`, text: `<b>Teraz:</b> ${t} ${R.caka}`, volby: this.n < n ? [{ t: Array.isArray(tl) ? tl[this.n] : tl, main: 1, f }] : [] });
  }
}
/** má hráč Karčiho misie v ponuke? (server ich posiela až po kúpe podielu) */
export const maKarciho = (misie) => !!(misie && (misie.hlavne || []).some((m) => /^hkarci\d$/.test(m.id)));
