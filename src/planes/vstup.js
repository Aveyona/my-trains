// Vstup hry My Planes: prihlási sa enginu My Trains (docs/engine.md). Načíta sa pred assets/trains.js.
import { PlanesMenu, planesNacitanie, planesNacitanieMapy } from './menu.js';
import { Lety } from './lety.js';
import { zapniMost } from './most.js';
import { Sutaz } from './sutaz.js';
import { PREDVOLBY, vybrana, priebeh, preEngine, teraz, nastavVlastne } from './predvolby.js';
import { letoveS } from './stroje.js';
import { najdiRogalo, jeMotor, KLUBOVE, letove, letoveM, maKolieska, treba, udaje, ubytok } from './rogala.js';
const CFG = window.MYTN_CONFIG || {};
{ const pred = zapniMost(CFG.most); if (pred) window.MYTN_PRED = pred; } // na vlastnej adrese My Planes sa pred štartom prevezmú nastavenia z My Trains
/** hangár a modely rogál sa sťahujú, až keď ich treba */
let subor = null; const casti = () => subor || (subor = new Promise((ok, zle) => { const s = document.createElement('script'); s.src = CFG.hangarJs || '/assets/planes-hangar.js'; s.onload = () => ok(window.MYPL_HANGAR); s.onerror = () => { subor = null; s.remove(); zle(new Error('Súbor hangára sa nestiahol, skontroluj pripojenie.')); }; document.head.append(s); }));
/** vlastné rogalo vybrané v hangári { kod, id, d }, pri požičanom null */
const moje = () => { const G = CFG.hrac && CFG.hrac.hangar; return (G && G.moje.find((v) => v.kod === G.vyb)) || null; };
/** vybrané vlastné závesné rogalo, alebo vlastné motorové; s iným druhom stroja sa letí na požičanom */
const mojeZ = () => { const v = moje(); return v && !najdiRogalo(v.id).druh ? v : null; }, mojeP = () => { const v = moje(); return v && najdiRogalo(v.id).druh === 'padak' ? v : null; }, mojeS = () => { const v = moje(); return v && ['vetron', 'lietadlo', 'vrtulnik'].includes(najdiRogalo(v.id).druh) ? v : null; }, mojeM = () => { const v = moje(); return v && jeMotor(v.id) ? v : null; };
const dym = () => (CFG.hrac && CFG.hrac.hangar && CFG.hrac.hangar.dym) || null;
/** nastavenia v prehliadači, rovnaké kľúče ako store v engine */
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('mytn_' + k)); return v === null ? d : v; } catch { return d; } } };
let pocV = null; /* počasie vybrané pred štartom, počas letu sa nedá vymeniť, len sa samo mení */ const pocasieV = () => (pocV ||= ((q) => (online && q.id === 'vlastne' ? PREDVOLBY[0] : q))(vybrana(store))); /* vlastné počasie z editora len vo Voľnom lietaní */
nastavVlastne(CFG.vlastnePocasie);
let online = false; // zvolený režim Lietať online (src/planes/menu.js)
window.MYTN_HRA = {
  id: 'planes',
  /** Voľné lietanie je pre jedného hráča ako Voľná jazda vo vlakoch, skutoční piloti budú až v režime Lietať online */
  sam: () => !online, // Voľné lietanie je pre jedného, Lietať online posiela polohu a ukáže ostatných
  /** za hlavným menu krúži kamera okolo Predného Choča a štartujú rogalisti (src/choc-menu.js) */
  pohladMenu: 'choc',
  /** z výšky vidno ďalej: násobok vzdialenosti z nastavení, engine ho použije len pri kreslení */
  vzdialenost: 1.5,
  /** zverejnené počasie z editora, číta ho let */
  pocasie: CFG.pocasieApi || '/wp-json/my-planes/v1/pocasie',
  /** počasie, ktoré si hráč vybral pred štartom (src/planes/predvolby.js); null = živé počasie ako v My Trains */
  predvolba() {
    const run = !!(this.stav && this.stav.run); if (!run) { pocV = null; this.tR = 0; } const q = pocasieV(); if (!run && !q.rok) return (this.menuP ||= preEngine(PREDVOLBY.find((p) => p.id === 'termika'))); /* za menu je pri živom počasí vždy letný deň, v noci by nebolo nič vidno */ const P = priebeh(q, CFG); if (!P) return null; const ms = this.cas ? this.cas() * 1000 : Date.now(); P.krok(ms);
    if (run && this.toast) { const n = performance.now(); if (!this.tR) { this.tR = n; this.uvod = 1; } /* prvé sekundy patria hláškam o príchode */ if (n - this.tR > 9000 && !(n < this.tH)) { this.tH = n + 1000; const h = P.hlasenie(ms); if (h) this.toast(h.t, h.zle ? 'bad' : ''); else if (this.uvod && P.stav(ms).id !== 'zaklad') this.toast(`${teraz(q, CFG, ms)}. ${P.stav(ms).zle}`.trim(), P.stav(ms).zle ? 'bad' : ''); this.uvod = 0; } }
    return P.engine;
  },
  /** to isté pre let: vietor, termika a objekty v tvare editora počasia; null = živé počasie aj s objektmi z editora */
  predvolbaLet() { const P = priebeh(pocasieV(), CFG); return P && (P.t === undefined ? P.krok(Date.now()) : P).let; },
  nacitanie: planesNacitanie,
  /** vzhľad načítania Môjho impéria */
  nacitanieMapy: planesNacitanieMapy(CFG),
  /** závesné rogalo na let: { letove vlastnosti krídla, kolieska = dojazd po bruchu, model(scene) } alebo null = predvolené */
  /** vlastný vetroň, lietadlo alebo vrtuľník na let z letiska (docs/engine.md) */
  stroj() { const v = mojeS(), K = window.MYPL_HANGAR; if (!v) return null; const r = najdiRogalo(v.id), M = K && K.LETY && K.LETY[r.druh]; return { druh: r.druh, id: r.id, n: (v.d && v.d.m) || r.n, letove: (() => { const L = letoveS(udaje(r, v.d)), z = ubytok(v.op).klz; if (L.sto) L.sto = +(L.sto * z).toFixed(2); if (L.klz) L.klz = +(L.klz * z).toFixed(1); if (L.kles) L.kles = +(L.kles / z).toFixed(2); return L; })(), ...(M ? { model: (scene) => new M(scene, { id: v.id, d: v.d, op: v.op }) } : {}) }; },
  /** vlastné motorové rogalo na let z letiska: { letove: { vz, vl, sto } } alebo null = požičané z letiska */
  trojkolka() { const K = window.MYPL_HANGAR, v = mojeM() || (CFG.hrac && CFG.hrac.hangar && CFG.hrac.hangar.vyb === 'motor' ? { id: 'xt582', d: {}, op: [] } : null) /* požičaná z letiska: školská XT-582 vo výrobných farbách */; return v ? { letove: letoveM(v), ...(K && K.TrikeLet ? { model: (scene) => new K.TrikeLet(scene, { id: v.id, d: v.d, op: v.op }) } : {}) } : null; },
  rogalo() { const v = mojeZ(), K = window.MYPL_HANGAR, pk = mojeP(); if (pk) return K && K.padak ? K.padak({ id: pk.id, d: pk.d, op: pk.op }) : null; /* vlastný padákový klzák z Hangára */ if (!v) return K ? { kolieska: true, model: (scene) => new K.RogaloLet(scene, { id: KLUBOVE, d: {} }) } : null; /* klubové lieta ako predvolené krídlo */ return K ? { letove: letove(v), kolieska: maKolieska(v.id, v.d), model: (scene) => new K.RogaloLet(scene, { id: v.id, d: v.d, op: v.op, dym: dym() || '' }), ...(dym() ? { dym: dym() } : {}) } : null; },
  /** kúpený akrobatický dym '#rrggbb' alebo null, platí pre každý stroj; farba sa môže zmeniť, čítať ju pri zapnutí */
  dym,
  /** vzlet a koniec letu hlási engine, kým nie je menu alebo prihlásenie, nezapisuje sa nič */
  let(co, u) { if (co === 'start' && this.sut) this.sut.vzlet(); if (this.lety) this.lety.let(co, u); },
  /** poloha za letu { lo, la, nm }, engine ju hlási v každom kroku: otočné body súťaže na trati */
  poloha(m) { if (this.sut) this.sut.poloha(m); },
  /** súťažný prelet cez letiská nemá hranicu doletu od letiska */
  bezDoletu() { return !!(this.sut && this.sut.trat()); },
  /** keď je hráč chvíľu v menu, hala hangára sa pripraví vopred */
  vopred() { if (this.vop) this.vop(); },
  /** dym sa dá za letu zapnúť, preto ho obchod ponúka (na serveri MYPL_HG_DYM_VLETE) */
  dymVlete: true,
  /** súťaž o dolet z Veľkého Choča: doplnok panela na štarte { text, volby } (src/planes/sutaz.js) */
  sutaz(id) { return this.sut ? this.sut.panel(id) : null; },
  menu(el, e) {
    if (e.verzia !== 1) return null;
    const { stav } = e, L = () => e.letisko;
    this.THREE = e.THREE; this.stav = stav; this.cas = e.cas; this.toast = e.toast; let hg = null, ide = false, zL = ['liskova'], zS = null;
    const meno = () => { const v = moje(); return (v && v.d.m) || najdiRogalo(v ? v.id : KLUBOVE).n; }, motor = () => !!(CFG.hrac && CFG.hrac.hangar && CFG.hrac.hangar.vyb === 'motor') || !!mojeM() || !!mojeS(), zmena = (vyber) => pm.rogalo(meno(), motor(), vyber, !!moje());
    const vytvor = async () => { const { Hangar } = await casti();
      if (!hg) { hg = this.hangar = new Hangar({ app: e.app, renderer: e.renderer, cam: e.cam, store: e.store, esc: e.esc, touch: e.touch, cfg: e.cfg, suma: e.suma, svetla: e.svetla, obraz: e.obraz, kupa: () => e.snd.kupa && e.snd.kupa({}), zmena: () => zmena(true),
          menu: () => { hg.zavri(); e.otvorMenu(); }, lietaj: () => { hg.zavri(); e.otvorMenu(); zmena(true); pm.leti(); },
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
      cfg: e.cfg, esc: e.esc, store: e.store, touch: e.touch, cas: e.cas, hangar, rezim: (k) => { if (!stav.run) online = k === 'spolu'; }, letiska: e.letiska, imperium: e.imperium,
      lety: () => { if (stav.ready) zL = L().letiska || zL; return zL; }, poplatok: () => stav.ready ? L().choc.poplatok : undefined, starty: () => { if (stav.ready && L().choc.miesta_) zS = L().choc.miesta_; return zS; }, vietor: (id) => { if (!stav.ready || stav.run) return null; pocV = null; return L().choc.vietorStart(id); },
      async let(stroj, letisko, start) {
        if (stav.run) return; for (let i = 0; i < 300 && !stav.ready; i++) { if (!i) e.toast('Krajina sa ešte načítava, o chvíľu letíš…'); await new Promise((r) => setTimeout(r, 100)); } if (!stav.ready || stav.run) return;
        if (stroj === 'zaves' || stroj === 'motor' || mojeM() || mojeS()) try { await casti(); } catch (q) { if (stroj === 'zaves' && mojeZ()) return e.toast(q.message, 'bad'); }
        e.zavriMenu(); await (start !== 'letisko' ? L().choc.letiet(start) : L().letiska ? L().letiet(letisko) : L().letiet()); if (!stav.run) e.otvorMenu();
      },
    });
    if (CFG.hrac && CFG.hrac.sutaz) this.sut = new Sutaz({ data: () => CFG.hrac.sutaz, zmen: (s) => { if (s.reb) Object.assign(CFG.hrac.sutaz, { reg: s.reg || '', reb: s.reb, ...(s.kolo ? { kolo: s.kolo, pohare: s.pohare || [], vitazi: s.vitazi || [] } : {}) }); }, posli: e.posli, toast: e.toast, esc: e.esc, pocasie: () => pocasieV().id, stroj: (q) => (q.druh === 'trat' ? (mojeS() ? najdiRogalo(mojeS().id).druh : 'motor') : mojeP() ? 'padak' : 'rogalo') });
    if (CFG.hrac && CFG.hrac.letyUrl) this.lety = new Lety({ url: CFG.hrac.letyUrl, posli: e.posli, toast: e.toast, plus: () => (pocasieV().id === 'vlastne' ? { poc: 'vlastne' } /* let s vlastným počasím sa do súťaže nehlási */ : this.sut ? this.sut.plus() : {}), zapis: (r) => { if (r.sutaz && this.sut) this.sut.zapis(r.sutaz); CFG.hrac.pilot = r.pilot; CFG.hrac.piloti = r.piloti; pm.karta(); if (r.hangar) { const t0 = treba((moje() || {}).op); CFG.hrac.hangar = r.hangar; const t = treba((moje() || {}).op); if (t && t !== t0) setTimeout(() => e.toast(`Tvoje rogalo potrebuje ${t}. Vybavíš to v hangári.`, 'bad'), 9500); } } });
    // príprava haly vopred: nie na dotyku, nie na pozadí, až po 2,5 s bez pohybu a najviac tri kroky za sekundu; pri chybe sa hala pripraví až pri otvorení
    let tP = performance.now(), tK = 0, koniecV = e.touch ? 1 : 0; for (const u of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(u, () => { tP = performance.now(); }, { passive: true, capture: true });
    this.vop = () => { const t = performance.now(); if (koniecV || ide || document.hidden || t - tP < 2500 || t - tK < 300) return; tK = t; if (!hg) { koniecV = 1; vytvor().then(() => { koniecV = 0; }, (q) => console.warn('Hangár vopred', q)); return; } try { if (hg.vopred()) koniecV = 1; } catch (q) { koniecV = 1; console.warn('Hangár vopred', q); } };
    zmena(false); return { skonci: 'Skončiť lietanie' };
  },
};
