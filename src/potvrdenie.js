// Jediné potvrdenie nákupov, predajov a prevodov v Mojom biznise: čo, za koľko a koľko ostane na účte.
// Karty volajú h.potvrd({ co, n, eur, … }) a čakajú na true; nový druh majetku má použiť to isté, nie druhé kliknutie na tlačidlo.
import { suma } from './misie.js';

export class Potvrdenie {
  /** el = okno, do ktorého dialóg patrí; ucet() = eurá na účte */
  constructor(el, esc, ucet) {
    this.esc = esc; this.ucet = ucet; const D = (this.D = document.createElement('dialog')); D.className = 'pt'; D.setAttribute('role', 'alertdialog'); D.setAttribute('aria-labelledby', 'mt-pt-h'); D.setAttribute('aria-describedby', 'mt-pt-t'); el.append(D);
    D.addEventListener('keydown', (e) => e.stopPropagation()); // Escape zavrie len otázku, nie celú stránku
    D.addEventListener('close', () => this.hotovo(false));
    D.addEventListener('click', (e) => { e.stopPropagation(); const b = e.target.closest('button'); if (e.target === D || (b && b.dataset.a === 'nie')) return this.hotovo(false); if (b && !(e.isTrusted && performance.now() - this.od < 400)) this.hotovo(true); /* dvojklik na Kúpiť nesmie rovno potvrdiť */ });
  }
  /** co = sloveso (kúpiť), n = názov, eur = zmena na účte so znamienkom, cena = suma bez zmeny účtu (ponuka na predaj), t = veta navyše, kedy = kedy sa účet zmení; vráti Promise s true alebo false */
  pytaj({ co, n, eur = 0, cena = Math.abs(eur), t = '', kedy = '' }) {
    this.hotovo(false); const { D, esc } = this, u = this.ucet(), R = [[eur > 0 ? 'Dostaneš' : 'Cena', cena], ...(eur ? [['Na účte máš', u], [kedy || (eur > 0 ? 'Potom budeš mať' : 'Ostane ti'), u + eur]] : [])], C = co[0].toUpperCase() + co.slice(1);
    D.innerHTML = `<h3 id="mt-pt-h">Naozaj ${esc(co)}?</h3><div id="mt-pt-t"><p class="pt-n">${esc(n)}</p>${t ? `<p>${esc(t)}</p>` : ''}<dl>${R.map(([k, v]) => `<div><dt>${k}</dt><dd>${suma(v)}</dd></div>`).join('')}</dl></div><div class="pt-b"><button type="button" class="main" data-a="ano">${esc(C)} za ${suma(cena)}</button><button type="button" data-a="nie" autofocus>Zrušiť</button></div>`;
    if (co === 'poslať' || co === 'požičať si') D.querySelector('.main').textContent = `${C} ${suma(cena)}`;
    return new Promise((r) => { this.r = r; this.od = performance.now(); D.showModal(); D.querySelector('[data-a=nie]').focus(); });
  }
  hotovo(ano) { const r = this.r; this.r = null; if (this.D.open) this.D.close(); if (r) r(ano); }
}
