// Hlavné menu hry My Planes. Vychádza z menu My Trains (src/menu.js): spoločné stránky ostávajú, vlakové prvky sa skryjú a pribudnú letové.
// Vlakové prvky sa nemažú, lebo ich src/main.js ďalej číta a prepisuje. Farby a skrývanie sú v src/planes/planes.css.
import { ikona } from '../menu-ikony.js';
import { dotyk } from '../telefon.js';
import { PlanesVycvik, vysledokTestu } from './vycvik.js';

/** stroje v hangári; kam = funkcia, ktorá ho pripraví (pozri h.let v main.js) */
/** letiská, na ktorých sa v My Planes začína; id ako MYTN_LETISKA v includes/letiska.php. Vlastniť ich netreba. */
export const LETISKA = [{ id: 'kosice', n: 'Košice', p: 'Veľké letisko na východe, okolo Slanské vrchy.' }, { id: 'poprad', n: 'Poprad', p: 'Najvyššie položené letisko, hneď pod Tatrami.' }, { id: 'liskova', n: 'Lisková', p: 'Trávnatá dráha pri Ružomberku, na dohľad od Choča.' }];

export const STROJE = [
  { id: 'zaves', n: 'Závesné rogalo', p: 'Bez motora. Rozbehneš sa dolu svahom a výšku získaš vo vetre nad hrebeňom alebo v stúpavom prúde.', info: [['Štart', 'Predný Choč']], choc: 1 },
  { id: 'motor', n: 'Motorové rogalo', p: 'S motorom a kolesami. Vzlietneš z letiska, ktoré si zvolíš, a výšku držíš plynom.', info: [['Štart', 'Z letiska']] },
  { id: 'padak', n: 'Padákový klzák', p: 'Najpomalší a najľahší. Štartuje sa z kopca s naplneným padákom nad hlavou.', caka: 1 },
];
const REZIMY = [['volne', 'Voľné lietanie', 'Vyberieš si stroj a letíš, kam ťa vietor pustí. Ostatných pilotov vidíš vo vzduchu.', 'Letíš, kam chceš'], ['spolu', 'Lietať online', 'Spoločné lety s priateľmi v rovnakom vetre.', 'Spoločné lety', 1], ['ulohy', 'Letové úlohy', 'Presné pristátie, dolet, výška a misie z letísk.', 'Pristátie, dolet, misie', 1], ['odlozene', 'Odložené stroje', 'Pokračuješ pri stroji presne tam, kde si pristál.', 'Kde si pristál', 1]];
const CAKA = '<em>Pripravujeme</em>', KLAVESY = [['Rozbeh, zrýchliť alebo plyn', 'W'], ['Spomaliť, pristáť', 'S'], ['Zatáčať', 'A a D'], ['Nasadnúť a vystúpiť', 'E'], ['Pohľad zvonku alebo z rogala', 'C']];
const DOTYK = ['Kruh vľavo hore: rozbeh, zrýchliť alebo plyn.', 'Kruh dole: spomaliť a pristáť.', 'Kruh do strán: zatáčať.', 'Ťahaním po obrazovke sa rozhliadneš.'];
export const str = (k, t, telo) => `<section data-s="${k}" class="pl"><header><button type="button" class="spat" data-spat="">‹ Menu</button><h2>${t}</h2></header>${telo}</section>`;
export const neskor = (t) => `<p class="popis">${t}</p><div class="dole"><i></i><button type="button" class="main pl-sp" data-spat="">Späť do menu</button></div>`;

