// Karta „Farmy a priemysel“ v okne Môj biznis. Farmy, zlaté bane a priemyselné podniky sú tu len v zozname, kupujú sa na mape (src/biznis.js). Obilné silá: kúpa skutočných obilných síl, zásoba, zárobok z odvezených vlakov a predaj. Čísla počíta a kúpu overuje server (includes/sypky.php).
import { suma } from './misie.js';
import { zivyHtml } from './podiely.js';
import { halyT } from './rdepa.js';
import { ktoMa, majiteliaHtml } from './majitelia.js';
import { coHtml, vozbaHtml, trebaHtml, cislaVlak, vozbaSila, kratko } from './biznis-opis.js';
import OBRYS from './sypky-obrys.json';

const X = (lo) => (lo - 16.7) * 100, Y = (la) => (49.7 - la) * 151, vlakov = (n) => `${n} ${n === 1 ? 'vlak' : n > 1 && n < 5 ? 'vlaky' : 'vlakov'}`;
const TVAR = 'M' + OBRYS.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('L') + 'Z', cas = (s) => { const m = Math.max(1, Math.round(s / 60)); return m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`; };
const kedy = (t) => new Date(t * 1000).toLocaleString('sk', { day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' });

/** čo vlaky do podniku vozia a čo z neho odvážajú */
export const tovar = (p) => p.el ? 'Zarába za vlaky s elektrickým rušňom' : p.servis ? 'Zarába za servisné vlaky' : [p.dnu.length && 'dováža sa ' + p.dnu.join(', '), p.von.length && 'odváža sa ' + p.von.join(', ')].filter(Boolean).join('; ').replace(/^./, (z) => z.toUpperCase());

export class Sypky {
  /** h ako v podiely.js; adresa(k) = adresa rozhrania, chod(karta, miesto) prejde na mapu; zmena() = tabule v krajine sa majú načítať znova */
  constructor(h) { this.h = h; this.st = ''; }
  async otvor(B) {
    this.B = B; B.innerHTML = '<p>Načítavam silá…</p>';
    try { this.N = {}; const ine = async (k, p) => { try { return (this.N[k] = await this.h.posli(this.h.adresa(k), { akcia: 'stav' }))[p] || []; } catch { return null; } }; /* výpadok fariem alebo baní silá nezastaví */ [this.R, this.F, this.Z, this.I, this.K, this.L, this.T, this.W, this.H, this.U, this.V] = await Promise.all([this.h.posli(this.h.url, { akcia: 'stav' }), ine('farmy', 'farmy'), ine('bane', 'bane'), ine('priemysel', 'p'), ine('kupele', 'p'), ine('letiska', 'p'), ine('stadiony', 'p'), ine('kupaliska', 'p'), ine('rdepa', 'p'), ine('urad', 'p'), ine('psychiatria', 'p')]); if (this.B === B) this.kresli(); } catch (e) { B.innerHTML = `<p class="zle">${this.h.esc(e.message)}</p>`; }
  }
  moje(st) { return this.R.ja.find((j) => j.st === st); }
  teraz() {
    const { ja, nast: N } = this.R; if (!ja.length) return N.zap ? 'Vyber si silo na mapke alebo v zozname a kúp ho.' : 'Kupovanie síl je teraz vypnuté.';
    return ja.some((j) => j.z) ? 'Obilie čaká na odvoz. Odvezieš ho sám alebo ho odvezie iný hráč, zaplatené dostaneš vždy.' : `Silá sú prázdne, ďalšie obilie pribudne o ${cas(Math.min(...ja.map((j) => j.dalsi)))}.`;
  }
  kresli() {
    const { esc } = this.h, { ja, sila, ciele, nast: N } = this.R, druh = (s) => (this.moje(s.st) ? 'mo' : 'vo'), stav = (s) => esc((this.moje(s.st) ? 'Tvoje' : 'Na predaj') + ktoMa(s.v));
    this.B.innerHTML = `<p class="md-t"><b>Teraz:</b> ${this.teraz()}</p>${ja.map((j) => this.karta(j)).join('')}
      ${zivyHtml(N.nasob, 'Keď náklad odvezie iný hráč, dostaneš viac. Za vlastnú jazdu ostáva základ. Pri automatických vlakoch sa odmena nezvyšuje.')}
      <h2 class="sy-n">Poľnohospodárstvo</h2><h3>Obilné silá</h3><svg class="sy-m" viewBox="-6 -6 602 314" role="img" aria-label="Mapka Slovenska so silami">
        <path d="${TVAR}"/>${sila.map((s) => `<g class="${druh(s)}${s.st === this.st ? ' on' : ''}" data-st="${esc(s.st)}" transform="translate(${X(s.lo).toFixed(1)} ${Y(s.la).toFixed(1)})"><circle r="16" fill="transparent"/><circle r="${s.st === this.st ? 9 : 6.5}"/></g>`).join('')}</svg>
      <p class="sy-l"><span class="vo">Na predaj</span><span class="mo">Tvoje</span></p>
      <div class="ps-z sy-z"><ul>${sila.map((s) => `<li><button type="button" data-a="silo" data-v="${esc(s.st)}" aria-expanded="${s.st === this.st}"><b>${esc(s.st)}</b><span>${stav(s)}</span><small>${this.moje(s.st) ? `V sile ${vlakov(s.z)}` : suma(N.cena)}</small></button>${s.st === this.st ? this.kupa(s) : ''}</li>`).join('')}</ul></div>
      <details class="sy-ako"><summary>Ako silo zarába</summary><ul class="sy-a"><li>Za každý vlak obilia, ktorý z neho odvezie iný hráč, dostaneš ${suma(N.vlak * N.nasob / 100)}, za svoju jazdu ${suma(N.vlak)}. Zaplatené je, až keď vlak dôjde do cieľa a vyloží sa.</li><li>To isté silo si môže kúpiť viac hráčov, každý za plnú cenu. Každý má vlastnú zásobu aj zárobok. Jeden vlak zaplatí všetkým majiteľom, ktorým v sile čaká obilie.</li><li>Tvoja zásoba je najviac ${vlakov(N.zasoba)} obilia. Ďalší pribudne každých ${N.dopln} h, takže za deň zarobíš najviac ${suma(Math.floor(24 / N.dopln) * N.vlak * N.nasob / 100)}.</li><li>${N.jazdec ? `Rušňovodič dostane za takú jazdu o ${N.jazdec} % viac, aj keď vezie zo svojho sila.` : 'Obilie môžeš odviezť aj sám.'}</li><li>Obilie sa vozí do staníc ${ciele.map(esc).join(', ')}.</li><li>Automatické vlaky zo síl zatiaľ nevozia.</li></ul></details>
      <h3>Farmy</h3>${this.zoznam('farma', this.F, (f) => [f.n, `Stanica ${f.st}`, f.ja ? (f.zach ? `Tvoja, +${suma(f.prijem)} za deň` : 'Tvoja, čaká na záchranu') : suma(f.cena), f.ja, `Tri misie, po záchrane ${suma(f.prijem)} za deň${ktoMa(f.v)}`])}
      <h2 class="sy-n">Priemysel</h2><h3>Priemyselné podniky</h3>${this.zoznam('priemysel', this.I && [...this.I].sort((a, b) => !!b.ja - !!a.ja || a.cena - b.cena), (p) => [p.n, tovar(p), p.ja ? `Tvoj, zarobil ${suma(p.zar)}` : suma(p.cena) + ((p.v || []).length ? `, už ho ${p.v.length === 1 ? 'má 1 hráč' : p.v.length < 5 ? `majú ${p.v.length} hráči` : `má ${p.v.length} hráčov`}` : ''), p.ja, `${p.co || ''} ${kratko(this.N.priemysel, p.vlak, (this.N.priemysel.nasob || 100) / 100)}${ktoMa(p.v)}.`])}
      ${(this.K || []).length ? `<h3>Kúpele</h3>${this.zoznam('kupele', this.K, (k) => [k.n, `Stanica ${k.st}`, k.ja ? `Tvoje, zarobili ${suma(k.zar)}` : suma(k.cena), k.ja, `Vlak s vodou ${suma(this.N.kupele.voda)}, vlak s hosťami ${suma(this.N.kupele.hostia)}${ktoMa(k.v)}`])}` : ''}<h3>Zlaté bane</h3>${this.zoznam('bana', this.Z, (b) => [b.n, `Stanica ${b.st}`, (b.ja ? 'Tvoja' : suma(b.cena)) + ktoMa(b.v), b.ja, kratko(this.N.bane, b.vlak, N.nasob / 100)])}
      <h2 class="sy-n">Letiská</h2>${this.zoznam('letisko', this.L, (p) => p.dot ? [p.n, 'Nezarába, dostaneš rogalo a tri misie', p.ja ? (p.zatv ? 'Tvoje, zatvorené' : 'Tvoje') : suma(p.cena), p.ja, `Každý deň stojí ${suma(p.dot)}${ktoMa(p.v)}`] : [p.n, 'Zisk zo skutočných príletov a odletov', p.ja ? `Tvoje, zarobilo ${suma(p.zar)}` : p.caka ? 'Predaj sa pripravuje' : suma(p.cena), p.ja, `V bežný deň zarobí ${suma(p.bezny)}${ktoMa(p.v)}`])}
      <h2 class="sy-n">Futbalové štadióny</h2>${this.zoznam('stadion', this.T && this.T.filter((p) => p.ja || !p.mimo), (p) => [`${p.n}, ${p.m}`, 'Zisk za domáce zápasy, stávky pre majiteľov', p.ja ? `Tvoj, zarobil ${suma(p.zar)}` : suma(p.cena), p.ja, `Domáci ligový zápas ${suma(p.liga)}, prípravný ${suma(p.pri)}${ktoMa(p.v)}`])}
      <h2 class="sy-n">Kúpaliská</h2>${this.zoznam('kupalisko', this.W, (p) => [p.n, `Zisk zo vstupného a z vlakov do stanice ${p.st}`, p.ja ? `Tvoje, zarobilo ${suma(p.zar)}` : suma(p.cena), p.ja, `V bežný deň zarobí ${suma(p.bezny)}${ktoMa(p.v)}`])}
      <h2 class="sy-n">Rušňové depá</h2>${this.zoznam('rdepo', this.H, (p) => [p.n, `Štart jazdy z haly, ${halyT(p)}`, p.ja ? 'Tvoje' : suma(p.cena), p.ja, `Depo nezarába${ktoMa(p.v)}`])}
      <h2 class="sy-n">Vyšetrovňa rušňovodičov</h2>${this.zoznam('psych', this.V, (p) => [p.n, 'Zarába denne a z poplatkov', p.ja ? `Tvoja, zarobil si ${suma(p.zar)}` : p.v.length ? 'Obsadená' : suma(p.cena), p.ja, `Môže ju mať len jeden hráč${ktoMa(p.v)}`])}
      <h2 class="sy-n">Dopravný úrad</h2>${this.zoznam('urad', this.U, (p) => [p.n, 'Majiteľ pracuje ako policajt', p.ja ? `Tvoj, zarobil si ${suma(p.zar)}` : suma(p.cena), p.ja, `Policajné auto, kontroly a päť misií${ktoMa(p.v)}`])}`;
  }
  /** farmy, podniky a bane: riadok otvorí miesto na mape, kde sú podrobnosti a kúpa */
  zoznam(k, L, f) {
    const { esc } = this.h; if (!L) return '<p>Teraz sa nenačítali, skús to o chvíľu znova.</p>'; if (!L.length) return '<p>Teraz nie sú v ponuke.</p>';
    return `<div class="ps-z sy-z"><ul>${L.map((q) => { const [n, kde, t, ja, viac] = f(q); return `<li><button type="button" data-a="symapa" data-v="${k}|${esc(q.id)}"${ja ? ' class="mo"' : ''}><b>${esc(n)}</b><span>${esc(kde)}</span><small>${esc(t)}</small>${viac ? `<i class="sy-o">${esc(viac)}</i>` : ''}</button></li>`; }).join('')}</ul></div>`;
  }
  karta(j) {
    const { esc } = this.h, N = this.R.nast;
    return `<section class="sy-k"><h3>Silo ${esc(j.st)}</h3><dl class="ps-d"><div><dt>V sile je</dt><dd>${vlakov(j.z)} z ${N.zasoba}</dd></div><div><dt>Ďalší pribudne</dt><dd>${j.dalsi ? 'o ' + cas(j.dalsi) : 'silo je plné'}</dd></div><div><dt>Zarobilo spolu</dt><dd>${suma(j.zar)}</dd></div></dl>
      ${j.j.length ? `<h4>Kto obilie odviezol</h4><ul class="sy-j">${j.j.map(([m, t, e]) => `<li><b>${esc(m)}</b><span>${kedy(t)}</span><em>${suma(e)}</em></li>`).join('')}</ul>` : `<p>Zatiaľ odtiaľto obilie nikto neodviezol. Skús to sám: v ponuke Hrať začni v stanici ${esc(j.st)} s vozňami na obilie.</p>`}
      <div class="ps-k"><button type="button" data-a="predajs" data-v="${esc(j.st)}">Predať silo za ${suma(j.vykup)}</button></div></section>`;
  }
  kupa(s) {
    const { esc } = this.h, N = this.R.nast, chyba = N.cena - this.h.penaze(); if (this.moje(s.st)) return '<div class="sy-d"><p>Toto silo je tvoje, údaje máš hore.</p></div>'; const V = s.v || [], maj = majiteliaHtml(V, esc) + (V.length && N.jazdec && s.z ? `<p>Keď odtiaľto odvezieš obilie už teraz, dostaneš k odmene o ${N.jazdec} % viac.</p>` : '');
    if (!N.zap) return `<div class="sy-d">${maj}<p>Kupovanie síl je teraz vypnuté.</p></div>`;
    return `<div class="sy-d">${coHtml('Skladuje obilie z okolitých polí. Vlaky ho vozia do mlynov, sladovní a závodov na spracovanie obilia.', esc)}${cislaVlak({ cena: N.cena, vlak: N.vlak }, N, (N.nasob || 100) / 100)}${vozbaHtml(vozbaSila(s.st, this.R.ciele || []), esc)}${maj}${trebaHtml(N.cena, this.h.penaze(), 'Síl môžeš mať, koľko chceš.')}<p>${esc(s.n)} pri trati. Tvoje meno pribudne na tabuľu na sile a uvidia ju všetci hráči. Pri predaji sa vráti ${N.vykup} % ceny.</p><div class="ps-k"><button type="button" class="main" data-a="kups" data-v="${esc(s.st)}"${chyba > 0 ? ' disabled' : ''}>Kúpiť silo za ${suma(N.cena)}</button></div>${chyba > 0 ? `<p class="zle">Chýba ti ${suma(chyba)}.</p>` : ''}</div>`;
  }
  /** vráti true, keď tlačidlo patrí sýpkam */
  klik(a, v) {
    if (a === 'symapa') { const [k, id] = v.split('|'); this.h.chod('ma', { k, id }); } else if (a === 'silo') this.vyber(this.st === v ? '' : v, v); else if (a === 'kups') this.posli({ akcia: 'kup', st: v, cena: this.R.nast.cena }, `Silo ${v} je tvoje. Obilie v ňom už čaká na odvoz.`);
    else if (a === 'predajs') { const e = this.moje(v).vykup; this.posli({ akcia: 'predaj', st: v, cena: e }, `Silo je predané, na účet prišlo ${suma(e)}.`); } else return false; return true;
  }
  vyber(st, naspat) { this.st = st; this.h.hlas(''); this.kresli(); const e = [...this.B.querySelectorAll('[data-a=silo]')].find((q) => q.dataset.v === (naspat || st)); if (e) { e.focus(); e.scrollIntoView({ block: 'nearest' }); } }
  mapka(e) { const g = e.target.closest('.sy-m [data-st]'); if (g) this.vyber(g.dataset.st); }
  async posli(b, ok) {
    if (this.caka) return; const kup = b.akcia === 'kup'; if (!(await this.h.potvrd({ co: kup ? 'kúpiť' : 'predať', n: `Silo ${b.st}`, eur: kup ? -b.cena : b.cena }))) return; this.caka = 1; this.B.classList.add('caka'); try { this.R = await this.h.posli(this.h.url, b); this.st = ''; this.h.prisla(this.R); this.kresli(); this.h.hlas(ok); this.h.hore(); this.h.zmena(); }
    catch (e) { this.h.hlas(e.message, 1); this.h.hore(); try { this.R = await this.h.posli(this.h.url, { akcia: 'stav' }); this.kresli(); } catch { /* ostane starý stav */ } } finally { this.caka = 0; this.B.classList.remove('caka'); }
  }
  vstup() { return false; }
}
