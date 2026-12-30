// Spoločné misie: jeden hráč vedie vlak, druhý mu ako výpravca dáva odchod zo staníc alebo ako posunovač pripraví vozne.
// Dvojicu, prácu pomocníka aj odmenu overuje server (includes/spolocne.php), tu je panel, pozvánky a čakanie na odchod.
export const ROLE = { vypravca: { n: 'výpravca', t: 'dáva odchod zo staníc' }, posunovac: { n: 'posunovač', t: 'pripraví vozne' }, sprievodca: { n: 'sprievodca', t: 'kontroluje lístky a rieši s tebou udalosti' }, domino: { n: 'Domino', t: 'pomáha Karčimu s elektrárňou' }, vozmajster: { n: 'vozmajster', t: 'hľadá a opravuje chyby vo vlaku' }, veterinar: { n: 'veterinár', t: 'kontroluje náklad a stará sa o zvieratá' }, pumpar: { n: 'parťák na drezine', t: 'pumpuje s tebou a robí prácu okolo dreziny' } };
const VEZIE = ['sprievodca', 'domino', 'vozmajster', 'veterinar', 'pumpar'], PRI_VLAKU = ['domino', 'vozmajster', 'veterinar', 'pumpar']; /* nedávajú odchod, robia prácu pri zastávkach */ // pomocníci, ktorí sa vezú vo vlaku vodiča
const CAKA = 40000; // ms, po ktorých dá odchod automatika, keď výpravca neodpovie