/** h = { cfg, esc, store, touch, let(id stroja, id letiska), lety() → letiská, z ktorých sa dá letieť, letiska() → ceny a vlastníctvo, imperium(druh, id) otvorí Moje impérium, uvod = samostatné menu bez hry (src/planes/uvod.js) } */
export class PlanesMenu {
  constructor(menu, h) {
    Object.assign(this, { el: menu, h }); const { cfg, esc } = h, q = (s) => menu.querySelector(s), skry = (s) => menu.querySelectorAll(s).forEach((e) => e.classList.add('pl-skry')), nav = q('nav');
    const LET = `<button type="button" class="main pl-go"${h.uvod ? ' disabled' : ''}>${h.uvod ? 'Pripravujeme' : 'Letieť'}</button>`; menu.classList.add('mt-pl'); menu.dataset.pl = 1; this.vyb = STROJE.find((s) => s.id === h.store.get('plStroj', '') && !s.caka) || STROJE[1]; this.letisko = LETISKA.find((l) => l.id === h.store.get('plLetisko', '')) || LETISKA[2]; this.ceny = cfg.letiska || []; document.title = 'My Planes';
    q('h1').textContent = 'My Planes'; q('nav [data-str=hrat] small').textContent = 'Voľné lietanie';
    // ponuka: letové položky na miestach vlakových
    const tl = (k, ik, t) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.str = k; b.innerHTML = t + ikona(ik); return b; }; skry('nav [data-str=vycvik],nav [data-str=depo],nav [data-str=karta],nav .nvt,nav [data-m=inst]'); q('nav [data-str=hrat]').before(tl('plvyc', 'vycvik', 'Výcvik')); q('nav [data-str=depo]').after(tl('hangar', 'depo', 'Hangár')); q('nav [data-str=karta]').after(tl('pilot', 'karta', 'Karta pilota'));
    if (cfg.trainsUrl) { const a = document.createElement('button'); a.type = 'button'; a.className = 'vl'; a.onclick = () => { location.href = cfg.trainsUrl; }; a.innerHTML = '<span>Prejsť do </span>My Trains' + VLAK; nav.append(a); }
    if (cfg.pocasieUrl) q('.foot .preh').insertAdjacentHTML('beforebegin', `<a href="${esc(cfg.pocasieUrl)}">Editor počasia</a> · `); // len správca
    // stránka Hrať: vlastné režimy a riadok s výberom stroja, pôvodné ostanú skryté
    const S = q('section[data-s=hrat]'); skry('section[data-s=hrat]>:not(header):not(.dole):not([data-m=ide])'); skry('section[data-s=hrat] .dole>:not([data-m=leave])'); skry('.rezm,.sut');
    const rez = (b) => REZIMY.map(([k, t, p, kr, c = h.uvod], i) => `<button type="button" data-pr="${k}" aria-pressed="${!i}"${c ? ' disabled' : ''}><strong>${t}</strong>${b ? `<small>${c ? 'Pripravujeme' : kr}</small>` : p + (c ? CAKA : '')}</button>`).join('');
    S.querySelector('.dole').insertAdjacentHTML('beforebegin', `<div class="rez pl-rez" role="group" aria-label="Herný režim">${rez()}</div><div class="pl-lv"><h3>Kde začneš</h3><div class="rez pl-let" role="group" aria-label="Miesto štartu">${LETISKA.map((l) => `<button type="button" data-pl="${l.id}"><strong>${l.n}</strong>${l.p}<em></em></button>`).join('')}<button type="button" data-pl="choc"><strong>Predný Choč</strong>Závesné rogalo z kopca, 1&nbsp;180 m nad morom.<em></em></button></div><p class="pl-kup"></p></div>`); q('.rezm').insertAdjacentHTML('afterend', `<div class="rezm" role="group" aria-label="Herný režim">${rez(1)}</div>`);
    S.querySelector('.dole').insertAdjacentHTML('beforeend', `<p class="pl-ide">Hra je otvorená. Iný stroj si vyberieš, keď lietanie skončíš.</p><div class="suh pl-suh"></div><button type="button" data-str="hangar" class="pl-zm">Zmeniť</button>${LET}`);
    menu.insertAdjacentHTML('beforeend', str('hangar', 'Hangár', `<p class="popis">Vyber si stroj. Motorové rogalo štartuje z letiska, ktoré si zvolíš na stránke Hrať, a vlastniť ho nemusíš. Závesné rogalo štartuje z Predného Choča, za vyvezenie na kopec sa platí malý poplatok. Majiteľ letiska Lisková ho má zadarmo.</p><div class="rez pl-str" role="group" aria-label="Stroj">${STROJE.map((s) => `<button type="button" data-ps="${s.id}"${s.caka ? ' disabled' : ''}><strong>${s.n}</strong>${s.p}${s.caka ? CAKA : `<small>${esc(s.info[0][1])}</small>`}</button>`).join('')}</div><div class="dole"><i></i>${LET}</div>`)
      + str('plvyc', 'Výcvik pilota', '<div class="pl-vyc"></div>') + str('pilot', 'Karta pilota', '<div class="pl-karta"></div>'));
    this.vycvik = new PlanesVycvik(q('.pl-vyc'), { esc, store: h.store, touch: h.touch, zmena: () => this.karta() });
    // stránka Ovládanie: najprv lietanie, spoločné klávesy ostávajú pod ním
    q('section[data-s=ovl] header').insertAdjacentHTML('afterend', `<div class="pl-ovl"><h3>Lietanie</h3>${h.touch ? `<ul class="zdr">${DOTYK.map((t) => `<li>${t}</li>`).join('')}</ul>` : KLAVESY.map(([t, k]) => `<div class="klr"><span>${t}</span><kbd>${k}</kbd></div>`).join('')}${h.uvod ? '' : '<h3>Chôdza a vlaky</h3>'}</div>`);
    this.poz = document.createElement('div'); this.poz.className = 'pl-poz'; menu.before(this.poz); // pozadie menu, kým sa nelieta
    menu.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; if (b.dataset.pl === 'choc') { this.vyb = STROJE.find((s) => s.choc); h.store.set('plStroj', this.vyb.id); this.kresli(); } else if (b.dataset.pl) { this.letisko = LETISKA.find((l) => l.id === b.dataset.pl); h.store.set('plLetisko', this.letisko.id); if (this.vyb.choc) { this.vyb = STROJE.find((s) => s.id === 'motor'); h.store.set('plStroj', 'motor'); } this.kresli(); } else if (b.dataset.kup) h.imperium('letisko', b.dataset.kup); else if (b.dataset.ps) { this.vyb = STROJE.find((s) => s.id === b.dataset.ps); h.store.set('plStroj', this.vyb.id); this.kresli(); } else if (b.dataset.str === 'hangar' && h.hangar) h.hangar(); else if (b.classList.contains('pl-go')) h.let(this.vyb.id, this.letisko.id); else if (b.dataset.pr && b.parentNode.classList.contains('rezm')) q('nav [data-str=hrat]').click(); if (b.dataset.str === 'hrat' || b.dataset.pr) this.nacitaj(); }); this.kresli();
  }
  /** stroj vybraný v hangári (src/planes/hangar.js); n = názov závesného rogala, vyber = prepnúť naň aj menu */
  rogalo(n, motor, vyber) { this.zav = n; if (vyber) { this.vyb = STROJE.find((s) => s.id === (motor ? 'motor' : 'zaves')); this.h.store.set('plStroj', this.vyb.id); } this.kresli(); }
  /** ceny a vlastníctvo letísk; po kúpe v časti Moje impérium sa načítajú pri ďalšom otvorení stránky Hrať */
  async nacitaj() { const { h } = this; if (!h.letiska || !h.cfg.hrac) return; try { this.ceny = await h.letiska(); } catch { /* bez cien sa lietať dá */ } this.kresli(); }
  /** poplatok za vyvezenie na Predný Choč, majiteľ letiska Lisková neplatí; strhne ho server pri vyvezení */
  get vyvoz() { if ((this.ceny.find((q) => q.id === 'liskova') || {}).ja) return 0; const p = this.h.poplatok && this.h.poplatok(); return p ?? this.h.cfg.poplatok ?? 50; }
  /** karta pilota: čo sa už vie; úroveň, hodiny a odznaky pribudnú, keď sa lety začnú zapisovať na server */
  karta() {
    const { h, el } = this, { esc, cfg } = h, H = cfg.hrac, E = el.querySelector('.pl-karta'); if (!E) return; if (!H) { E.innerHTML = neskor(`Karta pilota je pre prihlásených hráčov.${cfg.loginUrl ? ` <a href="${esc(cfg.loginUrl)}">Prihlásiť sa</a>` : ''}`); return; }
    const t = vysledokTestu(h.store), eur = H.eur ?? (H.profil && H.profil.peniaze) ?? 0, L = LETISKA.filter((l) => (this.ceny.find((q) => q.id === l.id) || {}).ja).map((l) => l.n), G = H.hangar, riad = [['Pilot', H.meno], ['Eurá', Number(eur).toLocaleString('sk') + ' €', 'Spoločné s My Trains'], ['Cvičný test', t === null ? 'Ešte nie' : `${t} z 10`], ['Vlastné letiská', L.length ? L.join(', ') : 'Žiadne'], ...(G ? [['Vlastné rogalá', String(G.moje.length)]] : []), ['Obľúbený štart', this.vyb.choc ? 'Predný Choč' : 'Letisko ' + this.letisko.n]];
    E.innerHTML = `<div class="pl-ud">${riad.map(([a, b, c]) => `<div>${a}<b>${esc(b)}</b>${c ? `<small>${c}</small>` : ''}</div>`).join('')}</div><h3>Pripravujeme</h3><p class="popis">Úroveň pilota, nalietané hodiny, najdlhší a najvyšší let, odznaky, denné výzvy a rebríček pilotov.</p><div class="dole"><i></i><button type="button" data-str="plvyc">Výcvik pilota</button></div>`;
  }
  get lety() { return this.h.lety ? this.h.lety() : []; }
  kresli() {
    const { h, el, vyb, letisko: L } = this, { esc, cfg } = h, c = (id) => this.ceny.find((q) => q.id === id) || {}, da = (id) => id === 'choc' || this.lety.includes(id), V = this.vyvoz, D = c(L.id), eur = (n) => Number(n).toLocaleString('sk') + ' €', kup = (id, t) => (h.uvod ? (cfg.trainsUrl ? `<a href="${esc(cfg.trainsUrl)}">${t}</a>` : '') : h.imperium && cfg.hrac ? `<button type="button" class="od" data-kup="${id}">${t}</button>` : '');
    el.querySelector('.pl-suh').innerHTML = [['Stroj', vyb.choc && this.zav || vyb.n], ...(vyb.choc ? [...vyb.info, ['Vyvezenie', V ? eur(V) : 'Zadarmo']] : [['Štart', 'Letisko ' + L.n]])].map(([a, b]) => `<div>${a}<b>${esc(b)}</b></div>`).join('');
    el.querySelectorAll('[data-ps]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ps === vyb.id)));
    el.querySelectorAll('[data-pl]').forEach((b) => { const id = b.dataset.pl; b.setAttribute('aria-pressed', String(vyb.choc ? id === 'choc' : id === L.id)); b.querySelector('em').textContent = [id === 'choc' && (V ? `Vyvezenie ${eur(V)}` : 'Vyvezenie zadarmo'), c(id).ja && 'Tvoje letisko', !h.uvod && !da(id) && 'Let pripravujeme'].filter(Boolean).join(' · '); });
    el.querySelector('.pl-kup').innerHTML = vyb.choc ? (V ? `Vyvezenie na Predný Choč stojí ${eur(V)}. Majiteľ letiska Lisková ho má zadarmo. ${kup('liskova', h.uvod ? 'Kúpiť v My Trains' : 'Kúpiť letisko')}` : 'Letisko Lisková je tvoje, vyvezenie na Predný Choč máš zadarmo.') : D.ja ? `Letisko ${L.n} je tvoje. ${kup(L.id, 'Otvoriť Moje impérium')}` : `Letisko ${L.n} vlastniť nemusíš.${D.caka ? ' Predávať sa začne neskôr.' : ` ${D.cena ? `Kúpiť sa dá za ${eur(D.cena)}` : 'Kúpiť sa dá'} v časti Moje impérium. ${kup(L.id, h.uvod ? 'Kúpiť v My Trains' : 'Kúpiť letisko')}`}`;
    this.karta();
    if (!h.uvod) el.querySelectorAll('.pl-go').forEach((b) => { b.disabled = !vyb.choc && !da(L.id); b.textContent = b.disabled ? 'Pripravujeme' : 'Letieť'; });
  }
}
const VLAK = '<svg class="mi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4M9 14h.01M15 14h.01"/></svg>';

