// Nahlásenie chyby so snímkou zo servisného vlaku: obraz hry (len plátno, nikdy nie obrazovka zariadenia), náhľad s opisom a odoslanie do miestnosti Nahlásenie poruchy.
// Snímku uloží doplnok My Storage ako prílohu správy v My Chate, preto platia ich limity aj mazanie. Bez My Storage sa pošle len text.
import { jeMuv } from './kategorie.js';

const NAJ = 1600, KVALITA = 0.85;

/** Servisný vlak: vozidlo údržby (MUV 69), servisné vozne, misia Servis trate alebo odťah cudzích vozňov. */
export const jeServisny = ({ rusen, vozne, misia, odtah }) => !!(jeMuv(rusen) || (vozne || []).some((m) => m && m.servis) || (misia && misia.post && misia.post.druh === 'servis') || odtah);

export class Snimka {
  /** h = { chat: Hlasenie, platno(): práve nakreslené plátno hry, servis(), udaje(), esc, toast, snd, zavrete() } */
  constructor(app, h) {
    this.h = h; this.cis = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-chat mt-snim'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Nahlásiť chybu so snímkou');
    E.innerHTML = '<b>Nahlásiť chybu so snímkou</b><img alt="Náhľad snímky"><form><textarea rows="2" maxlength="500" aria-label="Opis chyby" placeholder="Čo je zle? (nemusíš vyplniť)"></textarea><small></small><div class="tl"><button type="button" class="x">Zrušiť</button><button class="ok">Poslať</button></div></form>';
    app.append(E); this.img = E.querySelector('img'); this.ta = E.querySelector('textarea'); this.ok = E.querySelector('.ok');
    for (const t of ['keydown', 'keyup', 'wheel']) E.addEventListener(t, (e) => { e.stopPropagation(); if (t === 'keydown' && e.key === 'Escape') this.zavri(); });
    E.querySelector('.x').onclick = () => this.zavri(); E.querySelector('form').onsubmit = (e) => { e.preventDefault(); this.posli(); };
  }
  async odfot() {
    const { h } = this, c = h.chat; if (!h.servis()) return h.toast('Snímku chyby posielajú len servisné vlaky.'); if (!c || !c.miestnost0('porucha')) return h.toast('Chat teraz nie je dostupný.'); if (!c.h.hrac) return h.toast('Chyby môžu hlásiť len prihlásení hráči.');
    if (!this.el.hidden) return this.zavri(); const cis = ++this.cis, p = h.platno(), k = Math.min(1, NAJ / Math.max(p.width, p.height)), o = document.createElement('canvas'); o.width = Math.round(p.width * k); o.height = Math.round(p.height * k); o.getContext('2d').drawImage(p, 0, 0, o.width, o.height); /* hneď po nakreslení, inak je plátno prázdne */
    this.udaje = h.udaje(); const b = await new Promise((r) => o.toBlob(r, 'image/jpeg', KVALITA)); if (cis !== this.cis) return; if (!b) return h.toast('Snímku sa nepodarilo urobiť.', 'bad');
    if (!c.el.hidden) c.zavri(); this.b = b; this.subor = null; this.url = URL.createObjectURL(b); this.img.src = this.url; this.ta.value = ''; this.el.querySelector('small').textContent = `Pridá sa: ${this.udaje}. ${c.cfg.sklad ? 'Uvidia to prihlásení v miestnosti Nahlásenie poruchy.' : 'Snímku teraz nejde priložiť, pošle sa len text.'}`; this.img.hidden = !c.cfg.sklad; this.el.hidden = false;
  }
  zavri() { this.cis++; this.el.hidden = true; if (this.url) URL.revokeObjectURL(this.url); this.url = this.b = this.subor = null; this.img.removeAttribute('src'); this.h.zavrete(); }
  /** nahrá snímku po častiach do My Storage, vráti { id, url } */
  async nahraj(b) {
    const c = this.h.chat, z = c.cfg.sklad + 'upload', s = await c.api(z, { name: 'chyba.jpg', size: b.size, type: 'image/jpeg', app: 'chat' });
    for (let od = 0, n = 0; od < b.size;) { const f = new FormData(); f.append('offset', od); f.append('chunk', b.slice(od, od + (s.chunk || 1048576)), 'chunk'); const r = await c.api(`${z}/${s.id}`, f); if (!(r.got > od) && ++n > 3) throw new Error('Snímka sa nenahrala, skús to znova.'); od = r.got; }
    return c.api(`${z}/${s.id}/done`, {});
  }
  async posli() {
    const { h } = this, c = h.chat, b = this.b, cis = this.cis; if (!b || this.ok.disabled) return; const t = this.ta.value.trim(); if (!c.cfg.sklad && !t) return h.toast('Napíš, čo je zle.'); this.ok.disabled = true; this.ok.textContent = 'Posielam…';
    try {
      const s = c.cfg.sklad ? this.subor || (await this.nahraj(b)) : null; if (cis !== this.cis) return; this.subor = s; /* pri opakovaní sa už nahraná snímka nenahráva znova */
      await c.api(c.cfg.rest + 'messages', { room: c.miestnost0('porucha').id, text: `${t || 'Chyba na snímke'}\n🚧 Servisný vlak · ${this.udaje}${s ? '\n' + s.url : ''}`, ...(s ? { files: [s.id] } : {}) });
      h.snd.beep(990, 0.12); h.toast('Chyba je nahlásená. Ďakujeme.', 'ok'); if (cis === this.cis) this.zavri();
    } catch (e) { h.toast(h.esc(e.message), 'bad'); } finally { this.ok.disabled = false; this.ok.textContent = 'Poslať'; }
  }
}
