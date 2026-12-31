// Psychotest: päť krátkych úloh na pozornosť, pamäť, reakciu, rozhodovanie a sústredené riadenie. Úlohy vyberá a hodnotí server (includes/psychotesty.php).
// Dobrovoľný je vo Výcviku, to isté okno otvára aj vyšetrovňa: psy.otvor({ kde: 'nemocnica', hotovo: (v) => {} }), v = { ok, b, t } alebo null pri zavretí bez dokončenia.
import { navestidlo } from './vycvik.js';
const CASTI = [
  ['poz', 'Pozornosť', (u) => `Uvidíš ${u.poz.p.length} návestidiel. Označ všetky s rovnakou návesťou, akú ti ukážeme. Je ich ${u.poz.n} a máš na to ${u.poz.s} sekúnd. Zlý výber uberá body.`],
  ['pam', 'Pamäť na návesti', (u) => `Návestidlo ukáže za sebou ${u.pam.r.map((r) => r.length).join(' a potom ')} návestí. Zapamätaj si ich poradie a potom ho zopakuj.`],
  ['rea', 'Reakcia na Stoj', () => 'Návestidlo sa bude rozsvecovať. Brzdu stlač čo najrýchlejšie, len keď svieti červené svetlo Stoj. Pri inom svetle nerob nič.'],
  ['roz', 'Rozhodovanie pod časom', (u) => `Dostaneš ${u.roz.q.length} situácií z trate a zo stanice. Na každú máš ${u.roz.s} sekúnd. Vyber najbezpečnejšie riešenie.`],
  ['jaz', 'Rýchlosť a bdelosť', (u) => `${u.jaz.s} sekúnd drž rýchlosť ${u.jaz.v} km/h, trať ju bude meniť. Drž tlačidlo Ťah alebo Brzda. Keď sa rozsvieti Bdelosť, hneď ju potvrď.`],
];
const NAZ = { stoj: 'Stoj', vystraha: 'Výstraha', volno: 'Voľno', r40v: '40 a Výstraha', r60v: '60 a Výstraha', r80v: '80 a Výstraha', r100v: '100 a Výstraha', r40s: '40 a dve žlté', posun: 'Posun dovolený', zakaz: 'Posun zakázaný' };
const V = navigator.vibrate ? (n) => navigator.vibrate(n) : () => {};

