// Hráč pešo vošiel pod idúci vlak: obraz stmavne, jazda sa skončí, dostane pokutu a vráti sa do hlavného menu. Zranenie sa neukazuje.
import { suma } from './misie.js';

export class PodVlakom {
  /** h = { app, snd, api() → funkcia alebo null, profil(p), koniecMisie(), menu(), toast } */
  constructor(h) { this.h = h; this.on = false; const E = (this.el = document.createElement('div')); E.className = 'mt-smrt'; E.hidden = true; E.setAttribute('role', 'alertdialog'); E.setAttribute('aria-modal', 'true'); h.app.append(E); E.addEventListener('click', (e) => { if (e.target.closest('button')) this.koniec(); }); addEventListener('keydown', (e) => { if (this.on && !['Enter', ' ', 'Tab'].includes(e.key)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true); }
  async start(v) {
    if (this.on) return; this.on = true; this.hotovo = 0; const E = this.el, h = this.h, api = h.api(), text = (p) => { E.innerHTML = `<div><b>Utrpel si zranenia nezlučiteľné so životom</b><p>Vošiel si pod idúci vlak${v > 2 ? ` (${Math.round(v * 3.6)} km/h)` : ''}. Vinu nesieš ty, na trať sa nevstupuje.</p><p class="pk">${p}</p><button type="button" class="main">Do hlavného menu</button></div>`; };
    h.snd.hit(0.45, 60); text(api ? 'Zapisujem pokutu…' : 'Vo voľnej jazde sa pokuta nestrháva.'); E.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => E.classList.add('on'))); if (document.pointerLockElement) document.exitPointerLock(); this.casovac = setTimeout(() => this.koniec(), 12000); setTimeout(() => { const b = E.querySelector('button'); if (this.on && b) b.focus(); }, 900);
    if (!api) return; const mis = h.koniecMisie(); try { const r = await api({ akcia: 'podvlakom', v: Math.round(v * 3.6) }); if (r.profil) h.profil(r.profil); this.spr = `Pokuta ${suma(r.peniaze)} a strata ${r.xp} XP.${mis ? ' Misia sa pre teba skončila.' : ''}`; } catch (e) { this.spr = 'Server pokutu nezapísal: ' + e.message; } if (this.on) { const p = E.querySelector('.pk'); if (p) p.textContent = this.spr; } else h.toast(this.spr, 'bad');
  }
  koniec() { if (!this.on) return; this.on = false; clearTimeout(this.casovac); this.el.classList.remove('on'); this.el.hidden = true; this.h.menu(); this.h.toast('Jazda sa skončila zrážkou s vlakom.' + (this.spr ? ' ' + this.spr : ''), 'bad'); this.spr = ''; }
}
