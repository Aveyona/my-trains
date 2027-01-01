// Vstup hry My Planes: prihlási sa enginu My Trains (docs/engine.md). Načíta sa pred assets/trains.js.
import { PlanesMenu, planesNacitanie } from './menu.js';
const CFG = window.MYTN_CONFIG || {};
window.MYTN_HRA = {
  id: 'planes',
  /** zverejnené počasie z editora, číta ho let */
  pocasie: CFG.pocasieApi || '/wp-json/my-planes/v1/pocasie',
  nacitanie: planesNacitanie,
  menu(el, e) {
    if (e.verzia !== 1) return null;
    const { stav } = e, L = () => e.letisko;
    new PlanesMenu(el, {
      cfg: e.cfg, esc: e.esc, store: e.store, touch: e.touch, letiska: e.letiska, imperium: e.imperium,
      lety: () => (stav.ready && L().letiska) || ['liskova'], poplatok: () => stav.ready ? L().choc.poplatok : undefined,
      async let(stroj, letisko) {
        if (!e.cfg.hrac) return e.toast('Lietať môžeš po prihlásení.', 'bad');
        if (!stav.ready || stav.run) return;
        e.zavriMenu(); await (stroj === 'zaves' ? L().choc.letiet() : L().letiska ? L().letiet(letisko) : L().letiet()); if (!stav.run) e.otvorMenu();
      },
    });
    return { skonci: 'Skončiť lietanie' };
  },
};
