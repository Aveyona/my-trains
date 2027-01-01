// Najmenší vstup hry postavenej na My Trains (docs/engine.md), používa ho engine.mjs
import { PlanesMenu, planesNacitanie } from '../../src/planes/menu.js';
window.MYTN_HRA = { id: 'planes', nacitanie: planesNacitanie, menu(el, e) { if (e.verzia !== 1) return null;
  new PlanesMenu(el, { cfg: e.cfg, esc: e.esc, store: e.store, touch: e.touch, let: async (id) => { if (!e.cfg.hrac) return e.toast('Lietať môžeš po prihlásení.', 'bad'); if (!e.stav.ready || e.stav.run) return; e.zavriMenu(); await (id === 'motor' ? e.letisko.letiet() : e.letisko.choc.letiet()); if (!e.stav.run) e.otvorMenu(); } });
  return { skonci: 'Skončiť lietanie' };
} };
