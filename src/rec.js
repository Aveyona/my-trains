// Spoločný rozhovor s postavou v paneli možností (src/volby.js): je vidno, s kým hráč hovorí, čo sám povedal a čo na to postava. Odpovedá sa ťuknutím, myšou alebo číslicou.
// Scenár je obyčajná funkcia: const i = await rec.pytaj('Čo si želáte?', ['Lístok.', 'Nič.']); a potom ďalšia veta podľa i. Keď sa rozhovor zavrie, scenár skončí s hodnotou null.
const KONIEC = Symbol('koniec rozhovoru');

export class Rec {
  /** h = { volby, esc, snd }; kluc = kľúč z PORADIA v src/volby.js */
  constructor(h, kluc) { this.h = h; this.kluc = kluc; this.zle = null; this.cislo = 0; }
  get bezi() { return !!this.kto; }
  /** o = { meno, pod }; scenar(rec) vráti výsledok. Nový rozhovor ukončí starý */
  async zacni(o, scenar) {
    this.zavri(); const c = ++this.cislo; Object.assign(this, { kto: o.meno, pod: o.pod || '', ja: '' });
    const R = { pytaj: (t, V, k) => (c === this.cislo ? this.pytaj(t, V, k) : Promise.reject(KONIEC)), /* počká na server; keď sa rozhovor medzitým zavrie, scenár skončí */ cakaj: async (p) => { const q = await p; if (c !== this.cislo) throw KONIEC; return q; }, povedal: (t) => { if (c === this.cislo) this.ja = t; } };
    try { return await scenar(R); } catch (e) { if (e === KONIEC) return null; throw e; } finally { if (c === this.cislo) this.zavri(); }
  }
  /** t = veta postavy, V = [text] alebo [{ t, main, ticho }] (ticho = nie je to veta, len voľba); k = { opis: 1 = t nehovorí postava, je to oznam, pozn = poznámka pod vetou, kto = hovorí niekto iný než v nadpise }. Vráti poradie voľby */
  pytaj(t, V, k = {}) {
    const e = this.h.esc; return new Promise((ano, nie) => {
      this.zle = nie; const hotovo = (i) => { if (this.zle !== nie) return; const v = V[i]; this.zle = null; this.ja = v.ticho ? '' : v.t || v; ano(i); };
      this.h.volby.ukaz(this.kluc, { rec: 1, nadpis: e(this.kto), pod: e(this.pod), text: `${this.ja ? `<span class="ja"><b>Ty:</b> ${e(this.ja)}<br></span>` : ''}${k.opis ? '' : `<b>${e(k.kto || this.kto)}:</b> `}${e(t)}${k.pozn ? `<small>${e(k.pozn)}</small>` : ''}`, volby: V.map((v, i) => ({ t: e(v.t || v), main: v.main ? 1 : 0, f: () => hotovo(i) })) });
    });
  }
  /** ukončí rozhovor zvonka: hráč odišiel, vlak sa pohol, vypršal čas */
  zavri() { const z = this.zle, b = this.kto; this.zle = null; this.kto = ''; this.cislo++; if (b) this.h.volby.ukaz(this.kluc, null); if (z) z(KONIEC); }
}
