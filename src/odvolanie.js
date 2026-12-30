// Zavinená nehoda: jazda sa hráčovi končí. Obrazovka povie, čo sa stalo, prečo je na vine a aký je trest, a vedie len do hlavného menu.
// Vlak sa zo servera odhlási hneď, nie až po kliknutí, preto trať neblokuje a po obnovení stránky sa jazda nevráti.
import { suma, TB_MAX, doKedy } from './misie.js';

/** riadky s trestom; r = odpoveď servera { peniaze, utek, xp, tb } */
export function trestHtml(r) {
  const b = r.tb, R = [['Pokuta', suma(r.peniaze) + (r.utek ? `, z toho ${suma(r.utek)} za útek` : '') + (r.dych ? `, z toho ${suma(r.dycheur)} za pozitívnu skúšku` : '')], ['Strata XP', r.xp + ' XP']]; if (b) R.push(['Trestné body', `+${b.n}, máš ich ${b.b} z ${TB_MAX}`]);
  return `${dychHtml(r)}<table>${R.map(([a, c]) => `<tr><td>${a}</td><td>${c}</td></tr>`).join('')}</table>${b && b.s ? `<p>Preukaz máš pozastavený do ${doKedy(b.s)}. ${r.presk ? 'Späť ho dostaneš až po preskúšaní vo Výcviku. Urobiť ho môžeš hneď.' : ''} Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.</p>` : ''}`;
}
/** pozitívna dychová skúška a prečo; vety skladá server */
export const dychHtml = (r) => (r.dych ? `<p class="pk">Dychová skúška pozitívna</p><p>Za posledné 3 minúty pred nehodou:</p><ul class="dy">${r.dych.map((t) => `<li>${String(t).replace(/[<>&]/g, '')}</li>`).join('')}</ul>` : '');

export class Odvolanie {
  /** h = { app, esc, menu() → ukončí jazdu, uvoľní vlak a otvorí hlavné menu, res() → dá sa misia reštartovať, restart(), vycvik() → otvorí preskúšanie } */
  constructor(h) {
    this.h = h; this.on = false; const E = (this.el = document.createElement('div')); E.className = 'mt-smrt mt-odvol'; E.hidden = true; E.setAttribute('role', 'alertdialog'); E.setAttribute('aria-modal', 'true'); E.setAttribute('aria-label', 'Jazda sa skončila'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; this.koniec(); if ('r' in b.dataset) this.h.restart(); if ('w' in b.dataset) this.h.vycvik(); }); addEventListener('keydown', (e) => { if (this.on && !['Enter', ' ', 'Tab'].includes(e.key)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  }
  /** o = { co: čo sa stalo, preco: prečo je hráč na vine, trest: odpoveď servera alebo null, poz: veta namiesto trestu, misia: skončila sa aj misia, vlak: čo je s vlakom } */
  ukaz(o) {
    const res = o.misia && this.h.res(), e = this.h.esc, E = this.el; E.innerHTML = `<div><b>Z jazdy si bol odvolaný</b><p>${e(o.co)}</p><p class="pk">${e(o.preco)}</p>${o.trest ? trestHtml(o.trest) : `<p>${e(o.poz || '')}</p>`}<p>${o.misia ? 'Misia sa skončila bez odmeny. ' : ''}${e(o.vlak || 'Vlak prevzala automatika a trať je voľná.')}</p><button type="button" class="main">Do hlavného menu</button>${o.trest && o.trest.presk ? ' <button type="button" data-w>Ísť na preskúšanie</button>' : ''}${res ? ' <button type="button" data-r>Reštartovať misiu</button>' : ''}</div>`;
    this.on = true; E.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => E.classList.add('on'))); if (document.pointerLockElement) document.exitPointerLock(); this.h.menu(); setTimeout(() => { const b = E.querySelector('button'); if (this.on && b) b.focus(); }, 900);
  }
  koniec() { if (!this.on) return; this.on = false; this.el.classList.remove('on'); this.el.hidden = true; this.h.menu(); }
}