export class Psychotesty {
  /** h = { app, hrac = CFG.hrac, esc, posli(url, telo) } */
  constructor(h) {
    this.h = h; this.url = h.hrac ? (h.hrac.kartaUrl || '').replace(/karta(?=$|[?&])/, 'psychotest') : ''; this.b = 0; /* číslo behu: staré časovače po zmene stránky nič neurobia */
    const E = (this.el = document.createElement('div')); E.className = 'mt-vyc mt-psy'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Psychotest');
    E.innerHTML = '<div class="vy-ho"><button type="button" class="vy-me" data-p="zavri">‹ Späť</button><strong>Psychotest</strong></div><div class="mt-card jedna"></div>'; this.K = E.lastElementChild; /* do stránky sa vloží až pri prvom otvorení */
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (b && !b.disabled) this.klik(b.dataset.p, b.dataset.i, b); });
    // klávesy patria testu, aj keď zameranie ušlo mimo okna; hra pod ním ich nedostane
    window.addEventListener('keydown', (e) => { if (E.hidden) return; e.stopImmediatePropagation(); if (e.key === 'Escape') return this.zavri(); if (this.klaves && !(e.target.closest && e.target.closest('.vy-me')) && this.klaves(e, true)) e.preventDefault(); }, true);
    window.addEventListener('keyup', (e) => { if (!E.hidden && this.klaves && this.klaves(e, false)) e.preventDefault(); }, true);
    document.addEventListener('visibilitychange', () => { if (document.hidden && !E.hidden && this.krehke) this.uvod('Úloha sa prerušila, lebo si odišiel z okna. Začni ju znova.'); });
  }
  async otvor(o = {}) {
    if (!this.el.hidden) return; this.o = o; this.v = null; if (!this.el.isConnected) this.h.app.append(this.el); this.el.hidden = false; if (document.pointerLockElement) document.exitPointerLock();
    if (!this.h.hrac) return this.pis('<h2>Psychotest</h2><p>Výsledok sa ukladá na tvoj účet, preto sa najprv prihlás.</p><div class="go"><button type="button" class="main" data-p="zavri">Zavrieť</button></div>');
    this.pis('<h2>Psychotest</h2><p>Načítavam…</p>'); try { const r = await this.api({ akcia: 'stav' }); this.prah = r.prah; this.posl = r.v; this.uvodna(); } catch (e) { this.chyba(e); }
  }
  api(b) { return this.h.posli(this.url, b); }
  zavri() { if (this.el.hidden) return; this.b++; this.klaves = null; this.krehke = false; this.el.hidden = true; this.K.innerHTML = ''; const o = this.o || {}, v = this.v; this.u = null; if (o.hotovo) o.hotovo(v); if (o.zavrete) o.zavrete(); }
  /** nová stránka okna, zruší všetko, čo bežalo na predošlej; vráti funkciu na časovače tejto stránky */
  pis(html, tr = '') {
    const n = ++this.b; this.klaves = null; this.krehke = false; this.K.innerHTML = `<div class="vy-s vy-l ps-s ${tr}">${html}</div>`; this.K.scrollTop = 0; const H = this.K.querySelector('h2'); if (H) { H.tabIndex = -1; H.focus({ preventScroll: true }); }
    return { po: (ms, f) => setTimeout(() => { if (n === this.b) f(); }, ms), snim: (f) => { let p = performance.now(); const k = (t) => { if (n !== this.b) return; f(t, Math.min(0.1, Math.max(0, (t - p) / 1000))); p = t; requestAnimationFrame(k); }; requestAnimationFrame(k); }, plati: () => n === this.b };
  }
  chyba(e) { this.pis(`<h2>Psychotest</h2><p class="vy-ch" role="alert">${this.h.esc(e.message)}</p><div class="go"><button type="button" class="main" data-p="zacni">Začať znova</button><button type="button" data-p="zavri">Zavrieť</button></div>`); }
  uvodna() {
    const v = this.posl; this.pis(`<h2>Psychotest rušňovodiča a výpravcu</h2><p>Päť krátkych úloh, spolu asi 5 minút. Môžeš ho robiť zadarmo a koľkokrát chceš.</p><ol class="ps-zo">${CASTI.map((c) => `<li>${c[1]}</li>`).join('')}</ol>
      <p>Vyhovieš, keď máš v priemere aspoň ${this.prah[0]} bodov zo 100 a v žiadnej úlohe menej než ${this.prah[1]}.${v ? ` Naposledy si mal ${v.b} bodov a ${v.ok ? 'vyhovel si' : 'nevyhovel si'}.` : ''}</p><p class="vy-z">Je to hra, nie skutočné vyšetrenie. Na zdravie sa nepýta a výsledok platí len v My Trains.</p>
      <div class="go"><button type="button" class="main" data-p="zacni">Začať psychotest</button><button type="button" data-p="zdroje">Čo je podľa skutočnosti</button></div>`);
  }
  zdroje() {
    this.pis(`<h2>Čo je podľa skutočnosti</h2><h3>Doložené</h3><p>Ľudia, ktorí zodpovedajú za bezpečnosť na železnici, chodia na psychologické vyšetrenie. Vyhláška 245/2010 Z. z. v prílohe č. 9 žiada overiť pozornosť, krátkodobú pamäť na videné, vnímanie dopravnej situácie, úsudok, rýchlosť a presnosť reakcie, súhru zraku a rúk a odolnosť voči záťaži.</p>
      <h3>Vymyslené pre hru</h3><p>Podoba piatich úloh, časy, počty bodov a hranica úspechu sú náš návrh. Skutočné vyšetrenie robí psychológ, trvá dlhšie a používa odborné metódy. Výsledok z hry o tebe v skutočnosti nič nehovorí.</p><div class="go"><button type="button" class="main" data-p="uvodna">Späť</button></div>`);
  }
  async klik(p, i, b) {
    if (p === 'zavri') return this.zavri(); if (p === 'zdroje') return this.zdroje(); if (p === 'uvodna') return this.uvodna(); if (p === 'spust') return this[CASTI[this.i][0]](); if (p === 'odosli') return this.odosli();
    if (p === 'zacni') { b.disabled = true; const n = this.b; try { const r = await this.api({ akcia: 'zacni', kde: this.o.kde }); if (n !== this.b) return; this.u = r.u; this.odp = {}; this.i = 0; this.v = null; this.uvod(); } catch (e) { if (n === this.b) this.chyba(e); } return; }
    if (this.tuk) this.tuk(p, i, b);
  }
  hlava() { return `<p class="vy-z">Úloha ${this.i + 1} z ${CASTI.length}</p><span class="ps"><u style="width:${100 * (this.i + 1) / CASTI.length}%"></u></span>`; }
  /** pravidlá úlohy pred začiatkom */
  uvod(sprava = '') { const [k, n, t] = CASTI[this.i]; this.pis(`<h2>${n}</h2>${this.hlava()}${sprava ? `<p class="vy-ch" role="alert">${sprava}</p>` : ''}<p class="ps-vel">${t(this.u)}</p>${k === 'poz' ? `<div class="ps-ciel">${navestidlo(this.u.poz.ciel)}<p>Hľadaj túto návesť.</p></div>` : ''}${k === 'rea' ? '<p class="vy-z">Na počítači môžeš stlačiť aj medzerník.</p>' : k === 'jaz' ? '<p class="vy-z">Na počítači: šípka hore ťah, šípka dole brzda, medzerník bdelosť.</p>' : ''}<div class="go"><button type="button" class="main" data-p="spust">Začať úlohu</button></div>`); }
  dalej(v) { this.odp[CASTI[this.i][0]] = v; if (++this.i < CASTI.length) this.uvod(); else this.odosli(); }
  /** ubúdajúci čas nad úlohou; po skončení zavolá f */
  cas(S, s, f) { const U = this.K.querySelector('.ps-cas u'), C = this.K.querySelector('.ps-cas b'), do_ = performance.now() + s * 1000; const tik = () => { const z = Math.max(0, do_ - performance.now()); U.style.width = `${z / s / 10}%`; C.textContent = `${Math.ceil(z / 1000)} s`; if (z > 0) S.po(100, tik); else f(); }; tik(); }

  poz() {
    const u = this.u.poz, A = new Set(), S = this.pis(`<h2>Pozornosť</h2><div class="ps-ho"><div class="ps-ciel">${navestidlo(u.ciel)}<p><b class="ps-pocet">0</b> z ${u.n}</p></div><div class="ps-cas"><span><u></u></span><b></b></div></div><div class="ps-mr">${u.p.map((k, i) => `<button type="button" data-p="nav" data-i="${i}" aria-pressed="false" aria-label="${NAZ[k]}">${navestidlo(k)}</button>`).join('')}</div><div class="go ps-dol"><button type="button" class="main" data-p="mam">Hotovo</button></div>`, 'ps-si');
    const kon = () => this.dalej([...A]); this.tuk = (p, i, b) => { if (p === 'mam') return kon(); i = +i; if (A.has(i)) A.delete(i); else A.add(i); b.setAttribute('aria-pressed', A.has(i)); this.K.querySelector('.ps-pocet').textContent = A.size; }; this.cas(S, u.s, kon);
  }
  pam(kolo = 0, hot = []) {
    const u = this.u.pam, r = u.r[kolo], S = this.pis(`<h2>Pamäť na návesti</h2><p class="vy-z">Rad ${kolo + 1} z ${u.r.length}, pozeraj sa.</p><div class="ps-scena"><div class="ps-nav"></div><p class="ps-stav" aria-live="polite"></p></div>`, 'ps-hra'), N = this.K.querySelector('.ps-nav'), T = this.K.querySelector('.ps-stav'); this.krehke = true; N.innerHTML = navestidlo('tma');
    const ukaz = (i) => { if (i === r.length) return this.zopakuj(kolo, hot); N.innerHTML = navestidlo(r[i]); T.textContent = `${i + 1}. ${NAZ[r[i]]}`; S.po(1500, () => { N.innerHTML = navestidlo('tma'); T.textContent = ''; S.po(350, () => ukaz(i + 1)); }); }; S.po(900, () => ukaz(0));
  }
  zopakuj(kolo, hot) {
    const u = this.u.pam, n = u.r[kolo].length, A = []; this.pis(`<h2>Pamäť na návesti</h2><p class="ps-vel">Ťukaj na návesti v poradí, v akom šli.</p><ol class="ps-rad">${'<li></li>'.repeat(n)}</ol><div class="ps-mr sest">${u.m.map((k) => `<button type="button" data-p="nav" data-i="${k}">${navestidlo(k)}<span>${NAZ[k]}</span></button>`).join('')}</div><div class="go ps-dol"><button type="button" data-p="zmaz" disabled>Zmazať poslednú</button><button type="button" class="main" data-p="mam" disabled>Potvrdiť</button></div>`, 'ps-si');
    const L = [...this.K.querySelectorAll('.ps-rad li')], [Z, M] = this.K.querySelectorAll('.go button');
    this.tuk = (p, k) => { if (p === 'mam') { const h = [...hot, A]; return kolo + 1 < u.r.length ? this.pam(kolo + 1, h) : this.dalej(h); } if (p === 'zmaz') A.pop(); else if (A.length < n) A.push(k); L.forEach((l, i) => { l.innerHTML = A[i] ? navestidlo(A[i]) : ''; l.setAttribute('aria-label', NAZ[A[i]] || 'prázdne'); }); Z.disabled = !A.length; M.disabled = A.length < n; };
  }
  /** tlačidlo reaguje už na dotyk, nie až na jeho pustenie */
  dotyk(b, f) { b.addEventListener('pointerdown', (e) => { e.preventDefault(); f(true, e); }); b.addEventListener('contextmenu', (e) => e.preventDefault()); }
  rea() {
    const u = this.u.rea, A = [], S = this.pis(`<h2>Reakcia na Stoj</h2><div class="ps-scena"><div class="ps-nav"></div><p class="ps-stav" aria-live="off">Priprav sa</p></div><button type="button" class="ps-brzda">BRZDA</button>`, 'ps-hra'), N = this.K.querySelector('.ps-nav'), T = this.K.querySelector('.ps-stav'), B = this.K.querySelector('.ps-brzda'); this.krehke = true; let od = 0;
    const stlac = () => { B.classList.add('dole'); setTimeout(() => B.classList.remove('dole'), 120); if (!od) { T.textContent = 'Priskoro'; return; } const t = Math.round(performance.now() - od), st = u.r[A.length][0] === 'stoj'; od = 0; V(20); A.push(t); T.textContent = st ? `${t} ms` : 'Toto nebol Stoj'; T.className = 'ps-stav ' + (st ? 'ok' : 'zle'); N.innerHTML = navestidlo('tma'); dalsia(); };
    const dalsia = () => { if (A.length === u.r.length) return S.po(700, () => this.dalej(A)); const i = A.length, [k, ms] = u.r[i]; S.po(ms, () => { N.innerHTML = navestidlo(k); T.textContent = ''; requestAnimationFrame(() => { if (S.plati()) od = performance.now(); }); S.po(u.ms, () => { if (A.length !== i) return; od = 0; A.push(null); N.innerHTML = navestidlo('tma'); T.textContent = k === 'stoj' ? 'Zmeškal si Stoj' : ''; T.className = 'ps-stav zle'; dalsia(); }); }); };
    this.dotyk(B, stlac); this.klaves = (e, d) => { if (e.code !== 'Space' && e.key !== 'Enter') return false; if (d && !e.repeat) stlac(); return true; }; dalsia();
  }
  roz(i = 0, A = []) {
    const u = this.u.roz, q = u.q[i], e = this.h.esc, S = this.pis(`<h2>Rozhodovanie</h2><div class="ps-ho"><p class="vy-z">Situácia ${i + 1} z ${u.q.length}</p><div class="ps-cas"><span><u></u></span><b></b></div></div><p class="ps-vel">${e(q.q)}</p><div class="vy-o">${q.m.map((m, j) => `<button type="button" data-p="odp" data-i="${j}"><i>${'ABC'[j]}</i>${e(m)}</button>`).join('')}</div>`, 'ps-hra');
    const kon = (a) => { A.push(a); if (i + 1 < u.q.length) this.roz(i + 1, A); else this.dalej(A); }; this.tuk = (p, j) => kon(+j); this.cas(S, u.s, () => kon(null));
  }
  jaz() {
    const u = this.u.jaz, S = this.pis(`<h2>Rýchlosť a bdelosť</h2><div class="ps-ho"><p class="vy-z">Drž ${u.v} km/h, zelené pole</p><div class="ps-cas"><span><u></u></span><b></b></div></div><div class="ps-rych"><b>${u.v}</b><small>km/h</small></div><div class="ps-pas"><i class="z"></i><i class="r"></i></div><button type="button" class="ps-bdi">BDELOSŤ</button><div class="ps-pak"><button type="button" class="ps-b">BRZDA</button><button type="button" class="ps-t">ŤAH</button></div>`, 'ps-hra'), $ = (s) => this.K.querySelector(s); this.krehke = true;
    const pas = (v) => Math.max(0, Math.min(100, 50 + (v - u.v) * 1.6)), Z = $('.ps-pas .z'), R = $('.ps-pas .r'), C = $('.ps-rych b'), P = $('.ps-pas'), W = $('.ps-bdi'); Z.style.left = `${pas(u.v - u.od)}%`; Z.style.width = `${pas(u.v + u.od) - pas(u.v - u.od)}%`;
    const f1 = Math.random() * 6, f2 = Math.random() * 6, dr = {}, L = Array.from({ length: u.n }, (_, i) => 3 + i * ((u.s - 6) / u.n) + Math.random() * ((u.s - 6) / u.n - u.ms / 1000 - 0.3)); let v = u.v, t = 0, dob = 0, cel = 0, l = 0, f = 0, sv = 0;
    const bdi = () => { V(20); if (sv) { l++; sv = 0; W.classList.remove('svieti'); } else f++; }, drz = (b, k) => { this.dotyk(b, (d, e) => { dr[k] = 1; b.classList.add('dole'); try { b.setPointerCapture(e.pointerId); } catch {} }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, () => { dr[k] = 0; b.classList.remove('dole'); }); };
    this.dotyk(W, bdi); drz($('.ps-b'), 'b'); drz($('.ps-t'), 't');
    this.klaves = (e, d) => { const k = { ArrowUp: 't', KeyW: 't', ArrowDown: 'b', KeyS: 'b' }[e.code]; if (k) { dr[k] = d ? 1 : 0; $(`.ps-${k}`).classList.toggle('dole', d); return true; } if (e.code === 'Space' || e.key === 'Enter') { if (d && !e.repeat) bdi(); return true; } return false; };
    this.cas(S, u.s, () => this.dalej({ p: Math.round(cel ? 100 * dob / cel : 0), l, f }));
    S.snim((_, dt) => { t += dt; const sklon = 5.5 * Math.sin(t * 0.55 + f1) + 3 * Math.sin(t * 1.3 + f2); v = Math.max(0, Math.min(140, v + (Math.min(1, t / 2) * sklon + 11 * ((dr.t || 0) - (dr.b || 0))) * dt)); const ok = Math.abs(v - u.v) <= u.od; if (t > 1) { cel += dt; if (ok) dob += dt; }
      C.textContent = Math.round(v); R.style.left = `${pas(v)}%`; P.classList.toggle('von', !ok); if (sv && t - sv > u.ms / 1000) { sv = 0; W.classList.remove('svieti'); } if (L.length && t >= L[0]) { L.shift(); sv = t; W.classList.add('svieti'); } });
  }
  async odosli() {
    const S = this.pis('<h2>Psychotest</h2><p>Vyhodnocujem…</p>'); let r; try { r = await this.api({ akcia: 'hotovo', o: this.odp }); } catch (e) { return S.plati() && this.pis(`<h2>Psychotest</h2><p class="vy-ch" role="alert">${this.h.esc(e.message)}</p><div class="go"><button type="button" class="main" data-p="odosli">Odoslať znova</button><button type="button" data-p="zacni">Začať od začiatku</button></div>`); }
    if (!S.plati()) return; const v = (this.v = this.posl = r.v), e = this.h.esc, slab = CASTI.filter((c) => r.c[c[0]] < r.prah[1]);
    this.pis(`<h2>${v.ok ? 'Vyhovel si' : 'Nevyhovel si'}</h2><div class="rv-st ${v.ok ? 'ok' : 'zle'}"><b>${v.b} bodov zo 100, treba ${r.prah[0]}</b>${slab.length ? `<p>Aspoň ${r.prah[1]} bodov treba aj v úlohe ${slab.map((c) => c[1]).join(', ')}.</p>` : ''}</div>
      <dl class="ps-vy">${CASTI.map(([k, n]) => `<div><dt>${n}</dt><dd><span class="ps"><u class="${r.c[k] < r.prah[1] ? 'zle' : ''}" style="width:${r.c[k]}%"></u></span><b>${r.c[k]}</b></dd></div>`).join('')}</dl>${r.zle.length ? `<h3>Lepšie rozhodnutia</h3><ul class="vy-t">${r.zle.map(([q, a]) => `<li>${e(q)} <b>${e(a)}.</b></li>`).join('')}</ul>` : ''}
      <p class="vy-z">${v.ok ? 'Výsledok je uložený na tvojom účte.' : 'Psychotest môžeš hneď zopakovať, úlohy budú iné.'} Platí len v hre.</p><div class="go"><button type="button" class="main" data-p="${v.ok ? 'zavri' : 'zacni'}">${v.ok ? 'Hotovo' : 'Skúsiť znova'}</button><button type="button" data-p="${v.ok ? 'zacni' : 'zavri'}">${v.ok ? 'Urobiť znova' : 'Zavrieť'}</button></div>`);
  }
}
