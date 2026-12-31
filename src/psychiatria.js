// Vyšetrovňa rušňovodičov v Pezinku: karta v Mojom biznise a okno, v ktorom si rušňovodič vybaví vyšetrenie a majiteľ dá kontrolné otázky a povolenie.
// Pravidlá, otázky, lehoty aj výsledok má server (includes/psychiatria.php). Psychotest robí src/psychotesty.js cez h.psy().
import { coHtml, cislaHtml, navrat } from './biznis-opis.js';
import { suma } from './misie.js';

const kedy = (t) => { const d = new Date(t), dnes = new Date().toDateString() === d.toDateString(); return `${dnes ? 'dnes' : `${d.getDate()}. ${d.getMonth() + 1}.`} o ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
const OPIS = 'Pracovisko v areáli nemocnice pri Pezinku, kde rušňovodiči robia psychotesty. Kto ho vlastní, dáva im kontrolné otázky a povolenie jazdiť.';
const testHtml = (t) => (t ? `<p>Psychotest: <b>${t.ok ? 'zvládnutý' : 'nezvládnutý'}</b>, ${t.b} bodov zo 100.</p>` : '');

/** karta budovy; p = budova, N = stav zo servera, zar = môj zárobok, kupa = tlačidlo kúpy a čo na ňu treba */
export function psychHtml(p, N, esc, zar, kupa) {
  const cudzi = !p.ja && p.v.length, n = N.maj ? N.maj.caka.length : 0;
  const hore = p.ja ? `<p><b>Budova je tvoja.</b> ${n ? `Na teba čaká ${n} ${n === 1 ? 'vyšetrenie' : n < 5 ? 'vyšetrenia' : 'vyšetrení'}.` : 'Teraz na teba nikto nečaká.'}</p><button type="button" class="main" data-psych>Otvoriť vyšetrovňu</button>` : cudzi ? `<p><b>Budova je obsadená.</b> Majiteľ je ${esc(p.v[0][0])}. Kúpiť sa dá, až keď ju predá.</p>` : '';
  return `${hore}${coHtml(OPIS, esc)}${cislaHtml([p.ja ? ['Doteraz si zarobil', suma(p.zar)] : ['Cena', suma(p.cena)], ['Zárobok za deň', suma(N.den), 'aj keď nehráš'], ['Povinné vyšetrenie', suma(N.epov), 'platí ho rušňovodič'], ['Dobrovoľné vyšetrenie', suma(N.edob)], p.ja && navrat(zar)])}${cudzi ? '' : kupa}
    ${p.ja ? '' : '<button type="button" data-psych>Ísť na vyšetrenie</button>'}
    <p>Vyšetrovňu vlastní vždy len jeden hráč. Pri predaji sa vráti ${N.vykup} % ceny a budova je hneď voľná. Kto ${N.dni} dní nehrá, tomu sa predá sama a peniaze dostane na účet.</p>
    <p>Povinne sem ide len rušňovodič, ktorý prišiel o preukaz za 12 trestných bodov. Dobrovoľne môže prísť ktokoľvek a kedykoľvek.</p>`;
}

export class Vysetrovna {
  /** h = { app, hrac, esc, posli(url, telo), profil(p), psy() → { otvor({ kde, hotovo }) } alebo null, zmena() → majiteľovi sa zmenili čísla } */
  constructor(h) {
    this.h = h; if (!h.hrac) return; this.url = (h.hrac.kartaUrl || '').replace(/karta(?=$|[?&])/, 'psychiatria'); this.Q = new Set();
    const E = (this.el = document.createElement('div')); E.className = 'mt-menu mt-karta mt-rv mt-psych'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Vyšetrovňa rušňovodičov'); E.innerHTML = '<div class="mt-card" tabindex="-1"></div>'; h.app.append(E); this.K = E.firstChild;
    E.addEventListener('click', (e) => { if (e.target === E || e.target.closest('[data-x]')) return this.zavri(); const b = e.target.closest('[data-p]'); if (b) this.klik(b.dataset.p, +b.dataset.id || 0); });
    E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.zavri(); });
    E.addEventListener('submit', (e) => { e.preventDefault(); this.odosli(e.target); });
    E.addEventListener('change', (e) => { if (e.target.name !== 'q') return; const f = e.target.form, n = f.querySelectorAll('[name=q]:checked').length; f.querySelector('button.main').disabled = n !== 3; f.querySelectorAll('[name=q]:not(:checked)').forEach((i) => { i.disabled = n >= 3; }); });
    h.app.addEventListener('click', (e) => { if (e.target.closest('[data-rv]')) this.el.hidden = true; if (e.target.closest('[data-psych]')) { e.stopPropagation(); this.otvor(); } }, true);
  }
  async api(b) { const r = await this.h.posli(this.url, b); if (r.profil) { this.h.hrac.profil = r.profil; this.h.profil(r.profil); } return r; }
  hlavicka() { return '<h2>Vyšetrovňa rušňovodičov</h2>'; }
  async otvor() {
    this.predtym = document.activeElement; this.el.hidden = false; this.K.innerHTML = `${this.hlavicka()}<p>Načítavam…</p><div class="go"><button type="button" data-x>Zavrieť</button></div>`; this.K.focus();
    try { this.D = await this.api({ akcia: 'stav' }); this.kresli(); } catch (e) { this.K.innerHTML = `${this.hlavicka()}<p>${this.h.esc(e.message)}</p><div class="go"><button type="button" data-x>Zavrieť</button></div>`; }
  }
  zavri() { this.el.hidden = true; if (this.zmenene && this.h.zmena) this.h.zmena(); this.zmenene = 0; if (this.predtym && this.predtym.isConnected) this.predtym.focus(); }
  async posli(b, veta = '') {
    if (this.caka) return; this.caka = 1; this.K.querySelectorAll('button').forEach((q) => { q.disabled = true; });
    let t = veta, z = 0; try { this.D = await this.api(b); this.zmenene = 1; } catch (e) { t = e.message; z = 1; try { this.D = await this.api({ akcia: 'stav' }); } catch { /* ostane starý stav */ } }
    this.caka = 0; this.kresli(t, z);
  }
  klik(a, id) {
    if (a === 'test') { const P = this.h.psy(); if (!P) return this.kresli('Psychotesty sa ešte pripravujú.', 1); this.el.hidden = true; P.otvor({ kde: 'nemocnica', hotovo: () => this.otvor() }); return; }
    if (a === 'obnov') return this.posli({ akcia: 'stav' });
    if (a === 'povol') return this.posli({ akcia: 'povol', id }, 'Povolenie je vydané. Rušňovodič môže jazdiť.');
    if (a === 'zamietni') return this.posli({ akcia: 'zamietni', id }, 'Vyšetrenie sa o hodinu zopakuje a rozhodne psychotest.');
    if (a === 'nahodne') { const f = this.K.querySelector(`form[data-id="${id}"]`), I = [...f.querySelectorAll('[name=q]')]; I.forEach((i) => { i.checked = false; i.disabled = false; }); I.sort(() => Math.random() - 0.5).slice(0, 3).forEach((i) => { i.checked = true; }); f.querySelector('[name=q]:checked').dispatchEvent(new Event('change', { bubbles: true })); return; }
    this.posli({ akcia: a, id });
  }
  odosli(f) {
    const id = +f.dataset.id, a = f.dataset.f;
    if (a === 'otazky') return this.posli({ akcia: a, id, q: [...f.querySelectorAll('[name=q]:checked')].map((i) => +i.value) }, 'Otázky sú poslané.');
    if (a === 'odpovede') { const o = [0, 1, 2].map((i) => { const x = f.querySelector(`[name=o${i}]:checked`); return x ? +x.value : -1; }); if (o.includes(-1)) { f.querySelector('.rv-ch').textContent = 'Odpovedz na všetky tri otázky.'; return; } return this.posli({ akcia: a, id, o }, 'Odpovede sú odoslané.'); }
    if (a === 'pozvi') this.posli({ akcia: a, komu: +f.komu.value }, 'Pozvánka je poslaná.');
  }
  otazkyHtml(q) { const e = this.h.esc; return q ? `<ol class="ps-q">${q.map((x) => `<li><b>${e(x.q)}</b>${x.v === undefined ? '' : `<p>${e(x.o[x.v])} <em>${x.ok ? 'Správne' : 'Nesprávne'}</em></p>`}</li>`).join('')}</ol>` : ''; }
  /** moje vyšetrenie: vždy jedna veta, čo treba spraviť teraz, a pod ňou tlačidlo */
  mojeHtml() {
    const { D } = this, e = this.h.esc, m = D.moje, maj = D.p[0].v.length > 0 && !D.p[0].ja, t = D.teraz, test = (x) => `<button type="button" class="main" data-p="test">${x}</button>`;
    if (!m) {
      const s = D.stare[0], vysl = s ? `<div class="rv-st ok"><b>Si spôsobilý jazdiť</b><p>${s.kto === 'majitel' ? 'Povolenie dal majiteľ vyšetrovne' : 'Rozhodol psychotest'} ${kedy(s.koniec)}.</p>${testHtml(s.test)}${this.otazkyHtml(s.q)}</div>` : '';
      const pozv = D.pozv ? `<div class="rv-st"><b>Máš pozvánku na dobrovoľné vyšetrenie</b><p>Môžeš ju odmietnuť, nič sa nestane.</p><div class="go"><button type="button" class="main" data-p="prijmi" data-id="${D.pozv}"${D.psy ? '' : ' disabled'}>Prijať</button><button type="button" data-p="odmietni" data-id="${D.pozv}">Odmietnuť</button></div></div>` : '';
      return `${vysl}${pozv}${pozv ? '' : `<div class="rv-st"><b>Dobrovoľné vyšetrenie</b><p>${D.psy ? `Preukaz ním neriskuješ a zopakovať ho môžeš, koľkokrát chceš.${maj ? ` Po odovzdaní testu zaplatíš majiteľovi ${suma(D.edob)}. Keď toľko nemáš, je zadarmo.` : ' Teraz je zadarmo.'}` : 'Psychotesty sa ešte pripravujú.'}</p>${D.psy ? '<button type="button" class="main" data-p="objednaj">Začať vyšetrenie</button>' : ''}</div>`}`;
    }
    const zrus = m.pov || !['test', 'opak'].includes(m.stav) ? '' : `<button type="button" data-p="zrus" data-id="${m.id}">Zrušiť vyšetrenie</button>`, vod = m.pov ? `<p>Prišiel si o preukaz za 12 trestných bodov. Kým nemáš povolenie, nemôžeš viesť vlak online. Voľná jazda a všetko ostatné ti ostáva.</p>` : '<p>Dobrovoľné vyšetrenie, preukaz ním neriskuješ.</p>';
    let k = 1, H = '';
    if (m.stav === 'test') H = `<b>Teraz urob psychotest</b><p>Skúša pozornosť, reakciu a pravidlá jazdy.${maj ? ` Po ňom zaplatíš ${suma(m.pov ? D.epov : D.edob)}. Keď toľko nemáš, je zadarmo.` : ' Rozhodne len on, vyšetrenie je zadarmo.'}</p>${test('Začať psychotest')}`;
    else if (m.stav === 'vyber') { k = 2; H = `<b>Čakáš na kontrolné otázky</b><p>Majiteľ vyšetrovne ti vyberie tri. Keď sa neozve do ${kedy(m.lehota)}, rozhodne tvoj test.</p>${testHtml(m.test)}`; } else if (m.stav === 'otazky') { k = 2; H = `<form data-f="odpovede" data-id="${m.id}"><b>Odpovedz na tri otázky</b>${m.q.map((q, i) => `<fieldset><legend>${e(q.q)}</legend>${q.o.map((o, j) => `<label><input type="radio" name="o${i}" value="${j}"> ${e(o)}</label>`).join('')}</fieldset>`).join('')}<p class="rv-ch" role="alert"></p><button class="main">Odoslať odpovede</button></form>`; } else if (m.stav === 'rozhod') { k = 3; H = `<b>Čakáš na povolenie</b><p>Majiteľ vyšetrovne rozhodne do ${kedy(m.lehota)}, potom rozhodne tvoj test.</p>${testHtml(m.test)}${this.otazkyHtml(m.q)}`; } else H = m.od > t ? `<b>Test zopakuješ ${kedy(m.od)}</b><p>Rozhodne už len on, majiteľ ťa druhýkrát odmietnuť nemôže. Nič neplatíš.</p>${testHtml(m.test)}` : `<b>Zopakuj psychotest</b><p>Keď ho zvládneš, povolenie dostaneš hneď. Skúšať to môžeš, koľkokrát chceš, a nič neplatíš.</p>${testHtml(m.test)}${test('Zopakovať psychotest')}`;
    const K = m.stav === 'opak' || !maj ? '' : `<ol class="ps-k">${['Psychotest', 'Kontrolné otázky', 'Povolenie'].map((n, i) => `<li${i + 1 === k ? ' aria-current="step"' : i + 1 < k ? ' class="ok"' : ''}>${n}</li>`).join('')}</ol>`;
    return `${K}<div class="rv-st${m.pov ? ' zle' : ''}">${H}${zrus}</div>${vod}${m.pov ? '<p>Nesúhlasíš? <button type="button" class="ps-o" data-rv>Napíš správcovi</button>, môže vyšetrenie zrušiť.</p>' : ''}`;
  }
  majHtml() {
    const { D } = this, e = this.h.esc, M = D.maj; if (!M) return '';
    const V = M.caka.map((v) => { const vys = `<b>${e(v.meno)}</b><small>${v.pov ? 'povinné' : 'dobrovoľné'} vyšetrenie, rozhodni do ${kedy(v.lehota)}</small>${testHtml(v.test)}`;
      if (v.stav === 'vyber') return `<li class="rv-st">${vys}<form data-f="otazky" data-id="${v.id}"><p>Vyber tri kontrolné otázky:</p>${M.ot.map((q) => `<label><input type="checkbox" name="q" value="${q[0]}"> ${e(q[1])}</label>`).join('')}<div class="go"><button class="main" disabled>Poslať otázky</button><button type="button" data-p="nahodne" data-id="${v.id}">Vybrať náhodne</button></div></form></li>`;
      if (v.stav === 'otazky') return `<li class="rv-st">${vys}${this.otazkyHtml(v.q)}<p>Čaká sa na jeho odpovede.</p></li>`;
      return `<li class="rv-st">${vys}${this.otazkyHtml(v.q)}<div class="go"><button type="button" class="main" data-p="povol" data-id="${v.id}">Dať povolenie</button>${v.smie ? `<button type="button" data-p="zamietni" data-id="${v.id}">Zopakovať vyšetrenie</button>` : ''}</div>${v.smie ? '' : '<p>Test aj otázky zvládol, odmietnuť ho nemôžeš.</p>'}</li>`; }).join('');
    const S = M.stare.length ? `<details><summary>Vydané povolenia za 30 dní (${M.stare.length})</summary><ul>${M.stare.map((v) => `<li><b>${e(v.meno)}</b><small>${kedy(v.koniec)}, test ${v.test.b} bodov</small></li>`).join('')}</ul></details>` : '';
    return `<h3>Čakajú na teba</h3>${V ? `<ul class="ps-v">${V}</ul>` : '<p>Teraz nikto. Keď niekto príde, dostaneš správu.</p>'}<h3>Pozvať na dobrovoľné vyšetrenie</h3>${M.hraci.length ? `<form data-f="pozvi"><label>Hráč<select name="komu">${M.hraci.map((q) => `<option value="${q[0]}">${e(q[1])}</option>`).join('')}</select></label><button class="main">Poslať pozvánku</button></form><p>Pozvaný môže odmietnuť. Toho istého hráča pozveš najviac raz za týždeň.</p>` : '<p>Za posledný týždeň nehral nikto, koho by sa dalo pozvať.</p>'}${S}`;
  }
  kresli(t = '', z = 0) {
    const D = this.D; if (!D) return; const maj = !!D.maj;
    this.K.innerHTML = `${this.hlavicka()}<p class="ps-h${z ? ' zle' : ''}" role="status">${this.h.esc(t)}</p>${maj ? `${this.majHtml()}${D.moje || D.pozv ? `<h3>Tvoje vyšetrenie</h3>${this.mojeHtml()}` : ''}` : this.mojeHtml()}<p class="ps-m">Je to len hra: na skutočné zdravie sa nepýta a nikoho neposudzuje. Výsledok vidíš ty, majiteľ vyšetrovne a správca, po 30 dňoch sa zmaže.</p><div class="go"><button type="button" data-p="obnov">Obnoviť</button><button type="button" data-x>Zavrieť</button></div>`;
    this.K.scrollTop = 0;
  }
}
