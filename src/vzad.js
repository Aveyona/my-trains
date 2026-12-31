// Tlačidlo Vzad v prehliadači (na telefóne aj gesto a tlačidlo systému): vracia o krok späť v hre, v hlavnom menu sa spýta na ukončenie.
// Do histórie sa pri klikaní pridáva zásoba krokov tej istej stránky. Vždy len jeden na jedno kliknutie, kroky pridané bez kliknutia Chrome preskočí a stránku opustí.
const ZASOBA = 5;

export class Vzad {
  /** h = { app, esc, krok() → 'menu' = otázka na odchod do menu, 'koniec' = otázka na ukončenie hry, inak je krok vybavený; naMenu(), naNast() = nastavenia bez odchodu z jazdy, jazda() → ide jazda, koniecUrl } */
  constructor(h) {
    this.h = h; const s = history.state; this.i = this.vrch = (s && s.mt) || 0; this.ide = false;
    const E = (this.el = document.createElement('div')); E.className = 'mt-vz'; E.hidden = true; E.innerHTML = '<div class="mt-card" role="alertdialog" aria-modal="true" aria-labelledby="mt-vz-h" aria-describedby="mt-vz-p"><h2 id="mt-vz-h"></h2><p id="mt-vz-p"></p><div class="go"></div></div>'; h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) this[b.dataset.v](); else if (e.target === E) this.zostan(); });
    for (const n of ['pointerdown', 'wheel']) E.addEventListener(n, (e) => e.stopPropagation());
    addEventListener('keydown', (e) => { if (E.hidden) return; e.stopImmediatePropagation(); if (e.key === 'Escape') { e.preventDefault(); this.zostan(); } else if (e.key === 'Tab') { e.preventDefault(); const B = [...E.querySelectorAll('button')], i = B.indexOf(document.activeElement); B[(i + (e.shiftKey ? B.length - 1 : 1)) % B.length].focus(); } else if (!['Enter', ' '].includes(e.key)) e.preventDefault(); }, true);
    const pridaj = () => { const a = navigator.userActivation; if (this.ide || this.i >= ZASOBA || (a && !a.isActive)) return; this.i++; this.vrch = this.i; history.pushState({ mt: this.i }, ''); };
    for (const n of ['pointerup', 'click', 'keydown']) addEventListener(n, pridaj, true);
    addEventListener('popstate', (e) => { const n = (e.state && e.state.mt) || 0, spat = n < this.i; this.i = n; if (!spat || this.ide) return; if (!n) { this.i = this.vrch = 1; history.pushState({ mt: 1 }, ''); } this.krok(); });
  }
  krok() { if (!this.el.hidden) return this.zostan(); const k = this.h.krok(); if (k === 'menu' || k === 'koniec') this.otazka(k); }
  otazka(k) {
    const j = this.h.jazda(), [t, p, B] = k === 'menu' ? ['Prejsť do hlavného menu?', 'O jazdu ani misiu neprídeš. V menu sa k nej vrátiš tlačidlom Pokračovať. Online vlak ide ďalej, preto ho radšej najprv zastav.', [['zostan', 'Zostať v jazde'], ['nast', 'Nastavenia'], ['menu', 'Hlavné menu']]]
      : ['Ukončiť hru?', j ? 'Máš rozbehnutú jazdu. Ak odídeš, opustíš stránku a vlak ostane bez rušňovodiča.' : 'Hra sa skončí a opustíš túto stránku.', [['zostan', 'Zostať v hre'], ['koniec', 'Ukončiť hru']]];
    const E = this.el; this.pred = document.activeElement; E.querySelector('h2').textContent = t; E.querySelector('p').textContent = p; E.querySelector('.go').innerHTML = B.map(([v, n], i) => `<button type="button" data-v="${v}"${i ? '' : ' class="main"'}>${n}</button>`).join(''); if (document.pointerLockElement) document.exitPointerLock(); E.hidden = false; E.querySelector('button').focus();
  }
  zostan() { this.el.hidden = true; if (this.pred && this.pred.isConnected) this.pred.focus({ preventScroll: true }); }
  menu() { this.el.hidden = true; this.h.naMenu(); }
  nast() { this.el.hidden = true; this.h.naNast(); }
  /** pred hrou bola iná stránka → späť na ňu, inak rozlúčková stránka (kartu, ktorú neotvoril skript, prehliadač zavrieť nedovolí) */
  koniec() {
    this.ide = true; this.el.querySelector('.go').innerHTML = ''; this.el.querySelector('p').textContent = 'Hra sa ukončuje…'; const von = () => { try { sessionStorage.setItem('mytn-hra', location.pathname); } catch (e) { /* bez úložiska vedie odkaz na úvod */ } location.replace(this.h.koniecUrl); };
    if (history.length - 1 - this.vrch > 0) { history.go(-(this.i + 1)); const t = setTimeout(von, 5000); addEventListener('pagehide', () => clearTimeout(t), { once: true }); } else { close(); setTimeout(von, 150); }
  }
}
