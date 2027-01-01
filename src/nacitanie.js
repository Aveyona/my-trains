// Obrazovka načítania: vlak ide po koľaji podľa toho, koľko trate a krajiny je hotovej. Pod ňou sa hra nekreslí, preto je načítanie rýchlejšie.
import { dotyk } from './telefon.js';
const TIPY = ['Koliesko myši je jedna páka: hore pridá ťah, dole brzdí.', 'Brzdiť začni včas, ťažký nákladný vlak zastavuje aj kilometer.', 'Klávesom C prepneš pohľad z kabíny von.', 'Cieľ zadáš klikom na stanicu vo veľkej mape, výhybky sa postavia samy.', 'Za príchod načas je odmena o 20 % vyššia.', 'V jazde online idú vlaky podľa skutočného poriadku.', 'Klávesom L vstaneš zo sedačky a prejdeš sa po vlaku.', 'Pešo robíš všetko klávesom E: otvoríš dvere, nastúpiš, vojdeš do stanice, prečítaš tabuľu.', 'V Depe si kúpiš vlastný rušeň a pomaľuješ ho, ako chceš.', 'Bočné misie prídu cez vysielačku, odpovieš klávesom 1 alebo 2.', 'Keď je načítanie pomalé, zmenši v Nastaveniach vzdialenosť objektov.', 'Klávesy si zmeníš v menu Ovládanie.', 'Sprievodca zatvorí dvere, až keď všetci nastúpia. Počkaj na povolenie.', 'V zime sa kolesá šmýkajú skôr, ťah pridávaj postupne.'];
const TIPY_DOTYK = ['Pravá páka pridáva ťah, ľavá brzdí. Strany si vymeníš v menu Ovládanie.', 'Pohľad z kabíny von prepneš tlačidlom s okom.', 'Potiahnutím po obrazovke sa rozhliadneš, dvoma prstami priblížiš.', 'Naširoko uvidíš z kabíny viac.', 'Svetlá, stierače aj vysielačku ovládaš ťuknutím na pult. Vo Funkciách rušňovodiča vpravo hore je okienko, vstávanie, pohľad a vozne.', 'Húkačku drž a potiahni hore, ozve sa vysoký tón. Potiahnutím dole zapískaš.', ...TIPY.filter((t) => !/lávesy|lávesom|koliesko|klikom/i.test(t))];
const HTML = '<div class="nc"><b>My Trains</b><p role="status">Načítavam hru…</p><div class="nk"><i></i><svg viewBox="0 0 120 44" aria-hidden="true"><path class="lu" d="M118 24 L170 14 V38 L118 30Z"/><path d="M6 12h92l14 12v10H2V20z"/><path class="ok" d="M92 15h6l9 8H92zM14 16h10v7H14zM34 16h10v7H34zM54 16h10v7H54zM74 16h10v7H74z"/><path class="pa" d="M2 27h110v3H2z"/><circle cx="18" cy="37" r="5"/><circle cx="34" cy="37" r="5"/><circle cx="80" cy="37" r="5"/><circle cx="96" cy="37" r="5"/></svg></div><small></small></div>';

export class Nacitanie {
  constructor() {
    this.el = document.getElementById('mytn-nac'); if (!this.el) { this.el = document.createElement('div'); this.el.id = 'mytn-nac'; document.body.append(this.el); } if (!this.el.firstElementChild) this.el.innerHTML = HTML;
    { const d = document.createElement('div'); d.className = 'dlho'; d.textContent = 'Trvá to dlhšie ako zvyčajne. Pri prvom spustení si prehliadač pripravuje grafiku, nechaj ho chvíľu pracovať.'; this.q('.nc').append(d); } /* ukáže sa samo po 25 s, aj keď je hra práve zaneprázdnená */
    this.p = 0; this.on = !this.el.hidden; this.od = performance.now(); this.tip(); this.casovac = setInterval(() => this.on && this.tip(), 6000);
  }
  q(s) { return this.el.querySelector(s); }
  tip() { const L = (dotyk ? TIPY_DOTYK : TIPY).filter((t) => t !== this.t); this.t = L[Math.random() * L.length | 0]; const e = this.q('small'); if (e) e.textContent = this.t; }
  /** p = 0 až 1, späť sa neposunie */
  stav(p, text) { if (!this.on) return; text = this.drz || text; /* drz = nápis, ktorý ostane po celý čas */ this.p = Math.max(this.p, Math.min(1, p)); this.el.classList.add('js'); this.el.style.setProperty('--p', this.p.toFixed(3)); const e = this.q('p'); if (text && e.textContent !== text) e.textContent = text; }
  otvor(text) { if (this.on) { this.stav(0, text); return; } this.on = true; if (this.zmena) this.zmena(true); this.p = 0; this.od = performance.now(); this.el.classList.remove('von'); this.el.hidden = false; this.tip(); this.stav(0.02, text); }
  zavri() { if (!this.on) return; this.on = false; if (this.zmena) this.zmena(false); this.drz = ''; this.el.classList.add('von'); setTimeout(() => { if (!this.on) this.el.hidden = true; }, 450); }
  /** správa hráčovi namiesto tipov; tl = [[nápis, funkcia], …] */
  sprava(h, tl = []) { let e = this.q('.spr'); if (!e) { e = document.createElement('div'); e.className = 'spr'; e.setAttribute('role', 'alert'); this.q('.nc').append(e); } e.innerHTML = h; this.el.classList.add('sp'); if (tl.length) { const d = document.createElement('div'); for (const [t, fn] of tl) { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = fn; d.append(b); } e.append(d); } }
  bezSpravy() { const e = this.q('.spr'); if (e) e.remove(); this.el.classList.remove('sp'); }
  /** nechá prehliadač nakresliť stav pred dlhou prácou */
  dych() { return new Promise((r) => { let h = 0; const k = () => { if (!h) { h = 1; r(); } }; requestAnimationFrame(() => setTimeout(k, 0)); setTimeout(k, 120); }); }
}
