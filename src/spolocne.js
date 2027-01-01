// Spoločné misie: jeden hráč vedie vlak, druhý mu ako výpravca dáva odchod zo staníc alebo ako posunovač pripraví vozne.
// Dvojicu, prácu pomocníka aj odmenu overuje server (includes/spolocne.php), tu je panel, pozvánky a čakanie na odchod.
export const ROLE = { pomocnik: { n: 'pomocník', t: 'chystá vlak na odchod, prehadzuje výhybky a stará sa oň celú cestu' }, vypravca: { n: 'výpravca', t: 'dáva odchod zo staníc' }, posunovac: { n: 'posunovač', t: 'pripraví vozne' }, sprievodca: { n: 'sprievodca', t: 'kontroluje lístky a rieši udalosti vo vlaku' }, domino: { n: 'strojník Domino', t: 'pumpuje benzín k motoru elektrárne a na zastávkach robí prácu elektrikára' }, vozmajster: { n: 'vozmajster', t: 'hľadá a opravuje chyby vo vlaku' }, veterinar: { n: 'veterinár', t: 'kontroluje náklad a stará sa o zvieratá' }, strazca: { n: 'strážca zlata', t: 'stráži plomby, váži a drží spojenie' }, strelec: { n: 'strelec', t: 'strieľa z kanóna pancierového vlaku' }, usporiadatel: { n: 'usporiadateľ', t: 'stará sa o fanúšikov vo vozňoch' }, tunelar: { n: 'pomocník z Handlovej', t: 'čistí odtoky v tuneli a stará sa o ľudí vo vlaku' }, vapenkar: { n: 'vápenkár', t: 'otvára strechy vozňov a sype do nich vápno' }, agent: { n: 'tajný agent', t: 'hľadá vo vlaku muža s topánkami bielymi od vápna' }, stopar: { n: 'stopár', t: 'odpája vozne a hľadá biele stopy' }, dozorca: { n: 'dozorca', t: 'počíta a stráži väzňov pri vlaku' }, banik: { n: 'baník', t: 'ide s vodičom do zlatej bane' }, taxikar: { n: 'taxikár', t: 'dovezie cestujúcich z letiska k vlaku' }, druhyvlak: { n: 'rušňovodič zadného vlaku', t: 'vedie druhý vlak s krehkým nákladom' }, postrk: { n: 'rušňovodič postrku', t: 'tlačí vlak do kopca druhým rušňom' }, policajt: { n: 'policajt', t: 'ide policajným autom pred vlakom a zabezpečuje priecestia' }, pumpar: { n: 'parťák na drezine', t: 'pumpuje s vodičom a robí prácu okolo dreziny' } };
const VEZIE = ['pomocnik', 'sprievodca', 'domino', 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'vapenkar', 'agent', 'stopar', 'dozorca', 'pumpar', 'taxikar', 'postrk'], PRI_VLAKU = ['pomocnik', 'domino', 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'vapenkar', 'agent', 'stopar', 'dozorca', 'pumpar', 'banik', 'taxikar', 'policajt', 'druhyvlak', 'postrk']; /* nedávajú odchod, robia prácu pri zastávkach */ // pomocníci, ktorí sa vezú vo vlaku vodiča
/** práca priamo vo vlaku vodiča: kto v ňom nie je, nepracuje */
const PRI_NOM = new Set(['domino', 'vozmajster', 'veterinar', 'strazca', 'strelec', 'usporiadatel', 'tunelar', 'vapenkar', 'agent', 'stopar', 'dozorca']);
const CAKA_TAXIK = 1800000; // ms, po ktorých vlak odíde aj bez cestujúcich z letiska
/** v týchto misiách dostanú obaja celú odmenu */
/** odmena druhého hráča do pozvánky: rozhoduje úloha a misia, tú pozná server (mytn_spol_cela); bez vybranej misie sa ešte nevie */
export const odmenaDruheho = (rola, misia, cela, ci = '') => (+cela || CELA.includes(rola) ? 'celú odmenu za misiu' : rola === 'pomocnik' && !misia ? 'polovicu až celú odmenu, podľa misie' : `až polovicu ${ci}odmeny`);
export const CELA = ['vapenkar', 'agent', 'stopar', 'dozorca', 'strelec', 'tunelar', 'usporiadatel', 'vozmajster', 'taxikar', 'banik', 'pumpar', 'policajt', 'druhyvlak', 'postrk'];
let vyb = null;
/** misia, ktorú si hráč naposledy vybral v ponuke: { id, n }; pozvánka ju pomenuje a druhý hráč hneď vie, čo v nej bude robiť */
export const vyberMisiu = (id, n) => { vyb = id ? { id, n, t: Date.now() } : null; };
const vybrana = () => (vyb && Date.now() - vyb.t < 12e5 ? vyb : null);
const CAKA = 40000; // ms, po ktorých dá odchod automatika, keď výpravca neodpovie

