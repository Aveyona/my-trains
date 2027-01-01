// Chat vo vlaku: miestnosti Nahlásenie poruchy a Vlaky z doplnku My Chat. K poruche sa pridá vlak, rušeň, miesto a verzia hry.
// V My Planes (h.let) sú to miestnosti skupiny Lietadlá a k poruche sa pridá stroj, miesto, počasie a verzia hry.
const CAS = 5000;

export class Hlasenie {
  /** cfg = { rest, miestnosti: [{ id, k, n }] }, h = { hrac, login, esc, toast, udaje(), snd, zavrete() } */
  constructor(app, cfg, h) {
    Object.assign(this, { cfg, h, i: 0, po: 0, t: 0 }); const E = (this.el = document.createElement('div')); E.className = 'mt-chat'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', h.let ? 'Chat v lietadle' : 'Chat vo vlaku');
    E.innerHTML = `<div class="hl">${cfg.miestnosti.map((m, i) => `<button type="button" data-i="${i}">${h.esc(m.n)}</button>`).join('')}<button type="button" class="x" aria-label="Zavrieť">✕</button></div><div class="log" role="log" aria-live="polite"></div>${h.hrac ? '<form><textarea rows="3" maxlength="1500" aria-label="Správa"></textarea><small></small><button class="ok">Poslať</button></form>' : `<p>Písať môžu len prihlásení. <a href="${h.esc(h.login)}">Prihlásiť sa</a></p>`}`;
    app.append(E); this.log = E.querySelector('.log'); this.f = E.querySelector('form'); this.ta = E.querySelector('textarea'); for (const t of ['keydown', 'keyup', 'wheel']) E.addEventListener(t, (e) => { e.stopPropagation(); if (t === 'keydown' && e.key === 'Escape') this.zavri(); if (t === 'keydown' && e.key === 'Enter' && !e.shiftKey && e.target === this.ta) { e.preventDefault(); this.posli(); } });
    E.querySelector('.hl').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; if (b.className === 'x') this.zavri(); else this.miestnost(+b.dataset.i); }; if (this.f) this.f.onsubmit = (e) => { e.preventDefault(); this.posli(); };
  }
  get m() { return this.cfg.miestnosti[this.i]; }
  prepni() { if (this.el.hidden) this.otvor(); else this.zavri(); }
  otvor() { this.el.hidden = false; this.miestnost(this.i); if (this.ta) this.ta.focus(); }
  zavri() { this.el.hidden = true; clearTimeout(this.t); this.h.zavrete(); }
  miestnost(i) { this.i = i; this.po = 0; this.log.textContent = ''; this.el.querySelectorAll('[data-i]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.i === i))); if (this.ta) { const p = this.m.k === 'porucha'; this.ta.placeholder = p ? 'Čo nefunguje?' : this.m.k === 'stanica' ? 'Hermes, prečo stojím?' : this.m.k === 'letisko' ? 'Hermes, aké je počasie?' : 'Napíš správu'; this.f.querySelector('small').textContent = p ? 'Pridá sa: ' + this.h.udaje() : ''; } this.nacitaj(); }
  miestnost0(k) { return this.cfg.miestnosti.find((m) => m.k === k); }
  volaj(cesta, telo) { return this.api(this.cfg.rest + cesta, telo); }
  /** telo = objekt (JSON) alebo FormData (časť súboru) */
  async api(u, telo) {
    const H = this.h.hrac, F = telo instanceof FormData, pos = () => fetch(u, { method: telo ? 'POST' : 'GET', credentials: 'same-origin', headers: { ...(F ? {} : { 'Content-Type': 'application/json' }), ...(H ? { 'X-WP-Nonce': H.nonce } : {}) }, body: F ? telo : telo ? JSON.stringify(telo) : undefined }); let r = await pos();
    if (r.status === 403 && H) { const n = await fetch(H.nonceUrl, { credentials: 'same-origin' }).then((q) => q.text()); if (/^[a-f0-9]{8,12}$/.test(n) && n !== H.nonce) { H.nonce = n; r = await pos(); } } const j = await r.json(); if (!r.ok) throw new Error(j.message || 'Chat neodpovedá.'); return j;
  }
  async nacitaj() {
    clearTimeout(this.t); if (this.el.hidden) return; const m = this.m; if (!this.h.hrac) { this.log.textContent = ''; return; }
    try { const j = await this.volaj(`poll?room=${m.id}&after=${this.po}`); if (m !== this.m) return; for (const q of j.messages || []) this.pridaj(q); if (!this.po && !this.log.children.length) this.log.innerHTML = '<p class="nic">Zatiaľ tu nie je žiadna správa.</p>'; this.chyba = 0; } catch (e) { if (!this.chyba) this.h.toast(this.h.esc(e.message), 'bad'); this.chyba = 1; }
    if (!this.el.hidden && m === this.m) { clearTimeout(this.t); this.t = setTimeout(() => this.nacitaj(), this.chyba ? 15000 : CAS); }
  }
  pridaj(q) {
    if (q.id <= this.po) return; this.po = q.id; if (q.del || q.e2e || !q.text) return; const n = this.log.querySelector('.nic'); if (n) n.remove(); const dole = this.log.scrollHeight - this.log.scrollTop - this.log.clientHeight < 60, p = document.createElement('p'), b = document.createElement('b'), t = document.createElement('small'), s = document.createElement('span'); if (q.mine) p.className = 'ja'; b.textContent = (q.user && q.user.name) || 'Hosť'; t.textContent = new Date(q.t * 1000).toLocaleString('sk-SK', { day: 'numeric', month: 'numeric', hour: '2-digit', minute: '2-digit' }); s.textContent = q.text; p.append(b, t, s); this.log.append(p); while (this.log.children.length > 80) this.log.firstChild.remove(); if (dole || q.mine) this.log.scrollTop = 1e6;
  }
  /** odpoveď hry v okne chatu, nikam sa neposiela */
  oznam(t) { if (!t) return; const n = this.log.querySelector('.nic'), p = document.createElement('p'); if (n) n.remove(); p.className = 'ja'; p.textContent = t; this.log.append(p); this.log.scrollTop = 1e6; }
  async posli() {
    const t = this.ta.value.trim(), b = this.f.querySelector('button'); if (!t || b.disabled) return; if (t.replace(/\s/g, '') === '666') { this.ta.value = ''; this.oznam(this.h.cheat()); return; /* cheat sa do chatu neposiela */ } if (t.replace(/\s/g, '') === '777') { this.ta.value = ''; this.zavri(); this.h.udalost(); return; } b.disabled = true; const p = this.m.k === 'porucha', m = this.m;
    try { await this.volaj('messages', { room: m.id, text: p ? t + (this.h.let ? '\n✈️ ' : '\n🚂 ') + this.h.udaje() : t }); this.ta.value = ''; this.h.snd.beep(990, 0.12); if (p) this.h.toast('Porucha je nahlásená. Ďakujeme.', 'ok'); await this.nacitaj(); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } b.disabled = false; this.ta.focus();
  }
}
