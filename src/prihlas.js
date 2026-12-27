// Prihlásenie a registrácia v hre. Formulár spracuje doplnok My Users (tie isté kontroly ako na webe), okno číta jeho odpoveď
// na pozadí: chybu ukáže, po prihlásení sa hra načíta znova už s účtom. cfg = CFG.ucet z includes/ucet.php.
const G = '<svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
const F = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path d="M15.1 12.9l.4-2.8h-2.7V8.3c0-.8.4-1.5 1.6-1.5h1.2V4.4s-1.1-.2-2.2-.2c-2.2 0-3.7 1.4-3.7 3.9v2h-2.5v2.8h2.5V20h3.1v-7.1h2.3z" fill="#fff"/></svg>';
const M = '<svg width="18" height="18" viewBox="0 0 23 23" aria-hidden="true"><path fill="#F25022" d="M1 1h10v10H1z"/><path fill="#7FBA00" d="M12 1h10v10H12z"/><path fill="#00A4EF" d="M1 12h10v10H1z"/><path fill="#FFB900" d="M12 12h10v10H12z"/></svg>';
const KL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="8" cy="8" r="4"/><path d="M10.8 10.8 20 20M16 16l2-2M18.5 18.5l2-2"/></svg>';
const skript = {}, nacitaj = (u) => skript[u] || (skript[u] = new Promise((a, b) => { const s = document.createElement('script'); s.src = u; s.async = true; s.onload = a; s.onerror = () => { delete skript[u]; b(new Error('Spojenie zlyhalo. Skús to znova.')); }; document.head.append(s); }));
/** neviditeľná reCAPTCHA v3, pri chybe prázdny kód (rozhodne server) */
const robot = (k, akcia) => nacitaj('https://www.google.com/recaptcha/api.js?render=' + encodeURIComponent(k)).then(() => new Promise((a) => window.grecaptcha.ready(a))).then(() => window.grecaptcha.execute(k, { action: akcia })).catch(() => '');

