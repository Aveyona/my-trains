// Vstup hry My Planes: prihlási sa enginu My Trains (docs/engine.md). Načíta sa pred assets/trains.js.
import { PlanesMenu, planesNacitanie } from './menu.js';
import { Lety } from './lety.js';
import { najdiRogalo, KLUBOVE, letove, maKolieska, treba } from './rogala.js';
const CFG = window.MYTN_CONFIG || {};
/** hangár a modely rogál sa sťahujú, až keď ich treba */
let subor = null; const casti = () => subor || (subor = new Promise((ok, zle) => { const s = document.createElement('script'); s.src = CFG.hangarJs || '/assets/planes-hangar.js'; s.onload = () => ok(window.MYPL_HANGAR); s.onerror = () => { subor = null; s.remove(); zle(new Error('Súbor hangára sa nestiahol, skontroluj pripojenie.')); }; document.head.append(s); }));
/** vlastné rogalo vybrané v hangári { kod, id, d }, pri požičanom null */
const moje = () => { const G = CFG.hrac && CFG.hrac.hangar; return (G && G.moje.find((v) => v.kod === G.vyb)) || null; };
const dym = () => (CFG.hrac && CFG.hrac.hangar && CFG.hrac.hangar.dym) || null;
window.MYTN_HRA = {
  id: 'planes',
  /** z výšky vidno ďalej: násobok vzdialenosti z nastavení, engine ho použije len pri kreslení */
  vzdialenost: 1.5,
  /** zverejnené počasie z editora, číta ho let */
  pocasie: CFG.pocasieApi || '/wp-json/my-planes/v1/pocasie',
  nacitanie: planesNacitanie,
  /** závesné rogalo na let: { letove vlastnosti krídla, kolieska = dojazd po bruchu, model(scene) } alebo null = predvolené */
  rogalo() { const v = moje(), K = window.MYPL_HANGAR; if (!v) return K ? { kolieska: true, model: (scene) => new K.RogaloLet(scene, { id: KLUBOVE, d: {} }) } : null; /* klubové lieta ako predvolené krídlo */ return K ? { letove: letove(v), kolieska: maKolieska(v.id, v.d), model: (scene) => new K.RogaloLet(scene, { id: v.id, d: v.d, op: v.op, dym: dym() || '' }), ...(dym() ? { dym: dym() } : {}) } : null; },
  /** kúpený akrobatický dym '#rrggbb' alebo null, platí pre každý stroj; farba sa môže zmeniť, čítať ju pri zapnutí */
  dym,
  /** vzlet a koniec letu hlási engine, kým nie je menu alebo prihlásenie, nezapisuje sa nič */
  let(co, u) { if (this.lety) this.lety.let(co, u); },
  /** keď je hráč chvíľu v menu, hala hangára sa pripraví vopred */
  vopred() { if (this.vop) this.vop(); },
  /** let vie dym zapnúť; kým nie, obchod ho neponúka (na serveri MYPL_HG_DYM_VLETE) */
  dymVlete: false,
  menu(el, e) {
    if (e.verzia !== 1) return null;
    const { stav } = e, L = () => e.letisko;
    this.THREE = e.THREE; let hg = null, ide = false;
    const meno = () => { const v = moje(); return (v && v.d.m) || najdiRogalo(v ? v.id : KLUBOVE).n; }, motor = () => !!(CFG.hrac && CFG.hrac.hangar && CFG.hrac.hangar.vyb === 'motor'), zmena = (vyber) => pm.rogalo(meno(), motor(), vyber);
    const vytvor = async () => { const { Hangar } = await casti();
      if (!hg) { hg = this.hangar = new Hangar({ app: e.app, renderer: e.renderer, cam: e.cam, store: e.store, esc: e.esc, touch: e.touch, cfg: e.cfg, suma: e.suma, svetla: e.svetla, obraz: e.obraz, kupa: () => e.snd.kupa && e.snd.kupa({}), zmena: () => zmena(true),
          menu: () => { hg.zavri(); e.otvorMenu(); }, lietaj: () => { hg.zavri(); e.otvorMenu(); zmena(true); pm.h.let(pm.vyb.id, pm.letisko.id); },
          api: async (b) => { const r = await e.posli(CFG.hrac.hangarUrl, b); CFG.hrac.hangar = r.hangar; if (r.profil) e.peniaze(r.profil); return r; } }); } return hg; };
    const hangar = async () => {
      const N = e.nacitanie; if (ide || N.on || !stav.ready) return; if (stav.run) return e.toast('Najprv skonči lietanie, potom si v hangári vyberieš iný stroj.', 'bad'); ide = true;
      try {
        N.el.classList.add('pl-vr'); N.otvor('Otváram vráta hangára…');
        await vytvor();
        await hg.priprav((p, t) => N.stav(p, t), () => N.dych()); e.zavriMenu();
      } catch (q) { if (hg) hg.zavri(); e.otvorMenu(); e.toast('Hangár sa nepodarilo otvoriť: ' + e.esc(q.message), 'bad'); } N.zavri(); setTimeout(() => N.el.classList.remove('pl-vr'), 460); ide = false;
    };
    const pm = new PlanesMenu(el, {
      cfg: e.cfg, esc: e.esc, store: e.store, touch: e.touch, hangar, letiska: e.letiska, imperium: e.imperium,
      lety: () => (stav.ready && L().letiska) || ['liskova'], poplatok: () => stav.ready ? L().choc.poplatok : undefined,
      async let(stroj, letisko) {
        if (!e.cfg.hrac) return e.toast('Lietať môžeš po prihlásení.', 'bad');
        if (!stav.ready || stav.run) return;
        if (stroj === 'zaves') try { await casti(); } catch (q) { if (moje()) return e.toast(q.message, 'bad'); }
        e.zavriMenu(); await (stroj === 'zaves' ? L().choc.letiet() : L().letiska ? L().letiet(letisko) : L().letiet()); if (!stav.run) e.otvorMenu();
      },
    });
    if (CFG.hrac && CFG.hrac.letyUrl) this.lety = new Lety({ url: CFG.hrac.letyUrl, posli: e.posli, toast: e.toast, zapis: (r) => { CFG.hrac.pilot = r.pilot; CFG.hrac.piloti = r.piloti; pm.karta(); if (r.hangar) { const t0 = treba((moje() || {}).op); CFG.hrac.hangar = r.hangar; const t = treba((moje() || {}).op); if (t && t !== t0) setTimeout(() => e.toast(`Tvoje rogalo potrebuje ${t}. Vybavíš to v hangári.`, 'bad'), 9500); } } });
    // príprava haly vopred: nie na dotyku, nie na pozadí, až po 2,5 s bez pohybu a najviac tri kroky za sekundu; pri chybe sa hala pripraví až pri otvorení
    let tP = performance.now(), tK = 0, koniecV = e.touch ? 1 : 0; for (const u of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(u, () => { tP = performance.now(); }, { passive: true, capture: true });
    this.vop = () => { const t = performance.now(); if (koniecV || ide || document.hidden || t - tP < 2500 || t - tK < 300) return; tK = t; if (!hg) { koniecV = 1; vytvor().then(() => { koniecV = 0; }, (q) => console.warn('Hangár vopred', q)); return; } try { if (hg.vopred()) koniecV = 1; } catch (q) { koniecV = 1; console.warn('Hangár vopred', q); } };
    zmena(false); return { skonci: 'Skončiť lietanie' };
  },
};
