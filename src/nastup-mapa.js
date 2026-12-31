// Nástup do vlaku z mapy hráčov: hráč sa vezie ako cestujúci alebo pracuje ako sprievodca, vo vlaku automatiky aj iného hráča.
// Cestujúci si pred nástupom kúpi lístok na hodinu a potom chodí po vlaku vlastnou postavou (naPalubu, ďalej src/peso.js a src/cestujuci-online.js).
// Ostatné práce stoja na pozeraní vlaku (online.sledujVlak a sledujHraca): vlak vedie niekto iný, hráč je v ňom medzi ľuďmi. S.vezie = { rola, k, od }.
import { druhPultu } from './pult-schema.js';
import { misiaPlna, PLNA } from './spolocne.js';

/** smie hráč pracovať ako sprievodca? (kurz v src/vycvik.js) */
export const smieSpr = (cfg) => { const p = cfg && cfg.profil, v = p && p.vycvik; return !!(v && v.spr); };
/** je na serveri kurz sprievodcu? */
const kurz = (cfg) => { const p = cfg && cfg.profil; return !!(p && p.vycvik && p.vycvik.spr !== undefined); };
/** tlačidlá na karte vlaku alebo hráča; k = 'v' + id vlaku alebo 'h' + id hráča, prevz = tlačidlo rušňovodiča */
export const nastupHtml = (k, cfg, osob, prevz = '') => !osob && !prevz ? '' : `<div class="mh-na"><b>Nastúpiť ako</b>${osob ? `<button type="button" data-a="nastup" data-r="cestujuci" data-k="${k}">Cestujúci</button>` : ''}${prevz}${!osob || !kurz(cfg) ? '' : smieSpr(cfg) ? `<button type="button" data-a="nastup" data-r="sprievodca" data-k="${k}">Sprievodca</button>` : '<button type="button" data-vycvik="s" title="Najprv si sprav krátky výcvik sprievodcu">Sprievodca, treba výcvik</button>'}</div>`;
/** má vlak hráča vozeň s kanónom? (pancierový vlak, includes/kanon.php) */
export const maKanon = (voz) => (voz || []).some((k) => /^(HTA|HTU|HDE)(Q[0-9A-Z]{1,8})?$/i.test(k));
export const strelecHtml = (k) => `<button type="button" data-a="nastup" data-r="strelec" data-k="${k}">Strelec pri kanóne</button>`;
/** vezie vlak z poriadku cestujúcich? */
export const osobnyT = (T) => druhPultu(T) !== 'n';

/** má súprava z = { rus, voz } miesta pre cestujúcich a nie je to nákladný vlak? h = rozhranie Online, T = vlak z grafikonu alebo null */
export const voziLudi = (h, z, T) => (!T || osobnyT(T)) && h.ludia(z.rus || '350', z.voz || []);
/** náhodný vozeň s voľným miestom; L = osobné vozidlá vlaku z peso.vozidla(). Do jedálneho a lôžkového sa ide, len keď iný nie je */
export function volnyVozen(L, r = Math.random()) { const m = (q) => q.w && q.w.t.m, V = L.filter((q) => !q.car || (q.w.seats || []).some((s) => !s.plne)), S = V.filter((q) => !q.car || (!m(q).jedia && !(q.w.lozka && q.w.lozka.length))), K = S.length ? S : V.length ? V : L; return K[Math.min(K.length - 1, r * K.length | 0)] || null; }