export class Spolocne {
  /** h = { app, S, esc, toast, snd, api(telo), on() → Online, nastup(k) = nástup sprievodcu do vlaku, drzi() = vlak čaká na sprievodcu, mapa() = je otvorená mapa } */
  constructor(h) { this.h = h; this.d = null; this.ok = -1; this.cak = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-spol'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); E.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) this[b.dataset.s](b); }); setInterval(() => { if (this.d) this.kresli(); }, 700); }
  /** stav zo servera pri každom spojení */
  stav(d) { if (d === undefined) return; const bol = this.d; this.d = d; if (d && d.vediem && d.rola !== 'posunovac' && !PRI_VLAKU.includes(d.rola)) this.ok = d.posl; if (!d) this.cak = 0; if (!!bol !== !!d) this.H = ''; this.kresli(); if (d && this.nas) { this.nas = 0; this.nastup(); } }
  get vediem() { return !!(this.d && this.d.vediem); }
  /** smie vlak vodiča odísť zo stanice st? kým výpravca nedá odchod, chvíľu čaká */
  smie(st, now) {
    const d = this.d; if (this.h.drzi()) return false;  if (!d || !d.vediem || d.rola === 'posunovac' || PRI_VLAKU.includes(d.rola)) { this.cak = 0; return true; } if (this.ok === st) return true; if (this.cakSt !== st || !this.cak) { this.cakSt = st; this.cak = now; this.h.on().radio(d.meno, d.rola === 'sprievodca' ? 'Tu sprievodca, hneď ti dám súhlas na odchod.' : 'Som tvoj výpravca, hneď ti dám odchod.'); this.kresli(); } return now - this.cak > CAKA;
  }
  odisiel() { this.cak = 0; this.kresli(); }
  async volaj(b, ok) { try { const r = await this.h.api(b); if (r.spol !== undefined) this.stav(r.spol); if (ok) this.h.toast(ok); return r; } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); return null; } }
  /** pozve hráča id; pomaham = pracovať chce ten, kto pozýva */
  pozvi(id, rola, pomaham) { return this.volaj({ akcia: 'spolpozvi', komu: id, rola, pomaham: pomaham ? 1 : 0 }, 'Pozvánka odišla, počkaj na odpoveď.'); }
  async koniec(b) { if (!b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj ukončiť?'; return; } await this.volaj({ akcia: 'spolkoniec' }, 'Spoločná jazda sa skončila.'); this.d = null; this.kresli(); }
  async odchod(b) { const q = this.druhy(); if (!q) return; b.disabled = true; if (await this.volaj({ akcia: 'spolodchod', st: q.d.stoji })) this.h.snd.radio(0.6); this.H = ''; this.kresli(); }
  /** sprievodca nastúpi do vlaku vodiča */
  nastup() { const d = this.d; if (d && !d.vediem && VEZIE.includes(d.rola) && this.druhy()) this.h.nastup('h' + d.s, d.rola); }
  druhy() { return this.d && this.h.on().hraci.find((x) => x.id === this.d.s); }
  /** správy medzi hráčmi; true = spracovaná */
  sprava(m) {
    if (!/^spol/.test(m.typ)) return false; const { esc, toast, snd } = this.h, on = this.h.on(), kto = m.meno;
    if (m.typ === 'spolpozvi') { const r = ROLE[m.text] || ROLE.vypravca; snd.radio(0.7); on.radio(kto, m.text === 'veterinar' && !m.ciel ? 'Zahrajme si spolu misie farmy. Ja vediem vlak, ty budeš veterinár: kontroluješ náklad a staráš sa o zvieratá. Za prácu dostaneš až polovicu mojej odmeny.' : m.text === 'pumpar' ? (m.ciel ? 'Poďme spolu na misiu s drezinou. Ty ju povedieš, ja budem pumpovať s tebou.' : 'Poď so mnou na misiu s drezinou na Oravu. Pumpujeme obaja a odmenu dostane každý celú.') : m.text === 'domino' ? (m.ciel ? 'Zahrajme si spolu Karčiho misie. Ty budeš Karči a povedieš elektráreň, ja budem Domino.' : 'Zahrajme si spolu Karčiho misie. Ja som Karči a vediem elektráreň, ty budeš Domino a pomáhaš mi. Za prácu dostaneš až polovicu mojej odmeny.') : m.text === 'vozmajster' ? (m.ciel ? 'Poďme spolu na opravárske misie z Liptovského Mikuláša. Ty povedieš vlak, ja budem vozmajster.' : 'Poďme spolu na opravárske misie z Liptovského Mikuláša. Ja vediem vlak, ty budeš vozmajster. Odmenu dostaneme obaja celú.') : m.ciel ? `Chcem ti pomáhať ako ${r.n}${m.text === 'sprievodca' ? '' : ', ' + r.t}. Pôjdeme spolu?` : `Poď so mnou jazdiť ako ${r.n}: ${m.text === 'sprievodca' ? 'kontroluješ lístky a riešime spolu udalosti' : r.t}. Za prácu dostaneš až polovicu mojej odmeny.`, () => this.volaj({ akcia: 'spolano', pozvanka: m.id }, `Jazdíš spolu s hráčom <b>${esc(kto)}</b>.`).then(() => this.nastup()), () => this.volaj({ akcia: 'spolnie', pozvanka: m.id }), ['Ideme spolu', 'Odmietnuť', 'Idem s tebou.', 'Teraz nemôžem.']); }
    else if (m.typ === 'spolano') { snd.beep(990, 0.2); toast(`<b>${esc(kto)}</b> súhlasí, jazdíte spolu.`); this.nas = 1; }
    else if (m.typ === 'spolnie') toast(`<b>${esc(kto)}</b> teraz nemôže.`, 'bad');
    else if (m.typ === 'spolkoniec') { this.d = null; toast(`<b>${esc(kto)}</b> ukončil spoločnú jazdu.`); }
    else if (m.typ === 'spolodchod') { this.ok = m.ciel; snd.radio(0.6); }
    else if (m.typ === 'spolvozne') toast(`<b>${esc(kto)}</b> si vzal tvoje vozne: ${esc(m.text)}.`);
    else if (m.typ === 'spolodmena') { snd.beep(990, 0.3); toast(`Spoločná misia je splnená, tvoja odmena: <b>${esc(m.text)}</b>.`); }
    this.kresli(); return true;
  }
  kresli() {
    const d = this.d, E = this.el, e = this.h.esc, vid = !!d && (this.h.S.run || this.h.mapa()) && !(VEZIE.includes(d.rola) && !d.vediem && this.h.S.sleduj === d.s && !this.h.mapa()); /* sprievodca vo vlaku má vlastný panel */ E.hidden = !vid; if (!vid) return; E.dataset.m = this.h.mapa() ? 1 : 0; const q = this.druhy(), r = ROLE[d.rola], on = this.h.on(); let t = '', tl = '';
    const uloh = [0, 1, 2, 3].filter((i) => (d.rola === 'pumpar' ? d.dr : d.kar) >> i & 1).length, z = d.karn || 3; if (d.vediem) t = d.rola === 'veterinar' ? `Veterinár má hotové úlohy: ${uloh}${d.karc ? ` z ${z}` : ''}.` : d.rola === 'pumpar' ? (d.dm ? `Parťák má hotové úlohy: ${uloh} z 3.` : 'V menu Hrať, Jazda online vyber misiu s drezinou, parťák pôjde s tebou.') : d.rola === 'domino' ? `Ty si Karči. Domino má hotové úlohy: ${uloh} z 3.` : d.rola === 'vozmajster' ? `Vedieš vlak. Vozmajster má hotové úlohy: ${uloh} z 3.` : d.rola === 'sprievodca' ? (this.cak && this.ok !== this.cakSt ? 'Čakáš na jeho súhlas na odchod.' : `Lístky ${d.lis}, udalosti ${d.hot}.`) : d.rola === 'vypravca' ? (this.cak && this.ok !== this.cakSt ? 'Čakáš na jeho odchod.' : `Odchodov od neho: ${d.odchody}.`) : d.voz ? `Vozňov od neho: ${d.voz}.` : 'Pripraví ti vozne, potom si ich pripoj.';
    else if (!q) t = 'Vodič teraz nie je v hre.'; else if (VEZIE.includes(d.rola)) { const tu = this.h.S.sleduj === d.s; t = d.rola === 'pumpar' ? (d.dm ? `Hotové úlohy: ${uloh} z 3. ${d.drc > uloh ? 'Drezina na teba čaká.' : 'Na celú odmenu treba aspoň dve.'}` : `${e(d.meno)} ešte vyberá misiu. Nastúp, keď bude na drezine.`) : PRI_VLAKU.includes(d.rola) ? `Hotové úlohy: ${uloh}${d.rola !== 'veterinar' || d.karc ? ` z ${z}` : ''}. ${d.rola === 'domino' ? (d.karc > uloh ? 'Karči na teba čaká.' : 'Ďalšia príde, keď Karči zastaví.') : d.karc > uloh ? 'Vlak na teba čaká.' : 'Ďalšia príde, keď vlak zastaví.'}` : tu ? `Lístky ${d.lis}, udalosti ${d.hot}.` : 'Nastúp do jeho vlaku.'; if (!tu) tl = '<button class="main" data-s="nastup">Nastúpiť</button>'; } else if (d.rola === 'vypravca') { const stoji = q.d.stoji >= 0 && Math.abs(q.d.v) < 0.1; t = stoji ? `Stojí v stanici <b>${e(on.meno(q.d.stoji))}</b>.` : `Ide ${Math.round(Math.abs(q.d.v) * 3.6)} km/h${q.d.st >= 0 ? ' k stanici ' + e(on.meno(q.d.st)) : ''}.`; if (stoji) tl = d.posl === q.d.stoji ? '<p>Odchod si už dal.</p>' : '<button class="main" data-s="odchod">Dať odchod</button>'; }
    else t = d.voz ? `Vzal si od teba vozňov: ${d.voz}.` : 'Priveď aspoň 3 vozne do stanice, kde stojí, a odpoj ich. Vodič si ich pripojí.';
    const H = `<div class="hl"><b>${d.vediem ? 'Pomáha ti' : 'Pomáhaš hráčovi'} ${e(d.meno)}</b><span class="malo">${r.n}</span></div><p>${t}</p><div class="tl2">${tl}<button data-s="koniec">Ukončiť</button></div>`; if (H !== this.H) { this.H = H; E.innerHTML = H; }
  }
}
/** tlačidlá na mape pri vybranom hráčovi */
let karci = false, opravar = false, drezina = false;
/** hráč zachránil drezinu, môže si pozvať parťáka */
export const povolDrezinu = (cfg) => { drezina = !!(cfg && cfg.drez && cfg.drez.u); };
/** opravárske misie pre dvoch sú otvorené */
export const povolOpravar = (x) => { opravar = !!x; };
/** hráč má Karčiho misie, môže niekoho pozvať ako Domina */
export const povolKarciho = (x) => { karci = !!x; };
let farma = false;
/** hráč má farmu s misiami pre dvoch, môže pozvať veterinára */
export const povolFarmu = (x) => { farma = !!x; }, maFarmu = () => farma;
export const pozvankyHtml = (id) => `<div class="hls">${drezina ? `<button data-a="spolu" data-r="pumpar" data-id="${id}">Misie s drezinou: vediem, pumpujeme obaja</button>` : ''}${karci ? `<button data-a="spolu" data-r="domino" data-id="${id}">Karčiho misie: ja Karči, on Domino</button>` : ''}${opravar ? `<button data-a="spolu" data-r="vozmajster" data-id="${id}">Opravárske misie: vediem, on je vozmajster</button><button data-a="spolu" data-r="vozmajster" data-p="1" data-id="${id}">Opravárske misie: on vedie, ja som vozmajster</button>` : ''}${farma ? `<button data-a="spolu" data-r="veterinar" data-id="${id}">Misie fariem: ja vediem, on je veterinár</button>` : ''}<button data-a="spolu" data-r="vypravca" data-id="${id}">Vediem, on je výpravca</button><button data-a="spolu" data-r="posunovac" data-id="${id}">Vediem, on posunuje</button><button data-a="spolu" data-r="vypravca" data-p="1" data-id="${id}">On vedie, ja som výpravca</button><button data-a="spolu" data-r="posunovac" data-p="1" data-id="${id}">On vedie, ja posunujem</button><button data-a="spolu" data-r="sprievodca" data-id="${id}">Vediem, on je sprievodca</button><button data-a="spolu" data-r="sprievodca" data-p="1" data-id="${id}">On vedie, ja som sprievodca</button><button data-a="spolu" data-r="posun" data-id="${id}">Posun v mojej stanici</button></div>`;