export class Spolocne {
  /** h = { app, S, esc, toast, snd, api(telo), on() → Online, nastup(k) = nástup sprievodcu do vlaku, drzi() = vlak čaká na sprievodcu, mapa() = je otvorená mapa } */
  constructor(h) { this.h = h; this.d = null; this.ok = -1; this.cak = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-spol'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); E.addEventListener('click', (e) => { const b = e.target.closest('[data-s]'); if (b) this[b.dataset.s](b); }); setInterval(() => { if (this.d) this.kresli(); }, 700); }
  /** stav zo servera pri každom spojení */
  stav(d) { if (d === undefined) return; const bol = this.d; this.d = d; if (d && d.vediem && d.rola !== 'posunovac' && !PRI_VLAKU.includes(d.rola)) this.ok = d.posl; if (!d) this.cak = 0; if (!!bol !== !!d) this.H = ''; if (d && !bol && d.vediem && this.h.zlato) this.h.zlato(); /* s druhým hráčom sú v ponuke aj misie, na ktoré má podiel, vlak alebo letisko on */ if (d && bol && !d.vediem && d.rola !== bol.rola && ROLE[d.rola]) { this.h.snd.radio(0.6); this.h.toast(`V tejto misii si <b>${ROLE[d.rola].n}</b>, ktorý ${ROLE[d.rola].t}.`); if (this.h.S.sleduj === d.s && !this.h.prezlec('h' + d.s, d.rola, bol.rola)) this.nas = 1; } this.inyVlak(d); if (d && d.rola === 'taxikar' && bol) { if (!d.vediem && d.lid && !d.let && !bol.lid) { this.h.snd.radio(0.7); this.h.toast('Cestujúci čakajú na letisku v Košiciach. Choď po nich taxíkom.'); } if (d.vediem && d.let && !bol.let) { this.h.snd.radio(0.7); this.h.toast('Cestujúci z letiska sú pri vlaku. Môžeš ísť.'); } } this.kresli(); if (d && this.nas) { this.nas = 0; this.nastup(); } }
  /** vodič začal misiu s iným rušňom alebo na inom mieste: druhý hráč sa k jeho vlaku pripojí znova, inak by ostal v starom */
  inyVlak(d) {
    const q = d && !d.vediem && this.h.S.run && this.h.S.sleduj === d.s && VEZIE.includes(d.rola) && this.druhy(), p = q && q.d; if (!p || !p.P) { this.vl = null; return; }
    const v = this.vl; this.vl = { s: d.s, rus: p.rus, x: p.x, y: p.y }; if (v && v.s === d.s && (v.rus !== p.rus || Math.hypot((p.x - v.x) * 0.66, p.y - v.y) > 0.05)) { this.vl = null; this.nas = 1; } // 0.05° = asi 5,5 km medzi dvoma správami
  }
  get vediem() { return !!(this.d && this.d.vediem); }
  /** vlak vodiča čaká, kým pomocník dokončí prácu pri výhybke alebo pri vlaku (src/pomoc.js) */
  get pomocCaka() { return !!(this.pomoc && this.pomoc.caka()); }
  /** smie vlak vodiča odísť zo stanice st? kým výpravca nedá odchod, chvíľu čaká */
  smie(st, now) {
    const d = this.d; if (this.h.drzi()) return false; if (this.pomocCaka) { if (!this.cakP) { this.cakP = now; this.h.on().radio(d.meno, 'Ešte nechoďte, dokončujem prácu pri vlaku. Hneď som späť.'); } return false; } if (this.cakP) { const c = this.h.on().cp; c.cakal = Math.min(36e5, (c.cakal || 0) + now - this.cakP); this.cakP = 0; } /* do meškania sa to neráta */ if (d && d.vediem && d.rola === 'taxikar') { if (!d.lid) this.odide = 0; if (d.let || !d.lid || this.odide) return true; if (!this.cak) { this.cak = now; this.h.on().radio(d.meno, 'Idem po cestujúcich na letisko, počkaj na nás.'); } if (now - this.cak < CAKA_TAXIK) return false; this.odide = 1; return true; } if (!d || !d.vediem || d.rola === 'posunovac' || PRI_VLAKU.includes(d.rola)) { this.cak = 0; return true; } if (this.ok === st) return true; if (this.cakSt !== st || !this.cak) { this.cakSt = st; this.cak = now; this.h.on().radio(d.meno, d.rola === 'sprievodca' ? 'Tu sprievodca, hneď ti dám súhlas na odchod.' : 'Som tvoj výpravca, hneď ti dám odchod.'); this.kresli(); } return now - this.cak > CAKA;
  }
  restart() { this.h.on().restart(); }
  odisiel() { this.cak = 0; this.kresli(); }
  async volaj(b, ok) { try { const r = await this.h.api(b); if (r.spol !== undefined) this.stav(r.spol); if (r.hlavne && this.h.misie) this.h.misie(r); if (ok) this.h.toast(ok); return r; } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); return null; } }
  /** pozve hráča id; pomaham = pracovať chce ten, kto pozýva */
  pozvi(id, pomaham) { const v = pomaham ? null : vybrana(); return this.volaj({ akcia: 'spolpozvi', komu: id, misia: v ? v.id : '', pomaham: pomaham ? 1 : 0 }, `Pozvánka${v ? ` do misie <b>${this.h.esc(v.n)}</b>` : ''} odišla, počkaj na odpoveď.`); }
  async koniec(b) { if (!b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj ukončiť?'; return; } await this.volaj({ akcia: 'spolkoniec' }, 'Spoločná jazda sa skončila.'); this.d = null; this.kresli(); }
  async odchod(b) { const q = this.druhy(); if (!q) return; b.disabled = true; if (await this.volaj({ akcia: 'spolodchod', st: q.d.stoji })) this.h.snd.radio(0.6); this.H = ''; this.kresli(); }
  /** sprievodca nastúpi do vlaku vodiča */
  async nastup() { const d = this.d; if (d && d.rola === 'taxikar') { if (d.vediem || !d.let) return; const on = this.h.on(); for (let k = 0; k < 3 && !this.druhy(); k++) { for (let i = 0; i < 30 && on.bezi; i++) await new Promise((r) => setTimeout(r, 100)); await on.sync(); } /* vodič mohol na chvíľu vypadnúť zo zoznamu */ if (this.druhy()) this.h.nastup('h' + d.s, 'cestujuci'); else this.h.toast(`${this.h.esc(d.meno)} teraz nie je v hre. Skús to o chvíľu.`, 'bad'); return; } if (d && !d.vediem && VEZIE.includes(d.rola) && this.druhy()) this.h.nastup('h' + d.s, d.rola); }
  taxik() { this.h.taxik(); }
  policia() { this.h.policia(); }
  /** druhý hráč, kým je v hre. Kto sa vezie vo vlaku vodiča, nie je v zozname vlakov, vodičovi to preto povie server (vovlaku) */
  druhy() { const d = this.d; if (this.nepracuje(d)) return undefined; return d && (this.h.on().hraci.find((x) => x.id === d.s) || (d.vediem && d.vovlaku ? { id: d.s, meno: d.meno, vezie: 1, d: { v: 0, stoji: -1 } } : undefined)); }
  /** vodič: pomocník, ktorý má prácu pri vlaku, v ňom nie je (zavrel hru, vystúpil, jazdí inde). Vlak naňho nečaká a úlohy robí hra. Prvé 2 minúty misie má na nástup. */
  nepracuje(d) { if (!d || !d.vediem || d.vovlaku !== 0 || !PRI_NOM.has(d.rola)) return false; const c = this.h.on() && this.h.on().cp, id = c && c.misia ? c.misia.id : 0; if (id !== this.mId) { this.mId = id; this.mOd = Date.now(); } return Date.now() - this.mOd > 120000; }
  /** správy medzi hráčmi; true = spracovaná */
  sprava(m) {
    if (!/^spol/.test(m.typ)) return false; const { esc, toast, snd } = this.h, on = this.h.on(), kto = m.meno;
    if (m.typ === 'spolpozvi') {
      const [rola, , misia, cela] = m.text.split('|'), r = ROLE[rola] || ROLE.vypravca, kam = misia ? `do misie „${misia}“` : 'do misie', praca = rola === 'pomocnik' && !misia ? 'Čo budeš robiť, určí misia' : `Budeš ${r.n}, ktorý ${r.t}`; snd.radio(0.7);
      on.radio(kto, m.ciel ? `Vezmi ma so sebou ${kam}. Ty povedieš vlak, ja ti budem pomáhať${misia ? ` ako ${r.n}` : ''}.` : `Poď so mnou ${kam}. Ja vediem vlak. ${praca}. Ovládaš vlastnú postavu a dostaneš ${odmenaDruheho(rola, misia, cela, 'mojej ')}.`, () => this.volaj({ akcia: 'spolano', pozvanka: m.id }, `Jazdíš spolu s hráčom <b>${esc(kto)}</b>.`).then(() => this.nastup()), () => this.volaj({ akcia: 'spolnie', pozvanka: m.id }), ['Ideme spolu', 'Odmietnuť', 'Idem s tebou.', 'Teraz nemôžem.']);
    }
    else if (m.typ === 'spolano') { snd.beep(990, 0.2); toast(`<b>${esc(kto)}</b> súhlasí, jazdíte spolu.`); this.nas = 1; }
    else if (m.typ === 'spolbana') { snd.radio(0.7); on.radio(kto, 'Misia v zlatej bani sa začína, poď za mnou dole.', () => this.h.bana(m.text), () => {}); }
    else if (m.typ === 'spolnie') toast(`<b>${esc(kto)}</b> teraz nemôže.`, 'bad');
    else if (m.typ === 'spolkoniec') { this.d = null; toast({ preč: `<b>${esc(kto)}</b> už nie je v hre, spoločná jazda sa skončila. Môžeš pozvať iného hráča.`, sám: `<b>${esc(kto)}</b> začal vlastnú misiu, spoločná jazda sa skončila.`, nič: 'Spoločná jazda sa skončila, vo vlaku ste už neboli spolu. Môžete sa pozvať znova.' }[m.text] || `<b>${esc(kto)}</b> ukončil spoločnú jazdu.`); }
    else if (m.typ === 'spolodchod') { this.ok = m.ciel; snd.radio(0.6); }
    else if (m.typ === 'spolvozne') toast(`<b>${esc(kto)}</b> si vzal tvoje vozne: ${esc(m.text)}.`);
    else if (m.typ === 'spolnic') toast('<b>Misia sa nezapísala.</b> Neurobil si v nej ani jednu úlohu. Môžete ju ísť hneď znova.', 'bad');
    else if (m.typ === 'spolodmena') { snd.beep(990, 0.3); toast(`Spoločná misia je splnená, tvoja odmena: <b>${esc(m.text)}</b>.`); }
    this.kresli(); return true;
  }
  kresli() {
    const d = this.d, E = this.el, e = this.h.esc, vid = !!d && (this.h.S.run || this.h.mapa()) && !(VEZIE.includes(d.rola) && !d.vediem && this.h.S.sleduj === d.s && !this.h.mapa()); /* sprievodca vo vlaku má vlastný panel */ E.hidden = !vid; if (!vid) return; E.dataset.m = this.h.mapa() ? 1 : 0; const q = this.druhy(), r = ROLE[d.rola], on = this.h.on(); let t = '', tl = '';
    const uloh = [0, 1, 2, 3, 4, 5, 6].filter((i) => (d.rola === 'pumpar' ? d.dr : d.kar) >> i & 1).length, z = d.karn || 3; if (d.rola === 'policajt') { if (d.vediem) t = `Policajt ide pred vlakom. Zabezpečené priecestia: ${uloh} z 3.`; else if (this.h.vPolAute()) t = `Zabezpečené priecestia: ${uloh} z 3.`; else { t = 'Choď policajným autom pred korunným vlakom a zastav pri troch priecestiach skôr, než k nim dôjde.'; tl = '<button class="main" data-s="policia">Ísť policajným autom</button>'; } } else if (d.rola === 'taxikar') { const tu = this.h.S.sleduj === d.s; if (d.vediem) t = !d.lid ? 'Misiu Hmla nad Tatrami spustíš v menu Hrať online, stanica Košice.' : d.let ? 'Cestujúci z letiska sú pri vlaku.' : 'Taxikár vezie cestujúcich z letiska. Vlak na nich čaká, zatiaľ ho priprav.'; else if (!d.lid) t = `${e(d.meno)} ešte spúšťa misiu Hmla nad Tatrami.`; else if (!d.let) { t = 'Cestujúci čakajú na letisku v Košiciach.'; if (!this.h.vTaxiku()) tl = '<button class="main" data-s="taxik">Ísť po nich taxíkom</button>'; } else { t = tu ? 'Vezieš sa s cestujúcimi do Popradu.' : 'Cestujúci sú pri vlaku. Nastúp aj ty.'; if (!tu && q) tl = '<button class="main" data-s="nastup">Nastúpiť</button>'; } } else if (d.rola === 'banik') t = d.vediem ? 'Misie bane pre dvoch spustíš v menu Hrať online, v stanici bane: Kremnica, baňa, Hodruša, baňa alebo Pezinok, baňa.' : `Misiu bane spustí ${e(d.meno)}, potom ti príde výzva.`; else if (d.vediem) t = d.pom ? `${this.pomoc ? this.pomoc.robi(d.pom) : ''}${this.pomocCaka ? ' Chvíľu počkaj.' : ''}` : d.rola === 'pomocnik' ? (d.pomv ? `Pomocník má hotové úlohy: ${d.pomn} z ${d.pomv}.` : `Vyber misiu v ponuke Hrať online. Čo v nej bude ${e(d.meno)} robiť, určí misia.`) : d.rola === 'tunelar' ? (d.karc ? `Pomocník má hotové úlohy: ${uloh} z ${z}.` : 'Misie z Handlovej nájdeš v ponuke Hrať online, Príbehy staníc, stanica Handlová.') : /^(vapenkar|agent|stopar)$/.test(d.rola) ? (d.karc ? `${r.n[0].toUpperCase() + r.n.slice(1)} má hotové úlohy: ${uloh} z ${z}.` : 'Misie z vápenky nájdeš v ponuke Hrať online, Príbehy staníc, stanica Varín.') : d.rola === 'usporiadatel' ? (d.karc ? `Usporiadateľ má hotové úlohy: ${uloh} z ${z}.` : 'Misiu Plný vlak pre dvoch nájdeš v ponuke Hrať online, Príbehy staníc, stanica Košice.') : d.rola === 'strelec' ? (d.karc ? `Strelec má hotové úlohy: ${uloh} z ${z}.` : 'Vojenské misie s Hurbanom nájdeš v ponuke Hrať online, Príbehy staníc, stanica Zvolen osobná stanica.') : d.rola === 'strazca' ? (d.karc ? `Strážca má hotové úlohy: ${uloh} z ${z}.` : 'Misie so zlatom sa začínajú v stanici Kremnica, misia centrálnej banky v Hronskej Dúbrave: Hrať online, nákladný vlak.') : d.rola === 'veterinar' ? `Veterinár má hotové úlohy: ${uloh}${d.karc ? ` z ${z}` : ''}.` : d.rola === 'pumpar' ? (d.dm ? `Parťák má hotové úlohy: ${uloh} z 3.` : 'V menu Hrať online vyber misiu s drezinou, parťák pôjde s tebou.') : d.rola === 'domino' ? `Ty si Karči. ${d.vovlaku ? 'Domino pumpuje benzín k motoru.' : 'Keď Domino nastúpi, bude pumpovať benzín k motoru.'} Hotové úlohy: ${uloh} z 3.` : d.rola === 'vozmajster' ? `Vedieš vlak. Vozmajster má hotové úlohy: ${uloh} z 3.` : d.rola === 'sprievodca' ? (this.cak && this.ok !== this.cakSt ? 'Čakáš na jeho súhlas na odchod.' : `Lístky ${d.lis}, udalosti ${d.hot}.`) : d.rola === 'vypravca' ? (this.cak && this.ok !== this.cakSt ? 'Čakáš na jeho odchod.' : `Odchodov od neho: ${d.odchody}.`) : d.voz ? `Vozňov od neho: ${d.voz}.` : 'Pripraví ti vozne, potom si ich pripoj.';
    else if (!q) t = 'Vodič teraz nie je v hre.'; else if (VEZIE.includes(d.rola)) { const tu = this.h.S.sleduj === d.s; t = d.rola === 'pumpar' ? (d.dm ? `Hotové úlohy: ${uloh} z 3. ${d.drc > uloh ? 'Drezina na teba čaká.' : 'Na celú odmenu treba aspoň dve.'}` : `${e(d.meno)} ešte vyberá misiu. Nastúp, keď bude na drezine.`) : d.rola === 'pomocnik' ? `${d.pomv ? `Hotové úlohy: ${d.pomn} z ${d.pomv}. ` : ''}${d.pom ? 'Máš prácu.' : 'Ďalšia úloha príde o chvíľu.'}` : PRI_VLAKU.includes(d.rola) ? `Hotové úlohy: ${Math.max(0, uloh - (d.karx || 0))}${d.rola !== 'veterinar' || d.karc ? ` z ${z}` : ''}. ${d.rola === 'domino' ? (d.karc > uloh ? 'Karči na teba čaká.' : 'Ďalšia príde, keď Karči zastaví.') : d.karc > uloh ? 'Vlak na teba čaká.' : 'Ďalšia príde, keď vlak zastaví.'}` : tu ? `Lístky ${d.lis}, udalosti ${d.hot}.` : 'Nastúp do jeho vlaku.'; if (!tu) tl = '<button class="main" data-s="nastup">Nastúpiť</button>'; } else if (d.rola === 'vypravca') { const stoji = q.d.stoji >= 0 && Math.abs(q.d.v) < 0.1; t = stoji ? `Stojí v stanici <b>${e(on.meno(q.d.stoji))}</b>.` : `Ide ${Math.round(Math.abs(q.d.v) * 3.6)} km/h${q.d.st >= 0 ? ' k stanici ' + e(on.meno(q.d.st)) : ''}.`; if (stoji) tl = d.posl === q.d.stoji ? '<p>Odchod si už dal.</p>' : '<button class="main" data-s="odchod">Dať odchod</button>'; }
    else t = d.voz ? `Vzal si od teba vozňov: ${d.voz}.` : 'Priveď aspoň 3 vozne do stanice, kde stojí, a odpoj ich. Vodič si ich pripojí.';
    const H = `<div class="hl"><b>${d.vediem ? 'Pomáha ti' : 'Pomáhaš hráčovi'} ${e(d.meno)}</b><span class="malo">${r.n}</span></div><p>${t}</p><div class="tl2">${tl}${!d.vediem && (d.karc || d.dm || d.let) ? '<button data-s="restart">Reštartovať misiu</button>' : ''}<button data-s="koniec">Ukončiť</button></div>`; if (H !== this.H) { this.H = H; E.innerHTML = H; }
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
let vojna = false;
/** hráč má otvorené vojenské misie s Hurbanom, môže pozvať strelca alebo sa ním stať */
export const povolVojnu = (L) => { vojna = (L || []).some((m) => /^hbun\d$/.test(m.id)); }, maVojnu = () => vojna;
let fan = false;
/** hráč má štadión a misie s fanúšikmi, môže pozvať usporiadateľa alebo sa ním stať */
export const povolFanusikov = (L) => { fan = (L || []).some((m) => m.id === 'hfut5'); }, maFanusikov = () => fan;
let handl = false;
/** hráč má otvorené misie pre dvoch z Handlovej, môže pozvať pomocníka alebo sa ním stať */
export const povolHandlovu = (L) => { handl = (L || []).some((m) => /^hhan[45]$/.test(m.id)); }, maHandlovu = () => handl;
let taxikar = false;
/** hráč smie hrať misiu Hmla nad Tatrami, môže pozvať taxikára alebo sa ním stať */
export const povolTaxikara = (L) => { taxikar = (L || []).some((m) => m.id === 'hlet4'); }, maTaxikara = () => taxikar;
let zlato = false;
/** hráč má odomknuté misie so zlatom, môže pozvať strážcu alebo sa ním stať */
export const povolZlato = (x) => { zlato = !!x; }, maZlatoSpolu = () => zlato;
let bana = false;
/** hráč má zlatú baňu, môže niekoho pozvať na jej misie */
export const povolBanu = (cfg) => { bana = !!(cfg && cfg.bm && cfg.bm.ma); };
/** x = hráč z online.hraci alebo online.bv; hrá práve s niekým iným ako so mnou? */
export const vDvojici = (x, ja) => !!(x && x.dvo && x.dvo !== ja && x.id !== ja);
/** hráč x ide misiu, ktorú už hrajú dvaja: tretí sa do vlaku nepridá, môže ho len pozerať (na serveri mytn_misia_plna) */
export const misiaPlna = (x, ja) => vDvojici(x, ja) && !!(x.d && x.d.misia);
export const PLNA = 'Túto misiu už hrajú dvaja, ďalší hráč sa pridať nemôže. Vlak si môžeš pozrieť v 3D.', OBSADENY = 'Práve hrá s iným hráčom. Pozveš ho, keď spoločnú jazdu ukončí.';
export const pozvankyHtml = (id) => `<div class="hls"><button class="main" data-a="spolu" data-r="" data-id="${id}">Pozvať do misie${vybrana() ? ` ${vybrana().n}` : ''}</button><button data-a="spolu" data-r="" data-p="1" data-id="${id}">Pomáhať mu v misii</button><button data-a="spolu" data-r="posun" data-id="${id}">Posun v mojej stanici</button></div>`;
