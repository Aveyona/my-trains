// Servisné misie, ktoré vzniknú tým, čo sa stalo na trati: odstránenie nehody a odtiahnutie cudzích vozňov, ktoré zavadzajú.
// Ponúkajú sa vo výbere jazdy (src/vyber.js), na Mape, vysielačkou a na karte po misii. Odmeny určuje server (includes/havarie.php, includes/odtiahni.php).
import { suma } from './misie.js';

/** odmeny za tri práce pri nehode, posledná je za otvorenie trate aj s extra odmenou */
const PRACE = [[250, 80], [250, 80], [2250, 440]];
/** čo sa pri nehode ešte dá zarobiť: [€, XP], k = hotové práce */
export const odmenaNehody = (k = 0) => PRACE.slice(k).reduce((a, q) => [a[0] + q[0], a[1] + q[1]], [0, 0]);
export const voznov = (n) => (n === 1 ? '1 vozeň' : n > 1 && n < 5 ? n + ' vozne' : n + ' vozňov');

export const SERVIS = {
  /** cudzie vozne, ktoré zavadzajú a dajú sa za odmenu odtiahnuť; odm = [€, XP, stanica] */
  odtahy() { return (this.vozne || []).filter((q) => q.odm && !q.odt && q.uid !== this.cfg.id && this.st[q.odm[2]]); },
  ziveNehody() { return (this.hav || []).filter((h) => h.koniec > Date.now() + 60000 && h.x); },
  /** hráč práve robí inú misiu, novú mu neponúkame tlačidlom */
  zaneprazdneny() { return !!((this.cp && !this.cp.hotovo) || this.h.odtah()); },
  /** odtiahnutie ako jazda do zoznamu vo výbere */
  odtahJazdy() {
    return this.odtahy().map((q, i) => ({ v: 1500 + i, id: 'odt' + q.id, nazov: 'Odtiahnutie vozňov', pod: `pri stanici ${this.meno(q.odm[2])}, ${voznov(q.voz.length)}`, zn: 'vozne zavadzajú na trati', z: q.odm[2], ciel: q.odm[2], p: [], trasa: 'V okolí stanice ' + this.meno(q.odm[2]), eur: suma(q.odm[0]), pozn: q.odm[1] + ' XP', post: { id: 'odtah' }, t: `Hráč ${q.meno} tu nechal vozne na koľaji, po ktorej jazdia vlaky. Odtiahni ich na bočnú koľaj.`, tab: [['Vozne', String(q.voz.length)], ['Čas', '25 min'], ['Skúsenosti', q.odm[1] + ' XP']], tl: 'Ísť po vozne', riadky: [['Vlak', 'samotný rušeň, pripravíme ti ho'], ['Odmena', 'za každý tvrdý náraz do vozňov o 15 % menej'], ['Vozne', `ostanú hráčovi ${this.h.esc(q.meno)}, dostane správu, kde stoja`]] }));
  },
  /** prijme misiu na serveri, pripraví rušeň v najbližšej stanici a odovzdá ho navigátoru posunu */
  async odtiahni(b, q) {
    const card = this.vyKarta; b.disabled = true; let r; try { this.pustiVlak(b); r = await this.api({ akcia: 'odtzac', nova: 1, vozne: q.id }); } catch (x) { b.disabled = false; this.h.toast(this.h.esc(x.message), 'bad'); return; }
    const mam = new Set(this.h.rusne().filter((x) => !x.udrzba).map((x) => x.id)); this.vyKarta = card; const ok = await this.vyStart(b, { zac: r.stanica, voz: [], rus: ['742', '736', '731', '721', '710', '720'].find((x) => mam.has(x)), posun: 1, znova: 1 }); if (ok && this.h.S.run && (await this.h.odtiahni(r))) return; this.api({ akcia: 'zrusit', id: r.id }).catch(() => {});
  },
  /** z mapy: hneď k nehode alebo k vozňom */
  zMapy(typ, id, b) {
    let q; if (typ === 'neh') { q = this.nehody().find((n) => n.h.id === id); if (!q) return this.h.toast('K tejto nehode teraz zo žiadnej voľnej stanice nevedie cesta. Skús to o chvíľu.', 'bad'); } else { q = this.odtahy().find((n) => n.id === id); if (!q) return this.h.toast('Tieto vozne už odťahovať netreba.'); }
    this.zavri(false); this.vyKarta = this.h.karta(); return typ === 'neh' ? this.kNehode(b, q) : this.odtiahni(b, q);
  },
  /** riadky do panela mapy; s tlačidlom, keď hráč nerobí inú misiu */
  odtahMapa(e) {
    const z = this.zaneprazdneny(); return (this.vozne || []).filter((q) => q.odt || (q.odm && q.uid !== this.cfg.id)).map((q) => `<div class="mh-ha odt"><b>${q.odt ? 'Vozne na trati' : 'Vozne zavadzajú na trati'}</b><small>${q.odm ? 'pri stanici ' + e(this.meno(q.odm[2])) + ', ' : ''}${voznov(q.voz.length)}, nechal ich tu hráč ${e(q.meno)}${q.odt ? `<br>Odťahuje ich ${q.odt.uid === this.cfg.id ? 'tvoj rušeň' : 'hráč ' + e(q.odt.meno)}.` : ''}</small>${q.odm && !z ? `<button type="button" data-a="odt" data-id="${q.id}">Odtiahnuť, odmena ${suma(q.odm[0])}</button>` : ''}</div>`).join('');
  },
  nehodaTl(h) { return this.zaneprazdneny() || !(h.koniec > Date.now() + 60000) ? '' : `<button type="button" data-a="neh" data-id="${h.id}">Odstrániť nehodu, odmena ${suma(odmenaNehody(h.prace)[0])}</button>`; },
  /** vysielačka: nové vozne na odtiahnutie sa ohlásia raz, hráčovi v rozrobenej misii nie */
  oznamOdtahy() {
    const M = this.odtM || (this.odtM = new Set()), prve = !this.odtUz; this.odtUz = 1; for (const q of this.odtahy()) { if (M.has(q.id)) continue; if (!prve && this.zaneprazdneny()) continue; M.add(q.id); if (!prve && this.h.S.run && !this.h.S.havaria) this.radio('Dispečer údržby', `Pri stanici ${this.meno(q.odm[2])} zavadzajú na trati odstavené vozne. Kto ich odtiahne, dostane ${suma(q.odm[0])}: Hrať online, Servis trate.`); }
  },
  /** karta po misii: servisná práca, ktorá práve čaká */
  servisKarta(K) {
    const go = K.querySelector('.go'), N = this.nehody().slice(0, 1), O = this.odtahy().slice(0, 1); if (!go || (!N.length && !O.length)) return; const e = this.h.esc, D = document.createElement('div'); D.className = 'cps srv';
    D.innerHTML = '<div class="lab">Servis s extra odmenou</div>' + N.map((q) => { const o = odmenaNehody(q.h.prace); return `<button data-sn><b>Odstránenie nehody${q.h.stanica >= 0 ? ' pri stanici ' + e(this.meno(q.h.stanica)) : ''}</b><small>Trať je zavretá, servisný vlak ti pripravíme v stanici ${e(this.meno(q.st))}.</small><small class="odme">do ${suma(o[0])} · do ${o[1]} XP</small></button>`; }).join('') + O.map((q) => `<button data-so><b>Odtiahnutie vozňov pri stanici ${e(this.meno(q.odm[2]))}</b><small>${voznov(q.voz.length)} zavadzia na trati, odtiahni ich na bočnú koľaj.</small><small class="odme">${suma(q.odm[0])} · ${q.odm[1]} XP</small></button>`).join('');
    go.before(D); const a = D.querySelector('[data-sn]'), b = D.querySelector('[data-so]'); if (a) a.onclick = () => { this.vyKarta = K; this.kNehode(a, N[0]); }; if (b) b.onclick = () => { this.vyKarta = K; this.odtiahni(b, O[0]); };
  },
};