export class Prihlas {
  constructor(app, cfg, esc) {
    this.c = cfg; this.esc = esc; this.v = {}; this.karta = 'in';
    const E = (this.el = document.createElement('div')); E.className = 'mt-uc'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-modal', 'true'); E.setAttribute('aria-label', 'Prihlásenie do hry My Trains'); app.append(E);
    // písanie do polí ani klikanie v okne nesmie ovládať hru
    E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.zavri(); else if (e.key === 'Tab') this.tab(e); });
    for (const t of ['keyup', 'keypress', 'pointerdown', 'mousedown', 'touchstart', 'wheel']) E.addEventListener(t, (e) => e.stopPropagation(), { passive: true });
    E.addEventListener('click', (e) => { e.stopPropagation(); const t = e.target.closest('[data-k]'); if (e.target === E || e.target.closest('[data-x]')) return this.zavri(); if (t) { e.preventDefault(); this.zapamataj(); this.karta = t.dataset.k; this.sprava = null; this.kresli(); } else if (e.target.closest('[data-kluc]')) this.kluc(); else if (e.target.closest('[data-heslom]')) { this.zapamataj(); this.heslom = !this.heslom; this.kresli(); } });
    E.addEventListener('submit', (e) => { e.preventDefault(); const f = e.target; if (f.dataset.a === 'register' && this.klucom()) this.klucReg(f); else this.posli(f); });
  }
  klucom() { return !!(this.c.kluc && window.PublicKeyCredential && !this.heslom); }
  otvor(k = 'in', sprava = null) { this.pred = document.activeElement; this.karta = k; this.sprava = sprava; if (document.pointerLockElement) document.exitPointerLock(); this.el.hidden = false; this.kresli(); if (this.c.kluc) nacitaj2(this.c.kluc).catch(() => {}); }
  zavri() { this.el.hidden = true; if (this.pred && this.pred.isConnected) this.pred.focus(); }
  tab(e) { const L = [...this.el.querySelectorAll('a[href],button:not([disabled]),input:not([type=hidden])')].filter((q) => q.offsetParent); if (!L.length) return; const p = L[0], z = L[L.length - 1]; if (e.shiftKey && document.activeElement === p) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); p.focus(); } }
  zapamataj() { const f = this.el.querySelector('form'); if (f) { const d = new FormData(f); for (const k of ['mu_email', 'mu_name']) if (d.get(k)) this.v[k] = d.get(k); } }
  kresli() {
    const { c, esc, karta: k } = this, reg = k === 'reg', e = esc(this.v.mu_email || ''), s = this.sprava, kl = this.klucom();
    const hl = s ? `<p class="${s.ok ? 'dob' : 'zle'}" role="${s.ok ? 'status' : 'alert'}">${esc(s.t)}${s.znova ? ' <button type="button" data-k="znova">Poslať potvrdenie znova</button>' : ''}</p>` : '';
    const od = (u, t) => (u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : t);
    const soc = [[c.google, G, 'Google'], [c.facebook, F, 'Facebook'], [c.microsoft, M, 'Microsoft']].filter((q) => q[0]);
    const mail = `<label>E-mail<input type="email" name="mu_email" required autocomplete="${reg ? 'email' : c.kluc && k === 'in' ? 'username webauthn' : 'email'}" value="${e}"></label>`;
    let t;
    if (k === 'poslane') t = `<h2>Skontroluj si e-mail</h2><p>${esc(this.text)}</p><p>Po kliknutí na odkaz sa vrátiš rovno do hry, už prihlásený.</p><div class="ra"><button type="button" class="hl" data-k="in">Späť na prihlásenie</button><button type="button" data-k="znova">Poslať znova</button></div>`;
    else if (k === 'heslo') t = `<h2>Zabudnuté heslo</h2><p>Na tvoj e-mail pošleme odkaz, cez ktorý si nastavíš nové heslo.</p>${hl}<form data-a="lost" novalidate>${mail}<button class="hl">Poslať odkaz</button></form><p class="pr"><button type="button" class="od" data-k="in">Späť na prihlásenie</button></p>`;
    else if (k === 'znova') t = `<h2>Potvrdenie účtu</h2><p>Pošleme ti nový odkaz na potvrdenie. Platí 24 hodín.</p>${hl}<form data-a="resend" novalidate>${mail}<button class="hl">Poslať odkaz</button></form><p class="pr"><button type="button" class="od" data-k="in">Späť na prihlásenie</button></p>`;
    else t = `${c.reg ? `<div class="ta" role="tablist"><button type="button" role="tab" data-k="in" aria-selected="${!reg}">Prihlásiť sa</button><button type="button" role="tab" data-k="reg" aria-selected="${reg}">Vytvoriť účet</button></div>` : '<h2>Prihlásenie</h2>'}${hl}
      ${soc.length ? `<div class="so n${soc.length}">${soc.map(([u, i, n]) => `<a href="${esc(u)}" aria-label="Pokračovať cez ${n}">${i}<span>${n}</span></a>`).join('')}</div>` : ''}
      ${!reg && c.kluc && window.PublicKeyCredential ? `<button type="button" class="kl" data-kluc>${KL}Prístupovým kľúčom</button>` : ''}
      ${c.mail ? `${soc.length || c.kluc ? '<div class="al"><span>alebo e-mailom</span></div>' : ''}<form data-a="${reg ? 'register' : 'login'}" novalidate><input class="nu" type="text" name="mu_website" tabindex="-1" autocomplete="off" aria-hidden="true">
        ${reg ? `<label>Meno, ktoré uvidia hráči<input type="text" name="mu_name" maxlength="40" autocomplete="name" value="${esc(this.v.mu_name || '')}"></label>` : ''}${mail}
        ${reg && kl ? '' : `<label>Heslo${reg ? '<small>aspoň 8 znakov</small>' : '<button type="button" class="od" data-k="heslo">Zabudnuté heslo?</button>'}<input type="password" name="mu_pass" required autocomplete="${reg ? 'new-password' : 'current-password'}"></label>`}
        ${reg ? `<label class="za"><input type="checkbox" name="mu_terms" value="1"><span>Súhlasím s ${od(c.podmienky, 'podmienkami používania')} a so ${od(c.sukromie, 'spracovaním osobných údajov')}. (povinné)</span></label>${c.novinky ? '<label class="za"><input type="checkbox" name="mu_news" value="1"><span>Chcem dostávať novinky e-mailom.</span></label>' : ''}` : '<label class="za"><input type="checkbox" name="mu_remember" value="1" checked><span>Zapamätať si ma</span></label>'}
        <button class="hl">${reg ? (kl ? 'Vytvoriť účet s prístupovým kľúčom' : 'Vytvoriť účet') : 'Prihlásiť sa'}</button></form>
        ${reg && c.kluc && window.PublicKeyCredential ? `<p class="pr">${this.heslom ? '' : 'Kľúč nahradí heslo odtlačkom prsta, tvárou alebo PIN‑om. '}<button type="button" class="od" data-heslom>${this.heslom ? 'Radšej s prístupovým kľúčom' : 'Radšej s heslom'}</button></p>` : ''}` : ''}
      ${!c.mail && !soc.length ? '<p>Prihlásenie je momentálne vypnuté.</p>' : ''}
      <p class="ma">${reg && soc.length ? 'Účet cez Google, Facebook alebo Microsoft vznikne pri prvom prihlásení a súhlasíš ním s podmienkami používania. ' : ''}Formulár chráni reCAPTCHA: <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">súkromie</a>, <a href="https://policies.google.com/terms" target="_blank" rel="noopener">podmienky</a> Googlu.</p>`;
    this.el.innerHTML = `<div class="uk" tabindex="-1"><div class="ob" style="background-image:url('${esc(c.obrazok)}')"><div><strong>My Trains</strong><ul><li>Jazda online s ostatnými hráčmi</li><li>Misie, peniaze a vlastné rušne v depe</li><li>Karta rušňovodiča, hodnosti a rebríček</li></ul></div></div><div class="fo"><button type="button" class="kr" data-x aria-label="Zavrieť">×</button>${t}</div></div>`;
    const P = [...this.el.querySelectorAll('form input:not(.nu):not([type=checkbox])')], ide = P.find((q) => !q.value) || P[0]; (matchMedia('(pointer:fine)').matches && ide ? ide : this.el.firstChild).focus();
  }
  povedz(t, ok = 0, znova = 0) { this.sprava = { t, ok, znova }; this.kresli(); }
  zaneprazdni(on) { this.bezi = on; for (const b of this.el.querySelectorAll('.hl,.kl')) b.disabled = on; if (on) { const b = this.el.querySelector('form .hl'); if (b) b.textContent = 'Chvíľu…'; } }
  vnutri() { this.povedz('Prihlásené, načítavam hru…', 1); this.zaneprazdni(true); location.replace(this.c.hra); }
  async posli(f) {
    if (this.bezi) return; const a = f.dataset.a, d = new FormData(f), m = String(d.get('mu_email') || '').trim(); this.zapamataj();
    if (!m) return this.povedz('Zadaj e-mail.'); if (d.has('mu_pass') && !d.get('mu_pass')) return this.povedz('Zadaj heslo.'); if (a === 'register' && !d.get('mu_terms')) return this.povedz('Na registráciu je potrebný súhlas s podmienkami.');
    this.zaneprazdni(true); const cita = async (o) => { const r = await fetch(this.c.stranka, { credentials: 'same-origin', cache: 'no-store', ...o }); if (!r.ok) throw new Error(r.status === 429 ? 'Príliš veľa pokusov. Skús to o chvíľu.' : 'Server neodpovedá. Skús to o chvíľu.'); return new DOMParser().parseFromString(await r.text(), 'text/html'); };
    try {
      const p = await cita({}), n = p.querySelector('input[name=mu_nonce]'), rc = p.querySelector('input[name=mu_rc]'); // čerstvý ochranný kód
      if (!n) { if (!p.querySelector('.mu-auth')) return this.vnutri(); throw new Error('Formulár sa nenačítal. Skús to znova.'); }
      d.set('mu_action', a); d.set('mu_nonce', n.value); d.set('redirect_to', this.c.hra); if (rc && rc.dataset.rcSite) d.set('mu_rc', await robot(rc.dataset.rcSite, a));
      const q = await cita({ method: 'POST', body: d }), b = q.querySelector('.mu-auth'); this.bezi = false; if (!b) return this.vnutri();
      const po = b.querySelector('.mu-sent p'), al = b.querySelector('.mu-alert');
      if (po) { this.text = po.textContent.trim(); this.karta = 'poslane'; this.sprava = null; this.kresli(); } else if (al) { const zn = !!al.querySelector('form'); for (const x of al.querySelectorAll('form')) x.remove(); this.povedz(al.textContent.trim(), al.classList.contains('mu-alert-ok'), zn); } else throw new Error('Niečo sa nepodarilo. Skús to znova.');
    } catch (e) { this.bezi = false; this.povedz(e instanceof TypeError ? 'Spojenie zlyhalo. Skontroluj internet a skús to znova.' : e.message); }
  }
  async kluc() {
    if (this.bezi) return; this.zapamataj(); this.zaneprazdni(true);
    try { const P = await nacitaj2(this.c.kluc); try { await P.login(this.c.hra, 'modal'); } catch (e) { throw new Error(P.friendly(e) || 'Kľúč nebol použitý. Ak ho na tomto zariadení nemáš, prihlás sa inak.'); } } catch (e) { this.bezi = false; this.povedz(e.message); }
  }
  async klucReg(f) {
    if (this.bezi) return; const d = new FormData(f), g = (k) => String(d.get(k) || '').trim(); this.zapamataj();
    if (!g('mu_name') || !g('mu_email')) return this.povedz('Vyplň meno a e-mail.'); if (!d.get('mu_terms')) return this.povedz('Na registráciu je potrebný súhlas s podmienkami.'); this.zaneprazdni(true);
    try {
      const P = await nacitaj2(this.c.kluc); let r; try { r = await P.register({ name: g('mu_name'), email: g('mu_email'), terms: true, news: !!d.get('mu_news'), website: g('mu_website'), back: this.c.hra }); } catch (e) { throw new Error(P.friendly(e) || 'Kľúč sa nevytvoril. Skús to znova alebo si zvoľ heslo.'); }
      this.bezi = false; if (r.redirect) return this.vnutri(); this.text = r.approval ? `Registrácia pre ${r.approval} prebehla. Prihlásiť sa budeš môcť, keď účet aktivuje redakcia.` : `Odkaz na potvrdenie účtu sme poslali na ${r.sent}. Platí 24 hodín.`; this.karta = 'poslane'; this.sprava = null; this.kresli();
    } catch (e) { this.bezi = false; this.povedz(e.message); }
  }
}
const nacitaj2 = async (k) => { window.MU_PK = window.MU_PK || { api: k.api, nonce: '' }; await nacitaj(k.js); if (!window.MUPasskey) throw new Error('Prístupové kľúče sa nenačítali. Prihlás sa inak.'); return window.MUPasskey; };
/** Každý odkaz na prihlásenie v hre otvorí okno, tlačidlá s data-prihlas tiež (hodnota = karta). */
export function prihlasovanie(app, CFG, esc, toast) {
  const c = CFG.ucet, U = new URLSearchParams(location.search), chce = { prihlasenie: 'in', registracia: 'reg', heslo: 'heslo' }[U.get('ucet')], ok = U.get('mu_ok');
  if (U.has('ucet') || U.has('mu_ok') || U.has('mu_err')) { for (const k of ['ucet', 'mu_ok', 'mu_err']) U.delete(k); history.replaceState(null, '', location.pathname + (U.size ? '?' + U : '') + location.hash); }
  if (ok === 'verified' && CFG.hrac) setTimeout(() => toast(`Účet je potvrdený. Vitaj v hre, ${esc(CFG.hrac.meno)}.`, 'ok'), 1500);
  if (CFG.hrac || !c || !c.stranka) return null;
  const P = new Prihlas(app, c, esc);
  document.addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('[data-prihlas],a[href]'); if (!a || P.el.contains(a) || e.ctrlKey || e.metaKey || (!a.dataset.prihlas && a.getAttribute('href') !== CFG.loginUrl)) return; e.preventDefault(); e.stopPropagation(); P.otvor(a.dataset.prihlas || 'in'); }, true);
  if (c.chyba) P.otvor('in', { t: c.chyba }); else if (chce) P.otvor(chce);
  return P;
}
