// Preukaz rušňovodiča: stav trestov, žiadosť o vrátenie preukazu alebo zrušenie zákazu a správy od správcu. Pravidlá a údaje má server (includes/rusnovodici.php).
// Stav príde v profile hráča: tresty = { b, s, zk: { do, dovod } zákaz online, pp: { do | n, z, s } priepustka, vy: { do } výnimka, pr: treba preskúšanie vo výcviku, ps: treba povolenie vyšetrovne, zi: žiadosť čaká, sp: neprečítané správy }.
import { suma } from './misie.js';
const doKedy = (t) => { const d = new Date(t); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
const jazd = (n) => (n === 1 ? '1 jazda' : n < 5 ? n + ' jazdy' : n + ' jázd');
const NAZOV = { odomkni: 'Preukaz', schval: 'Žiadosť', zamietni: 'Žiadosť', ziadost: 'Žiadosť', priepustka: 'Priepustka', priepkoniec: 'Priepustka', vynimka: 'Výnimka', vynkoniec: 'Výnimka', body: 'Trestné body', zakaz: 'Zákaz', zakkoniec: 'Zákaz', varovanie: 'Varovanie', pokuta: 'Pokuta', odmena: 'Peniaze na účet', nehoda: 'Nehoda', preskusanie: 'Preskúšanie', uplatok: 'Úplatok', uvitanie: 'Na uvítanie', majetok: 'Moje impérium', vysetrenie: 'Vyšetrovňa' };
const PENIAZE = { odmena: 1, uvitanie: 1, majetok: 1, vysetrenie: 1 }; // správy, ktoré majú vlastné okno; majetok sú zásahy správcu do stavieb
const NA_PR = '<p><button type="button" class="main" data-pr>Ísť na preskúšanie</button></p>';
const NA_PS = '<p><button type="button" class="main" data-psych>Otvoriť vyšetrovňu</button></p>';
const KAM = [['depo', 'Depo'], ['n_vycvik', 'Výcvik'], ['mdepo', 'Moje impérium']]; // kde sa dajú peniaze minúť: data-m tlačidla v hlavnom menu

/** platný zákaz jazdy online z profilu alebo null */
export const zakazOnline = (p) => { const z = p && p.tresty && p.tresty.zk; return z && z.do > Date.now() ? z : null; };
/** vety o zákaze, priepustke a výnimke a tlačidlo okna; vkladá ich trestyHtml() v src/misie.js do profilu hráča */
export function preukazHtml(p, e) {
  const t = (p && p.tresty) || {}, z = zakazOnline(p), v = [], n = t.sp || 0;
  if (z) v.push(`<small class="tb">Jazdu online máš zakázanú do ${doKedy(z.do)}. Dôvod: ${e(z.dovod)}.</small>`);
  if (t.pp) v.push(`<small>Priepustka: ${t.pp.do ? 'platí do ' + doKedy(t.pp.do) : 'ostáva ' + jazd(t.pp.n)}. Dovtedy môžeš viesť všetky vlaky.</small>`);
  if (t.vy) v.push(`<small>Výnimka${t.vy.do ? ' platí do ' + doKedy(t.vy.do) : ' bez konca'}, preukaz ti hra nepozastaví.</small>`);
  if (t.pr) v.push(`<small class="tb">${t.s > Date.now() ? 'Preukaz dostaneš späť až po preskúšaní vo Výcviku, urobiť ho môžeš hneď.' : 'Preukaz ti vrátia po preskúšaní vo Výcviku. Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.'}</small><button type="button" class="rv-tl" data-vycvik="x">Ísť na preskúšanie</button>`);
  if (t.ps) v.push('<small class="tb">Na jazdu online potrebuješ povolenie vyšetrovne v Pezinku. Voľná jazda ti ostáva.</small><button type="button" class="rv-tl" data-psych>Ísť na vyšetrenie</button>');
  if (!z && !(t.s > Date.now()) && !t.pr && !t.ps && !t.pp && !n) return v.join('');
  return v.join('') + `<button type="button" class="rv-tl" data-rv>${n ? (n === 1 ? 'Nová správa od správy dráhy' : 'Nové správy od správy dráhy: ' + n) : t.zi ? 'Žiadosť čaká na odpoveď' : z ? 'Požiadať o zrušenie zákazu' : 'Požiadať o vrátenie preukazu'}</button>`;
}

export class Rusnovodic {
  /** h = { app, hrac = CFG.hrac, esc, toast(text, trieda), posli(url, telo), profil(p) → uloží a prekreslí profil, jazdi() → práve vedie vlak, vyhod() → ukončí jazdu online pri zákaze, vycvik() → otvorí preskúšanie } */
  constructor(h) {
    this.h = h; this.sp = 0; if (!h.hrac) return; this.url = (h.hrac.kartaUrl || '').replace(/karta(?=$|[?&])/, 'rusnovodic');
    const E = (this.el = document.createElement('div')); E.className = 'mt-menu mt-karta mt-rv'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Preukaz rušňovodiča'); E.innerHTML = '<div class="mt-card"></div>'; h.app.append(E); this.K = E.firstChild;
    E.addEventListener('click', (e) => { if (e.target.closest('[data-pr]')) { this.zavri(); return this.h.vycvik(); } const k = e.target.closest('[data-kam]'); if (k) { this.zavri(); const b = h.app.querySelector(`nav [data-m="${k.dataset.kam}"]`); if (b) b.click(); return; } if (e.target === E || e.target.closest('[data-x]')) this.zavri(); }); E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.zavri(); });
    E.addEventListener('submit', (e) => { e.preventDefault(); this.poziadaj(); }); h.app.addEventListener('click', (e) => { if (e.target.closest('[data-psych]')) this.zavri(); if (e.target.closest('[data-rv]')) { e.stopPropagation(); this.otvor(); } }, true);
    const t = this.tresty; this.sp = t.sp || 0; if (this.sp) setTimeout(() => this.ohlas(), 1500);
  }
  get tresty() { return (this.h.hrac.profil && this.h.hrac.profil.tresty) || {}; }
  /** zákaz jazdy online alebo null */
  get zakaz() { return this.h.hrac ? zakazOnline(this.h.hrac.profil) : null; }
  /** pred výberom jazdy online a riadením premávky: true = zákaz platí a hráčovi sa ukázalo okno */
  stoj() { if (!this.zakaz) return false; this.otvor(); return true; }
  async ohlas() {
    if (!this.h.jazdi()) { this.otvor(); return; } let s = null; try { s = (await this.api({ akcia: 'stav' })).spravy.find((q) => q.kto !== 'ja' && q.co !== 'nehoda'); } catch (e) { /* ostane všeobecný oznam */ }
    if (s && PENIAZE[s.co]) this.h.toast(`<b>${this.h.esc(s.text)}</b>${s.dovod ? ' ' + this.h.esc(s.dovod) : ''}`); else this.h.toast('<b>Máš správu od správy dráhy.</b> Prečítaš si ju v menu po jazde.');
  }
  /** odpoveď pravidelnej synchronizácie: rv = { sp, zk } */
  async sync(rv) {
    if (!rv || !this.h.hrac) return; const nove = rv.sp > this.sp, zk = rv.zk > Date.now() && !this.zakaz; this.sp = rv.sp; if (!nove && !zk) return;
    try { await this.api({ akcia: 'stav' }); } catch (e) { this.sp = 0; return; } /* skúsi sa pri ďalšej synchronizácii */
    if (this.zakaz) { if (this.h.vyhod) this.h.vyhod(); this.ohlas(); } else if (nove) this.ohlas();
  }
  /** posun: tvrdý náraz do vozňov alebo zarážadla. u = úloha posunu; vráti odpoveď servera, keď je to zavinená nehoda, inak null */
  async posun(u, kmh) { if (!this.h.hrac || !u || !u.id || u.nehoda || kmh < 7) return null; try { const r = await this.api({ akcia: 'posunnehoda', id: u.id, kmh: Math.round(kmh) }); if (!r.vinny) return null; u.nehoda = 1; this.sp = this.tresty.sp || 0; return r; } catch (e) { return null; } }
  async api(b) { const r = await this.h.posli(this.url, b); if (r.profil) { this.h.hrac.profil = r.profil; this.h.profil(r.profil); } return r; }
  async otvor() {
    this.el.hidden = false; this.K.innerHTML = '<h2>Preukaz rušňovodiča</h2><p>Načítavam…</p><div class="go"><button type="button" data-x>Zavrieť</button></div>';
    try { this.d = await this.api({ akcia: 'stav' }); } catch (e) { this.K.innerHTML = `<h2>Preukaz rušňovodiča</h2><p>${this.h.esc(e.message)}</p><div class="go"><button type="button" data-x>Zavrieť</button></div>`; return; }
    const S = this.d.spravy, n = this.tresty.sp || 0; this.nove = new Set(S.filter((q) => q.kto !== 'ja' && q.co !== 'nehoda').slice(0, n).map((q) => q.id)); this.kresli();
    if (n) try { await this.api({ akcia: 'videl', id: S.length ? S[0].id : 0 }); this.sp = this.tresty.sp || 0; } catch (e) { /* správy ostanú neprečítané */ }
  }
  async poziadaj() {
    const T = this.K.querySelector('textarea'), B = this.K.querySelector('form button'), C = this.K.querySelector('.rv-ch'), text = T.value.trim(); C.textContent = ''; if (text.length < 10) { C.textContent = 'Napíš aspoň jednou vetou, prečo žiadaš.'; T.focus(); return; }
    B.disabled = true; try { this.d = await this.api({ akcia: 'ziadost', text }); this.kresli(); } catch (e) { C.textContent = e.message; B.disabled = false; }
  }
  kresli() {
    const e = this.h.esc, t = this.tresty, z = this.zakaz, q = this.d.ziadost, poz = t.s > Date.now() ? t.s : 0, stoji = z || poz || t.pr || t.ps || (t.pp && t.pp.s > Date.now()), caka = q && q.stav === 'caka';
    const stav = z ? `<div class="rv-st zle"><b>Zákaz jazdy online do ${doKedy(z.do)}</b><p>Dôvod: ${e(z.dovod)}.</p><p>Voľná jazda bez pripojenia ti ostáva.</p></div>` : poz ? `<div class="rv-st zle"><b>Preukaz pozastavený do ${doKedy(poz)}</b><p>${t.ps ? 'Viesť vlak online môžeš až s povolením vyšetrovne v Pezinku.' : 'Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.'}${t.pr ? ' Späť ho dostaneš až po preskúšaní vo Výcviku.' : ''}</p>${t.pr ? NA_PR : ''}${t.ps ? NA_PS : ''}</div>` : t.pr ? `<div class="rv-st zle"><b>Preukaz čaká na preskúšanie</b><p>Pozastavenie sa skončilo. Vo Výcviku urob písomný test a ústnu skúšku a preukaz máš späť.</p>${NA_PR}</div>` : t.ps ? `<div class="rv-st zle"><b>Čakáš na povolenie vyšetrovne</b><p>Kým ho nemáš, nemôžeš viesť vlak online.</p>${NA_PS}</div>` : t.pp ? `<div class="rv-st ok"><b>Priepustka ${t.pp.do ? 'do ' + doKedy(t.pp.do) : 'na jazdy, ostáva ' + t.pp.n + ' z ' + t.pp.z}</b><p>Môžeš viesť všetky vlaky. Ďalšia zavinená nehoda ju zruší.</p></div>` : `<div class="rv-st ok"><b>Preukaz je platný</b>${t.vy ? '<p>Máš výnimku' + (t.vy.do ? ' do ' + doKedy(t.vy.do) : '') + ', hra ti ho nepozastaví.</p>' : ''}</div>`;
    const zi = caka ? `<h3>Tvoja žiadosť</h3><div class="rv-st"><b>Čaká na odpoveď</b><p>${e(q.text)}</p></div>` : (q && q.stav !== 'koniec' ? `<h3>Tvoja žiadosť</h3><div class="rv-st ${q.stav === 'ano' ? 'ok' : 'zle'}"><b>${q.stav === 'ano' ? 'Schválená' : 'Zamietnutá'}</b>${q.odp ? `<p>${e(q.odp)}</p>` : ''}</div>` : '') + (z || poz || t.pr || t.ps ? `<form><h3>${z ? 'Požiadať o zrušenie zákazu' : 'Požiadať o vrátenie preukazu'}</h3><textarea maxlength="500" rows="3" aria-label="Dôvod žiadosti" placeholder="Čo sa stalo a prečo ti ho máme vrátiť?"></textarea><p class="rv-ch" role="alert"></p><button class="main">Poslať žiadosť</button></form>` : '');
    const S = this.d.spravy, P = S.filter((r) => this.nove.has(r.id) && PENIAZE[r.co]), len = P.length && P.length === this.nove.size; this.K.innerHTML = `<h2>${len ? (P.every((r) => r.co === 'vysetrenie') ? 'Vyšetrovňa' : P.some((r) => PENIAZE[r.co] && r.co !== 'majetok' && r.co !== 'vysetrenie') ? 'Peniaze na účet' : 'Moje impérium') : 'Preukaz rušňovodiča'}</h2>${P.map((r) => `<div class="rv-st${r.co === 'majetok' || r.co === 'vysetrenie' ? '' : ' ok'}"><b>${e(r.text)}</b>${r.dovod ? `<p>${e(r.dovod)}</p>` : ''}</div>`).join('')}${P.some((r) => r.co === 'vysetrenie') ? NA_PS : ''}${len ? P.every((r) => r.co === 'vysetrenie') ? '' : `<p>Na účte máš ${suma(this.h.hrac.profil.peniaze)}. Minúť ich môžeš v depe na vozidlá a opravy, na výcviku alebo v časti Moje impérium na vlastné depo.</p>` : `${stav}<p>Trestné body: ${t.b || 0} z 12</p>${stoji || q ? zi : ''}<div data-pok></div>`}${!len && S.length ? `<h3>Správy a história</h3><ul>${S.map((r) => `<li class="${this.nove.has(r.id) ? 'nova' : ''}"><b>${NAZOV[r.co] || 'Správa'}</b><small>${doKedy(r.cas)}${this.nove.has(r.id) ? ', nová' : ''}</small><p>${e(r.text)}</p>${r.dovod ? `<p class="rv-d">${r.kto === 'ja' ? 'Napísal si' : r.co === 'zakaz' ? 'Dôvod' : 'Odkaz'}: ${e(r.dovod)}</p>` : ''}</li>`).join('')}</ul>` : ''}<div class="go">${len ? KAM.map(([k, n]) => `<button type="button" data-kam="${k}">${n}</button>`).join('') : ''}<button type="button" data-x>Zavrieť</button></div>`; this.K.scrollTop = 0; const T = this.K.querySelector('textarea') || this.K.querySelector('[data-x]'); T.focus({ preventScroll: true });
    const P0 = this.K.querySelector('[data-pok]'); if (P0 && this.h.pokuty) this.h.pokuty(P0);
  }
  zavri() { this.el.hidden = true; }
}