const TIPY = ['Vietor nad svahom stúpa. Drž sa nad náveternou stranou kopca.', 'Krúžiace vtáky prezradia stúpavý prúd.', 'Stužka na štarte ukazuje, kam fúka vietor.', 'Pred pristátím vyrovnaj let a tesne nad zemou spomaľ.', 'V zákrute klesáš rýchlejšie ako v priamom lete.', 'Variometer pípa, keď stúpaš. Čím rýchlejšie, tým častejšie.', 'Mapa a Moje impérium sú spoločné s My Trains.'];
const TEXTY = [[/^Skladám rušeň/, 'Skladám krídlo…'], [/^Staviam stanicu/, 'Pripravujem letisko…'], [/^Pristavujem vlak/, 'Chystám rogalo na štart…'], [/okolie trate/, 'Dolaďujem krajinu…'], [/^Pripravujem odchod/, 'Pripravujem štart…'], [/^Odchod!/, 'Štart!']];
/** pilot na rogale namiesto vlaku; rovnaká kresba je v includes/page.php, kým sa hra sťahuje */
const ROGALO = '<path class="kr" d="M116 12 L30 2 Q52 10 20 15 L62 17 Z"/><path class="pa" d="M116 12 L62 17 L20 15 Q44 11 62 11 Z"/><path class="la" d="M70 15 L58 38 H76 L70 15M116 12 L76 38M24 14 L58 38M66 15 L64 27"/><path class="po" d="M28 29 Q48 23 70 26 L80 27 Q82 31 78 33 L66 34 Q46 36 28 31Z"/><circle class="hl" cx="84" cy="27" r="4.6"/>';
/** hangár, ktorého vráta sa otvárajú podľa toho, koľko je pripravené (trieda pl-vr, src/planes/vstup.js) */
const VRATA = '<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax meet"><path class="h1" d="M0 190 V92 Q200 -50 400 92 V190Z"/><path class="h2" d="M34 190 V84 H366 V190Z"/><path class="h3" d="M34 190 L150 120 H250 L366 190Z"/><g class="h4"><path d="M200 118 L112 150 Q150 142 200 146 Q250 142 288 150Z"/><path d="M200 146 L184 176 H216Z" fill="none" stroke-width="2.5"/></g><svg x="34" y="84" width="332" height="106"><g class="v1"><path d="M0 0H166V106H0Z"/><path class="vs" d="M41 0V106M83 0V106M125 0V106"/></g><g class="v2"><path d="M166 0H332V106H166Z"/><path class="vs" d="M207 0V106M249 0V106M291 0V106"/></g></svg><path class="h5" d="M0 92 Q200 -50 400 92 L384 92 Q200 -32 16 92Z"/></svg>';
const TIPY_H = ['V hangári chodíš pešo ako v depe. Klávesom C prepneš na voľnú kameru.', 'Pri stroji stlač E a pozri sa naň z miesta pilota.', 'Farby a vzory si v obchode vyskúšaš ešte pred kúpou.', 'Akrobatický dym kúpiš raz a máš ho na všetkých strojoch.', 'Klikni na ktorýkoľvek stroj v hale a kamera ťa k nemu prenesie.'];
/** obrazovka načítania s letovými nápismi a tipmi */
export function planesNacitanie(nac) {
  const stav = nac.stav, b = nac.q('.nc b'); if (b) b.textContent = 'My Planes'; nac.el.classList.add('pl-nac'); { const v = nac.q('.nk svg'); if (v) v.innerHTML = ROGALO; const d = document.createElement('div'); d.className = 'pl-ha'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = VRATA; nac.q('.nk').before(d); } nac.stav = function (p, t) { const q = t && TEXTY.find(([r]) => r.test(t)); stav.call(this, p, q ? q[1] : t); };
  nac.tip = function () { const hg = this.el.classList.contains('pl-vr'), L = (hg ? TIPY_H : TIPY).filter((t) => t !== this.t && (!hg || !dotyk || !/láves|lačidlo E|stlač E/.test(t))); this.t = L[Math.random() * L.length | 0]; const e = this.q('small'); if (e) e.textContent = this.t; }; nac.tip();
}