export class NastupMapa {
  /** h = { ma(rola) = má táto úloha vlastnú postavu pri vlaku?, S, cfg, online(), vlak, spec(), act, toast, esc, touch, meno(st), ciel() = najbližšia stanica (vagon.h.ciel), ohlas(názov) = vlakový rozhlas, koniec(text), vyber(st), sprH, cesta, cestO, ludia(rus, voz), cestK } */
  constructor(h) { this.h = h; this.t = 0; }
  /** vozí vlak k (v345 alebo h12) cestujúcich? Podľa skutočnej súpravy, rovnako to stráži server (mytn_spr_osobny) */
  maLudi(k) { const on = this.h.online(), id = +k.slice(1), h = k[0] === 'h' && on.hraci.find((x) => x.id === id), T = k[0] === 'v' && on.graf && on.graf.vlak(id); return h ? voziLudi(on.h, h.d, h.d.gvd && on.graf && on.graf.vlak(h.d.gvd)) : !!T && voziLudi(on.h, on.h.ai.zlozenie(T), T); }
  /** hrajú misiu vo vlaku k už dvaja a ja medzi nich nepatrím? */
  plna(k) { const on = this.h.online(), id = +k.slice(1); return on.hraci.some((x) => (k[0] === 'h' ? x.id === id : x.d.gvd === id) && misiaPlna(x, on.cfg.id)); }
  async nastup(k, rola, kto = 0) {
    const { S, toast, act, vlak, touch, cfg } = this.h, on = this.h.online(); if (this.bezi || !on) return; if (this.plna(k)) return toast(PLNA); if (rola === 'sprievodca' && !(on.h.spol && on.h.spol.d) && !smieSpr(cfg)) return toast('Ako sprievodca môžeš nastúpiť, keď si spravíš krátky výcvik.');
    if (rola === 'cestujuci' && !(on.h.spol && on.h.spol.d)) return this.naPalubu(k, kto); /* pomocník v spoločnej misii ostáva na pozeraní vodiča */
    if (rola === 'sprievodca' && !(on.h.spol && on.h.spol.d) && !this.maLudi(k)) return toast('Tento vlak nevozí cestujúcich. Ako sprievodca môžeš nastúpiť len do vlaku s cestujúcimi.');
    this.bezi = 1; try { if (S.vezie) { await this.h.sprH.koniec(); S.vezie = null; }
      await on.pozriZ(k); if (!S.run || !S.sleduj || S.sleduj === 'zaznam') return; if (rola === 'pomocnik' || rola === 'usporiadatel' || rola === 'strazca' || rola === 'veterinar' || (/^(vozmajster|tunelar|vapenkar|agent|stopar|dozorca)$/.test(rola) && !vlak.osob && !this.h.spec().osob)) return; /* postavu a jej ovládanie predstaví src/pomocnik-hrac.js */ if (rola === 'domino' && !vlak.osob && !this.h.spec().osob) return; /* ako sa ovláda postava, povie src/domino-hrac.js */ if (rola === 'pumpar') { if (this.h.nocna()) return; /* vodič hrá nočnú misiu, druhého do nej vezme src/vyzva-misie.js */ if (!this.h.spec().rucna) return toast('Vodič ešte nie je na drezine. Nastúp, keď prijme misiu.'); S.vezie = { rola, k, od: Date.now() }; S.sit = S.flip < 0 ? 0 : 1; act.view.call(null, 0); return toast('Stojíš pri páke oproti vodičovi. Zaberaj s ním v rytme' + (this.h.touch ? '' : ' medzerníkom') + ' a pri zastávkach urob svoju prácu.'); } if (rola === 'strelec') { S.vezie = { rola, k, od: Date.now() }; on.h.kam().chce = 1; for (let i = 0; i < 30 && on.bezi; i++) await new Promise((r) => setTimeout(r, 100)); await on.sync(); const dv = on.h.spol && on.h.spol.d; if (dv && dv.rola === 'strelec' && !dv.vediem) return toast('Ideš vo vlaku ako <b>strelec</b>. Keď vodič zastaví pri úlohe, prídeš ku kanónu, sadneš si k nemu a dostaneš cvičné náboje.'); return on.h.kanon().sadni(); } if (!vlak.osob && !this.h.spec().osob) return toast('Tento vlak nevezie cestujúcich, môžeš ho len pozerať.');
      S.vezie = { rola, k, od: Date.now() }; if (rola === 'sprievodca' && on.h.spol && on.h.spol.d) return this.h.sprH.zacni(); /* postavu predstaví src/pomocnik-hrac.js */ act.vlak(); if (rola === 'sprievodca') this.h.sprH.zacni(); else { this.h.cesta.zacni(); toast('Vezieš sa ako cestujúci. ' + (touch ? 'Sadnúť = sadneš si alebo sa porozprávaš, Vystúpiť je v paneli vlaku.' : `<b>${this.h.klaves()}</b> = sadnúť si, porozprávať sa, pri dverách v stanici vystúpiť, C = vlak zvonku.`)); }
    } finally { this.bezi = 0; }
  }
  /** misia zmenila druhému hráčovi úlohu: ostane vo vlaku, kde je, vymení sa len oblečenie a práca. false = treba nastúpiť znova */
  prezlec(k, rola, bola) {
    const { S, sprH } = this.h, on = this.h.online(), osob = this.h.vlak.osob || this.h.spec().osob; if (this.bezi || !on || !S.run || !this.h.ma(rola) || !this.h.ma(bola) || (rola === 'sprievodca' && !osob)) return false; sprH.koniec();
    S.vezie = rola === 'strelec' || (osob && /^(sprievodca|vozmajster|tunelar|agent|dozorca)$/.test(rola)) ? { rola, k, od: Date.now() } : null; if (rola === 'strelec') on.h.kam().chce = 1; if (rola === 'sprievodca') sprH.zacni(); return true;
  }
  /** o = { L = lístok, m = miesto vo vozni, a } = hráč sa vracia do vlaku, v ktorom skončil (src/chodec.js), lístok už nekupuje.
   *  cestujúci z Mapy: lístok, potom náhodný vozeň s voľným miestom a chôdza vlastnou postavou; kto = id kamaráta, ku ktorému ide. Vráti true, keď je vo vlaku */
  async naPalubu(k, kto = 0, o = null) {
    const { S, toast, esc, cestO } = this.h, on = this.h.online(), G = on.graf; if (S.havaria) return toast('Najprv dokonči haváriu.', 'bad'); if (on.cp && on.cp.zav) return toast('Najprv dokonči preteky.', 'bad'); if (!G || !on.h.ai.trate) return toast('Trate sa ešte načítavajú, skús to o chvíľu.', 'bad');
    let id = +k.slice(1), h = null; if (k[0] !== 'h') h = on.hraci.find((x) => x.d.gvd === id && on.vek(x) < 25); else h = on.hraci.find((x) => x.id === id); if (k[0] === 'h' && !h) return toast('Tento hráč už nehrá.'); if (h && h.id === on.cfg.id) return; if (h) id = h.id;
    const T = h ? h.d.gvd && G.vlak(h.d.gvd) : G.vlak(id), kde = () => { if (!h) return G.poloha(T, Date.now() - (on.h.ai.off.get(T.id) || 0)); const q = on.hraci.find((x) => x.id === id); return q && q.d; }; if (!h && (!T || !kde())) return toast('Vlak už skončil jazdu, vyber iný.', 'bad');
    const z = h ? h.d : on.h.ai.zlozenie(T); if (!this.h.ludia(z.rus || '350', z.voz)) return void toast('Tento vlak nemá vozeň pre cestujúcich. Vyber si iný, lístok si doň nekúpiš.'); const n = h ? 'hráča ' + h.meno : T.cislo;
    this.bezi = 1; try {
      if (T && !o && !await cestO.predNastupom(T)) return; if (!kde()) return toast(h ? 'Tento hráč už nehrá.' + (T ? ' Lístok ti platí ďalej.' : '') : 'Vlak medzitým skončil jazdu. Lístok ti platí ďalej, vyber si iný vlak.', 'bad'); if (S.vezie) { await this.h.sprH.koniec(); S.vezie = null; }
      if (!on.map.hidden) on.zavri(); const ok = await this.h.cestK({ kde, id, h: !!h, n, kto, vyber: (V) => (o && o.m && V.find((q) => q.car === o.m[0] && (q.car || q.sek === o.m[4]))) || volnyVozen(V), znova: o }); if (!ok) toast(`Do vlaku ${esc(n)} sa nepodarilo nastúpiť.${T ? ' Lístok ti platí ďalej.' : ''} Si na nástupišti.`, 'bad'); return ok;
    } catch (e) { toast(esc(e.message), 'bad'); return false; } finally { this.bezi = 0; }
  }
  /** vystúpi v stanici, kde vlak práve stojí */
  vystup() {
    const { S, toast } = this.h; if (!S.vezie) return; if (Math.abs(S.v) > 0.05) return toast('Vlak ide. Vystúpiš, až keď zastaví v stanici.'); const c = this.h.ciel(), st = c && c.vStanici ? c.st : -1; if (st >= 0) this.h.vyber(st); this.h.cesta.vystupil(st); this.h.koniec(st >= 0 ? `Vystúpil si v stanici <b>${this.h.esc(this.h.meno(st))}</b>.` : 'Vystúpil si z vlaku.');
  }
  /** tlačidlo v paneli vlaku: v stanici sa vystupuje, cestou sa dá jazda skončiť */
  tlacidlo() { const { S } = this.h; if (!S.vezie) return null; const c = Math.abs(S.v) < 0.05 && this.h.ciel(); return c && c.vStanici ? { t: 'Vystúpiť', stoji: 1, f: () => this.vystup() } : { t: 'Skončiť cestu', f: () => this.h.koniec() }; }
  /** cestujúcemu ohlási stanicu vlakový rozhlas, sprievodca to robí sám */
  krok(dt) { if ((this.t += dt) < 1) return; this.t = 0; const { S, volby, esc } = this.h; if (!S.vezie || S.vezie.rola !== 'cestujuci') { if (volby.je('vystup')) volby.ukaz('vystup', null); return; } const c = this.h.ciel(), tu = c && c.vStanici && Math.abs(S.v) < 0.05; if (tu || volby.je('vystup')) volby.ukaz('vystup', tu && !this.h.cesta.on ? { nadpis: 'Stanica ' + esc(c.st >= 0 ? this.h.meno(c.st) : c.nazov), volby: [{ t: 'Vystúpiť', f: () => this.vystup() }] } : null); if (c && !c.vStanici && c.s < 100 && S.vezie.hl !== c.id) { S.vezie.hl = c.id; this.h.ohlas(c.nazov); } }
}
